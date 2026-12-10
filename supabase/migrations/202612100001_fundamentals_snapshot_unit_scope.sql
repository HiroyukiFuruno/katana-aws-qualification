begin;

-- 履歴ページの並び順を所有者インデックスから読み、全履歴のソートを避ける。
create index learning_events_user_received_idx
  on public.learning_events (user_id, received_at, event_id);

-- 指定単元では全教材版を同じsnapshotに残し、他単元の保存回を組み立てない。
create function public.fundamentals_current_candidate_progress_snapshot(
  p_unit_id text,
  p_expected_generation bigint
) returns jsonb language plpgsql security definer
set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_legacy_available boolean := to_regclass('public.fundamentals_unit_progress') is not null;
  v_rows jsonb := '[]'::jsonb;
  v_source jsonb;
  v_watermarks jsonb;
  v_legacy_sessions jsonb;
  v_event_count integer;
  v_result_snapshot jsonb;
  v_row record;
  v_version text;
  v_seed record;
begin
  if not v_legacy_available then
    -- 保存済みの回を読むときは、別の回を現行教材へ移行しない。
    for v_seed in
      select distinct session.unit_id, session.content_version
        from public.fundamentals_final_sessions session
       where session.user_id = v_user_id
         and (p_unit_id is null or session.unit_id = p_unit_id)
         and not exists (
           select 1 from public.fundamentals_progress_current_candidate candidate
            where candidate.user_id = v_user_id and candidate.unit_id = session.unit_id
              and candidate.generation = p_expected_generation
              and candidate.snapshot->'legacy'->'sourceSnapshot'->'byVersion' ? session.content_version
         )
       order by session.unit_id, session.content_version
    loop
      perform pg_advisory_xact_lock(hashtextextended(
        v_user_id::text || ':candidate:unit:' || v_seed.unit_id, 207006));
      perform public.ensure_fundamentals_progress_current_candidate_base(
        v_user_id, v_seed.unit_id, v_seed.content_version, p_expected_generation);
    end loop;
  end if;
  for v_row in select * from public.fundamentals_progress_current_candidate
    where user_id = v_user_id and generation = p_expected_generation
      and (p_unit_id is null or unit_id = p_unit_id)
    order by unit_id loop
    if v_legacy_available then
      v_source := public.fundamentals_current_candidate_shadow_source(v_user_id, v_row.unit_id);
      for v_version in select key from jsonb_each(coalesce(v_source->'byVersion', '{}'::jsonb)) loop
        if v_source->'byVersion'->v_version->>'passedAt' is not null then
          v_source := jsonb_set(
            v_source,
            array['byVersion', v_version, 'passedAt'],
            to_jsonb(to_char((v_source->'byVersion'->v_version->>'passedAt')::timestamptz at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')),
            true
          );
        end if;
      end loop;
      select count(*) into v_event_count
        from public.learning_events
       where user_id = v_user_id and learning_context->>'unitId' = v_row.unit_id;
      v_source := jsonb_set(v_source, '{provenance,watermarks,events}', to_jsonb(v_event_count), true);
      v_watermarks := coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb);
      v_legacy_sessions := coalesce(v_source->'answers'->'final', '{}'::jsonb);
    else
      v_source := coalesce(v_row.snapshot->'legacy'->'sourceSnapshot', '{}'::jsonb);
      v_watermarks := v_row.source_watermarks;
      v_legacy_sessions := coalesce(v_row.snapshot->'legacy'->'finalSessions', '{}'::jsonb);
    end if;
    v_result_snapshot := jsonb_set(
      v_row.snapshot, '{legacy,finalSessions}',
      public.fundamentals_current_candidate_final_sessions(v_user_id, v_row.unit_id), true
    );
    if v_legacy_available and v_row.source_watermarks is distinct from v_watermarks then
      -- A legacy RPC may have committed after the candidate write. Never expose
      -- the stale candidate snapshot; the caller must use this current source.
      v_rows := v_rows || jsonb_build_array(jsonb_build_object(
        'unitId', v_row.unit_id, 'generation', p_expected_generation,
        'revision', v_row.revision, 'status', 'legacy_changed',
        'snapshot', v_source, 'legacySnapshot', v_source, 'sourceWatermarks', v_watermarks
      ));
    else
      v_rows := v_rows || jsonb_build_array(jsonb_build_object(
        'unitId', v_row.unit_id, 'generation', p_expected_generation,
        'revision', v_row.revision,
        'status', case when v_legacy_sessions <> '{}'::jsonb then 'legacy_present' else 'active' end,
        'snapshot', v_result_snapshot,
        'legacySnapshot', case when v_legacy_sessions <> '{}'::jsonb then v_source else null end,
        'sourceWatermarks', v_watermarks
      ));
    end if;
  end loop;
  return v_rows;
end $$;

revoke all on function public.fundamentals_current_candidate_progress_snapshot(text, bigint)
  from public, anon, authenticated, service_role;

create function public.load_fundamentals_progress_current_candidate_for_unit(
  p_unit_id text,
  p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth as $$
begin
  if nullif(p_unit_id, '') is null then
    raise exception 'unit ID is required' using errcode = '22023';
  end if;
  return public.fundamentals_current_candidate_progress_snapshot(p_unit_id, p_expected_generation);
end
$$;

revoke all on function public.load_fundamentals_progress_current_candidate_for_unit(text, bigint)
  from public, anon, service_role;
grant execute on function public.load_fundamentals_progress_current_candidate_for_unit(text, bigint)
  to authenticated;

create or replace function public.load_fundamentals_progress_current_candidate(p_expected_generation bigint)
returns jsonb language sql security definer set search_path = public, auth as $$
  select public.fundamentals_current_candidate_progress_snapshot(null, p_expected_generation)
$$;

create or replace function public.fundamentals_current_candidate_legacy_snapshot(
  p_unit_id text, p_content_version text, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_rows jsonb;
  v_row jsonb;
  v_source jsonb;
  v_snapshot jsonb;
begin
  if not exists (
    select 1 from public.fundamentals_progress_current_candidate candidate
     where candidate.user_id = v_user_id and candidate.unit_id = p_unit_id
       and candidate.generation = p_expected_generation
       and candidate.snapshot->'legacy'->'sourceSnapshot'->'byVersion' ? p_content_version
  ) then
    perform pg_advisory_xact_lock(hashtextextended(
      v_user_id::text || ':candidate:unit:' || p_unit_id, 207006));
    perform public.ensure_fundamentals_progress_current_candidate_base(
      v_user_id, p_unit_id, p_content_version, p_expected_generation);
  end if;
  v_rows := public.fundamentals_current_candidate_progress_snapshot(p_unit_id, p_expected_generation);
  select value into v_row from jsonb_array_elements(v_rows) item(value)
   where value->>'unitId' = p_unit_id limit 1;
  if v_row is null then raise exception 'candidate progress is unavailable' using errcode = 'PT409'; end if;
  v_snapshot := v_row->'snapshot';
  v_source := v_snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version;
  v_source := jsonb_set(v_source, '{revision}', to_jsonb((v_row->>'revision')::bigint), true);
  return jsonb_build_object(
    'unitId', p_unit_id, 'contentVersion', p_content_version,
    'progress', v_source,
    'sessions', coalesce((select jsonb_agg(
        jsonb_set(item.value, '{sessionId}', to_jsonb(item.key), true)
        order by item.key)
      from jsonb_each(v_snapshot->'legacy'->'finalSessions') item(key,value)
      where item.value->>'contentVersion' = p_content_version), '[]'::jsonb)
  );
end $$;

commit;
