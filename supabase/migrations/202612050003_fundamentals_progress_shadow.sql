-- #207 stage 1: additive, non-destructive shadow of the existing lesson records.
-- The legacy progress/session/event tables remain the write source of truth.
-- This migration deliberately does not expose a new write API to clients.
create table public.fundamentals_progress_shadow (
  user_id uuid not null references auth.users(id) on delete cascade,
  unit_id text not null check (length(unit_id) between 1 and 120),
  generation bigint not null check (generation >= 0),
  revision bigint not null check (revision >= 0),
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object'),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, unit_id)
);

alter table public.fundamentals_progress_shadow enable row level security;
revoke all on table public.fundamentals_progress_shadow from public, anon, authenticated, service_role;

-- Aggregation failure must remain observable even when the shadow row itself is
-- locked. This is operational state, not a second progress representation.
create table public.fundamentals_progress_shadow_dirty (
  user_id uuid not null references auth.users(id) on delete cascade,
  unit_id text not null check (length(unit_id) between 1 and 120),
  generation bigint not null check (generation >= 0),
  reason text not null check (reason = 'refresh_failed'),
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, unit_id)
);
alter table public.fundamentals_progress_shadow_dirty enable row level security;
revoke all on table public.fundamentals_progress_shadow_dirty from public, anon, authenticated, service_role;

create function public.fundamentals_progress_shadow_source_snapshot(
  p_user_id uuid, p_unit_id text
) returns jsonb
language sql stable security definer set search_path = public, auth, extensions as $$
  select jsonb_build_object(
    'reached', case when (select count(distinct content_version)
      from public.fundamentals_unit_progress
      where user_id = p_user_id and unit_id = p_unit_id) > 1 then '[]'::jsonb else coalesce((
        select jsonb_agg(distinct value order by value)
        from public.fundamentals_unit_progress p,
        lateral jsonb_array_elements_text(p.completed_slide_ids || p.completed_checkpoint_ids) valueset(value)
        where p.user_id = p_user_id and p.unit_id = p_unit_id
      ), '[]'::jsonb) end,
    'byVersion', coalesce((select jsonb_object_agg(p.content_version, jsonb_build_object(
      'reached', p.completed_slide_ids || p.completed_checkpoint_ids,
      'completedSlideIds', p.completed_slide_ids,
      'completedCheckpointIds', p.completed_checkpoint_ids,
      'furthestPlanPosition', p.furthest_plan_position,
      'resumeStage', p.resume_stage,
      'resumeStepId', p.resume_step_id,
      'activeFinalSessionId', p.active_final_session_id,
      'passedFinalSessionId', p.passed_final_session_id,
      'passedAt', p.passed_at,
      'revision', p.revision,
      'lastMutationId', p.last_mutation_id,
      'lastMutationHash', case when p.last_mutation_hash is null then null else encode(p.last_mutation_hash, 'hex') end,
      'updatedAt', p.updated_at
    )) from public.fundamentals_unit_progress p
      where p.user_id = p_user_id and p.unit_id = p_unit_id), '{}'::jsonb),
    'answers', jsonb_build_object('final', coalesce((
      select jsonb_object_agg(s.session_id::text, jsonb_build_object(
        'contentVersion', s.content_version,
        'catalogHash', encode(s.catalog_hash, 'hex'),
        'startHash', encode(s.start_hash, 'hex'),
        'questionOrder', s.question_order,
        'state', s.state,
        'position', s.position,
        'responses', s.responses,
        'score', s.score,
        'requiredScore', s.required_score,
        'passed', s.passed,
        'startedAt', s.started_at,
        'submittedAt', s.submitted_at,
        'submittedReceivedAt', s.submitted_received_at,
        'submissionHash', case when s.submission_hash is null then null else encode(s.submission_hash, 'hex') end,
        'revision', s.revision,
        'lastResponseReceiptId', s.last_response_receipt_id,
        'lastResponseReceiptHash', case when s.last_response_receipt_hash is null then null else encode(s.last_response_receipt_hash, 'hex') end
      )) from public.fundamentals_final_sessions s
      where s.user_id = p_user_id and s.unit_id = p_unit_id
    ), '{}'::jsonb)),
    'stage', case when exists (select 1 from public.fundamentals_final_sessions
      where user_id = p_user_id and unit_id = p_unit_id and state = 'draft') then 'final' else 'slide' end,
    'status', case when (select count(distinct content_version)
      from public.fundamentals_unit_progress where user_id = p_user_id and unit_id = p_unit_id) > 1
      or (select count(*) from public.fundamentals_final_sessions
        where user_id = p_user_id and unit_id = p_unit_id and state = 'draft') > 1
      then 'needs_review' else 'active' end,
    'provenance', jsonb_build_object('watermarks', jsonb_build_object(
      'progress', coalesce((select jsonb_agg(jsonb_build_object(
        'contentVersion', p.content_version,
        'completedSlideIds', p.completed_slide_ids,
        'completedCheckpointIds', p.completed_checkpoint_ids,
        'furthestPlanPosition', p.furthest_plan_position,
        'resumeStage', p.resume_stage,
        'resumeStepId', p.resume_step_id,
        'activeFinalSessionId', p.active_final_session_id,
        'passedFinalSessionId', p.passed_final_session_id,
        'passedAt', p.passed_at,
        'revision', p.revision,
        'lastMutationId', p.last_mutation_id,
        'lastMutationHash', case when p.last_mutation_hash is null then null else encode(p.last_mutation_hash, 'hex') end,
        'updatedAt', p.updated_at
      ) order by p.content_version) from public.fundamentals_unit_progress p
      where p.user_id = p_user_id and p.unit_id = p_unit_id), '[]'::jsonb),
      'sessions', coalesce((select jsonb_object_agg(s.session_id::text, jsonb_build_object(
        'contentVersion', s.content_version,
        'catalogHash', encode(s.catalog_hash, 'hex'),
        'startHash', encode(s.start_hash, 'hex'),
        'questionOrder', s.question_order,
        'position', s.position,
        'state', s.state,
        'responses', s.responses,
        'score', s.score,
        'requiredScore', s.required_score,
        'passed', s.passed,
        'startedAt', s.started_at,
        'submittedAt', s.submitted_at,
        'submittedReceivedAt', s.submitted_received_at,
        'submissionHash', case when s.submission_hash is null then null else encode(s.submission_hash, 'hex') end,
        'revision', s.revision,
        'lastResponseReceiptId', s.last_response_receipt_id,
        'lastResponseReceiptHash', case when s.last_response_receipt_hash is null then null else encode(s.last_response_receipt_hash, 'hex') end
      )) from public.fundamentals_final_sessions s
      where s.user_id = p_user_id and s.unit_id = p_unit_id), '{}'::jsonb)
    )),
    'sourceVersions', coalesce((select jsonb_agg(content_version order by content_version) from (
      select content_version from public.fundamentals_unit_progress where user_id = p_user_id and unit_id = p_unit_id
      union select content_version from public.fundamentals_final_sessions where user_id = p_user_id and unit_id = p_unit_id
    ) versions), '[]'::jsonb)
  );
$$;

create function public.refresh_fundamentals_progress_shadow(
  p_user_id uuid, p_unit_id text, p_generation bigint
) returns void
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_generation bigint;
  v_snapshot jsonb;
  v_latest_snapshot jsonb;
  v_dirty_revision bigint;
  v_generation_after bigint;
begin
  if p_user_id is null or nullif(p_unit_id, '') is null or p_generation is null or p_generation < 0 then
    raise exception 'invalid fundamentals shadow target' using errcode = '22023';
  end if;
  -- All source triggers use this one key. It serializes shadow refreshes without
  -- imposing a second source-table lock order on the existing RPCs.
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || p_unit_id, 207005));
  select revision into v_dirty_revision
    from public.fundamentals_progress_shadow_dirty
   where user_id = p_user_id and unit_id = p_unit_id and generation = p_generation;
  select generation into v_generation from public.learning_state where user_id = p_user_id;
  if not found then return; end if;
  if v_generation <> p_generation then
    raise exception 'stale fundamentals shadow generation' using errcode = 'PT409';
  end if;
  if not exists (
    select 1 from public.fundamentals_unit_progress where user_id = p_user_id and unit_id = p_unit_id
    union all
    select 1 from public.fundamentals_final_sessions where user_id = p_user_id and unit_id = p_unit_id
  ) then
    delete from public.fundamentals_progress_shadow
     where user_id = p_user_id and unit_id = p_unit_id and generation = p_generation;
    if v_dirty_revision is not null then
      delete from public.fundamentals_progress_shadow_dirty
       where user_id = p_user_id and unit_id = p_unit_id
         and generation = p_generation and revision = v_dirty_revision;
    end if;
    return;
  end if;
  select public.fundamentals_progress_shadow_source_snapshot(p_user_id, p_unit_id) into v_snapshot;
  select generation into v_generation_after from public.learning_state where user_id = p_user_id;
  if v_generation_after is distinct from p_generation then
    raise exception 'stale fundamentals shadow generation' using errcode = 'PT409';
  end if;
  insert into public.fundamentals_progress_shadow(user_id, unit_id, generation, revision, snapshot)
  values (p_user_id, p_unit_id, p_generation, 0, v_snapshot)
  on conflict (user_id, unit_id) do update set
    generation = excluded.generation,
    revision = public.fundamentals_progress_shadow.revision + 1,
    snapshot = excluded.snapshot,
    updated_at = clock_timestamp();
  -- A source write can commit after the first snapshot read while its trigger
  -- records dirty because this refresh owns the advisory lock. Re-read before
  -- clearing dirty so an older snapshot can never make the marker disappear.
  select public.fundamentals_progress_shadow_source_snapshot(p_user_id, p_unit_id)
    into v_latest_snapshot;
  select generation into v_generation_after from public.learning_state where user_id = p_user_id;
  if v_generation_after is distinct from p_generation then
    raise exception 'stale fundamentals shadow generation' using errcode = 'PT409';
  end if;
  if v_latest_snapshot is distinct from v_snapshot then
    update public.fundamentals_progress_shadow
       set generation = p_generation,
           revision = revision + 1,
           snapshot = v_latest_snapshot,
           updated_at = clock_timestamp()
     where user_id = p_user_id and unit_id = p_unit_id and generation = p_generation;
  end if;
  if v_dirty_revision is not null then
    delete from public.fundamentals_progress_shadow_dirty
     where user_id = p_user_id and unit_id = p_unit_id
       and generation = p_generation and revision = v_dirty_revision;
  end if;
end $$;

create function public.sync_fundamentals_progress_shadow() returns trigger
language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid;
  v_unit_id text;
  v_generation bigint;
  v_lock_timeout text := current_setting('lock_timeout', true);
  v_effective_lock_timeout text;
begin
  v_effective_lock_timeout := case
    when v_lock_timeout is null or v_lock_timeout in ('0', '0ms') then '250ms'
    when v_lock_timeout::interval > interval '250ms' then '250ms'
    else v_lock_timeout
  end;
  v_user_id := case when tg_op = 'DELETE' then old.user_id else new.user_id end;
  v_unit_id := case when tg_op = 'DELETE' then old.unit_id else new.unit_id end;
  select generation into v_generation from public.learning_state where user_id = v_user_id;
  if found then
    -- A shadow refresh is observational; do not make a legacy save wait
    -- indefinitely behind another unit operation.
    perform set_config('lock_timeout', v_effective_lock_timeout, true);
    perform public.refresh_fundamentals_progress_shadow(v_user_id, v_unit_id, v_generation);
    perform set_config('lock_timeout', coalesce(v_lock_timeout, '0'), true);
  end if;
  if tg_op = 'UPDATE' and (old.user_id, old.unit_id) is distinct from (new.user_id, new.unit_id) then
    select generation into v_generation from public.learning_state where user_id = old.user_id;
    if found then
      perform set_config('lock_timeout', v_effective_lock_timeout, true);
      perform public.refresh_fundamentals_progress_shadow(old.user_id, old.unit_id, v_generation);
      perform set_config('lock_timeout', coalesce(v_lock_timeout, '0'), true);
    end if;
  end if;
  return case when tg_op = 'DELETE' then old else new end;
exception when others then
  -- Shadow is observational. A failed aggregate must not abort the legacy
  -- learning write or cause the client to discard its outbox operation.
  begin
    -- Keep the bounded timeout while recording the dirty marker. Restoring
    -- the caller setting before this write could make a blocked dirty row
    -- hold the legacy save indefinitely.
    perform set_config('lock_timeout', v_effective_lock_timeout, true);
    select generation into v_generation from public.learning_state where user_id = v_user_id;
    if found then
      insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason)
      values (v_user_id, v_unit_id, v_generation, 'refresh_failed')
      on conflict (user_id, unit_id) do update set
        generation = excluded.generation,
        revision = public.fundamentals_progress_shadow_dirty.revision + 1,
        updated_at = clock_timestamp();
    end if;
    perform set_config('lock_timeout', coalesce(v_lock_timeout, '0'), true);
  exception when others then
    perform set_config('lock_timeout', coalesce(v_lock_timeout, '0'), true);
    raise warning 'fundamentals shadow dirty marker failed for unit %: %', v_unit_id, sqlerrm;
  end;
  return case when tg_op = 'DELETE' then old else new end;
end $$;

create trigger fundamentals_progress_shadow_progress_sync
after insert or update or delete on public.fundamentals_unit_progress
for each row execute function public.sync_fundamentals_progress_shadow();
create trigger fundamentals_progress_shadow_session_sync
after insert or update or delete on public.fundamentals_final_sessions
for each row execute function public.sync_fundamentals_progress_shadow();

create function public.clear_fundamentals_progress_shadow_on_reset() returns trigger
language plpgsql security definer set search_path = public, auth as $$
declare
  v_lock_timeout text := current_setting('lock_timeout', true);
  v_effective_lock_timeout text;
begin
  if new.generation is distinct from old.generation then
    v_effective_lock_timeout := case
      when v_lock_timeout is null or v_lock_timeout in ('0', '0ms') then '250ms'
      when v_lock_timeout::interval > interval '250ms' then '250ms'
      else v_lock_timeout
    end;
    begin
      perform set_config('lock_timeout', v_effective_lock_timeout, true);
      delete from public.fundamentals_progress_shadow where user_id = new.user_id;
      delete from public.fundamentals_progress_shadow_dirty where user_id = new.user_id;
      perform set_config('lock_timeout', coalesce(v_lock_timeout, '0'), true);
    exception when others then
      perform set_config('lock_timeout', coalesce(v_lock_timeout, '0'), true);
      raise warning 'fundamentals shadow reset cleanup deferred for user %: %', new.user_id, sqlerrm;
    end;
  end if;
  return new;
end $$;

create trigger fundamentals_progress_shadow_reset_sync
after update of generation on public.learning_state
for each row execute function public.clear_fundamentals_progress_shadow_on_reset();

create function public.backfill_fundamentals_progress_shadow(
  p_user_id uuid, p_unit_id text, p_expected_generation bigint
) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare v_generation bigint;
begin
  select generation into v_generation from public.learning_state where user_id = p_user_id for share;
  if not found then raise exception 'learning state is not initialized' using errcode = '22023'; end if;
  if p_expected_generation is null or v_generation <> p_expected_generation then
    raise exception 'stale learning state' using errcode = 'PT409';
  end if;
  perform public.refresh_fundamentals_progress_shadow(p_user_id, p_unit_id, v_generation);
  return coalesce((select jsonb_build_object('unitId', unit_id, 'generation', generation,
    'revision', revision, 'snapshot', snapshot) from public.fundamentals_progress_shadow
    where user_id = p_user_id and unit_id = p_unit_id),
    jsonb_build_object('unitId', p_unit_id, 'generation', v_generation, 'revision', 0, 'snapshot', '{}'::jsonb));
end $$;

create function public.backfill_fundamentals_progress_shadow_all() returns bigint
language plpgsql security definer set search_path = public, auth as $$
declare v_target record; v_generation bigint; v_count bigint := 0;
begin
  for v_target in select distinct ls.user_id, source.unit_id from public.learning_state ls join (
    select user_id, unit_id from public.fundamentals_unit_progress
    union select user_id, unit_id from public.fundamentals_final_sessions
  ) source on source.user_id = ls.user_id loop
    select generation into v_generation from public.learning_state where user_id = v_target.user_id for share;
    perform public.refresh_fundamentals_progress_shadow(v_target.user_id, v_target.unit_id, v_generation);
    v_count := v_count + 1;
  end loop;
  return v_count;
end $$;

create function public.load_fundamentals_progress_shadow(p_expected_generation bigint) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare v_user_id uuid := public.require_learning_generation(p_expected_generation);
begin
  return coalesce((select jsonb_agg(rows.row order by rows.row->>'unitId') from (
    select jsonb_build_object('unitId', s.unit_id, 'generation', s.generation,
      'revision', s.revision, 'snapshot', case when exists (
        select 1 from public.fundamentals_progress_shadow_dirty d
         where d.user_id = v_user_id and d.unit_id = s.unit_id and d.generation = p_expected_generation
      ) then s.snapshot || jsonb_build_object('status', 'dirty') else s.snapshot end) as row
      from public.fundamentals_progress_shadow s
     where s.user_id = v_user_id and s.generation = p_expected_generation
    union all
    select jsonb_build_object('unitId', d.unit_id, 'generation', d.generation,
      'revision', 0, 'snapshot', jsonb_build_object(
        'reached', '[]'::jsonb, 'byVersion', '{}'::jsonb, 'answers', '{}'::jsonb,
        'stage', 'slide', 'status', 'dirty', 'provenance', jsonb_build_object('shadowError', true)
      )) as row
      from public.fundamentals_progress_shadow_dirty d
     where d.user_id = v_user_id and d.generation = p_expected_generation and not exists (
       select 1 from public.fundamentals_progress_shadow s
        where s.user_id = d.user_id and s.unit_id = d.unit_id
          and s.generation = p_expected_generation
     )
  ) rows), '[]'::jsonb);
end $$;

create function public.audit_fundamentals_progress_shadow(
  p_user_id uuid, p_unit_id text, p_expected_generation bigint
) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare
  v_generation bigint;
  v_before jsonb;
  v_after jsonb;
  v_expected_snapshot jsonb;
  v_expected_watermarks jsonb;
  v_progress_count integer;
  v_session_count integer;
  v_dirty_any boolean;
  v_shadow_generation bigint;
  v_after_generation bigint;
  v_detected boolean;
  v_final_match boolean;
  v_retry_performed boolean := false;
begin
  select generation into v_generation from public.learning_state where user_id = p_user_id for share;
  if not found then raise exception 'learning state is not initialized' using errcode = '22023'; end if;
  if p_expected_generation is null or v_generation <> p_expected_generation then
    raise exception 'stale learning state' using errcode = 'PT409';
  end if;
  select snapshot, generation into v_before, v_shadow_generation from public.fundamentals_progress_shadow
   where user_id = p_user_id and unit_id = p_unit_id;
  select exists (select 1 from public.fundamentals_progress_shadow_dirty
    where user_id = p_user_id and unit_id = p_unit_id)
    into v_dirty_any;
  select count(*) into v_progress_count from public.fundamentals_unit_progress
   where user_id = p_user_id and unit_id = p_unit_id;
  select count(*) into v_session_count from public.fundamentals_final_sessions
   where user_id = p_user_id and unit_id = p_unit_id;
  if v_progress_count = 0 and v_session_count = 0 then
    v_expected_snapshot := null;
  else
    select public.fundamentals_progress_shadow_source_snapshot(p_user_id, p_unit_id)
      into v_expected_snapshot;
  end if;
  select jsonb_build_object(
    'progress', coalesce((select jsonb_agg(jsonb_build_object(
      'contentVersion', p.content_version, 'revision', p.revision) order by p.content_version)
      from public.fundamentals_unit_progress p where p.user_id = p_user_id and p.unit_id = p_unit_id), '[]'::jsonb),
    'sessions', coalesce((select jsonb_object_agg(s.session_id::text, jsonb_build_object(
      'revision', s.revision, 'state', s.state))
      from public.fundamentals_final_sessions s where s.user_id = p_user_id and s.unit_id = p_unit_id), '{}'::jsonb)
  ) into v_expected_watermarks;
  v_expected_watermarks := coalesce(v_expected_snapshot->'provenance'->'watermarks',
    jsonb_build_object('progress', '[]'::jsonb, 'sessions', '{}'::jsonb));
  v_detected := v_before is distinct from v_expected_snapshot or v_dirty_any or
    (v_before is not null and v_shadow_generation is distinct from v_generation) or
    v_before->'provenance'->'watermarks' is distinct from v_expected_watermarks;
  v_retry_performed := v_detected;
  perform public.refresh_fundamentals_progress_shadow(p_user_id, p_unit_id, v_generation);
  select snapshot, generation into v_after, v_after_generation from public.fundamentals_progress_shadow
   where user_id = p_user_id and unit_id = p_unit_id;
  -- A source write may commit after the first source read but before the
  -- refresh acquires its advisory lock. Re-read once and repair again so the
  -- audit does not report a stale shadow as a successful match.
  if v_after is distinct from v_expected_snapshot then
    v_retry_performed := true;
    select count(*) into v_progress_count from public.fundamentals_unit_progress
     where user_id = p_user_id and unit_id = p_unit_id;
    select count(*) into v_session_count from public.fundamentals_final_sessions
     where user_id = p_user_id and unit_id = p_unit_id;
    if v_progress_count = 0 and v_session_count = 0 then
      v_expected_snapshot := null;
    else
      select public.fundamentals_progress_shadow_source_snapshot(p_user_id, p_unit_id)
        into v_expected_snapshot;
    end if;
    v_expected_watermarks := coalesce(v_expected_snapshot->'provenance'->'watermarks',
      jsonb_build_object('progress', '[]'::jsonb, 'sessions', '{}'::jsonb));
    perform public.refresh_fundamentals_progress_shadow(p_user_id, p_unit_id, v_generation);
    select snapshot, generation into v_after, v_after_generation from public.fundamentals_progress_shadow
     where user_id = p_user_id and unit_id = p_unit_id;
  end if;
  v_final_match := case when v_expected_snapshot is null then v_after is null else
    coalesce(v_after_generation = v_generation, false)
    and coalesce((select count(*) from jsonb_object_keys(v_after->'answers'->'final')) = v_session_count, false)
    and not exists (select 1 from public.fundamentals_final_sessions s
      where s.user_id = p_user_id and s.unit_id = p_unit_id
        and ((v_after->'answers'->'final'->s.session_id::text->>'catalogHash') is distinct from encode(s.catalog_hash, 'hex')
          or (v_after->'answers'->'final'->s.session_id::text->>'contentVersion') is distinct from s.content_version
          or (v_after->'answers'->'final'->s.session_id::text->'questionOrder') is distinct from s.question_order
          or (v_after->'answers'->'final'->s.session_id::text->>'position')::integer is distinct from s.position
          or (v_after->'answers'->'final'->s.session_id::text->>'revision')::bigint is distinct from s.revision
          or v_after->'answers'->'final'->s.session_id::text->'responses' is distinct from s.responses)) end;
  return jsonb_build_object(
    'unitId', p_unit_id, 'generation', v_generation, 'sourceProgressCount', v_progress_count,
    'sourceSessionCount', v_session_count, 'shadowPresent', v_after is not null,
    'shadowGeneration', v_after_generation, 'dirtyBeforeRepair', v_dirty_any,
    'differenceDetected', v_detected, 'repaired', v_detected,
    'watermarksMatch', coalesce(v_after->'provenance'->'watermarks' = v_expected_watermarks, false),
    'finalSessionsMatch', v_final_match,
    'snapshotMatches', coalesce(v_after is not distinct from v_expected_snapshot, false),
    'retryPerformed', v_retry_performed
  );
end $$;

create function public.audit_fundamentals_progress_shadow_all(
  p_user_id uuid, p_expected_generation bigint
) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare
  v_generation bigint;
  v_key record;
  v_result jsonb := '[]'::jsonb;
  v_total integer := 0;
  v_detected integer := 0;
  v_repaired integer := 0;
  v_unresolved integer := 0;
  v_stale_shadow_removed integer := 0;
  v_stale_dirty_removed integer := 0;
  v_item jsonb;
begin
  if auth.role() <> 'service_role' or p_user_id is null then
    raise exception 'service role is required for shadow audit' using errcode = '42501';
  end if;
  select generation into v_generation from public.learning_state where user_id = p_user_id for share;
  if not found then raise exception 'learning state is not initialized' using errcode = '22023'; end if;
  if p_expected_generation is null or v_generation <> p_expected_generation then
    raise exception 'stale learning state' using errcode = 'PT409';
  end if;
  -- Reset holds the same owner row exclusively. Removing only older
  -- generations under this share lock cannot erase the current generation.
  delete from public.fundamentals_progress_shadow
   where user_id = p_user_id and generation <> v_generation;
  get diagnostics v_stale_shadow_removed = row_count;
  delete from public.fundamentals_progress_shadow_dirty
   where user_id = p_user_id and generation <> v_generation;
  get diagnostics v_stale_dirty_removed = row_count;
  for v_key in
    select unit_id from public.fundamentals_unit_progress where user_id = p_user_id
    union select unit_id from public.fundamentals_final_sessions where user_id = p_user_id
    union select unit_id from public.fundamentals_progress_shadow where user_id = p_user_id
    union select unit_id from public.fundamentals_progress_shadow_dirty where user_id = p_user_id
    order by unit_id
  loop
    v_item := public.audit_fundamentals_progress_shadow(p_user_id, v_key.unit_id, p_expected_generation);
    v_result := v_result || jsonb_build_array(v_item);
    v_total := v_total + 1;
    if (v_item->>'differenceDetected')::boolean then v_detected := v_detected + 1; end if;
    if (v_item->>'repaired')::boolean then v_repaired := v_repaired + 1; end if;
    if not coalesce((v_item->>'snapshotMatches')::boolean, false)
       or not coalesce((v_item->>'finalSessionsMatch')::boolean, false) then
      v_unresolved := v_unresolved + 1;
    end if;
  end loop;
  return jsonb_build_object('unitCount', v_total, 'differenceCount', v_detected,
    'repairedCount', v_repaired, 'unresolvedCount', v_unresolved,
    'staleShadowRemoved', v_stale_shadow_removed,
    'staleDirtyRemoved', v_stale_dirty_removed, 'units', v_result);
end $$;

revoke all on function public.refresh_fundamentals_progress_shadow(uuid,text,bigint), public.sync_fundamentals_progress_shadow(), public.clear_fundamentals_progress_shadow_on_reset() from public, anon, authenticated, service_role;
revoke all on function public.fundamentals_progress_shadow_source_snapshot(uuid,text) from public, anon, authenticated, service_role;
revoke all on function public.backfill_fundamentals_progress_shadow(uuid,text,bigint), public.backfill_fundamentals_progress_shadow_all() from public, anon, authenticated;
revoke all on function public.load_fundamentals_progress_shadow(bigint) from public, anon;
revoke all on function public.audit_fundamentals_progress_shadow(uuid,text,bigint) from public, anon, authenticated;
revoke all on function public.audit_fundamentals_progress_shadow_all(uuid,bigint) from public, anon, authenticated;
grant execute on function public.backfill_fundamentals_progress_shadow(uuid,text,bigint), public.backfill_fundamentals_progress_shadow_all() to service_role;
grant execute on function public.load_fundamentals_progress_shadow(bigint) to authenticated;
grant execute on function public.audit_fundamentals_progress_shadow(uuid,text,bigint) to service_role;
grant execute on function public.audit_fundamentals_progress_shadow_all(uuid,bigint) to service_role;
