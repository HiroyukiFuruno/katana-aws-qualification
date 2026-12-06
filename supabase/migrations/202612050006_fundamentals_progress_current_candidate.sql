-- #207 candidate: current user/unit JSONB write source.
-- This is deliberately isolated from the production ledger. Legacy progress,
-- final sessions, and learning events remain authoritative and untouched.
create table public.fundamentals_progress_current_candidate (
  user_id uuid not null references auth.users(id) on delete cascade,
  unit_id text not null check (length(unit_id) between 1 and 120),
  generation bigint not null check (generation >= 0),
  revision bigint not null check (revision >= 0),
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object'),
  source_watermarks jsonb not null check (jsonb_typeof(source_watermarks) = 'object'),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, unit_id)
);
create table public.fundamentals_progress_current_candidate_receipt (
  user_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  payload_hash bytea not null check (octet_length(payload_hash) = 32),
  generation bigint not null check (generation >= 0),
  result jsonb not null check (jsonb_typeof(result) = 'object'),
  received_at timestamptz not null default clock_timestamp(),
  primary key (user_id, request_id)
);
alter table public.fundamentals_progress_current_candidate enable row level security;
alter table public.fundamentals_progress_current_candidate_receipt enable row level security;
revoke all on table public.fundamentals_progress_current_candidate,
  public.fundamentals_progress_current_candidate_receipt from public, anon, authenticated, service_role;

-- Shadow is a migration-only source. Resolve it dynamically so the table and
-- its helper can be removed after cutover without invalidating this RPC set.
create function public.fundamentals_current_candidate_shadow_source(
  p_user_id uuid, p_unit_id text
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_result jsonb;
begin
  if to_regclass('public.fundamentals_progress_shadow') is null
     or to_regprocedure('public.fundamentals_progress_shadow_source_snapshot(uuid,text)') is null then
    return null;
  end if;
  execute 'select public.fundamentals_progress_shadow_source_snapshot($1,$2)'
    into v_result using p_user_id, p_unit_id;
  return v_result;
end $$;

create function public.fundamentals_current_candidate_shadow_snapshot(
  p_user_id uuid, p_unit_id text, p_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_result jsonb;
begin
  if to_regclass('public.fundamentals_progress_shadow') is null then return null; end if;
  execute 'select snapshot from public.fundamentals_progress_shadow where user_id=$1 and unit_id=$2 and generation=$3'
    into v_result using p_user_id, p_unit_id, p_generation;
  return v_result;
end $$;

-- Final sessions and learning events remain the historical source of truth.
-- The JSONB row stores only progress/checkpoint state; RPC results materialize
-- the current sessions so the existing client snapshot contract is preserved.
create function public.fundamentals_current_candidate_final_sessions(
  p_user_id uuid, p_unit_id text, p_content_version text default null
) returns jsonb language sql stable security definer
set search_path = public, auth, extensions as $$
  select coalesce(jsonb_object_agg(session_id::text, jsonb_build_object(
    'sessionId', session_id::text,
    'contentVersion', content_version,
    'catalogHash', encode(catalog_hash, 'hex'),
    'startHash', encode(start_hash, 'hex'),
    'questionOrder', question_order,
    'state', state,
    'position', position,
    'responses', responses,
    'score', score,
    'requiredScore', required_score,
    'passed', passed,
    'startedAt', started_at,
    'submittedAt', submitted_at,
    'submittedReceivedAt', submitted_received_at,
    'submissionHash', case when submission_hash is null then null else encode(submission_hash, 'hex') end,
    'revision', revision
  ) order by session_id), '{}'::jsonb)
  from public.fundamentals_final_sessions
  where user_id = p_user_id and unit_id = p_unit_id
    and (p_content_version is null or content_version = p_content_version)
$$;

-- A new unit may be opened after the legacy progress table has been retired.
-- Seed only the requested content version; no synthetic legacy version is
-- introduced and the first command still owns the normal revision CAS.
create function public.ensure_fundamentals_progress_current_candidate(
  p_user_id uuid, p_unit_id text, p_content_version text, p_generation bigint
) returns public.fundamentals_progress_current_candidate
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_progress jsonb;
  v_source jsonb;
  v_draft_session uuid;
  v_submitted_session uuid;
  v_submitted_at timestamptz;
  v_plan_count integer := 0;
  v_plan jsonb := '[]'::jsonb;
  v_event_count integer;
begin
  if p_user_id is null or nullif(p_unit_id, '') is null
     or nullif(p_content_version, '') is null or p_generation is null or p_generation < 0 then
    raise exception 'invalid current candidate seed' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.published_fundamentals_catalogs
     where unit_id = p_unit_id and content_version = p_content_version
  ) then
    raise exception 'candidate lesson catalog not found' using errcode = '22023';
  end if;
  select * into v_row from public.fundamentals_progress_current_candidate
   where user_id = p_user_id and unit_id = p_unit_id
   for update;
  if found then
    if v_row.generation <> p_generation then
      raise exception 'stale current candidate generation' using errcode = 'PT409';
    end if;
    if not (v_row.snapshot->'legacy'->'sourceSnapshot'->'byVersion' ? p_content_version) then
      select plan, jsonb_array_length(plan) into v_plan, v_plan_count
        from public.published_fundamentals_catalogs
       where unit_id = p_unit_id and content_version = p_content_version;
      v_progress := jsonb_build_object(
        'reached', '[]'::jsonb,
        'completedSlideIds', '[]'::jsonb,
        'completedCheckpointIds', '[]'::jsonb,
        'furthestPlanPosition', 0,
        'resumeStage', 'slide',
        'resumeStepId', null,
        'activeFinalSessionId', null,
        'passedFinalSessionId', null,
        'passedAt', null,
        'revision', 0
      );
      v_row.snapshot := jsonb_set(
        v_row.snapshot,
        array['legacy','sourceSnapshot','byVersion',p_content_version],
        v_progress,
        true
      );
      update public.fundamentals_progress_current_candidate
         set snapshot = v_row.snapshot, revision = revision + 1, updated_at = clock_timestamp()
       where user_id = p_user_id and unit_id = p_unit_id;
      v_row.revision := v_row.revision + 1;
    end if;
    return v_row;
  end if;
  if to_regclass('public.fundamentals_unit_progress') is not null then
    v_source := public.fundamentals_current_candidate_shadow_source(p_user_id, p_unit_id);
  else
    -- The shadow is the retained source after legacy progress retirement.
    -- Re-seed from it before deriving a blank snapshot from final sessions so
    -- a missing candidate row cannot silently erase checkpoint progress.
    v_source := public.fundamentals_current_candidate_shadow_snapshot(
      p_user_id, p_unit_id, p_generation
    );
    if v_source is null then
      select session_id into v_draft_session
      from public.fundamentals_final_sessions
     where user_id = p_user_id and unit_id = p_unit_id
       and content_version = p_content_version and state = 'draft'
     order by started_at, session_id limit 1;
    select session_id, submitted_at into v_submitted_session, v_submitted_at
      from public.fundamentals_final_sessions
     where user_id = p_user_id and unit_id = p_unit_id
       and content_version = p_content_version and state = 'submitted' and passed
     order by submitted_at desc nulls last, session_id desc limit 1;
    if v_draft_session is null and v_submitted_session is null
       and to_regclass('public.fundamentals_progress_shadow') is null
       and exists (
         select 1 from public.learning_events
          where user_id = p_user_id and certification_id = 'fundamentals'
            and (
              learning_context->>'unitId' = p_unit_id
              or fundamentals_session_id in (
                select session_id from public.fundamentals_final_sessions
                 where user_id = p_user_id and unit_id = p_unit_id
              )
            )
       ) then
      raise exception 'fundamentals current progress requires an initial backfill'
        using errcode = 'PT409';
    end if;
    select plan, jsonb_array_length(plan) into v_plan, v_plan_count
      from public.published_fundamentals_catalogs
     where unit_id = p_unit_id and content_version = p_content_version;
    v_progress := jsonb_build_object(
      'reached', '[]'::jsonb,
      'completedSlideIds', case when v_draft_session is null and v_submitted_session is null then '[]'::jsonb else coalesce((select jsonb_agg(item.value->>'id' order by (item.value->>'position')::integer)
        from jsonb_array_elements(v_plan) item(value) where item.value->>'kind' = 'slide'), '[]'::jsonb) end,
      'completedCheckpointIds', case when v_draft_session is null and v_submitted_session is null then '[]'::jsonb else coalesce((select jsonb_agg(item.value->>'id' order by (item.value->>'position')::integer)
        from jsonb_array_elements(v_plan) item(value) where item.value->>'kind' = 'checkpoint'), '[]'::jsonb) end,
      'furthestPlanPosition', case when v_draft_session is null and v_submitted_session is null then 0 else v_plan_count end,
      'resumeStage', case when v_draft_session is not null then 'final' when v_submitted_session is not null then 'result' else 'slide' end,
      'resumeStepId', null,
      'activeFinalSessionId', to_jsonb(v_draft_session),
      'passedFinalSessionId', to_jsonb(v_submitted_session),
      'passedAt', to_jsonb(to_char(v_submitted_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')),
      'revision', 0
    );
      v_source := jsonb_build_object(
      'reached', '[]'::jsonb,
      'byVersion', jsonb_build_object(p_content_version, v_progress),
      'answers', jsonb_build_object('final', '{}'::jsonb),
      'stage', 'slide', 'status', 'active',
      'provenance', jsonb_build_object('watermarks', jsonb_build_object()),
      'sourceVersions', jsonb_build_array(p_content_version)
      );
    else
      -- After legacy progress retirement the shadow is only a recovery source.
      -- Final responses remain authoritative; never seed an older shadow over
      -- a newer session update made after the shadow was last refreshed.
      if (select coalesce(jsonb_object_agg(key, jsonb_build_object(
          'responses', value->'responses', 'revision', value->'revision',
          'position', value->'position', 'state', value->'state',
          'score', value->'score', 'passed', value->'passed',
          'submittedAt', value->'submittedAt', 'submissionHash', value->'submissionHash'
        )), '{}'::jsonb) from jsonb_each(v_source->'answers'->'final')) is distinct from
        (select coalesce(jsonb_object_agg(key, jsonb_build_object(
          'responses', value->'responses', 'revision', value->'revision',
          'position', value->'position', 'state', value->'state',
          'score', value->'score', 'passed', value->'passed',
          'submittedAt', value->'submittedAt', 'submissionHash', value->'submissionHash'
        )), '{}'::jsonb) from jsonb_each(public.fundamentals_current_candidate_final_sessions(p_user_id, p_unit_id))) then
        raise exception 'retained fundamentals shadow is stale; refresh current progress'
          using errcode = 'PT409';
      end if;
    end if;
  end if;
  if v_source->'byVersion'->p_content_version->>'passedAt' is not null then
    v_source := jsonb_set(
      v_source,
      array['byVersion', p_content_version, 'passedAt'],
      to_jsonb(to_char((v_source->'byVersion'->p_content_version->>'passedAt')::timestamptz at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')),
      true
    );
  end if;
  -- A new member has no legacy row to trigger synchronization. Seed the
  -- requested published version while creating the first candidate row.
  if not (coalesce(v_source->'byVersion', '{}'::jsonb) ? p_content_version) then
    select plan, jsonb_array_length(plan) into v_plan, v_plan_count
      from public.published_fundamentals_catalogs
     where unit_id = p_unit_id and content_version = p_content_version;
    v_progress := jsonb_build_object(
      'reached', '[]'::jsonb,
      'completedSlideIds', '[]'::jsonb,
      'completedCheckpointIds', '[]'::jsonb,
      'furthestPlanPosition', 0,
      'resumeStage', 'slide',
      'resumeStepId', null,
      'activeFinalSessionId', null,
      'passedFinalSessionId', null,
      'passedAt', null,
      'revision', 0
    );
    v_source := coalesce(v_source, '{}'::jsonb) || jsonb_build_object(
      'byVersion', coalesce(v_source->'byVersion', '{}'::jsonb) || jsonb_build_object(p_content_version, v_progress),
      'sourceVersions', coalesce(v_source->'sourceVersions', '[]'::jsonb) || jsonb_build_array(p_content_version)
    );
  end if;
  -- The legacy table can still exist when a member opens a new unit for the
  -- first time.  Keep the candidate watermark identical to the source that
  -- load_fundamentals_progress_current_candidate derives, including an
  -- explicit zero when no event exists yet.
  if to_regclass('public.fundamentals_unit_progress') is not null then
    select count(*) into v_event_count
      from public.learning_events
     where user_id = p_user_id and learning_context->>'unitId' = p_unit_id;
    v_source := jsonb_set(
      coalesce(v_source, '{}'::jsonb),
      '{provenance,watermarks,events}',
      to_jsonb(v_event_count),
      true
    );
  end if;
  insert into public.fundamentals_progress_current_candidate(
    user_id, unit_id, generation, revision, snapshot, source_watermarks
  ) values (
    p_user_id, p_unit_id, p_generation, 0,
    jsonb_build_object(
      'reached', coalesce(v_source->'reached', '[]'::jsonb),
      'answers', '{}'::jsonb,
      'legacy', jsonb_build_object(
        'sourceSnapshot', v_source,
        'finalSessions', coalesce(v_source->'answers'->'final', '{}'::jsonb)
      )
    ),
    coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb)
  ) returning * into v_row;
  return v_row;
end $$;

create function public.ensure_fundamentals_progress_current_candidate_for_current_user(
  p_unit_id text, p_content_version text, p_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_generation);
  v_row public.fundamentals_progress_current_candidate%rowtype;
begin
  select * into v_row from public.ensure_fundamentals_progress_current_candidate(
    v_user_id, p_unit_id, p_content_version, p_generation
  );
  return jsonb_build_object(
    'unitId', v_row.unit_id, 'generation', v_row.generation,
    'revision', v_row.revision, 'snapshot', v_row.snapshot,
    'sourceWatermarks', v_row.source_watermarks
  );
end $$;

-- Legacy RPCs remain callable during parallel operation.  Their progress
-- trigger must advance the current row in the same transaction; otherwise a
-- legacy-only client could leave the candidate stale.  DELETE deliberately
-- preserves the candidate row so a source removal cannot erase newer answers.
create function public.sync_fundamentals_current_candidate_from_legacy()
returns trigger language plpgsql security definer
set search_path = public, auth, extensions as $$
declare
  v_generation bigint;
  v_source jsonb;
  v_watermarks jsonb;
  v_snapshot jsonb;
  v_current_version text;
  v_event_count integer;
begin
  if tg_op = 'DELETE' then
    return old;
  end if;
  if to_regclass('public.fundamentals_unit_progress') is null then
    return new;
  end if;
  if tg_table_name = 'fundamentals_final_sessions' then
    if tg_op = 'UPDATE' and new.position < old.position then
      update public.fundamentals_final_sessions
         set position = old.position
       where user_id = new.user_id and session_id = new.session_id;
    end if;
  end if;
  if to_regclass('public.fundamentals_progress_current_candidate') is null then
    return new;
  end if;
  select generation into v_generation
    from public.learning_state where user_id = new.user_id;
  if not found then return new; end if;
  perform pg_advisory_xact_lock(hashtextextended(
    new.user_id::text || ':candidate:unit:' || new.unit_id, 207006
  ));
  v_source := public.fundamentals_current_candidate_shadow_source(new.user_id, new.unit_id);
  v_watermarks := coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb);
  select count(*) into v_event_count
    from public.learning_events
   where user_id = new.user_id and learning_context->>'unitId' = new.unit_id;
  v_source := jsonb_set(v_source, '{provenance,watermarks,events}', to_jsonb(v_event_count), true);
  v_watermarks := jsonb_set(v_watermarks, '{events}', to_jsonb(v_event_count), true);
  if v_source->'byVersion'->new.content_version->>'passedAt' is not null then
    v_source := jsonb_set(
      v_source,
      array['byVersion', new.content_version, 'passedAt'],
      to_jsonb(to_char((v_source->'byVersion'->new.content_version->>'passedAt')::timestamptz at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')),
      true
    );
  end if;
  select snapshot into v_snapshot
    from public.fundamentals_progress_current_candidate
   where user_id = new.user_id and unit_id = new.unit_id
   for update;
  if not found then
    v_snapshot := jsonb_build_object(
      'reached', coalesce(v_source->'reached', '[]'::jsonb),
      'answers', '{}'::jsonb,
      'legacy', jsonb_build_object('sourceSnapshot', v_source, 'finalSessions', '{}'::jsonb)
    );
    insert into public.fundamentals_progress_current_candidate(
      user_id, unit_id, generation, revision, snapshot, source_watermarks
    ) values (new.user_id, new.unit_id, v_generation, 1, v_snapshot, v_watermarks)
    on conflict (user_id, unit_id) do nothing;
  else
    v_snapshot := jsonb_set(v_snapshot, '{reached}',
      coalesce(v_source->'reached', '[]'::jsonb), true);
    v_snapshot := jsonb_set(v_snapshot, '{legacy,sourceSnapshot}', v_source, true);
    v_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
    update public.fundamentals_progress_current_candidate
       set generation = v_generation,
           revision = revision + 1,
           snapshot = v_snapshot,
           source_watermarks = v_watermarks,
           updated_at = clock_timestamp()
     where user_id = new.user_id and unit_id = new.unit_id;
  end if;
  -- The trigger can create the candidate row before the client asks for a
  -- lesson. Seed the published version that caused this write so a new member
  -- never receives an empty byVersion map.
  perform public.ensure_fundamentals_progress_current_candidate(
    new.user_id, new.unit_id, new.content_version, v_generation
  );
  select content_version into v_current_version
    from public.published_fundamentals_catalogs
   where unit_id = new.unit_id
   order by published_at desc, content_version desc
   limit 1;
  if v_current_version is not null and v_current_version <> new.content_version then
    perform public.ensure_fundamentals_progress_current_candidate(
      new.user_id, new.unit_id, v_current_version, v_generation
    );
  end if;
  return new;
end $$;

create trigger fundamentals_progress_current_candidate_legacy_sync
after insert or update on public.fundamentals_unit_progress
for each row execute function public.sync_fundamentals_current_candidate_from_legacy();

create trigger fundamentals_progress_current_candidate_final_sync
after insert or update on public.fundamentals_final_sessions
for each row execute function public.sync_fundamentals_current_candidate_from_legacy();

create function public.validate_fundamentals_current_candidate_patch(p_patch jsonb)
returns void language plpgsql immutable security definer set search_path = public, auth as $$
declare
  v_answer jsonb;
  v_item jsonb;
begin
  if p_patch is null or jsonb_typeof(p_patch) <> 'object'
    or exists (select 1 from jsonb_object_keys(p_patch) key where key not in ('reached', 'answer'))
    or not (p_patch ? 'reached' or p_patch ? 'answer') then
    raise exception 'invalid fundamentals current progress patch' using errcode = '22023';
  end if;
  if p_patch ? 'reached' then
    if jsonb_typeof(p_patch->'reached') <> 'array' or jsonb_array_length(p_patch->'reached') > 512 then
      raise exception 'invalid fundamentals reached patch' using errcode = '22023';
    end if;
    for v_item in select value from jsonb_array_elements(p_patch->'reached') loop
      if jsonb_typeof(v_item) <> 'string' or length(v_item #>> '{}') not between 1 and 240 then
        raise exception 'invalid fundamentals reached item' using errcode = '22023';
      end if;
    end loop;
  end if;
  if p_patch ? 'answer' then
    v_answer := p_patch->'answer';
    if jsonb_typeof(v_answer) <> 'object'
      or (select count(*) from jsonb_object_keys(v_answer)) <> 5
      or v_answer->>'questionId' is null
      or length(v_answer->>'questionId') not between 1 and 240
      or jsonb_typeof(v_answer->'selected') <> 'array'
      or jsonb_array_length(v_answer->'selected') > 32
      or jsonb_typeof(v_answer->'submitted') <> 'boolean'
      or jsonb_typeof(v_answer->'signature') <> 'string'
      or v_answer->>'signature' !~ '^v1-[0-9a-f]{16}$'
      or jsonb_typeof(v_answer->'expectedRevision') <> 'number'
      or (v_answer->>'expectedRevision')::bigint < 0 then
      raise exception 'invalid fundamentals answer patch' using errcode = '22023';
    end if;
    for v_item in select value from jsonb_array_elements(v_answer->'selected') loop
      if jsonb_typeof(v_item) <> 'string' or length(v_item #>> '{}') not between 1 and 80 then
        raise exception 'invalid fundamentals selected choice' using errcode = '22023';
      end if;
    end loop;
    if (select count(*) from jsonb_array_elements_text(v_answer->'selected'))
       <> (select count(distinct value) from jsonb_array_elements_text(v_answer->'selected')) then
      raise exception 'duplicate fundamentals selected choice' using errcode = '22023';
    end if;
    if (v_answer->>'submitted')::boolean and jsonb_array_length(v_answer->'selected') = 0 then
      raise exception 'submitted fundamentals answer is empty' using errcode = '22023';
    end if;
  end if;
end $$;

create function public.load_fundamentals_progress_current_candidate(p_expected_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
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
begin
  if not v_legacy_available then
    perform public.ensure_fundamentals_progress_current_candidate(
      v_user_id, seeds.unit_id, seeds.content_version, p_expected_generation
    )
    from (
      select distinct session.unit_id, session.content_version
        from public.fundamentals_final_sessions session
       where session.user_id = v_user_id
    ) seeds;
  end if;
  for v_row in select * from public.fundamentals_progress_current_candidate
    where user_id = v_user_id and generation = p_expected_generation order by unit_id loop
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

-- Retired clients still call the legacy snapshot contract.  Keep this adapter
-- private and source its result from the candidate row and retained sessions.
create function public.fundamentals_current_candidate_legacy_snapshot(
  p_unit_id text, p_content_version text, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_rows jsonb;
  v_row jsonb;
  v_source jsonb;
  v_snapshot jsonb;
begin
  perform public.ensure_fundamentals_progress_current_candidate(
    v_user_id, p_unit_id, p_content_version, p_expected_generation
  );
  v_rows := public.load_fundamentals_progress_current_candidate(p_expected_generation);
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

create function public.fundamentals_current_candidate_translate_revision(
  p_unit_id text, p_content_version text, p_expected_revision bigint, p_expected_generation bigint
) returns bigint language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_rows jsonb;
  v_row jsonb;
  v_outer bigint;
  v_source bigint;
begin
  v_rows := public.load_fundamentals_progress_current_candidate(p_expected_generation);
  select value into v_row from jsonb_array_elements(v_rows) item(value)
   where value->>'unitId' = p_unit_id limit 1;
  if v_row is null then raise exception 'candidate progress is unavailable' using errcode = 'PT409'; end if;
  v_outer := (v_row->>'revision')::bigint;
  v_source := coalesce((v_row->'snapshot'->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version->>'revision')::bigint, v_outer);
  if p_expected_revision is null or p_expected_revision <> v_outer and p_expected_revision <> v_source then
    raise exception 'stale fundamentals progress' using errcode = 'PT412';
  end if;
  -- Before retirement the legacy RPC still owns its own revision counter;
  -- after retirement the candidate row is the CAS source of truth.
  if to_regclass('public.fundamentals_unit_progress') is not null then
    return v_source;
  end if;
  return v_outer;
end $$;

-- Called only after the retirement transaction has removed the legacy source.
-- The old function names remain the compatibility boundary for open tabs and
-- queued requests; all writes are delegated to the candidate RPCs.
create function public.fundamentals_current_candidate_legacy_result(
  p_unit_id text, p_content_version text, p_expected_generation bigint, p_result jsonb
) returns jsonb language sql security definer set search_path = public, auth, extensions as $$
  select public.fundamentals_current_candidate_legacy_snapshot(
    p_unit_id, p_content_version, p_expected_generation
  ) || case when p_result ? 'checkpointResult'
    then jsonb_build_object('checkpointResult', p_result->'checkpointResult')
    else '{}'::jsonb end
$$;

create function public.fundamentals_current_candidate_legacy_session_result(
  p_session_id uuid, p_expected_generation bigint, p_result jsonb
) returns jsonb language sql security definer set search_path = public, auth, extensions as $$
  select public.fundamentals_current_candidate_legacy_result(
    session.unit_id, session.content_version, p_expected_generation, p_result
  )
  from public.fundamentals_final_sessions session
  where session.session_id = p_session_id
    and session.user_id = public.require_learning_user()
$$;

create function public.install_fundamentals_current_candidate_retired_rpc_wrappers()
returns void language plpgsql security definer set search_path = public, auth, extensions as $$
begin
  execute $sql$create or replace function public.load_fundamentals_snapshot(p_unit_id text,p_content_version text,p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth as $fn$ begin return public.fundamentals_current_candidate_legacy_snapshot(p_unit_id,p_content_version,p_expected_generation); end $fn$;$sql$;
  execute $sql$create or replace function public.resolve_fundamentals_final_draft(p_unit_id text,p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth as $fn$ begin return public.resolve_fundamentals_final_draft_current_candidate(p_unit_id,p_expected_generation); end $fn$;$sql$;
  execute $sql$create or replace function public.record_fundamentals_step(p_unit_id text,p_content_version text,p_kind text,p_step_id text,p_selected jsonb,p_expected_revision bigint,p_expected_generation bigint,p_receipt_id uuid,p_duration_ms integer default 0) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $fn$ declare v_result jsonb; begin v_result := public.record_fundamentals_step_current_candidate(p_unit_id,p_content_version,p_kind,p_step_id,p_selected,public.fundamentals_current_candidate_translate_revision(p_unit_id,p_content_version,p_expected_revision,p_expected_generation),p_expected_generation,p_receipt_id,p_duration_ms); return public.fundamentals_current_candidate_legacy_result(p_unit_id,p_content_version,p_expected_generation,v_result); end $fn$;$sql$;
  execute $sql$create or replace function public.start_fundamentals_final(p_session_id uuid,p_unit_id text,p_content_version text,p_expected_progress_revision bigint,p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $fn$ declare v_result jsonb; begin v_result := public.start_fundamentals_final_current_candidate(p_session_id,p_unit_id,p_content_version,public.fundamentals_current_candidate_translate_revision(p_unit_id,p_content_version,p_expected_progress_revision,p_expected_generation),p_expected_generation); return public.fundamentals_current_candidate_legacy_result(p_unit_id,p_content_version,p_expected_generation,v_result); end $fn$;$sql$;
  execute $sql$create or replace function public.save_fundamentals_final_response(p_session_id uuid,p_expected_revision bigint,p_position integer,p_question_ref jsonb,p_selected jsonb,p_expected_generation bigint,p_receipt_id uuid,p_duration_ms integer default 0,p_cursor_position integer default null) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $fn$ declare v_result jsonb; begin v_result := public.save_fundamentals_final_response_current_candidate(p_session_id,p_expected_revision,p_position,p_question_ref,p_selected,p_expected_generation,p_receipt_id,p_duration_ms,p_cursor_position); return public.fundamentals_current_candidate_legacy_session_result(p_session_id,p_expected_generation,v_result); end $fn$;$sql$;
  execute $sql$create or replace function public.finalize_fundamentals_final(p_session_id uuid,p_expected_revision bigint,p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $fn$ declare v_result jsonb; begin v_result := public.finalize_fundamentals_final_current_candidate(p_session_id,p_expected_revision,p_expected_generation); return public.fundamentals_current_candidate_legacy_session_result(p_session_id,p_expected_generation,v_result); end $fn$;$sql$;
  execute $sql$create or replace function public.load_fundamentals_progress_summaries(p_units jsonb,p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth as $fn$ begin return public.load_fundamentals_progress_current_candidate_summaries(p_units,p_expected_generation); end $fn$;$sql$;
  execute $sql$create or replace function public.import_fundamentals_unit(p_expected_generation bigint,p_manifest_id uuid,p_source_row_id text,p_payload jsonb) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $fn$ declare v_result jsonb; begin v_result := public.import_fundamentals_unit_current_candidate(p_expected_generation,p_manifest_id,p_source_row_id,p_payload); return public.fundamentals_current_candidate_legacy_result(p_payload->>'unitId',p_payload->>'contentVersion',p_expected_generation,v_result); end $fn$;$sql$;
  execute $sql$create or replace function public.reset_my_learning_data(p_expected_generation bigint) returns bigint language plpgsql security definer set search_path=public,auth,extensions as $fn$ declare v_user_id uuid:=public.require_learning_user(); v_generation bigint; begin if p_expected_generation is null or p_expected_generation < 0 then raise exception 'invalid learning generation' using errcode='22023'; end if; select generation into v_generation from public.learning_state where user_id=v_user_id for update; if not found then raise exception 'learning state is not initialized' using errcode='22023'; end if; if v_generation<>p_expected_generation then raise exception 'stale learning state' using errcode='PT409'; end if; if to_regclass('public.fundamentals_unit_progress') is not null then execute 'delete from public.fundamentals_unit_progress where user_id = $1' using v_user_id; end if; delete from public.fundamentals_progress_current_candidate where user_id=v_user_id; delete from public.fundamentals_progress_current_candidate_receipt where user_id=v_user_id; delete from public.fundamentals_final_sessions where user_id=v_user_id; delete from public.learning_events where user_id=v_user_id; delete from public.exam_sessions where user_id=v_user_id; delete from public.earned_certifications where user_id=v_user_id; delete from public.assessment_answers where user_id=v_user_id; delete from public.migration_manifests where user_id=v_user_id; delete from public.roadmap_profiles where user_id=v_user_id; update public.learning_state set generation=generation+1 where user_id=v_user_id returning generation into v_generation; return v_generation; end $fn$;$sql$;
  execute 'drop function if exists public.fundamentals_progress_shadow_source_snapshot(uuid,text) cascade';
  execute 'drop function if exists public.refresh_fundamentals_progress_shadow(uuid,text,bigint) cascade';
  execute 'drop function if exists public.sync_fundamentals_progress_shadow() cascade';
  execute 'drop function if exists public.clear_fundamentals_progress_shadow_on_reset() cascade';
  execute 'drop function if exists public.backfill_fundamentals_progress_shadow(uuid,text,bigint) cascade';
  execute 'drop function if exists public.backfill_fundamentals_progress_shadow_all() cascade';
  execute 'drop function if exists public.load_fundamentals_progress_shadow(bigint) cascade';
  execute 'drop function if exists public.audit_fundamentals_progress_shadow(uuid,text,bigint) cascade';
  execute 'drop function if exists public.audit_fundamentals_progress_shadow_all() cascade';
  execute 'drop table if exists public.fundamentals_progress_shadow_dirty cascade';
  execute 'drop table if exists public.fundamentals_progress_shadow cascade';
end $$;

create function public.save_fundamentals_progress_current_candidate(
  p_unit_id text, p_patch jsonb, p_expected_generation bigint, p_request_id uuid
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_legacy_available boolean := to_regclass('public.fundamentals_unit_progress') is not null;
  v_source jsonb;
  v_watermarks jsonb;
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_receipt public.fundamentals_progress_current_candidate_receipt%rowtype;
  v_snapshot jsonb;
  v_answers jsonb;
  v_old_answer jsonb;
  v_answer jsonb;
  v_result jsonb;
  v_hash bytea;
  v_answer_revision bigint;
  v_row_exists boolean;
  v_result_snapshot jsonb;
  v_content_version text;
  v_event_count integer;
begin
  if v_legacy_available then
    raise exception 'fundamentals current progress write requires legacy table cutover' using errcode = 'PT409';
  end if;
  if p_unit_id is null or length(p_unit_id) not between 1 and 120
    or p_expected_generation is null or p_expected_generation < 0 or p_request_id is null then
    raise exception 'invalid fundamentals current progress request' using errcode = '22023';
  end if;
  perform public.validate_fundamentals_current_candidate_patch(p_patch);
  v_hash := extensions.digest(jsonb_build_object(
    'unitId', p_unit_id, 'patch', p_patch, 'expectedGeneration', p_expected_generation
  )::text, 'sha256');
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text || ':candidate:request:' || p_request_id::text, 207006));
  select * into v_receipt from public.fundamentals_progress_current_candidate_receipt
    where user_id = v_user_id and request_id = p_request_id for update;
  if found then
    perform public.require_learning_generation(p_expected_generation);
    if v_legacy_available then
      v_source := public.fundamentals_current_candidate_shadow_source(v_user_id, p_unit_id);
      select count(*) into v_event_count
        from public.learning_events
       where user_id = v_user_id and learning_context->>'unitId' = p_unit_id;
      v_source := jsonb_set(v_source, '{provenance,watermarks,events}', to_jsonb(v_event_count), true);
      v_watermarks := coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb);
    else
      v_watermarks := v_receipt.result->'sourceWatermarks';
    end if;
    if v_legacy_available and v_receipt.result->'sourceWatermarks' is distinct from v_watermarks then
      raise exception 'legacy fundamentals progress changed; refresh current progress' using errcode = 'PT409';
    end if;
    if v_receipt.payload_hash is distinct from v_hash then
      raise exception 'fundamentals current request reused with different payload' using errcode = '23505';
    end if;
    return v_receipt.result;
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text || ':candidate:unit:' || p_unit_id, 207006));
  perform public.require_learning_generation(p_expected_generation);
  select * into v_row from public.fundamentals_progress_current_candidate
    where user_id = v_user_id and unit_id = p_unit_id for update;
  v_row_exists := found;
  if v_legacy_available then
    v_source := public.fundamentals_current_candidate_shadow_source(v_user_id, p_unit_id);
    select count(*) into v_event_count
      from public.learning_events
     where user_id = v_user_id and learning_context->>'unitId' = p_unit_id;
    v_source := jsonb_set(v_source, '{provenance,watermarks,events}', to_jsonb(v_event_count), true);
    v_watermarks := coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb);
  elsif not v_row_exists then
    select content_version into v_content_version from public.published_fundamentals_catalogs
      where unit_id = p_unit_id order by published_at desc limit 1;
    if v_content_version is null then
      raise exception 'candidate lesson catalog not found' using errcode = '22023';
    end if;
    select * into v_row from public.ensure_fundamentals_progress_current_candidate(
      v_user_id, p_unit_id, v_content_version, p_expected_generation
    );
    v_row_exists := true;
    v_source := coalesce(v_row.snapshot->'legacy'->'sourceSnapshot', '{}'::jsonb);
    v_watermarks := v_row.source_watermarks;
  else
    v_source := coalesce(v_row.snapshot->'legacy'->'sourceSnapshot', '{}'::jsonb);
    v_watermarks := v_row.source_watermarks;
  end if;
  if v_row_exists and v_row.generation <> p_expected_generation then
    raise exception 'stale fundamentals current progress generation' using errcode = 'PT409';
  end if;
  if v_legacy_available and v_row_exists and v_row.source_watermarks is distinct from v_watermarks then
    raise exception 'legacy fundamentals progress changed; refresh current progress' using errcode = 'PT409';
  end if;
  v_snapshot := coalesce(case when v_row_exists then v_row.snapshot end, jsonb_build_object(
    'reached', coalesce(v_source->'reached', '[]'::jsonb),
    'answers', '{}'::jsonb,
    'legacy', jsonb_build_object(
      'sourceSnapshot', v_source,
      'finalSessions', coalesce(v_source->'answers'->'final', '{}'::jsonb),
      'sourceWatermarks', v_watermarks
    )
  ));
  if p_patch ? 'reached' then
    v_snapshot := jsonb_set(v_snapshot, '{reached}', (
      select coalesce(jsonb_agg(value order by value), '[]'::jsonb) from (
        select distinct value from jsonb_array_elements_text(
          coalesce(v_snapshot->'reached', '[]'::jsonb) || p_patch->'reached'
        )
      ) reached
    ), true);
  end if;
  if p_patch ? 'answer' then
    v_answer := p_patch->'answer';
    v_answers := coalesce(v_snapshot->'answers', '{}'::jsonb);
    v_old_answer := v_answers->(v_answer->>'questionId');
    v_answer_revision := coalesce((v_old_answer->>'revision')::bigint, 0);
    if v_answer_revision <> (v_answer->>'expectedRevision')::bigint then
      raise exception 'stale fundamentals current answer' using errcode = 'PT412';
    end if;
    v_answers := jsonb_set(v_answers, array[v_answer->>'questionId'], jsonb_build_object(
      'selected', v_answer->'selected', 'submitted', v_answer->'submitted',
      'signature', v_answer->>'signature', 'revision', v_answer_revision + 1
    ), true);
    v_snapshot := jsonb_set(v_snapshot, '{answers}', v_answers, true);
  end if;
  v_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
  v_result_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}',
    public.fundamentals_current_candidate_final_sessions(v_user_id, p_unit_id), true);
  if jsonb_array_length(coalesce(v_snapshot->'reached', '[]'::jsonb)) > 512
    or (select count(*) from jsonb_object_keys(coalesce(v_snapshot->'answers', '{}'::jsonb))) > 512
    or octet_length(v_snapshot::text) > 262144 then
    raise exception 'fundamentals current progress is too large' using errcode = '22023';
  end if;
  v_result := jsonb_build_object(
    'unitId', p_unit_id, 'generation', p_expected_generation,
    'revision', case when v_row_exists then v_row.revision else 0 end + 1,
    'snapshot', v_result_snapshot, 'sourceWatermarks', v_watermarks
  );
  insert into public.fundamentals_progress_current_candidate(
    user_id, unit_id, generation, revision, snapshot, source_watermarks
  ) values (v_user_id, p_unit_id, p_expected_generation, case when v_row_exists then v_row.revision else 0 end + 1, v_snapshot, v_watermarks)
  on conflict (user_id, unit_id) do update set
    generation = excluded.generation, revision = excluded.revision,
    snapshot = excluded.snapshot, source_watermarks = excluded.source_watermarks,
    updated_at = clock_timestamp();
  insert into public.fundamentals_progress_current_candidate_receipt
    (user_id, request_id, payload_hash, generation, result)
  values (v_user_id, p_request_id, v_hash, p_expected_generation, v_result);
  return v_result;
end $$;

create function public.reset_fundamentals_progress_current_candidate() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.generation is distinct from new.generation then
    delete from public.fundamentals_progress_current_candidate where user_id = old.user_id;
    delete from public.fundamentals_progress_current_candidate_receipt where user_id = old.user_id;
  end if;
  return new;
end $$;
create trigger fundamentals_progress_current_candidate_reset
after update of generation on public.learning_state for each row
when (old.generation is distinct from new.generation)
execute function public.reset_fundamentals_progress_current_candidate();

-- After the legacy progress table is retired, final_sessions/events remain the
-- historical and grading source. This candidate finalizer updates only those
-- records plus the already-backfilled JSONB row; it does not recreate progress.
create function public.finalize_fundamentals_final_current_candidate(
  p_session_id uuid, p_expected_revision bigint, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_legacy_available boolean := to_regclass('public.fundamentals_unit_progress') is not null;
  v_session public.fundamentals_final_sessions%rowtype;
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_question jsonb;
  v_selected jsonb;
  v_correct jsonb;
  v_score integer := 0;
  v_position integer;
  v_received_at timestamptz := clock_timestamp();
  v_submission_hash bytea;
  v_snapshot jsonb;
  v_progress jsonb;
  v_session_json jsonb;
  v_result_snapshot jsonb;
  v_is_correct boolean;
  v_duration integer;
  v_attempt_number integer;
  v_prior_incorrect_count integer;
  v_unit_id text;
  v_event_count integer;
begin
  -- Candidate final operations all acquire the unit lock before touching the
  -- session row.  This is the lock order shared with final start and keeps a
  -- concurrent response/finalize from inverting the unit/session order.
  select unit_id into v_unit_id from public.fundamentals_final_sessions
   where user_id = v_user_id and session_id = p_session_id;
  if v_unit_id is null then raise exception 'final session not found' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(
    v_user_id::text || ':candidate:unit:' || v_unit_id, 207006));
  select * into v_session from public.fundamentals_final_sessions
    where user_id = v_user_id and session_id = p_session_id for update;
  if not found then raise exception 'final session not found' using errcode = '22023'; end if;
  if v_session.state = 'submitted' then
    select * into v_row from public.fundamentals_progress_current_candidate
      where user_id = v_user_id and unit_id = v_session.unit_id;
    if not found then
      select * into v_row from public.ensure_fundamentals_progress_current_candidate(
        v_user_id, v_session.unit_id, v_session.content_version, p_expected_generation
      );
    end if;
    v_result_snapshot := jsonb_set(v_row.snapshot, '{legacy,finalSessions}',
      public.fundamentals_current_candidate_final_sessions(v_user_id, v_session.unit_id), true);
    return jsonb_build_object('unitId', v_session.unit_id, 'generation', p_expected_generation,
      'revision', v_row.revision, 'snapshot', v_result_snapshot, 'sourceWatermarks', v_row.source_watermarks);
  end if;
  if v_session.revision is distinct from p_expected_revision then
    raise exception 'stale final session' using errcode = 'PT412';
  end if;
  if v_legacy_available then
    -- Keep grading and learning_events in the existing finalizer while the
    -- legacy tables are present.  The candidate only mirrors its result.
    perform public.finalize_fundamentals_final(
      p_session_id, p_expected_revision, p_expected_generation
    );
    select * into v_session from public.fundamentals_final_sessions
      where user_id = v_user_id and session_id = p_session_id;
    select * into v_row from public.fundamentals_progress_current_candidate
      where user_id = v_user_id and unit_id = v_session.unit_id for update;
    if not found then
      select * into v_row from public.ensure_fundamentals_progress_current_candidate(
        v_user_id, v_session.unit_id, v_session.content_version, p_expected_generation
      );
    end if;
    -- Final grading appends learning_events after the legacy progress trigger;
    -- keep the candidate watermark aligned with the committed source rows.
    select count(*) into v_event_count
      from public.learning_events
     where user_id = v_user_id and learning_context->>'unitId' = v_session.unit_id;
    v_row.snapshot := jsonb_set(
      v_row.snapshot,
      '{legacy,sourceSnapshot,provenance,watermarks,events}',
      to_jsonb(v_event_count),
      true
    );
    update public.fundamentals_progress_current_candidate
       set snapshot = v_row.snapshot,
           source_watermarks = jsonb_set(v_row.source_watermarks, '{events}', to_jsonb(v_event_count), true),
           updated_at = clock_timestamp()
     where user_id = v_user_id and unit_id = v_session.unit_id
     returning * into v_row;
    v_snapshot := jsonb_set(v_row.snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
    v_result_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}',
      public.fundamentals_current_candidate_final_sessions(v_user_id, v_session.unit_id), true);
    update public.fundamentals_progress_current_candidate
      set revision = v_row.revision + 1, snapshot = v_snapshot, updated_at = clock_timestamp()
      where user_id = v_user_id and unit_id = v_session.unit_id;
    return jsonb_build_object('unitId', v_session.unit_id, 'generation', p_expected_generation,
      'revision', v_row.revision + 1, 'snapshot', v_result_snapshot,
      'sourceWatermarks', v_row.source_watermarks);
  end if;
  for v_position in 0..jsonb_array_length(v_session.question_order)-1 loop
    v_question := v_session.question_order->v_position;
    v_selected := public.fundamentals_canonical_selection(
      v_question, coalesce(v_session.responses->(v_position::text)->'selected',
        v_session.responses->(v_question->>'questionId')->'selected', '[]'::jsonb));
    v_correct := public.fundamentals_canonical_selection(v_question, v_question->'correctChoiceIds');
    if public.fundamentals_import_is_correct(v_question, v_selected) then v_score := v_score + 1; end if;
  end loop;
  v_submission_hash := public.fundamentals_import_submission_hash(
    v_session.catalog_hash, v_session.responses, null, v_score, v_session.required_score);
  update public.fundamentals_final_sessions set
    state = 'submitted', score = v_score, passed = v_score >= v_session.required_score,
    submitted_at = v_received_at, submitted_received_at = v_received_at,
    submission_hash = v_submission_hash, revision = revision + 1
    where user_id = v_user_id and session_id = p_session_id
    returning * into v_session;
  for v_position in 0..jsonb_array_length(v_session.question_order)-1 loop
    v_question := v_session.question_order->v_position;
    v_selected := public.fundamentals_canonical_selection(
      v_question, coalesce(v_session.responses->(v_position::text)->'selected',
        v_session.responses->(v_question->>'questionId')->'selected', '[]'::jsonb));
    v_correct := public.fundamentals_canonical_selection(v_question, v_question->'correctChoiceIds');
    v_is_correct := public.fundamentals_import_is_correct(v_question, v_selected);
    v_duration := coalesce((v_session.responses->(v_position::text)->>'durationMs')::integer,
      (v_session.responses->(v_question->>'questionId')->>'durationMs')::integer, 0);
    select count(*)::integer + 1, count(*) filter (where not is_correct)::integer
      into v_attempt_number, v_prior_incorrect_count
      from public.learning_events where user_id = v_user_id
      and question_id = v_question->>'questionId'
      and question_revision = (v_question->>'revision')::integer;
    insert into public.learning_events(
      user_id, event_id, payload_hash, schema_version, certification_id, question_id,
      question_revision, source_version, category, mode, answered_at, selected, correct,
      is_correct, duration_ms, attempt_number, prior_incorrect_count, review_correct,
      reward, fundamentals_session_id, learning_context, selection_polarity, required_choices
    ) values (
      v_user_id, gen_random_uuid(), public.fundamentals_import_event_hash(jsonb_build_object(
        'sessionId', p_session_id, 'position', v_position, 'selected', v_selected,
        'durationMs', v_duration)), 1, 'fundamentals',
      v_question->>'questionId', (v_question->>'revision')::integer,
      v_question->>'sourceVersion', coalesce(v_question->>'category', 'fundamentals'), 'study', v_received_at,
      v_selected, v_correct, v_is_correct, v_duration, v_attempt_number,
      v_prior_incorrect_count, null, case when v_is_correct then 1 else 0 end,
      p_session_id, jsonb_build_object('kind','lesson-final','unitId',v_session.unit_id,
        'contentVersion',v_session.content_version,'sessionId',p_session_id,
        'position',v_position), v_question->>'selectionPolarity',
      (v_question->>'requiredChoices')::smallint);
  end loop;
  select * into v_row from public.fundamentals_progress_current_candidate
    where user_id = v_user_id and unit_id = v_session.unit_id for update;
  if not found then
    select * into v_row from public.ensure_fundamentals_progress_current_candidate(
      v_user_id, v_session.unit_id, v_session.content_version, p_expected_generation
    );
  end if;
  v_snapshot := jsonb_set(v_row.snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
  v_snapshot := jsonb_set(v_snapshot,
    array['legacy','sourceSnapshot','byVersion',v_session.content_version],
    jsonb_set(jsonb_set(jsonb_set(
      coalesce(v_snapshot->'legacy'->'sourceSnapshot'->'byVersion'->v_session.content_version, '{}'::jsonb),
      '{activeFinalSessionId}', 'null'::jsonb, true),
      '{resumeStage}', '"result"'::jsonb, true),
      '{resumeStepId}', 'null'::jsonb, true), true);
  if v_session.passed then
    v_snapshot := jsonb_set(v_snapshot,
      array['legacy','sourceSnapshot','byVersion',v_session.content_version,'passedFinalSessionId'],
      to_jsonb(v_session.session_id::text), true);
    v_snapshot := jsonb_set(v_snapshot,
      array['legacy','sourceSnapshot','byVersion',v_session.content_version,'passedAt'],
      to_jsonb(v_session.submitted_at), true);
  end if;
  if v_legacy_available then
    v_progress := v_snapshot->'legacy'->'sourceSnapshot'->'byVersion'->v_session.content_version;
    update public.fundamentals_unit_progress set
      completed_slide_ids = coalesce(v_progress->'completedSlideIds','[]'::jsonb),
      completed_checkpoint_ids = coalesce(v_progress->'completedCheckpointIds','[]'::jsonb),
      furthest_plan_position = (v_progress->>'furthestPlanPosition')::integer,
      resume_stage = v_progress->>'resumeStage', resume_step_id = v_progress->>'resumeStepId',
      active_final_session_id = nullif(v_progress->>'activeFinalSessionId','')::uuid,
      passed_final_session_id = nullif(v_progress->>'passedFinalSessionId','')::uuid,
      passed_at = nullif(v_progress->>'passedAt','')::timestamptz,
      revision = revision + 1, updated_at = clock_timestamp()
    where user_id = v_user_id and unit_id = v_session.unit_id
      and content_version = v_session.content_version;
  end if;
  update public.fundamentals_progress_current_candidate set
    revision = v_row.revision + 1, snapshot = v_snapshot, updated_at = clock_timestamp()
    where user_id = v_user_id and unit_id = v_session.unit_id;
  v_result_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}',
    public.fundamentals_current_candidate_final_sessions(v_user_id, v_session.unit_id), true);
  return jsonb_build_object('unitId', v_session.unit_id, 'generation', p_expected_generation,
    'revision', v_row.revision + 1, 'snapshot', v_result_snapshot, 'sourceWatermarks', v_row.source_watermarks);
end $$;

create function public.save_fundamentals_final_response_current_candidate(
  p_session_id uuid, p_expected_revision bigint, p_position integer, p_question_ref jsonb,
  p_selected jsonb, p_expected_generation bigint, p_receipt_id uuid,
  p_duration_ms integer, p_cursor_position integer
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_legacy_available boolean := to_regclass('public.fundamentals_unit_progress') is not null;
  v_session public.fundamentals_final_sessions%rowtype;
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_question jsonb;
  v_expected_ref jsonb;
  v_selected jsonb;
  v_receipt_hash bytea;
  v_snapshot jsonb;
  v_session_json jsonb;
  v_result_snapshot jsonb;
  v_replayed boolean := false;
  v_had_receipt boolean := false;
  v_effective_revision bigint;
  v_unit_id text;
begin
  -- Keep the candidate unit lock ahead of the session row lock.  The legacy
  -- RPC below may update the same session while the candidate snapshot is
  -- mirrored, so every candidate final path must use this order.
  if p_receipt_id is null or p_position is null or p_duration_ms not between 0 and 86400000 then
    raise exception 'invalid candidate final response receipt or duration' using errcode = '22023';
  end if;
  select unit_id into v_unit_id from public.fundamentals_final_sessions
   where user_id = v_user_id and session_id = p_session_id;
  if v_unit_id is null then raise exception 'final session not found' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(
    v_user_id::text || ':candidate:unit:' || v_unit_id, 207006));
  select * into v_session from public.fundamentals_final_sessions
    where user_id = v_user_id and session_id = p_session_id for update;
  if not found or v_session.state <> 'draft' then
    raise exception 'final session is not an active draft' using errcode = '22023';
  end if;
  if p_position not between 0 and jsonb_array_length(v_session.question_order) - 1 then
    raise exception 'invalid candidate final response position' using errcode = '22023';
  end if;
  v_question := v_session.question_order->p_position;
  v_expected_ref := jsonb_build_object('questionId',v_question->>'questionId',
    'revision',(v_question->>'revision')::integer,'sourceVersion',v_question->>'sourceVersion');
  if p_question_ref is distinct from v_expected_ref then
    raise exception 'candidate final response question does not match fixed order' using errcode = '22023';
  end if;
  v_had_receipt := v_session.last_response_receipt_id = p_receipt_id;
  v_effective_revision := p_expected_revision;
  if v_legacy_available and not v_had_receipt
     and v_session.revision is distinct from p_expected_revision then
    if v_session.responses ? p_position::text then
      raise exception 'stale candidate final answer' using errcode = 'PT412';
    end if;
    v_effective_revision := v_session.revision;
  end if;
  if v_legacy_available then
    perform public.save_fundamentals_final_response(
      p_session_id, v_effective_revision, p_position, p_question_ref, p_selected,
      p_expected_generation, p_receipt_id, p_duration_ms, p_cursor_position
    );
    -- The legacy RPC owns the session CAS and increments its revision.  Read
    -- the row again before applying the candidate snapshot; using the value
    -- selected before the legacy call would reject every first response as a
    -- false PT412 during the parallel-read period.
    select * into v_session from public.fundamentals_final_sessions
      where user_id = v_user_id and session_id = p_session_id for update;
    if not found or v_session.state <> 'draft' then
      raise exception 'final session changed while saving candidate response' using errcode = 'PT412';
    end if;
  end if;
  v_selected := public.fundamentals_canonical_selection(v_question, p_selected);
  v_receipt_hash := extensions.digest(jsonb_build_object(
    'sessionId',p_session_id,'position',p_position,'questionRef',v_expected_ref,
    'selected',v_selected,'durationMs',p_duration_ms,
    'cursorPosition',coalesce(p_cursor_position,p_position))::text,'sha256');
  if v_had_receipt then
    if v_session.last_response_receipt_hash is distinct from v_receipt_hash then
      raise exception 'candidate final response receipt reused with different payload' using errcode = '23505';
    end if;
    v_replayed := true;
  elsif not v_legacy_available and v_session.revision is distinct from p_expected_revision then
    raise exception 'stale candidate final session' using errcode = 'PT412';
  elsif not v_legacy_available then
    update public.fundamentals_final_sessions set
      responses = jsonb_set(responses, array[p_position::text], jsonb_build_object(
        'questionRef',v_expected_ref,'selected',v_selected,'selectedAt',clock_timestamp(),
        'durationMs',p_duration_ms)), position = coalesce(p_cursor_position,p_position),
      revision = revision + 1, last_response_receipt_id = p_receipt_id,
      last_response_receipt_hash = v_receipt_hash
      where user_id = v_user_id and session_id = p_session_id returning * into v_session;
  end if;
  select * into v_row from public.fundamentals_progress_current_candidate
    where user_id = v_user_id and unit_id = v_session.unit_id for update;
  if not found then
    select * into v_row from public.ensure_fundamentals_progress_current_candidate(
      v_user_id, v_session.unit_id, v_session.content_version, p_expected_generation
    );
  end if;
  if v_replayed then
    v_result_snapshot := jsonb_set(v_row.snapshot, '{legacy,finalSessions}',
      public.fundamentals_current_candidate_final_sessions(v_user_id, v_session.unit_id), true);
    return jsonb_build_object('unitId',v_session.unit_id,'generation',p_expected_generation,
      'revision',v_row.revision,'snapshot',v_result_snapshot,'sourceWatermarks',v_row.source_watermarks);
  end if;
  v_snapshot := jsonb_set(v_row.snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
  v_result_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}',
    public.fundamentals_current_candidate_final_sessions(v_user_id, v_session.unit_id), true);
  update public.fundamentals_progress_current_candidate set revision=v_row.revision+1,
    snapshot=v_snapshot,updated_at=clock_timestamp() where user_id=v_user_id and unit_id=v_session.unit_id;
  return jsonb_build_object('unitId',v_session.unit_id,'generation',p_expected_generation,
    'revision',v_row.revision+1,'snapshot',v_result_snapshot,'sourceWatermarks',v_row.source_watermarks);
end $$;

-- Candidate equivalents for the two pre-final lesson commands. They operate
-- only on the already-backfilled JSONB row, so they remain usable after the
-- legacy progress table is retired.
create function public.record_fundamentals_step_current_candidate(
  p_unit_id text, p_content_version text, p_kind text, p_step_id text,
  p_selected jsonb, p_expected_revision bigint, p_expected_generation bigint,
  p_receipt_id uuid, p_duration_ms integer default 0
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_entry jsonb;
  v_plan jsonb;
  v_progress jsonb;
  v_snapshot jsonb;
  v_version_progress jsonb;
  v_reached jsonb;
  v_slides jsonb;
  v_checkpoints jsonb;
  v_next jsonb;
  v_position integer;
  v_hash bytea;
  v_receipt public.fundamentals_progress_current_candidate_receipt%rowtype;
  v_result jsonb;
  v_legacy_result jsonb;
  v_legacy_revision bigint;
  v_legacy_available boolean := to_regclass('public.fundamentals_unit_progress') is not null;
  v_source jsonb;
  v_watermarks jsonb;
  v_result_snapshot jsonb;
  v_event_hash bytea;
  v_selected jsonb;
  v_correct jsonb;
  v_event_count integer;
  v_attempt_number integer;
  v_prior_incorrect_count integer;
begin
  if nullif(p_unit_id, '') is null or nullif(p_content_version, '') is null
     or p_kind not in ('slide', 'checkpoint') or nullif(p_step_id, '') is null
     or p_expected_revision is null or p_expected_revision < 0
     or p_expected_generation is null or p_expected_generation < 0
     or p_receipt_id is null or p_duration_ms not between 0 and 86400000
     or (p_kind = 'slide' and p_selected is not null) then
    raise exception 'invalid current candidate step' using errcode = '22023';
  end if;
  select catalog.plan into v_plan
    from public.published_fundamentals_catalogs catalog
   where catalog.unit_id = p_unit_id and catalog.content_version = p_content_version;
  if not found then raise exception 'candidate lesson catalog not found' using errcode = '22023'; end if;
  select entry.value, (entry.value->>'position')::integer into v_entry, v_position
    from jsonb_array_elements(v_plan) entry(value)
   where entry.value->>'kind' = p_kind and entry.value->>'id' = p_step_id
     and coalesce((entry.value->>'required')::boolean, false);
  if v_position is null then raise exception 'invalid current candidate step' using errcode = '22023'; end if;
  v_hash := extensions.digest(jsonb_build_object(
    'unitId',p_unit_id,'contentVersion',p_content_version,'kind',p_kind,
    'stepId',p_step_id,'selected',coalesce(p_selected,'null'::jsonb),
    'durationMs',p_duration_ms,'expectedRevision',p_expected_revision)::text,'sha256');
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text || ':candidate:request:' || p_receipt_id::text, 207006));
  select * into v_receipt from public.fundamentals_progress_current_candidate_receipt
   where user_id = v_user_id and request_id = p_receipt_id for update;
  if found then
    if v_receipt.payload_hash is distinct from v_hash then
      raise exception 'candidate step receipt reused with different payload' using errcode = '23505';
    end if;
    return v_receipt.result;
  end if;
  if not v_legacy_available then
    perform pg_advisory_xact_lock(hashtextextended(v_user_id::text || ':candidate:unit:' || p_unit_id, 207006));
    select * into v_row from public.fundamentals_progress_current_candidate
     where user_id = v_user_id and unit_id = p_unit_id and generation = p_expected_generation for update;
    if not found then
      select * into v_row from public.ensure_fundamentals_progress_current_candidate(
        v_user_id, p_unit_id, p_content_version, p_expected_generation
      );
    end if;
  end if;
  if v_legacy_available then
    select public.record_fundamentals_step(
      p_unit_id, p_content_version, p_kind, p_step_id, p_selected,
      public.fundamentals_current_candidate_translate_revision(
        p_unit_id, p_content_version, p_expected_revision, p_expected_generation
      ), p_expected_generation, p_receipt_id, p_duration_ms
    ) into v_legacy_result;
    v_legacy_revision := nullif(v_legacy_result->'progress'->>'revision', '')::bigint;
    -- The legacy after-trigger may have created or advanced the candidate
    -- row.  Never use the pre-trigger revision for the merge.
    select * into v_row from public.fundamentals_progress_current_candidate
     where user_id = v_user_id and unit_id = p_unit_id
       and generation = p_expected_generation for update;
    if not found then
      select * into v_row from public.ensure_fundamentals_progress_current_candidate(
        v_user_id, p_unit_id, p_content_version, p_expected_generation
      );
    end if;
    -- The legacy RPC inserts a checkpoint event after its progress trigger
    -- runs. Refresh the candidate watermark after that insert so the next
    -- load compares against the same event count as the backfill.
    select count(*) into v_event_count
      from public.learning_events
     where user_id = v_user_id and learning_context->>'unitId' = p_unit_id;
    v_row.snapshot := jsonb_set(
      v_row.snapshot,
      '{legacy,sourceSnapshot,provenance,watermarks,events}',
      to_jsonb(v_event_count),
      true
    );
    update public.fundamentals_progress_current_candidate
       set snapshot = v_row.snapshot,
           source_watermarks = jsonb_set(v_row.source_watermarks, '{events}', to_jsonb(v_event_count), true),
           updated_at = clock_timestamp()
     where user_id = v_user_id and unit_id = p_unit_id
     returning * into v_row;
  end if;
  if not v_legacy_available and v_row.revision is distinct from p_expected_revision then
    raise exception 'stale current candidate progress' using errcode = 'PT412';
  end if;
  v_snapshot := v_row.snapshot;
  v_progress := coalesce(v_snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version, '{}'::jsonb);
  if exists (
    select 1 from jsonb_array_elements(v_plan) prior(value)
    where coalesce((prior.value->>'required')::boolean, false)
      and (prior.value->>'position')::integer < v_position
      and (
        (prior.value->>'kind' = 'slide' and not (v_progress->'completedSlideIds' ? (prior.value->>'id')))
        or (prior.value->>'kind' = 'checkpoint' and not (v_progress->'completedCheckpointIds' ? (prior.value->>'id')))
      )
  ) then
    raise exception 'fundamentals step is not yet reachable' using errcode = '22023';
  end if;
  v_reached := coalesce(v_snapshot->'reached','[]'::jsonb) || jsonb_build_array(p_step_id);
  select coalesce(jsonb_agg(value order by value), '[]'::jsonb) into v_reached
    from (select distinct value from jsonb_array_elements_text(v_reached)) valueset(value);
  v_slides := coalesce(v_progress->'completedSlideIds','[]'::jsonb);
  v_checkpoints := coalesce(v_progress->'completedCheckpointIds','[]'::jsonb);
  if p_kind = 'slide' then v_slides := v_slides || jsonb_build_array(p_step_id); end if;
  if p_kind = 'checkpoint' then v_checkpoints := v_checkpoints || jsonb_build_array(p_step_id); end if;
  select coalesce(jsonb_agg(value order by value), '[]'::jsonb) into v_slides
    from (select distinct value from jsonb_array_elements_text(v_slides)) valueset(value);
  select coalesce(jsonb_agg(value order by value), '[]'::jsonb) into v_checkpoints
    from (select distinct value from jsonb_array_elements_text(v_checkpoints)) valueset(value);
  select entry.value into v_next from jsonb_array_elements(v_plan) entry(value)
   where coalesce((entry.value->>'required')::boolean,false)
     and ((entry.value->>'kind'='slide' and not (v_slides ? (entry.value->>'id')))
       or (entry.value->>'kind'='checkpoint' and not (v_checkpoints ? (entry.value->>'id')))
       or (entry.value->>'kind'='final'))
   order by (entry.value->>'position')::integer limit 1;
  v_progress := jsonb_set(jsonb_set(jsonb_set(jsonb_set(v_progress,
    '{reached}', v_slides || v_checkpoints, true), '{completedSlideIds}', v_slides, true),
    '{completedCheckpointIds}', v_checkpoints, true), '{furthestPlanPosition}',
    to_jsonb(greatest(coalesce((v_progress->>'furthestPlanPosition')::integer,0),v_position)), true);
  -- 旧shadowにないnullable項目をここで補い、読取側を別形式へ緩めない。
  v_progress := jsonb_set(jsonb_set(jsonb_set(jsonb_set(v_progress,
    '{revision}', to_jsonb(coalesce(v_legacy_revision, v_row.revision + 1)), true),
    '{activeFinalSessionId}', coalesce(v_progress->'activeFinalSessionId','null'::jsonb), true),
    '{passedFinalSessionId}', coalesce(v_progress->'passedFinalSessionId','null'::jsonb), true),
    '{passedAt}', coalesce(v_progress->'passedAt','null'::jsonb), true);
  v_progress := jsonb_set(jsonb_set(v_progress, '{resumeStage}', to_jsonb(coalesce(v_next->>'kind','final')), true),
    '{resumeStepId}', coalesce(to_jsonb(v_next->>'id'),'null'::jsonb), true);
  v_snapshot := jsonb_set(v_snapshot, '{reached}', v_reached, true);
  if p_kind = 'checkpoint' then
    v_snapshot := jsonb_set(
      v_snapshot,
      '{answers}',
      jsonb_set(
        coalesce(v_snapshot->'answers', '{}'::jsonb),
        '{checkpoints}',
        jsonb_set(
          coalesce(v_snapshot->'answers'->'checkpoints', '{}'::jsonb),
          array[v_entry->'question'->>'questionId'],
          coalesce(p_selected, 'null'::jsonb),
          true
        ),
        true
      ),
      true
    );
  end if;
  v_snapshot := jsonb_set(v_snapshot, array['legacy','sourceSnapshot','byVersion',p_content_version], v_progress, true);
  v_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
  v_result_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}',
    public.fundamentals_current_candidate_final_sessions(v_user_id, p_unit_id), true);
  v_result := jsonb_build_object('unitId',p_unit_id,'generation',p_expected_generation,
    'revision',v_row.revision+1,'snapshot',v_result_snapshot,'sourceWatermarks',v_row.source_watermarks);
  if v_legacy_result ? 'checkpointResult' then
    v_result := v_result || jsonb_build_object('checkpointResult', v_legacy_result->'checkpointResult');
  end if;
  update public.fundamentals_progress_current_candidate set revision=v_row.revision+1,
    snapshot=v_snapshot,updated_at=clock_timestamp() where user_id=v_user_id and unit_id=p_unit_id;
  if p_kind = 'checkpoint' and not v_legacy_available then
    v_selected := public.fundamentals_canonical_selection(v_entry->'question', p_selected);
    v_correct := public.fundamentals_canonical_selection(v_entry->'question', v_entry->'question'->'correctChoiceIds');
    select count(*)::integer + 1,
      count(*) filter (where not is_correct)::integer
      into v_attempt_number, v_prior_incorrect_count
      from public.learning_events
      where user_id = v_user_id
        and question_id = v_entry->'question'->>'questionId'
        and question_revision = (v_entry->'question'->>'revision')::integer;
    v_event_hash := public.fundamentals_import_event_hash(jsonb_build_object(
      'kind','lesson-checkpoint','unitId',p_unit_id,'contentVersion',p_content_version,
      'stepId',p_step_id,'receiptId',p_receipt_id,'selected',v_selected,'durationMs',p_duration_ms));
    insert into public.learning_events(
      user_id,event_id,payload_hash,schema_version,certification_id,question_id,question_revision,
      source_version,category,mode,answered_at,selected,correct,is_correct,duration_ms,
      attempt_number,prior_incorrect_count,reward,learning_context,selection_polarity,required_choices
    ) values (
      v_user_id,p_receipt_id,v_event_hash,1,'fundamentals',v_entry->'question'->>'questionId',
      (v_entry->'question'->>'revision')::integer,v_entry->'question'->>'sourceVersion',
      v_entry->'question'->>'category','study',clock_timestamp(),v_selected,v_correct,
      public.fundamentals_import_is_correct(v_entry->'question',v_selected),p_duration_ms,
      v_attempt_number,v_prior_incorrect_count,
      case when public.fundamentals_import_is_correct(v_entry->'question',v_selected) then 1 else 0 end,
      jsonb_build_object('kind','lesson-checkpoint','unitId',p_unit_id,'contentVersion',p_content_version,
        'stepId',p_step_id,'receiptId',p_receipt_id),v_entry->'question'->>'selectionPolarity',
      (v_entry->'question'->>'requiredChoices')::smallint
    ) on conflict (user_id,event_id) do nothing;
    v_result := v_result || jsonb_build_object('checkpointResult', jsonb_build_object(
      'isCorrect', public.fundamentals_import_is_correct(v_entry->'question', v_selected),
      'explanationRef', 'checkpoint:' || (v_entry->'question'->>'questionId')
    ));
  end if;
  insert into public.fundamentals_progress_current_candidate_receipt(user_id,request_id,payload_hash,generation,result)
  values(v_user_id,p_receipt_id,v_hash,p_expected_generation,v_result);
  return v_result;
end $$;

create function public.start_fundamentals_final_current_candidate(
  p_session_id uuid, p_unit_id text, p_content_version text,
  p_expected_progress_revision bigint, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_catalog public.published_fundamentals_catalogs%rowtype;
  v_session public.fundamentals_final_sessions%rowtype;
  v_snapshot jsonb;
  v_progress jsonb;
  v_session_json jsonb;
  v_hash bytea;
  v_result_snapshot jsonb;
begin
  if p_session_id is null or nullif(p_unit_id,'') is null or nullif(p_content_version,'') is null
     or p_expected_progress_revision is null or p_expected_progress_revision < 0 then
    raise exception 'invalid current candidate final start' using errcode = '22023';
  end if;
  select * into v_catalog from public.published_fundamentals_catalogs
   where unit_id=p_unit_id and content_version=p_content_version;
  if not found then raise exception 'candidate lesson catalog not found' using errcode = '22023'; end if;
  -- Start takes the same unit lock before invoking the legacy RPC.  The
  -- legacy path can lock the progress/session rows, so acquiring this first
  -- prevents start from becoming the opposite side of a final-operation race.
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text || ':candidate:unit:' || p_unit_id,207006));
  if to_regclass('public.fundamentals_unit_progress') is not null then
    -- Keep the legacy progress/session RPC as the source of truth while the
    -- candidate row is shadow-written in the same transaction.
    perform public.start_fundamentals_final(
      p_session_id, p_unit_id, p_content_version,
      public.fundamentals_current_candidate_translate_revision(
        p_unit_id, p_content_version, p_expected_progress_revision, p_expected_generation
      ), p_expected_generation
    );
  end if;
  select * into v_row from public.fundamentals_progress_current_candidate
   where user_id=v_user_id and unit_id=p_unit_id and generation=p_expected_generation for update;
  if not found then
    select * into v_row from public.ensure_fundamentals_progress_current_candidate(
      v_user_id, p_unit_id, p_content_version, p_expected_generation
    );
  end if;
  if v_row.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version->>'passedAt' is not null then
    v_row.snapshot := jsonb_set(
      v_row.snapshot,
      array['legacy', 'sourceSnapshot', 'byVersion', p_content_version, 'passedAt'],
      to_jsonb(to_char((v_row.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version->>'passedAt')::timestamptz at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')),
      true
    );
  end if;
  if to_regclass('public.fundamentals_unit_progress') is null then
    select * into v_session from public.fundamentals_final_sessions
     where user_id=v_user_id and session_id=p_session_id for update;
    if found then
      if v_session.unit_id is distinct from p_unit_id
         or v_session.content_version is distinct from p_content_version
         or v_session.state is distinct from 'draft' then
        raise exception 'candidate final session id collision' using errcode = '23505';
      end if;
      v_result_snapshot := jsonb_set(v_row.snapshot, '{legacy,finalSessions}',
        public.fundamentals_current_candidate_final_sessions(v_user_id, p_unit_id), true);
      return jsonb_build_object('unitId',p_unit_id,'generation',p_expected_generation,
        'revision',v_row.revision,'snapshot',v_result_snapshot,'sourceWatermarks',v_row.source_watermarks);
    end if;
  end if;
  if to_regclass('public.fundamentals_unit_progress') is null
     and v_row.revision is distinct from p_expected_progress_revision then
    raise exception 'stale current candidate progress' using errcode = 'PT412';
  end if;
  if to_regclass('public.fundamentals_unit_progress') is null and exists (
    select 1
      from jsonb_array_elements(v_catalog.plan) entry(value)
     where coalesce((entry.value->>'required')::boolean, false)
       and (
         (entry.value->>'kind' = 'slide' and not coalesce(
           v_row.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version->'completedSlideIds',
           '[]'::jsonb
         ) ? (entry.value->>'id'))
         or (entry.value->>'kind' = 'checkpoint' and not coalesce(
           v_row.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version->'completedCheckpointIds',
           '[]'::jsonb
         ) ? (entry.value->>'id'))
       )
  ) then
    raise exception 'fundamentals required steps are incomplete' using errcode = '22023';
  end if;
  select * into v_session from public.fundamentals_final_sessions where user_id=v_user_id and session_id=p_session_id for update;
  if found then
    if v_session.unit_id is distinct from p_unit_id or v_session.content_version is distinct from p_content_version then
      raise exception 'candidate final session id collision' using errcode = '23505';
    end if;
  else
    v_hash := extensions.digest(jsonb_build_object('unitId',p_unit_id,'contentVersion',p_content_version,
      'catalogHash',encode(v_catalog.content_hash,'hex'))::text,'sha256');
    insert into public.fundamentals_final_sessions(user_id,session_id,unit_id,content_version,catalog_hash,start_hash,question_order,required_score)
    values(v_user_id,p_session_id,p_unit_id,p_content_version,v_catalog.content_hash,v_hash,v_catalog.final_questions,
      ceil(jsonb_array_length(v_catalog.final_questions)*0.8)::integer) returning * into v_session;
  end if;
  v_snapshot := v_row.snapshot;
  v_progress := jsonb_set(jsonb_set(jsonb_set(coalesce(v_snapshot->'legacy'->'sourceSnapshot'->'byVersion'->p_content_version,'{}'::jsonb),
    '{resumeStage}','"final"'::jsonb,true),'{resumeStepId}','null'::jsonb,true),'{activeFinalSessionId}',to_jsonb(p_session_id::text),true);
  v_snapshot := jsonb_set(v_snapshot,array['legacy','sourceSnapshot','byVersion',p_content_version],v_progress,true);
  v_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}', '{}'::jsonb, true);
  v_result_snapshot := jsonb_set(v_snapshot, '{legacy,finalSessions}',
    public.fundamentals_current_candidate_final_sessions(v_user_id, p_unit_id), true);
  update public.fundamentals_progress_current_candidate set revision=v_row.revision+1,snapshot=v_snapshot,updated_at=clock_timestamp()
   where user_id=v_user_id and unit_id=p_unit_id;
  return jsonb_build_object('unitId',p_unit_id,'generation',p_expected_generation,'revision',v_row.revision+1,
    'snapshot',v_result_snapshot,'sourceWatermarks',v_row.source_watermarks);
end $$;

create function public.load_fundamentals_progress_current_candidate_summaries(
  p_units jsonb, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
begin
  if jsonb_typeof(p_units) <> 'array' then
    raise exception 'invalid current candidate summary references' using errcode = '22023';
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
    'unitId', requested.value->>'unitId', 'contentVersion', requested.value->>'contentVersion',
    'completedSlides', coalesce(jsonb_array_length(source_progress->'completedSlideIds'),0),
    'totalSlides', (select count(*) from jsonb_array_elements(catalog.plan) plan(value) where plan.value->>'kind'='slide'),
    'completedCheckpoints', coalesce(jsonb_array_length(source_progress->'completedCheckpointIds'),0),
    'totalCheckpoints', (select count(*) from jsonb_array_elements(catalog.plan) plan(value) where plan.value->>'kind'='checkpoint'),
    'activeFinalSessionId', source_progress->>'activeFinalSessionId',
    'passedAt', coalesce(
      passed.passed_at,
      latest.latest->>'passedAt',
      case when coalesce((latest.latest->>'passed')::boolean, false)
        then latest.latest->>'submittedAt' else null end
    ), 'latestScore', (latest.latest->>'score')::integer,
    'requiredScore', (latest.latest->>'requiredScore')::integer
  ) order by requested.ordinality) from jsonb_array_elements(p_units) with ordinality requested(value,ordinality)
  left join public.fundamentals_progress_current_candidate row on row.user_id=v_user_id
    and row.unit_id=requested.value->>'unitId' and row.generation=p_expected_generation
  left join public.published_fundamentals_catalogs catalog on catalog.unit_id=requested.value->>'unitId'
    and catalog.content_version=requested.value->>'contentVersion'
  left join lateral (select coalesce(
      row.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->(requested.value->>'contentVersion'),
      public.fundamentals_current_candidate_shadow_source(
        v_user_id, requested.value->>'unitId'
      )->'byVersion'->(requested.value->>'contentVersion')
    ) source_progress) source on true
  left join lateral (select latest from (select value latest from jsonb_each(coalesce(row.snapshot->'legacy'->'finalSessions','{}'::jsonb)) item
    where item.value->>'contentVersion'=requested.value->>'contentVersion' and item.value->>'state'='submitted'
    union all
    select jsonb_build_object('submittedAt', session.submitted_at, 'score', session.score,
      'requiredScore', session.required_score, 'state', session.state, 'passed', session.passed,
      'passedAt', case when session.passed then session.submitted_at else null end,
      'contentVersion', session.content_version) latest
      from public.fundamentals_final_sessions session
     where session.user_id=v_user_id and session.unit_id=requested.value->>'unitId'
       and session.content_version=requested.value->>'contentVersion' and session.state='submitted'
    ) candidates order by latest->>'submittedAt' desc nulls last limit 1) latest on true
  left join lateral (select coalesce(
      row.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->(requested.value->>'contentVersion')->>'passedAt',
      (select to_char(session.submitted_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') from public.fundamentals_final_sessions session
        where session.user_id=v_user_id and session.unit_id=requested.value->>'unitId'
          and session.content_version=requested.value->>'contentVersion'
          and session.state='submitted' and session.passed
        order by session.submitted_at desc nulls last, session.session_id desc limit 1)
    ) passed_at) passed on true
   where catalog.unit_id is not null), '[]'::jsonb);
end $$;

-- Resolve a draft without joining the retired progress table. The session is
-- the historical/answer source; candidate progress is only an optional
-- position/revision companion and missing rows remain an explicit state.
create function public.resolve_fundamentals_final_draft_current_candidate(
  p_unit_id text, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_candidates jsonb := '[]'::jsonb;
  v_count integer := 0;
  v_inconsistent integer := 0;
  v_session record;
  v_candidate public.fundamentals_progress_current_candidate%rowtype;
  v_has_candidate boolean;
  v_progress_state text;
  v_progress_revision bigint;
begin
  if nullif(p_unit_id, '') is null or length(p_unit_id) > 120 then
    raise exception 'invalid fundamentals unit' using errcode = '22023';
  end if;
  for v_session in
    select session_id, unit_id, content_version, encode(catalog_hash,'hex') catalog_hash,
           question_order, responses, position, revision, started_at
      from public.fundamentals_final_sessions
     where user_id = v_user_id and unit_id = p_unit_id and state = 'draft'
     order by started_at, session_id
     for update
  loop
    v_count := v_count + 1;
    select * into v_candidate from public.fundamentals_progress_current_candidate
     where user_id = v_user_id and unit_id = p_unit_id and generation = p_expected_generation;
    v_has_candidate := found;
    v_progress_state := 'missing';
    v_progress_revision := null;
    if v_has_candidate
       and v_candidate.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->v_session.content_version->>'activeFinalSessionId'
           is not distinct from v_session.session_id::text then
      v_progress_state := 'active';
      v_progress_revision := v_candidate.revision;
    else
      v_inconsistent := v_inconsistent + 1;
    end if;
    v_candidates := v_candidates || jsonb_build_array(jsonb_build_object(
      'sessionId', v_session.session_id, 'unitId', v_session.unit_id,
      'contentVersion', v_session.content_version, 'catalogHash', v_session.catalog_hash,
      'questionOrder', v_session.question_order, 'responses', v_session.responses,
      'position', v_session.position, 'revision', v_session.revision,
      'progressRevision', v_progress_revision,
      'progressState', v_progress_state
    ));
  end loop;
  return jsonb_build_object(
    'status', case when v_inconsistent > 0 then 'inconsistent'
                   when v_count = 0 then 'none'
                   when v_count = 1 then 'ready' else 'conflict' end,
    'unitId', p_unit_id, 'candidates', v_candidates
  );
end $$;
create function public.load_fundamentals_history_summaries_current_candidate(
  p_current_units jsonb, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_units jsonb;
begin
  if jsonb_typeof(p_current_units) <> 'array' then
    raise exception 'invalid current candidate history references' using errcode = '22023';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('unitId',row.unit_id,'contentVersion',version.key)), '[]'::jsonb) into v_units
    from public.fundamentals_progress_current_candidate row,
    lateral jsonb_object_keys(coalesce(row.snapshot->'legacy'->'sourceSnapshot'->'byVersion','{}'::jsonb)) version(key)
   where row.user_id=v_user_id and row.generation=p_expected_generation
     and not exists (select 1 from jsonb_array_elements(p_current_units) current_unit(value)
       where current_unit.value->>'unitId'=row.unit_id and current_unit.value->>'contentVersion'=version.key);
  return public.load_fundamentals_progress_current_candidate_summaries(v_units,p_expected_generation);
end $$;

create function public.load_fundamentals_checkpoint_selection_current_candidate(
  p_unit_id text, p_content_version text, p_question_id text,
  p_question_revision integer, p_source_version text, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_selected jsonb;
begin
  if nullif(p_unit_id, '') is null or nullif(p_content_version, '') is null
     or nullif(p_question_id, '') is null or p_question_revision is null
     or nullif(p_source_version, '') is null then
    raise exception 'invalid current candidate checkpoint selection' using errcode = '22023';
  end if;
  if not exists (
    select 1
      from public.published_fundamentals_catalogs catalog,
           jsonb_array_elements(catalog.plan) entry(value)
     where catalog.unit_id = p_unit_id
       and catalog.content_version = p_content_version
       and entry.value->>'kind' = 'checkpoint'
       and entry.value->'question'->>'questionId' = p_question_id
       and (entry.value->'question'->>'revision')::integer = p_question_revision
       and entry.value->'question'->>'sourceVersion' = p_source_version
  ) then
    raise exception 'current candidate checkpoint question does not match catalog' using errcode = '22023';
  end if;
  select coalesce(
    row.snapshot->'answers'->'checkpoints'->p_question_id,
    (
      select event.selected
        from public.learning_events event
       where event.user_id = v_user_id
         and event.certification_id = 'fundamentals'
         and event.question_id = p_question_id
         and event.question_revision = p_question_revision
         and event.source_version = p_source_version
       order by event.answered_at desc, event.event_id desc
       limit 1
    )
  ) into v_selected
    from public.fundamentals_progress_current_candidate row
   where row.user_id = v_user_id and row.unit_id = p_unit_id
     and row.generation = p_expected_generation;
  if v_selected is null or v_selected = 'null'::jsonb then return null; end if;
  if jsonb_typeof(v_selected) <> 'array' then
    raise exception 'invalid current candidate checkpoint selection' using errcode = '22023';
  end if;
  return v_selected;
end $$;

revoke all on function public.fundamentals_current_candidate_final_sessions(uuid,text,text), public.ensure_fundamentals_progress_current_candidate(uuid,text,text,bigint), public.ensure_fundamentals_progress_current_candidate_for_current_user(text,text,bigint), public.resolve_fundamentals_final_draft_current_candidate(text,bigint), public.validate_fundamentals_current_candidate_patch(jsonb), public.reset_fundamentals_progress_current_candidate(), public.fundamentals_current_candidate_legacy_snapshot(text,text,bigint), public.fundamentals_current_candidate_legacy_result(text,text,bigint,jsonb), public.fundamentals_current_candidate_legacy_session_result(uuid,bigint,jsonb), public.fundamentals_current_candidate_translate_revision(text,text,bigint,bigint), public.install_fundamentals_current_candidate_retired_rpc_wrappers() from public, anon, authenticated, service_role;
revoke all on function public.fundamentals_current_candidate_shadow_source(uuid,text), public.fundamentals_current_candidate_shadow_snapshot(uuid,text,bigint) from public, anon, authenticated, service_role;
revoke all on function public.load_fundamentals_progress_current_candidate(bigint), public.save_fundamentals_progress_current_candidate(text,jsonb,bigint,uuid), public.save_fundamentals_final_response_current_candidate(uuid,bigint,integer,jsonb,jsonb,bigint,uuid,integer,integer), public.finalize_fundamentals_final_current_candidate(uuid,bigint,bigint) from public, anon, service_role;
revoke all on function public.record_fundamentals_step_current_candidate(text,text,text,text,jsonb,bigint,bigint,uuid,integer), public.start_fundamentals_final_current_candidate(uuid,text,text,bigint,bigint) from public, anon, service_role;
grant execute on function public.load_fundamentals_progress_current_candidate(bigint), public.save_fundamentals_progress_current_candidate(text,jsonb,bigint,uuid), public.save_fundamentals_final_response_current_candidate(uuid,bigint,integer,jsonb,jsonb,bigint,uuid,integer,integer), public.finalize_fundamentals_final_current_candidate(uuid,bigint,bigint) to authenticated;

-- The candidate adapter is defined last so installations that already ran the
-- initial draft receive the non-DDL implementation on the next migration
-- apply. It deliberately writes only candidate/session/event rows.
create or replace function public.fundamentals_import_candidate_payload(
  p_user_id uuid, p_expected_generation bigint, p_manifest_id uuid,
  p_source_row_id text, p_payload jsonb, p_payload_hash bytea
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_unit_id text := nullif(p_payload->>'unitId','');
  v_version text := nullif(p_payload->>'contentVersion','');
  v_catalog public.published_fundamentals_catalogs%rowtype;
  v_item jsonb; v_question jsonb; v_response jsonb; v_selected jsonb; v_correct jsonb;
  v_event_id uuid; v_event_hash bytea; v_answered_at timestamptz; v_duration integer;
  v_session_id uuid; v_started_at timestamptz; v_submitted_at timestamptz;
  v_session public.fundamentals_final_sessions%rowtype;
  v_responses jsonb; v_position integer; v_score integer; v_required integer;
  v_start_hash bytea; v_submission_hash bytea; v_progress jsonb; v_source jsonb;
  v_snapshot jsonb; v_revision bigint; v_passed_session uuid; v_passed_at timestamptz;
  v_existing public.fundamentals_progress_current_candidate%rowtype;
  v_existing_source jsonb; v_existing_version_progress jsonb; v_active jsonb;
  v_current_version text;
begin
  if p_user_id is distinct from public.require_learning_user() then
    raise exception 'candidate import target does not belong to caller' using errcode = '42501';
  end if;
  if p_user_id is null or p_expected_generation is null or p_expected_generation < 0
     or p_manifest_id is null or octet_length(p_payload_hash) <> 32
     or jsonb_typeof(p_payload) <> 'object' or v_unit_id is null or v_version is null
     or p_source_row_id is distinct from v_unit_id || ':' || v_version
     or jsonb_typeof(p_payload->'completedSlideIds') <> 'array'
     or jsonb_typeof(p_payload->'completedCheckpointIds') <> 'array'
     or jsonb_typeof(p_payload->'checkpointReceipts') <> 'array'
     or jsonb_typeof(p_payload->'submittedFinals') <> 'array' then
    raise exception 'invalid candidate fundamentals import payload' using errcode='22023';
  end if;
  perform public.require_learning_generation(p_expected_generation);
  if to_regclass('public.fundamentals_unit_progress') is not null then
    raise exception 'candidate adapter cannot be used with legacy progress' using errcode='PT409';
  end if;
  v_catalog := public.require_fundamentals_catalog(v_unit_id,v_version);
  select * into v_existing from public.fundamentals_progress_current_candidate
   where user_id = p_user_id and unit_id = v_unit_id for update;
  v_existing_source := coalesce(v_existing.snapshot->'legacy'->'sourceSnapshot', '{}'::jsonb);
  -- Preserve the established receipt contract. The caller holds the unit
  -- advisory lock, so the insert is atomic with all event/session writes.
  for v_item in select value from jsonb_array_elements(p_payload->'checkpointReceipts') loop
    select plan.value->'question' into v_question from jsonb_array_elements(v_catalog.plan) plan(value)
      where plan.value->>'kind'='checkpoint' and plan.value->>'id'=v_item->>'stepId';
    if v_question is null or not public.fundamentals_import_question_matches(v_question,v_item->'questionRef') then
      raise exception 'checkpoint receipt does not match catalog' using errcode='22023';
    end if;
    v_event_id := (v_item->>'receiptId')::uuid; v_selected := public.fundamentals_canonical_selection(v_question,v_item->'selected');
    v_correct := public.fundamentals_canonical_selection(v_question,v_question->'correctChoiceIds');
    v_answered_at := (v_item->>'answeredAt')::timestamptz; v_duration := (v_item->>'durationMs')::integer;
    if not isfinite(v_answered_at) or v_duration not between 0 and 86400000
       or jsonb_array_length(v_selected) <> (v_question->>'requiredChoices')::integer then
      raise exception 'invalid checkpoint receipt' using errcode='22023';
    end if;
    v_event_hash := public.fundamentals_import_event_hash(jsonb_build_object('kind','lesson-checkpoint','unitId',v_unit_id,
      'contentVersion',v_version,'stepId',v_item->>'stepId','receiptId',v_event_id,'selected',v_selected,
      'answeredAt',v_answered_at,'durationMs',v_duration));
    insert into public.learning_events(user_id,event_id,payload_hash,schema_version,certification_id,question_id,
      question_revision,source_version,category,mode,answered_at,selected,correct,is_correct,duration_ms,
      attempt_number,prior_incorrect_count,reward,learning_context,selection_polarity,required_choices)
    values(p_user_id,v_event_id,v_event_hash,1,'fundamentals',v_question->>'questionId',(v_question->>'revision')::integer,
      v_question->>'sourceVersion',v_question->>'category','study',v_answered_at,v_selected,v_correct,public.fundamentals_import_is_correct(v_question, v_selected),
      v_duration,1,0,case when public.fundamentals_import_is_correct(v_question, v_selected) then 1 else 0 end,
      jsonb_build_object(
        'kind','lesson-checkpoint','unitId',v_unit_id,'contentVersion',v_version,
        'catalogHash',encode(v_catalog.content_hash,'hex'),
        'stepId',v_item->>'stepId',
        'questionRef',jsonb_build_object(
          'questionId',v_question->>'questionId','revision',(v_question->>'revision')::integer,
          'sourceVersion',v_question->>'sourceVersion'
        )
      ),
      v_question->>'selectionPolarity',(v_question->>'requiredChoices')::smallint)
    on conflict(user_id,event_id) do nothing;
    if (select payload_hash from public.learning_events where user_id=p_user_id and event_id=v_event_id) is distinct from v_event_hash then
      raise exception 'checkpoint receipt UUID collision' using errcode='23505';
    end if;
  end loop;
  for v_item in select value from jsonb_array_elements(p_payload->'submittedFinals') loop
    v_session_id := (v_item->>'sessionId')::uuid; v_started_at := (v_item->>'startedAt')::timestamptz; v_submitted_at := (v_item->>'submittedAt')::timestamptz;
    if v_session_id is null or not isfinite(v_started_at) or not isfinite(v_submitted_at) or v_submitted_at < v_started_at
       or jsonb_array_length(v_item->'questionOrder') <> jsonb_array_length(v_catalog.final_questions)
       or jsonb_array_length(v_item->'eventIds') <> jsonb_array_length(v_catalog.final_questions) then
      raise exception 'invalid candidate submitted final' using errcode='22023';
    end if;
    v_responses := '{}'::jsonb; v_score := 0;
    for v_position in 0..jsonb_array_length(v_catalog.final_questions)-1 loop
      v_question := v_catalog.final_questions->v_position;
      if (v_item->'questionOrder'->v_position->>'position')::integer is distinct from v_position
         or not public.fundamentals_import_question_matches(v_question,(v_item->'questionOrder'->v_position)-'position') then
        raise exception 'candidate final question order does not match catalog' using errcode='22023';
      end if;
      v_response := case when v_item->'responses' ? v_position::text
        then public.fundamentals_import_response(v_question,v_item->'responses'->v_position::text)
        else jsonb_build_object('questionRef',jsonb_build_object('questionId',v_question->>'questionId','revision',(v_question->>'revision')::integer,'sourceVersion',v_question->>'sourceVersion'),'selected','[]'::jsonb,'selectedAt',v_submitted_at,'durationMs',0) end;
      v_selected := v_response->'selected'; v_correct := public.fundamentals_canonical_selection(v_question,v_question->'correctChoiceIds');
      if public.fundamentals_import_is_correct(v_question, v_selected) then v_score := v_score+1; end if;
      v_responses := jsonb_set(v_responses,array[v_position::text],v_response,true);
    end loop;
    v_required := ceil(jsonb_array_length(v_catalog.final_questions)*0.8)::integer;
    v_start_hash := extensions.digest(jsonb_build_object('unitId',v_unit_id,'contentVersion',v_version,'catalogHash',encode(v_catalog.content_hash,'hex'))::text,'sha256');
    v_submission_hash := public.fundamentals_import_submission_hash(v_catalog.content_hash,v_responses,v_item->'eventIds',v_score,v_required);
    insert into public.fundamentals_final_sessions(user_id,session_id,unit_id,content_version,catalog_hash,start_hash,question_order,responses,position,state,score,required_score,passed,started_at,submitted_at,submitted_received_at,submission_hash,revision)
    values(p_user_id,v_session_id,v_unit_id,v_version,v_catalog.content_hash,v_start_hash,v_catalog.final_questions,v_responses,jsonb_array_length(v_catalog.final_questions)-1,'submitted',v_score,v_required,v_score>=v_required,v_started_at,v_submitted_at,clock_timestamp(),v_submission_hash,1)
    on conflict(user_id,session_id) do nothing;
    if exists(select 1 from public.fundamentals_final_sessions where user_id=p_user_id and session_id=v_session_id and (submission_hash is distinct from v_submission_hash or state is distinct from 'submitted')) then
      raise exception 'submitted final session UUID collision' using errcode='23505';
    end if;
    for v_position in 0..jsonb_array_length(v_catalog.final_questions)-1 loop
      v_question := v_catalog.final_questions->v_position; v_response := v_responses->v_position::text; v_event_id := (v_item->'eventIds'->>v_position)::uuid; v_selected := v_response->'selected'; v_correct := public.fundamentals_canonical_selection(v_question,v_question->'correctChoiceIds');
      v_event_hash := public.fundamentals_import_event_hash(jsonb_build_object('kind','lesson-final','sessionId',v_session_id,'position',v_position,'selected',v_selected,'durationMs',(v_response->>'durationMs')::integer,'answeredAt',(v_response->>'selectedAt')::timestamptz));
      insert into public.learning_events(user_id,event_id,payload_hash,schema_version,certification_id,question_id,question_revision,source_version,category,mode,answered_at,selected,correct,is_correct,duration_ms,attempt_number,prior_incorrect_count,reward,fundamentals_session_id,learning_context,selection_polarity,required_choices)
      values(p_user_id,v_event_id,v_event_hash,1,'fundamentals',v_question->>'questionId',(v_question->>'revision')::integer,v_question->>'sourceVersion',v_question->>'category','study',(v_response->>'selectedAt')::timestamptz,v_selected,v_correct,public.fundamentals_import_is_correct(v_question, v_selected),(v_response->>'durationMs')::integer,1,0,case when public.fundamentals_import_is_correct(v_question, v_selected) then 1 else 0 end,v_session_id,jsonb_build_object(
        'kind','lesson-final','unitId',v_unit_id,'contentVersion',v_version,
        'catalogHash',encode(v_catalog.content_hash,'hex'),'sessionId',v_session_id,
        'position',v_position,'questionRef',jsonb_build_object(
          'questionId',v_question->>'questionId','revision',(v_question->>'revision')::integer,
          'sourceVersion',v_question->>'sourceVersion'
        )
      ),v_question->>'selectionPolarity',(v_question->>'requiredChoices')::smallint)
      on conflict(user_id,event_id) do nothing;
      if (select payload_hash from public.learning_events where user_id=p_user_id and event_id=v_event_id) is distinct from v_event_hash then raise exception 'submitted final event UUID collision' using errcode='23505'; end if;
    end loop;
  end loop;
  v_active := p_payload->'activeFinal';
  if v_active is not null and v_active <> 'null'::jsonb then
    v_session_id := (v_active->>'sessionId')::uuid;
    if v_session_id is null
       or jsonb_typeof(v_active->'startedAt') <> 'string'
       or jsonb_typeof(v_active->'questionOrder') <> 'array'
       or jsonb_typeof(v_active->'responses') <> 'object'
       or (v_active->>'position')::integer not between 0 and jsonb_array_length(v_catalog.final_questions)-1 then
      raise exception 'invalid imported active final' using errcode='22023';
    end if;
    for v_position in 0..jsonb_array_length(v_catalog.final_questions)-1 loop
      if (v_active->'questionOrder'->v_position->>'position')::integer is distinct from v_position
         or not public.fundamentals_import_question_matches(
           v_catalog.final_questions->v_position,
           (v_active->'questionOrder'->v_position)-'position') then
        raise exception 'active final question order does not match catalog' using errcode='22023';
      end if;
    end loop;
    v_responses := '{}'::jsonb;
    for v_position, v_response in
      select key::integer, value from jsonb_each(v_active->'responses') order by key::integer loop
      if v_position not between 0 and jsonb_array_length(v_catalog.final_questions)-1 then
        raise exception 'active final response position is invalid' using errcode='22023';
      end if;
      v_responses := jsonb_set(v_responses, array[v_position::text],
        public.fundamentals_import_response(v_catalog.final_questions->v_position, v_response), true);
    end loop;
    v_started_at := (v_active->>'startedAt')::timestamptz;
    if not isfinite(v_started_at) then raise exception 'active final start time is invalid' using errcode='22023'; end if;
    v_start_hash := extensions.digest(jsonb_build_object(
      'unitId',v_unit_id,'contentVersion',v_version,
      'catalogHash',encode(v_catalog.content_hash,'hex'))::text,'sha256');
    if v_existing.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->v_version->>'activeFinalSessionId'
       is not null and v_existing.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->v_version->>'activeFinalSessionId'
       is distinct from v_session_id::text then
      raise exception 'member and guest active finals conflict' using errcode='PT412';
    end if;
    insert into public.fundamentals_final_sessions(
      user_id,session_id,unit_id,content_version,catalog_hash,start_hash,question_order,
      responses,position,required_score,started_at)
    values(p_user_id,v_session_id,v_unit_id,v_version,v_catalog.content_hash,v_start_hash,
      v_catalog.final_questions,v_responses,(v_active->>'position')::integer,
      ceil(jsonb_array_length(v_catalog.final_questions)*0.8)::integer,v_started_at)
    on conflict(user_id,session_id) do nothing;
    select * into v_session from public.fundamentals_final_sessions
     where user_id=p_user_id and session_id=v_session_id for update;
    if v_session.state <> 'draft' or v_session.question_order is distinct from v_catalog.final_questions
       or v_session.responses is distinct from v_responses
       or v_session.position is distinct from (v_active->>'position')::integer then
      raise exception 'active final session UUID collision' using errcode='23505';
    end if;
  end if;
  select session_id, submitted_at into v_passed_session, v_passed_at
    from public.fundamentals_final_sessions
   where user_id = p_user_id and unit_id = v_unit_id and content_version = v_version
     and state = 'submitted' and passed
   order by submitted_at desc nulls last, session_id desc limit 1;
  v_existing_version_progress := coalesce(v_existing_source->'byVersion'->v_version, '{}'::jsonb);
  v_progress := v_existing_version_progress || jsonb_build_object(
    'completedSlideIds',(
      select coalesce(jsonb_agg(value order by value),'[]'::jsonb) from (
        select value from jsonb_array_elements_text(coalesce(v_existing_version_progress->'completedSlideIds','[]'::jsonb))
        union
        select value from jsonb_array_elements_text(p_payload->'completedSlideIds')
      ) merged
    ),
    'completedCheckpointIds',(
      select coalesce(jsonb_agg(value order by value),'[]'::jsonb) from (
        select value from jsonb_array_elements_text(coalesce(v_existing_version_progress->'completedCheckpointIds','[]'::jsonb))
        union
        select value from jsonb_array_elements_text(p_payload->'completedCheckpointIds')
      ) merged
    ),
    'furthestPlanPosition',greatest(coalesce((v_existing_version_progress->>'furthestPlanPosition')::integer,0),(p_payload->>'furthestPlanPosition')::integer),
    'resumeStage',case
      when v_active is not null and v_active <> 'null'::jsonb then 'final'
      when coalesce((v_existing_version_progress->>'furthestPlanPosition')::integer,0) > (p_payload->>'furthestPlanPosition')::integer
        then coalesce(v_existing_version_progress->>'resumeStage',p_payload->>'resumeStage')
      else p_payload->>'resumeStage' end,
    'resumeStepId',case
      when v_active is not null and v_active <> 'null'::jsonb then null
      when coalesce((v_existing_version_progress->>'furthestPlanPosition')::integer,0) > (p_payload->>'furthestPlanPosition')::integer
        then coalesce(v_existing_version_progress->'resumeStepId','null'::jsonb)
      else p_payload->'resumeStepId' end,
    'activeFinalSessionId',case when v_active is not null and v_active <> 'null'::jsonb then to_jsonb(v_session_id::text) else coalesce(v_existing_version_progress->'activeFinalSessionId','null'::jsonb) end,
    'passedFinalSessionId',case when v_passed_session is not null then to_jsonb(v_passed_session::text) else coalesce(v_existing_version_progress->'passedFinalSessionId','null'::jsonb) end,
    'passedAt',case when v_passed_at is not null then to_jsonb(to_char(v_passed_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')) else coalesce(v_existing_version_progress->'passedAt','null'::jsonb) end,
    'revision',coalesce((v_existing_version_progress->>'revision')::integer,0)+1,
    'status',case when p_payload->>'resumeStage'='result' or v_existing_version_progress->>'status'='completed' then 'completed' else 'active' end
  );
  v_source := v_existing_source || jsonb_build_object(
    'reached',coalesce(v_existing_source->'reached','[]'::jsonb) || p_payload->'completedSlideIds' || p_payload->'completedCheckpointIds',
    'byVersion',coalesce(v_existing_source->'byVersion','{}'::jsonb) || jsonb_build_object(v_version,v_progress),
    'answers',coalesce(v_existing_source->'answers',jsonb_build_object()) || jsonb_build_object('final',public.fundamentals_current_candidate_final_sessions(p_user_id,v_unit_id)),
    'stage',v_progress->>'resumeStage','status',v_progress->>'status',
    'sourceVersions',coalesce(v_existing_source->'sourceVersions','[]'::jsonb) || jsonb_build_array(v_version)
  );
  select revision into v_revision from public.fundamentals_progress_current_candidate where user_id=p_user_id and unit_id=v_unit_id for update;
  v_revision := coalesce(v_revision,-1)+1;
  v_snapshot := jsonb_build_object('reached',v_source->'reached','answers',coalesce(v_existing.snapshot->'answers','{}'::jsonb),'legacy',jsonb_build_object('sourceSnapshot',v_source,'finalSessions',public.fundamentals_current_candidate_final_sessions(p_user_id,v_unit_id)));
  insert into public.fundamentals_progress_current_candidate(user_id,unit_id,generation,revision,snapshot,source_watermarks) values(p_user_id,v_unit_id,p_expected_generation,v_revision,v_snapshot,'{}'::jsonb)
  on conflict(user_id,unit_id) do update set generation=excluded.generation,revision=greatest(public.fundamentals_progress_current_candidate.revision,excluded.revision),snapshot=excluded.snapshot,updated_at=clock_timestamp();
  insert into public.migration_items(user_id,manifest_id,source_row_id,import_kind,payload_hash,outcome) values(p_user_id,p_manifest_id,p_source_row_id,'fundamentals-unit',p_payload_hash,'accepted');
  -- An archived guest import may target an older catalog version.  Seed the
  -- currently published version as an empty candidate entry as part of the
  -- same transaction so the first current-lesson load can decode the row.
  select content_version into v_current_version
    from public.published_fundamentals_catalogs
   where unit_id = v_unit_id
   order by published_at desc, content_version desc
   limit 1;
  if v_current_version is not null and v_current_version <> v_version then
    perform public.ensure_fundamentals_progress_current_candidate(
      p_user_id, v_unit_id, v_current_version, p_expected_generation
    );
  end if;
  return jsonb_build_object('unitId',v_unit_id,'contentVersion',v_version,'progress',v_progress,'sessions',coalesce((select jsonb_agg(value) from jsonb_each(public.fundamentals_current_candidate_final_sessions(p_user_id,v_unit_id))), '[]'::jsonb));
end $$;

revoke all on function public.fundamentals_import_candidate_payload(uuid,bigint,uuid,text,jsonb,bytea) from public, anon, authenticated, service_role;

create or replace function public.import_fundamentals_unit_current_candidate(
  p_expected_generation bigint, p_manifest_id uuid, p_source_row_id text, p_payload jsonb
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_unit_id text := nullif(p_payload->>'unitId','');
  v_version text := nullif(p_payload->>'contentVersion','');
  v_hash bytea := extensions.digest(p_payload::text,'sha256');
  v_result jsonb;
begin
  if p_expected_generation is null or p_expected_generation < 0 or p_manifest_id is null or p_source_row_id is null or jsonb_typeof(p_payload)<>'object' or v_unit_id is null or v_version is null then
    raise exception 'invalid candidate fundamentals import request' using errcode='22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(
    v_user_id::text || ':candidate:guest-import:' || v_unit_id || ':' || v_version, 207006));
  if public.fundamentals_import_receipt_matches(v_user_id,p_manifest_id,p_source_row_id,v_hash) then
    return jsonb_build_object('unitId',v_unit_id,'contentVersion',v_version,'progress',(select snapshot->'legacy'->'sourceSnapshot'->'byVersion'->v_version from public.fundamentals_progress_current_candidate where user_id=v_user_id and unit_id=v_unit_id),'sessions',coalesce((select jsonb_agg(value) from jsonb_each(public.fundamentals_current_candidate_final_sessions(v_user_id,v_unit_id,v_version))), '[]'::jsonb));
  end if;
  if to_regclass('public.fundamentals_unit_progress') is not null then
    return public.import_fundamentals_unit(p_expected_generation,p_manifest_id,p_source_row_id,p_payload);
  end if;
  v_result := public.fundamentals_import_candidate_payload(v_user_id,p_expected_generation,p_manifest_id,p_source_row_id,p_payload,v_hash);
  return jsonb_set(v_result, '{sessions}', coalesce((select jsonb_agg(value) from jsonb_each(public.fundamentals_current_candidate_final_sessions(v_user_id,v_unit_id,v_version))), '[]'::jsonb), true);
end $$;
grant execute on function public.record_fundamentals_step_current_candidate(text,text,text,text,jsonb,bigint,bigint,uuid,integer), public.start_fundamentals_final_current_candidate(uuid,text,text,bigint,bigint) to authenticated;
grant execute on function public.load_fundamentals_progress_current_candidate_summaries(jsonb,bigint), public.load_fundamentals_history_summaries_current_candidate(jsonb,bigint) to authenticated;
grant execute on function public.resolve_fundamentals_final_draft_current_candidate(text,bigint) to authenticated;
grant execute on function public.ensure_fundamentals_progress_current_candidate_for_current_user(text,text,bigint), public.load_fundamentals_checkpoint_selection_current_candidate(text,text,text,integer,text,bigint) to authenticated;
grant execute on function public.import_fundamentals_unit_current_candidate(bigint,uuid,text,jsonb) to authenticated;
create or replace function public.fundamentals_import_is_correct(
  p_question jsonb, p_selected jsonb
) returns boolean language sql immutable security definer set search_path = public, auth as $$
  select public.fundamentals_canonical_selection(p_question, p_selected)
    = public.fundamentals_canonical_selection(p_question, p_question->'correctChoiceIds');
$$;

create or replace function public.fundamentals_import_submission_hash(
  p_catalog_hash bytea, p_responses jsonb, p_event_ids jsonb,
  p_score integer, p_required_score integer
) returns bytea language sql immutable security definer set search_path = public, auth, extensions as $$
  select extensions.digest((case when p_event_ids is null then jsonb_build_object(
    'catalogHash', encode(p_catalog_hash, 'hex'), 'responses', p_responses,
    'score', p_score, 'requiredScore', p_required_score
  ) else jsonb_build_object(
    'catalogHash', encode(p_catalog_hash, 'hex'), 'responses', p_responses,
    'eventIds', p_event_ids, 'score', p_score, 'requiredScore', p_required_score
  ) end)::text, 'sha256');
$$;

create or replace function public.fundamentals_import_event_hash(p_event jsonb)
returns bytea language sql immutable security definer set search_path = public, auth, extensions as $$
  select extensions.digest(p_event::text, 'sha256');
$$;

create or replace function public.fundamentals_import_receipt_matches(
  p_user_id uuid, p_manifest_id uuid, p_source_row_id text, p_payload_hash bytea
) returns boolean language plpgsql security definer set search_path = public, auth as $$
declare
  v_item public.migration_items%rowtype;
begin
  select * into v_item from public.migration_items
   where user_id = p_user_id and manifest_id = p_manifest_id and source_row_id = p_source_row_id
   for update;
  if not found then return false; end if;
  if v_item.outcome is distinct from 'accepted'
     or v_item.import_kind is distinct from 'fundamentals-unit'
     or v_item.payload_hash is distinct from p_payload_hash then
    raise exception 'fundamentals migration row was reused' using errcode = '23505';
  end if;
  return true;
end $$;

revoke all on function public.fundamentals_import_is_correct(jsonb,jsonb),
  public.fundamentals_import_submission_hash(bytea,jsonb,jsonb,integer,integer),
  public.fundamentals_import_event_hash(jsonb),
  public.fundamentals_import_receipt_matches(uuid,uuid,text,bytea)
  from public, anon, authenticated, service_role;

create or replace function public.import_fundamentals_unit(
  p_expected_generation bigint,
  p_manifest_id uuid,
  p_source_row_id text,
  p_payload jsonb
) returns jsonb
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_manifest_status text;
  v_manifest_source text;
  v_existing_item public.migration_items%rowtype;
  v_payload_hash bytea;
  v_catalog public.published_fundamentals_catalogs%rowtype;
  v_progress public.fundamentals_unit_progress%rowtype;
  v_unit_id text;
  v_content_version text;
  v_source_slides jsonb;
  v_source_checkpoints jsonb;
  v_slides jsonb;
  v_checkpoints jsonb;
  v_receipt jsonb;
  v_checkpoint jsonb;
  v_selected jsonb;
  v_correct jsonb;
  v_event_hash bytea;
  v_event_id uuid;
  v_answered_at timestamptz;
  v_duration integer;
  v_attempt_number integer;
  v_prior_incorrect_count integer;
  v_active jsonb;
  v_submitted jsonb;
  v_session public.fundamentals_final_sessions%rowtype;
  v_session_id uuid;
  v_question jsonb;
  v_response jsonb;
  v_responses jsonb;
  v_position integer;
  v_score integer;
  v_event_ids jsonb;
  v_started_at timestamptz;
  v_submitted_at timestamptz;
  v_start_hash bytea;
  v_submission_hash bytea;
  v_context jsonb;
  v_imported_passed_session uuid;
  v_imported_passed_at timestamptz;
  v_source_furthest integer;
  v_plan_count integer;
  v_source_stage text;
  v_source_step_id text;
  v_next jsonb;
begin
  if jsonb_typeof(p_payload) <> 'object'
    or nullif(p_source_row_id, '') is null
    or length(p_source_row_id) > 200
    or (select count(*) from jsonb_object_keys(p_payload)) <> 10
    or exists (
      select 1 from jsonb_object_keys(p_payload) key
      where key not in (
        'unitId', 'contentVersion', 'completedSlideIds', 'completedCheckpointIds',
        'furthestPlanPosition', 'resumeStage', 'resumeStepId', 'checkpointReceipts',
        'activeFinal', 'submittedFinals'
      )
    ) then
    raise exception 'invalid fundamentals import payload' using errcode = '22023';
  end if;

  v_unit_id := nullif(p_payload->>'unitId', '');
  v_content_version := nullif(p_payload->>'contentVersion', '');
  if v_unit_id is null or v_content_version is null
    or p_source_row_id is distinct from v_unit_id || ':' || v_content_version
    or jsonb_typeof(p_payload->'completedSlideIds') <> 'array'
    or jsonb_typeof(p_payload->'completedCheckpointIds') <> 'array'
    or jsonb_typeof(p_payload->'checkpointReceipts') <> 'array'
    or jsonb_typeof(p_payload->'submittedFinals') <> 'array'
    or jsonb_typeof(p_payload->'furthestPlanPosition') <> 'number'
    or coalesce(p_payload->>'furthestPlanPosition', '') !~ '^(0|[1-9][0-9]*)$'
    or jsonb_typeof(p_payload->'resumeStage') is distinct from 'string'
    or nullif(p_payload->>'resumeStage', '') not in ('slide', 'checkpoint', 'final', 'result') then
    raise exception 'invalid fundamentals import payload' using errcode = '22023';
  end if;
  if jsonb_typeof(p_payload->'resumeStepId') not in ('null', 'string')
    or length(p_payload->>'furthestPlanPosition') > 9 then
    raise exception 'invalid fundamentals import payload' using errcode = '22023';
  end if;

  v_payload_hash := extensions.digest(p_payload::text, 'sha256');
  select status, source_name into v_manifest_status, v_manifest_source
    from public.migration_manifests
    where user_id = v_user_id and manifest_id = p_manifest_id
    for update;
  if v_manifest_source is distinct from 'fundamentals-progress-local-storage' then
    raise exception 'invalid migration manifest item' using errcode = '22023';
  end if;

  select * into v_existing_item
    from public.migration_items
    where user_id = v_user_id and manifest_id = p_manifest_id and source_row_id = p_source_row_id
    for update;
  if v_manifest_status = 'completed' then
    if not found then
      raise exception 'completed migration is missing its fundamentals item' using errcode = '22023';
    end if;
    perform public.fundamentals_import_receipt_matches(
      v_user_id, p_manifest_id, p_source_row_id, v_payload_hash
    );
    return public.fundamentals_progress_snapshot(v_user_id, v_unit_id, v_content_version);
  elsif v_manifest_status is distinct from 'started' then
    raise exception 'invalid migration manifest item' using errcode = '22023';
  elsif found then
    perform public.fundamentals_import_receipt_matches(
      v_user_id, p_manifest_id, p_source_row_id, v_payload_hash
    );
    return public.fundamentals_progress_snapshot(v_user_id, v_unit_id, v_content_version);
  end if;

  v_catalog := public.require_fundamentals_catalog(v_unit_id, v_content_version);
  v_source_slides := p_payload->'completedSlideIds';
  v_source_checkpoints := p_payload->'completedCheckpointIds';
  v_source_furthest := (p_payload->>'furthestPlanPosition')::integer;
  v_plan_count := jsonb_array_length(v_catalog.plan);
  v_source_stage := p_payload->>'resumeStage';
  v_source_step_id := p_payload->>'resumeStepId';
  if v_source_furthest > v_plan_count
    or (jsonb_typeof(p_payload->'resumeStepId') = 'string' and nullif(v_source_step_id, '') is null)
    or exists (select 1 from jsonb_array_elements(v_source_slides) item(value)
      where jsonb_typeof(item.value) <> 'string' or nullif(item.value #>> '{}', '') is null)
    or exists (select 1 from jsonb_array_elements(v_source_checkpoints) item(value)
      where jsonb_typeof(item.value) <> 'string' or nullif(item.value #>> '{}', '') is null)
    or exists (select id from jsonb_array_elements_text(v_source_slides) item(id) group by id having count(*) > 1)
    or exists (select id from jsonb_array_elements_text(v_source_checkpoints) item(id) group by id having count(*) > 1) then
    raise exception 'invalid imported fundamentals completion' using errcode = '22023';
  end if;
  if exists (select 1 from jsonb_array_elements(v_catalog.plan) plan(value)
      where (plan.value->>'position')::integer <= v_source_furthest
        and plan.value->>'kind' = 'slide' and not (v_source_slides ? (plan.value->>'id')))
    or exists (select 1 from jsonb_array_elements_text(v_source_slides) item(id)
      where not exists (select 1 from jsonb_array_elements(v_catalog.plan) plan(value)
        where (plan.value->>'position')::integer <= v_source_furthest
          and plan.value->>'kind' = 'slide' and plan.value->>'id' = item.id))
    or exists (select 1 from jsonb_array_elements(v_catalog.plan) plan(value)
      where (plan.value->>'position')::integer <= v_source_furthest
        and plan.value->>'kind' = 'checkpoint' and not (v_source_checkpoints ? (plan.value->>'id')))
    or exists (select 1 from jsonb_array_elements_text(v_source_checkpoints) item(id)
      where not exists (select 1 from jsonb_array_elements(v_catalog.plan) plan(value)
        where (plan.value->>'position')::integer <= v_source_furthest
          and plan.value->>'kind' = 'checkpoint' and plan.value->>'id' = item.id)) then
    raise exception 'imported fundamentals completion is not a contiguous catalog prefix' using errcode = '22023';
  end if;
  if v_source_furthest < v_plan_count then
    select value into v_next from jsonb_array_elements(v_catalog.plan) plan(value)
      where (plan.value->>'position')::integer = v_source_furthest + 1;
    if v_source_stage is distinct from v_next->>'kind' or v_source_step_id is distinct from v_next->>'id' then
      raise exception 'imported fundamentals resume does not match completion' using errcode = '22023';
    end if;
  elsif v_source_step_id is not null
    or (p_payload->'activeFinal') is not null and p_payload->'activeFinal' <> 'null'::jsonb and v_source_stage <> 'final'
    or jsonb_array_length(p_payload->'submittedFinals') > 0 and v_source_stage not in ('final', 'result')
    or ((p_payload->'activeFinal') is null or p_payload->'activeFinal' = 'null'::jsonb)
      and jsonb_array_length(p_payload->'submittedFinals') = 0 and v_source_stage <> 'final' then
    raise exception 'imported fundamentals resume does not match completion' using errcode = '22023';
  end if;
  if ((p_payload->'activeFinal') is not null and p_payload->'activeFinal' <> 'null'::jsonb
      or jsonb_array_length(p_payload->'submittedFinals') > 0)
    and v_source_furthest <> v_plan_count then
    raise exception 'imported final requires completed lesson steps' using errcode = '22023';
  end if;
  if exists (select (receipt.value->>'receiptId')::uuid from jsonb_array_elements(p_payload->'checkpointReceipts') receipt(value)
      group by (receipt.value->>'receiptId')::uuid having count(*) > 1) then
    raise exception 'checkpoint receipts do not match completion' using errcode = '22023';
  end if;
  for v_receipt in select value from jsonb_array_elements(p_payload->'checkpointReceipts') loop
    if jsonb_typeof(v_receipt) <> 'object'
      or (select count(*) from jsonb_object_keys(v_receipt)) <> 6
      or exists (select 1 from jsonb_object_keys(v_receipt) key
        where key not in ('stepId', 'receiptId', 'questionRef', 'selected', 'answeredAt', 'durationMs'))
      or nullif(v_receipt->>'stepId', '') is null
      or nullif(v_receipt->>'receiptId', '') is null
      or jsonb_typeof(v_receipt->'answeredAt') <> 'string'
      or nullif(v_receipt->>'answeredAt', '') is null
      or nullif(v_receipt->>'durationMs', '') is null then
      raise exception 'invalid checkpoint receipt' using errcode = '22023';
    end if;
    v_event_id := (v_receipt->>'receiptId')::uuid;
    v_answered_at := (v_receipt->>'answeredAt')::timestamptz;
    v_duration := (v_receipt->>'durationMs')::integer;
    select plan.value->'question' into v_checkpoint from jsonb_array_elements(v_catalog.plan) plan(value)
      where plan.value->>'kind' = 'checkpoint' and plan.value->>'id' = v_receipt->>'stepId';
    if not isfinite(v_answered_at) or v_checkpoint is null
      or not (v_source_checkpoints ? (v_receipt->>'stepId'))
      or not public.fundamentals_import_question_matches(v_checkpoint, v_receipt->'questionRef')
      or v_duration not between 0 and 86400000 then
      raise exception 'checkpoint receipt does not match catalog' using errcode = '22023';
    end if;
    v_selected := public.fundamentals_canonical_selection(v_checkpoint, v_receipt->'selected');
    if jsonb_array_length(v_selected) <> (v_checkpoint->>'requiredChoices')::integer then
      raise exception 'checkpoint receipt selection count is invalid' using errcode = '22023';
    end if;
  end loop;
  if exists (select 1 from jsonb_array_elements_text(v_source_checkpoints) checkpoint(id)
      where not exists (select 1 from jsonb_array_elements(p_payload->'checkpointReceipts') receipt(value)
        where receipt.value->>'stepId' = checkpoint.id)) then
    raise exception 'checkpoint receipts do not match completion' using errcode = '22023';
  end if;

  insert into public.fundamentals_unit_progress(user_id, unit_id, content_version)
    values (v_user_id, v_unit_id, v_content_version)
    on conflict do nothing;
  select * into v_progress
    from public.fundamentals_unit_progress
    where user_id = v_user_id and unit_id = v_unit_id and content_version = v_content_version
    for update;

  v_active := p_payload->'activeFinal';
  if v_active is not null and v_active <> 'null'::jsonb
    and (
      jsonb_typeof(v_active) <> 'object'
      or (select count(*) from jsonb_object_keys(v_active)) <> 5
      or exists (
        select 1 from jsonb_object_keys(v_active) key
        where key not in ('sessionId', 'startedAt', 'position', 'questionOrder', 'responses')
      )
    ) then
    raise exception 'invalid imported active final' using errcode = '22023';
  end if;
  if v_progress.active_final_session_id is not null
    and v_active is not null and v_active <> 'null'::jsonb
    and v_progress.active_final_session_id::text is distinct from v_active->>'sessionId' then
    raise exception 'member and guest active finals conflict' using errcode = 'PT412';
  end if;

  select coalesce(jsonb_agg(id order by id), '[]'::jsonb) into v_slides
    from (
      select distinct value as id
      from jsonb_array_elements_text(v_progress.completed_slide_ids || v_source_slides)
    ) ids;
  select coalesce(jsonb_agg(id order by id), '[]'::jsonb) into v_checkpoints
    from (
      select distinct value as id
      from jsonb_array_elements_text(v_progress.completed_checkpoint_ids || v_source_checkpoints)
    ) ids;

  for v_receipt in select value from jsonb_array_elements(p_payload->'checkpointReceipts') loop
    if jsonb_typeof(v_receipt) <> 'object'
      or exists (
        select 1 from jsonb_object_keys(v_receipt) key
        where key not in ('stepId', 'receiptId', 'questionRef', 'selected', 'answeredAt', 'durationMs')
      )
      or nullif(v_receipt->>'stepId', '') is null
      or nullif(v_receipt->>'receiptId', '') is null
      or jsonb_typeof(v_receipt->'answeredAt') <> 'string'
      or nullif(v_receipt->>'answeredAt', '') is null
      or nullif(v_receipt->>'durationMs', '') is null then
      raise exception 'invalid checkpoint receipt' using errcode = '22023';
    end if;
    v_event_id := (v_receipt->>'receiptId')::uuid;
    v_answered_at := (v_receipt->>'answeredAt')::timestamptz;
    v_duration := (v_receipt->>'durationMs')::integer;
    select plan.value->'question' into v_checkpoint
      from jsonb_array_elements(v_catalog.plan) plan(value)
      where plan.value->>'kind' = 'checkpoint'
        and plan.value->>'id' = v_receipt->>'stepId';
    if not isfinite(v_answered_at)
      or v_checkpoint is null
      or not public.fundamentals_import_question_matches(v_checkpoint, v_receipt->'questionRef')
      or v_duration not between 0 and 86400000 then
      raise exception 'checkpoint receipt does not match catalog' using errcode = '22023';
    end if;
    v_selected := public.fundamentals_canonical_selection(v_checkpoint, v_receipt->'selected');
    v_correct := public.fundamentals_canonical_selection(v_checkpoint, v_checkpoint->'correctChoiceIds');
    if jsonb_array_length(v_selected) <> (v_checkpoint->>'requiredChoices')::integer then
      raise exception 'checkpoint receipt selection count is invalid' using errcode = '22023';
    end if;
    v_event_hash := public.fundamentals_import_event_hash(jsonb_build_object(
      'kind', 'lesson-checkpoint', 'unitId', v_unit_id, 'contentVersion', v_content_version,
      'stepId', v_receipt->>'stepId', 'receiptId', v_event_id, 'selected', v_selected,
      'answeredAt', v_answered_at, 'durationMs', v_duration
    ));
    select count(*)::integer + 1,
      count(*) filter (where not is_correct)::integer
      into v_attempt_number, v_prior_incorrect_count
      from public.learning_events
      where user_id = v_user_id
        and question_id = v_checkpoint->>'questionId'
        and question_revision = (v_checkpoint->>'revision')::integer;
    v_context := jsonb_build_object(
      'kind', 'lesson-checkpoint', 'unitId', v_unit_id,
      'contentVersion', v_content_version, 'catalogHash', encode(v_catalog.content_hash, 'hex'),
      'stepId', v_receipt->>'stepId', 'questionRef', v_receipt->'questionRef'
    );
    insert into public.learning_events (
      user_id, event_id, payload_hash, schema_version, certification_id, question_id,
      question_revision, source_version, category, mode, answered_at, selected, correct,
      is_correct, duration_ms, attempt_number, prior_incorrect_count, review_correct, reward,
      fundamentals_session_id, learning_context, selection_polarity, required_choices
    ) values (
      v_user_id, v_event_id, v_event_hash, 1, 'fundamentals', v_checkpoint->>'questionId',
      (v_checkpoint->>'revision')::integer, v_checkpoint->>'sourceVersion', v_checkpoint->>'category',
      'study', v_answered_at, v_selected, v_correct, public.fundamentals_import_is_correct(v_checkpoint, v_selected), v_duration,
      v_attempt_number, v_prior_incorrect_count, null, case when public.fundamentals_import_is_correct(v_checkpoint, v_selected) then 1 else 0 end,
      null, v_context, v_checkpoint->>'selectionPolarity', (v_checkpoint->>'requiredChoices')::smallint
    ) on conflict (user_id, event_id) do nothing;
    if (select payload_hash from public.learning_events where user_id = v_user_id and event_id = v_event_id)
      is distinct from v_event_hash then
      raise exception 'checkpoint receipt UUID collision' using errcode = '23505';
    end if;
  end loop;

  if v_active is not null and v_active <> 'null'::jsonb then
    v_session_id := (v_active->>'sessionId')::uuid;
    if v_session_id is null
      or jsonb_typeof(v_active->'startedAt') <> 'string'
      or nullif(v_active->>'startedAt', '') is null
      or jsonb_typeof(v_active->'questionOrder') <> 'array'
      or jsonb_array_length(v_active->'questionOrder') <> jsonb_array_length(v_catalog.final_questions)
      or jsonb_typeof(v_active->'responses') <> 'object'
      or coalesce((v_active->>'position')::integer, -1) not between 0 and jsonb_array_length(v_catalog.final_questions) - 1 then
      raise exception 'invalid imported active final' using errcode = '22023';
    end if;
    for v_position in 0..jsonb_array_length(v_catalog.final_questions) - 1 loop
      if (v_active->'questionOrder'->v_position->>'position')::integer is distinct from v_position
        or not public.fundamentals_import_question_matches(
          v_catalog.final_questions->v_position,
          (v_active->'questionOrder'->v_position) - 'position'
        ) then
        raise exception 'active final question order does not match catalog' using errcode = '22023';
      end if;
    end loop;
    v_responses := '{}'::jsonb;
    for v_position, v_response in
      select key::integer, value from jsonb_each(v_active->'responses') order by key::integer loop
      if v_position not between 0 and jsonb_array_length(v_catalog.final_questions) - 1 then
        raise exception 'active final response position is invalid' using errcode = '22023';
      end if;
      v_responses := jsonb_set(
        v_responses, array[v_position::text],
        public.fundamentals_import_response(v_catalog.final_questions->v_position, v_response)
      );
    end loop;
    v_started_at := (v_active->>'startedAt')::timestamptz;
    if not isfinite(v_started_at) then
      raise exception 'active final start time is invalid' using errcode = '22023';
    end if;
    v_start_hash := extensions.digest(jsonb_build_object(
      'unitId', v_unit_id, 'contentVersion', v_content_version,
      'catalogHash', encode(v_catalog.content_hash, 'hex')
    )::text, 'sha256');
    insert into public.fundamentals_final_sessions (
      user_id, session_id, unit_id, content_version, catalog_hash, start_hash, question_order,
      responses, position, required_score, started_at
    ) values (
      v_user_id, v_session_id, v_unit_id, v_content_version, v_catalog.content_hash, v_start_hash,
      v_catalog.final_questions, v_responses, (v_active->>'position')::integer,
      ceil(jsonb_array_length(v_catalog.final_questions) * 0.8)::integer, v_started_at
    ) on conflict (user_id, session_id) do nothing;
    select * into v_session from public.fundamentals_final_sessions
      where user_id = v_user_id and session_id = v_session_id for update;
    if v_session.state <> 'draft'
      or v_session.question_order is distinct from v_catalog.final_questions
      or v_session.responses is distinct from v_responses
      or v_session.position is distinct from (v_active->>'position')::integer then
      raise exception 'active final session UUID collision' using errcode = '23505';
    end if;
    v_progress.active_final_session_id := v_session_id;
  end if;

  for v_submitted in select value from jsonb_array_elements(p_payload->'submittedFinals') loop
    if jsonb_typeof(v_submitted) <> 'object'
      or (select count(*) from jsonb_object_keys(v_submitted)) <> 6
      or exists (
        select 1 from jsonb_object_keys(v_submitted) key
        where key not in ('sessionId', 'startedAt', 'questionOrder', 'responses', 'submittedAt', 'eventIds')
      )
      or nullif(v_submitted->>'sessionId', '') is null
      or jsonb_typeof(v_submitted->'startedAt') <> 'string'
      or nullif(v_submitted->>'startedAt', '') is null
      or jsonb_typeof(v_submitted->'submittedAt') <> 'string'
      or nullif(v_submitted->>'submittedAt', '') is null
      or jsonb_typeof(v_submitted->'questionOrder') <> 'array'
      or jsonb_typeof(v_submitted->'responses') <> 'object'
      or jsonb_typeof(v_submitted->'eventIds') <> 'array' then
      raise exception 'invalid imported submitted final' using errcode = '22023';
    end if;
    v_session_id := (v_submitted->>'sessionId')::uuid;
    v_started_at := (v_submitted->>'startedAt')::timestamptz;
    v_submitted_at := (v_submitted->>'submittedAt')::timestamptz;
    if not isfinite(v_started_at) or not isfinite(v_submitted_at) or v_submitted_at < v_started_at then
      raise exception 'submitted final precedes its start' using errcode = '22023';
    end if;
    if jsonb_array_length(v_submitted->'questionOrder') <> jsonb_array_length(v_catalog.final_questions)
      or jsonb_array_length(v_submitted->'eventIds') <> jsonb_array_length(v_catalog.final_questions) then
      raise exception 'submitted final count does not match catalog' using errcode = '22023';
    end if;
    v_responses := '{}'::jsonb;
    v_score := 0;
    for v_position in 0..jsonb_array_length(v_catalog.final_questions) - 1 loop
      v_question := v_catalog.final_questions->v_position;
      if (v_submitted->'questionOrder'->v_position->>'position')::integer is distinct from v_position
        or not public.fundamentals_import_question_matches(
          v_question, (v_submitted->'questionOrder'->v_position) - 'position'
        ) then
        raise exception 'submitted final question order does not match catalog' using errcode = '22023';
      end if;
      if v_submitted->'responses' ? v_position::text then
        v_response := public.fundamentals_import_response(v_question, v_submitted->'responses'->v_position::text);
      else
        v_response := jsonb_build_object(
          'questionRef', jsonb_build_object('questionId', v_question->>'questionId', 'revision', (v_question->>'revision')::integer, 'sourceVersion', v_question->>'sourceVersion'),
          'selected', '[]'::jsonb, 'selectedAt', v_submitted_at, 'durationMs', 0
        );
      end if;
      v_selected := v_response->'selected';
      v_correct := public.fundamentals_canonical_selection(v_question, v_question->'correctChoiceIds');
      if public.fundamentals_import_is_correct(v_question, v_selected) then v_score := v_score + 1; end if;
      v_responses := jsonb_set(v_responses, array[v_position::text], v_response);
    end loop;
    v_event_ids := v_submitted->'eventIds';
    if exists (
      select 1 from jsonb_array_elements_text(v_event_ids) event_id
      group by event_id having count(*) > 1
    ) then
      raise exception 'submitted final event UUID is repeated' using errcode = '22023';
    end if;
    v_start_hash := extensions.digest(jsonb_build_object(
      'unitId', v_unit_id, 'contentVersion', v_content_version,
      'catalogHash', encode(v_catalog.content_hash, 'hex')
    )::text, 'sha256');
    v_submission_hash := public.fundamentals_import_submission_hash(
      v_catalog.content_hash, v_responses, v_event_ids, v_score,
      ceil(jsonb_array_length(v_catalog.final_questions) * 0.8)::integer
    );
    insert into public.fundamentals_final_sessions (
      user_id, session_id, unit_id, content_version, catalog_hash, start_hash, question_order,
      responses, position, state, score, required_score, passed, started_at, submitted_at,
      submitted_received_at, submission_hash, revision
    ) values (
      v_user_id, v_session_id, v_unit_id, v_content_version, v_catalog.content_hash, v_start_hash,
      v_catalog.final_questions, v_responses, jsonb_array_length(v_catalog.final_questions) - 1,
      'submitted', v_score, ceil(jsonb_array_length(v_catalog.final_questions) * 0.8)::integer,
      v_score >= ceil(jsonb_array_length(v_catalog.final_questions) * 0.8)::integer,
      v_started_at, v_submitted_at, clock_timestamp(), v_submission_hash, 1
    ) on conflict (user_id, session_id) do nothing;
    select * into v_session from public.fundamentals_final_sessions
      where user_id = v_user_id and session_id = v_session_id for update;
    if v_session.state <> 'submitted' or v_session.submission_hash is distinct from v_submission_hash then
      raise exception 'submitted final session UUID collision' using errcode = '23505';
    end if;
    if v_score >= ceil(jsonb_array_length(v_catalog.final_questions) * 0.8)::integer then
      v_imported_passed_session := v_session_id;
      v_imported_passed_at := v_submitted_at;
    end if;
    for v_position in 0..jsonb_array_length(v_catalog.final_questions) - 1 loop
      v_question := v_catalog.final_questions->v_position;
      v_response := v_responses->v_position::text;
      v_selected := v_response->'selected';
      v_correct := public.fundamentals_canonical_selection(v_question, v_question->'correctChoiceIds');
      v_event_id := (v_event_ids->>v_position)::uuid;
      v_duration := (v_response->>'durationMs')::integer;
      v_event_hash := public.fundamentals_import_event_hash(jsonb_build_object(
        'kind', 'lesson-final', 'sessionId', v_session_id, 'position', v_position,
        'selected', v_selected, 'durationMs', v_duration,
        'answeredAt', (v_response->>'selectedAt')::timestamptz
      ));
      select count(*)::integer + 1,
        count(*) filter (where not is_correct)::integer
        into v_attempt_number, v_prior_incorrect_count
        from public.learning_events
        where user_id = v_user_id and question_id = v_question->>'questionId'
          and question_revision = (v_question->>'revision')::integer;
      v_context := jsonb_build_object(
        'kind', 'lesson-final', 'unitId', v_unit_id, 'contentVersion', v_content_version,
        'catalogHash', encode(v_catalog.content_hash, 'hex'), 'sessionId', v_session_id,
        'position', v_position, 'questionRef', v_response->'questionRef'
      );
      insert into public.learning_events (
        user_id, event_id, payload_hash, schema_version, certification_id, question_id,
        question_revision, source_version, category, mode, answered_at, selected, correct,
        is_correct, duration_ms, attempt_number, prior_incorrect_count, review_correct, reward,
        fundamentals_session_id, learning_context, selection_polarity, required_choices
      ) values (
        v_user_id, v_event_id, v_event_hash, 1, 'fundamentals', v_question->>'questionId',
        (v_question->>'revision')::integer, v_question->>'sourceVersion', v_question->>'category',
        'study', (v_response->>'selectedAt')::timestamptz, v_selected, v_correct, v_selected = v_correct, v_duration,
        v_attempt_number, v_prior_incorrect_count, null, case when v_selected = v_correct then 1 else 0 end,
        v_session_id, v_context, v_question->>'selectionPolarity', (v_question->>'requiredChoices')::smallint
      ) on conflict (user_id, event_id) do nothing;
      if (select payload_hash from public.learning_events where user_id = v_user_id and event_id = v_event_id)
        is distinct from v_event_hash then
        raise exception 'submitted final event UUID collision' using errcode = '23505';
      end if;
    end loop;
  end loop;

  v_source_furthest := jsonb_array_length(v_slides) + jsonb_array_length(v_checkpoints);
  select value into v_next from jsonb_array_elements(v_catalog.plan) plan(value)
    where (plan.value->>'position')::integer = v_source_furthest + 1;
  update public.fundamentals_unit_progress set
    completed_slide_ids = v_slides,
    completed_checkpoint_ids = v_checkpoints,
    furthest_plan_position = v_source_furthest,
    resume_stage = case
      when v_progress.active_final_session_id is not null then 'final'
      when v_progress.resume_stage = 'result' or v_source_stage = 'result' then 'result'
      when v_source_furthest = v_plan_count then 'final'
      else v_next->>'kind'
    end,
    resume_step_id = case
      when v_progress.active_final_session_id is not null
        or v_progress.resume_stage = 'result'
        or v_source_stage = 'result'
        or v_source_furthest = v_plan_count then null
      else v_next->>'id'
    end,
    active_final_session_id = v_progress.active_final_session_id,
    passed_final_session_id = coalesce(passed_final_session_id, v_imported_passed_session),
    passed_at = coalesce(passed_at, v_imported_passed_at),
    revision = revision + 1,
    last_mutation_id = null,
    last_mutation_hash = null,
    updated_at = clock_timestamp()
    where user_id = v_user_id and unit_id = v_unit_id and content_version = v_content_version;

  insert into public.migration_items (
    user_id, manifest_id, source_row_id, import_kind, payload_hash, outcome
  ) values (
    v_user_id, p_manifest_id, p_source_row_id, 'fundamentals-unit', v_payload_hash, 'accepted'
  );
  return public.fundamentals_progress_snapshot(v_user_id, v_unit_id, v_content_version);
end $$;
