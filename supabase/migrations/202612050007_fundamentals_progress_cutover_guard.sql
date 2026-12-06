-- #207 candidate cutover guard.  This is deliberately outside the production
-- ledger: it records the non-destructive order and blocks retirement until a
-- complete source/shadow comparison has passed.
create table public.fundamentals_progress_current_candidate_cutover (
  singleton boolean primary key default true check (singleton),
  phase text not null check (phase in ('backfill_required', 'backfilled', 'verified', 'rolled_back')),
  generation bigint not null check (generation >= 0),
  source_rows integer not null default 0 check (source_rows >= 0),
  candidate_rows integer not null default 0 check (candidate_rows >= 0),
  mismatch_rows integer not null default 0 check (mismatch_rows >= 0),
  checked_at timestamptz,
  updated_at timestamptz not null default clock_timestamp()
);
alter table public.fundamentals_progress_current_candidate_cutover enable row level security;
revoke all on table public.fundamentals_progress_current_candidate_cutover from public, anon, authenticated, service_role;
insert into public.fundamentals_progress_current_candidate_cutover(singleton, phase, generation)
values (true, 'backfill_required', 0)
on conflict (singleton) do nothing;

create function public.lock_fundamentals_progress_current_candidate_source()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
  return coalesce(new, old);
end $$;
create trigger fundamentals_current_candidate_cutover_progress_lock
before insert or update or delete on public.fundamentals_unit_progress
for each row execute function public.lock_fundamentals_progress_current_candidate_source();
create trigger fundamentals_current_candidate_cutover_session_lock
before insert or update or delete on public.fundamentals_final_sessions
for each row execute function public.lock_fundamentals_progress_current_candidate_source();

create function public.backfill_fundamentals_progress_current_candidate(p_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_source jsonb;
  v_watermarks jsonb;
  v_snapshot jsonb;
  v_row public.fundamentals_progress_current_candidate%rowtype;
  v_user uuid;
  v_unit text;
  v_user_generation bigint;
  v_event_count integer;
  v_version text;
  v_source_rows integer := 0;
  v_candidate_rows integer := 0;
begin
  if coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user) <> 'service_role'
     or p_generation is null or p_generation < 0 then
    raise exception 'candidate backfill requires service_role and a valid generation' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
  for v_user, v_unit in
    select distinct p.user_id, p.unit_id from public.fundamentals_unit_progress p
    union
    select distinct s.user_id, s.unit_id from public.fundamentals_final_sessions s
    union
    select distinct e.user_id, e.learning_context->>'unitId'
      from public.learning_events e
     where e.learning_context->>'unitId' is not null
  loop
    v_source_rows := v_source_rows + 1;
    select generation into v_user_generation from public.learning_state where user_id = v_user;
    if not found then raise exception 'learning state missing during candidate backfill' using errcode = 'PT409'; end if;
    select count(*) into v_event_count from public.learning_events
      where user_id = v_user and learning_context->>'unitId' = v_unit;
    v_source := public.fundamentals_progress_shadow_source_snapshot(v_user, v_unit);
    -- Store the same canonical timestamp representation used by the current
    -- candidate RPCs.  Without this normalization, a legacy timestamptz can
    -- be serialized with a space/offset while audit expects UTC ISO-8601.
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
    v_watermarks := coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb);
    v_source := jsonb_set(v_source, '{provenance,watermarks,events}', to_jsonb(v_event_count), true);
    v_watermarks := jsonb_set(v_watermarks, '{events}', to_jsonb(v_event_count), true);
    select * into v_row from public.fundamentals_progress_current_candidate
      where user_id = v_user and unit_id = v_unit for update;
    if found then
      v_snapshot := jsonb_set(v_row.snapshot, '{reached}', coalesce(v_source->'reached', '[]'::jsonb), true);
      v_snapshot := jsonb_set(v_snapshot, '{legacy,sourceSnapshot}', v_source, true);
      update public.fundamentals_progress_current_candidate
         set generation = v_user_generation, revision = v_row.revision + 1, snapshot = v_snapshot,
             source_watermarks = jsonb_set(v_watermarks, '{events}', to_jsonb(v_event_count), true), updated_at = clock_timestamp()
       where user_id = v_user and unit_id = v_unit;
    else
      v_snapshot := jsonb_build_object(
        'reached', coalesce(v_source->'reached', '[]'::jsonb), 'answers', '{}'::jsonb,
        'legacy', jsonb_build_object('sourceSnapshot', v_source,
          'finalSessions', coalesce(v_source->'answers'->'final', '{}'::jsonb)));
      insert into public.fundamentals_progress_current_candidate
        (user_id, unit_id, generation, revision, snapshot, source_watermarks)
      values (v_user, v_unit, v_user_generation, 1, v_snapshot,
        jsonb_set(v_watermarks, '{events}', to_jsonb(v_event_count), true));
    end if;
    v_candidate_rows := v_candidate_rows + 1;
  end loop;
  update public.fundamentals_progress_current_candidate_cutover
     set phase = 'backfilled', generation = p_generation,
         source_rows = v_source_rows, candidate_rows = v_candidate_rows,
         mismatch_rows = 0, checked_at = null, updated_at = clock_timestamp()
   where singleton;
  return jsonb_build_object('phase', 'backfilled', 'sourceRows', v_source_rows,
    'candidateRows', v_candidate_rows, 'generation', p_generation);
end $$;

create function public.audit_fundamentals_progress_current_candidate(p_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_source jsonb;
  v_watermarks jsonb;
  v_candidate public.fundamentals_progress_current_candidate%rowtype;
  v_user uuid;
  v_unit text;
  v_user_generation bigint;
  v_event_count integer;
  v_version text;
  v_source_rows integer := 0;
  v_candidate_rows integer := 0;
  v_mismatch integer := 0;
begin
  if coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user) <> 'service_role'
     or p_generation is null or p_generation < 0 then
    raise exception 'candidate audit requires service_role and a valid generation' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
  for v_user, v_unit in
    select distinct p.user_id, p.unit_id from public.fundamentals_unit_progress p
    union
    select distinct s.user_id, s.unit_id from public.fundamentals_final_sessions s
    union
    select distinct e.user_id, e.learning_context->>'unitId'
      from public.learning_events e
     where e.learning_context->>'unitId' is not null
    union
    -- A member can legitimately create a blank candidate row by opening a
    -- published lesson before completing its first step. Keep those rows in
    -- the reconciliation set, but validate them as blank seeds below because
    -- they have no legacy source key yet.
    select distinct c.user_id, c.unit_id
      from public.fundamentals_progress_current_candidate c
      join public.learning_state l on l.user_id = c.user_id
     where c.generation = l.generation
  loop
    v_source_rows := v_source_rows + 1;
    select generation into v_user_generation from public.learning_state where user_id = v_user;
    if not found then raise exception 'learning state missing during candidate audit' using errcode = 'PT409'; end if;
    select count(*) into v_event_count from public.learning_events
      where user_id = v_user and learning_context->>'unitId' = v_unit;
    v_source := public.fundamentals_progress_shadow_source_snapshot(v_user, v_unit);
    -- Legacy timestamp text can be returned with a space and an offset while
    -- candidate snapshots use canonical UTC ISO-8601. Normalize before the
    -- source/candidate comparison so audit does not report a false mismatch.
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
    select * into v_candidate from public.fundamentals_progress_current_candidate
      where user_id = v_user and unit_id = v_unit;
    if not found then
      v_mismatch := v_mismatch + 1;
      continue;
    end if;
    if v_source is null or v_source = 'null'::jsonb
       or (
         jsonb_typeof(v_source->'byVersion') = 'object'
         and (select count(*) from jsonb_object_keys(v_source->'byVersion')) = 0
         and jsonb_typeof(v_source->'answers'->'final') = 'object'
         and (select count(*) from jsonb_object_keys(v_source->'answers'->'final')) = 0
       ) then
      -- No legacy source is valid only for an untouched candidate seed. Any
      -- reached step, answer, final session, or non-blank version progress is
      -- an unexpected candidate-only mutation and must block retirement.
      if v_candidate.generation <> v_user_generation
         or v_candidate.snapshot->'reached' is distinct from '[]'::jsonb
         or v_candidate.snapshot->'answers' is distinct from '{}'::jsonb
         or v_candidate.snapshot->'legacy'->'finalSessions' is distinct from '{}'::jsonb
         or jsonb_typeof(v_candidate.snapshot->'legacy'->'sourceSnapshot'->'byVersion') is distinct from 'object'
         or exists (
           select 1
             from jsonb_each(v_candidate.snapshot->'legacy'->'sourceSnapshot'->'byVersion') version(key, value)
            where value->'reached' is distinct from '[]'::jsonb
               or value->'completedSlideIds' is distinct from '[]'::jsonb
               or value->'completedCheckpointIds' is distinct from '[]'::jsonb
               or coalesce((value->>'furthestPlanPosition')::integer, 0) <> 0
               or coalesce(value->>'resumeStage', 'slide') <> 'slide'
               or value->'resumeStepId' is distinct from 'null'::jsonb
               or value->'activeFinalSessionId' is distinct from 'null'::jsonb
               or value->'passedFinalSessionId' is distinct from 'null'::jsonb
               or value->'passedAt' is distinct from 'null'::jsonb
               or coalesce((value->>'revision')::integer, 0) <> 0
         ) then
        v_mismatch := v_mismatch + 1;
      end if;
      continue;
    end if;
    v_watermarks := coalesce(v_source->'provenance'->'watermarks', '{}'::jsonb);
    v_source := jsonb_set(v_source, '{provenance,watermarks,events}', to_jsonb(v_event_count), true);
    v_watermarks := jsonb_set(v_watermarks, '{events}', to_jsonb(v_event_count), true);
    if v_candidate.generation <> v_user_generation or v_candidate.source_watermarks is distinct from v_watermarks
       or v_candidate.snapshot->'legacy'->'sourceSnapshot' is distinct from v_source then
      v_mismatch := v_mismatch + 1;
    end if;
  end loop;
  select count(*) into v_candidate_rows
    from public.fundamentals_progress_current_candidate c
    join public.learning_state l on l.user_id = c.user_id
   where c.generation = l.generation;
  if v_candidate_rows <> v_source_rows then v_mismatch := v_mismatch + abs(v_candidate_rows - v_source_rows); end if;
  update public.fundamentals_progress_current_candidate_cutover
     set phase = case when v_mismatch = 0 then 'verified' else 'backfilled' end,
         generation = p_generation, source_rows = v_source_rows,
         candidate_rows = v_candidate_rows, mismatch_rows = v_mismatch,
         checked_at = clock_timestamp(), updated_at = clock_timestamp()
   where singleton;
  return jsonb_build_object('phase', case when v_mismatch = 0 then 'verified' else 'backfilled' end,
    'sourceRows', v_source_rows, 'candidateRows', v_candidate_rows,
    'mismatchRows', v_mismatch, 'generation', p_generation);
end $$;

create function public.rollback_fundamentals_progress_current_candidate_cutover(p_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
begin
  if coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user) <> 'service_role'
     or p_generation is null or p_generation < 0 then
    raise exception 'candidate rollback requires service_role and a valid generation' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
  update public.fundamentals_progress_current_candidate_cutover
     set phase = 'rolled_back', generation = p_generation, updated_at = clock_timestamp()
   where singleton;
  return jsonb_build_object('phase', 'rolled_back', 'generation', p_generation);
end $$;

create function public.assert_fundamentals_progress_current_candidate_retirement(p_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_state public.fundamentals_progress_current_candidate_cutover%rowtype;
  v_audit jsonb;
begin
  if coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user) <> 'service_role'
     or p_generation is null or p_generation < 0 then
    raise exception 'candidate retirement requires service_role and a valid generation' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
  select public.audit_fundamentals_progress_current_candidate(p_generation) into v_audit;
  select * into v_state from public.fundamentals_progress_current_candidate_cutover where singleton;
  if not found or v_state.phase <> 'verified' or v_state.generation <> p_generation
     or v_state.mismatch_rows <> 0 or v_audit->>'mismatchRows' <> '0'
     or to_regclass('public.fundamentals_unit_progress') is null
     or to_regclass('public.fundamentals_final_sessions') is null
     or to_regclass('public.learning_events') is null then
    raise exception 'candidate retirement is not verified; legacy source remains required' using errcode = 'PT409';
  end if;
  return jsonb_build_object('phase', 'verified', 'legacySourcePresent', true,
    'sourceRows', v_state.source_rows, 'candidateRows', v_state.candidate_rows,
    'generation', p_generation, 'dropAllowedInRehearsal', true);
end $$;

-- The retirement rehearsal must not grant direct table reads to service_role.
-- Keep the complete source/history count behind the same security-definer
-- boundary used by the backfill/audit RPCs.
create function public.audit_fundamentals_progress_current_candidate_totals(p_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_source_rows bigint;
  v_candidate_rows bigint;
  v_final_rows bigint;
  v_event_rows bigint;
  v_orphan_event_rows bigint;
begin
  if coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user) <> 'service_role'
     or p_generation is null or p_generation < 0 then
    raise exception 'candidate totals audit requires service_role and a valid generation' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
  if to_regclass('public.fundamentals_unit_progress') is null then
    with source_keys as (
      select s.user_id, s.unit_id from public.fundamentals_final_sessions s
      join public.learning_state l on l.user_id = s.user_id where l.generation = p_generation
      union
      select e.user_id, e.learning_context->>'unitId' from public.learning_events e
      join public.learning_state l on l.user_id = e.user_id
      where l.generation = p_generation and e.learning_context->>'unitId' is not null
    ) select count(*) into v_source_rows from source_keys;
  else
    with source_keys as (
      select p.user_id, p.unit_id from public.fundamentals_unit_progress p
      join public.learning_state l on l.user_id = p.user_id where l.generation = p_generation
      union
      select s.user_id, s.unit_id from public.fundamentals_final_sessions s
      join public.learning_state l on l.user_id = s.user_id where l.generation = p_generation
      union
      select e.user_id, e.learning_context->>'unitId' from public.learning_events e
      join public.learning_state l on l.user_id = e.user_id
      where l.generation = p_generation and e.learning_context->>'unitId' is not null
    ) select count(*) into v_source_rows from source_keys;
  end if;
  select count(*) into v_candidate_rows
    from public.fundamentals_progress_current_candidate c
   where c.generation = p_generation;
  select count(*) into v_final_rows
    from public.fundamentals_final_sessions s
    join public.learning_state l on l.user_id = s.user_id
   where l.generation = p_generation;
  select count(*) into v_event_rows
    from public.learning_events e
    join public.learning_state l on l.user_id = e.user_id
   where l.generation = p_generation;
  select count(*) into v_orphan_event_rows
    from public.learning_events e
    left join public.learning_state l on l.user_id = e.user_id
   where l.user_id is null;
  return jsonb_build_object(
    'generation', p_generation,
    'sourceRows', v_source_rows,
    'candidateRows', v_candidate_rows,
    'finalRows', v_final_rows,
    'eventRows', v_event_rows,
    'orphanEventRows', v_orphan_event_rows
  );
end $$;

create function public.list_fundamentals_progress_current_candidate_generations()
returns jsonb language sql security definer set search_path = public, auth, extensions as $$
  select coalesce(jsonb_agg(generation order by generation), '[]'::jsonb)
    from (
      select distinct generation from public.learning_state
      union
      select distinct generation from public.fundamentals_progress_current_candidate
    ) generations
$$;

-- Keep the existing reset contract valid after legacy progress retirement.
-- The old table is optional only at this boundary; history tables remain
-- cleared by the established reset semantics and the generation trigger clears
-- candidate JSONB/receipts atomically.
create or replace function public.reset_my_learning_data(p_expected_generation bigint)
returns bigint language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_user();
  v_generation bigint;
begin
  if p_expected_generation is null or p_expected_generation < 0 then
    raise exception 'invalid learning generation' using errcode = '22023';
  end if;
  select generation into v_generation from public.learning_state
    where user_id = v_user_id for update;
  if not found then
    raise exception 'learning state is not initialized' using errcode = '22023';
  end if;
  if v_generation <> p_expected_generation then
    raise exception 'stale learning state' using errcode = 'PT409';
  end if;
  if to_regclass('public.fundamentals_unit_progress') is not null then
    execute 'delete from public.fundamentals_unit_progress where user_id = $1' using v_user_id;
  end if;
  delete from public.fundamentals_final_sessions where user_id = v_user_id;
  delete from public.learning_events where user_id = v_user_id;
  delete from public.exam_sessions where user_id = v_user_id;
  delete from public.earned_certifications where user_id = v_user_id;
  delete from public.assessment_answers where user_id = v_user_id;
  delete from public.migration_manifests where user_id = v_user_id;
  delete from public.roadmap_profiles where user_id = v_user_id;
  update public.learning_state set generation = generation + 1
    where user_id = v_user_id returning generation into v_generation;
  return v_generation;
end $$;

revoke all on function public.backfill_fundamentals_progress_current_candidate(bigint),
  public.audit_fundamentals_progress_current_candidate(bigint),
  public.audit_fundamentals_progress_current_candidate_totals(bigint),
  public.list_fundamentals_progress_current_candidate_generations(),
  public.rollback_fundamentals_progress_current_candidate_cutover(bigint),
  public.assert_fundamentals_progress_current_candidate_retirement(bigint)
  from public, anon, authenticated;
grant execute on function public.backfill_fundamentals_progress_current_candidate(bigint),
  public.audit_fundamentals_progress_current_candidate(bigint),
  public.audit_fundamentals_progress_current_candidate_totals(bigint),
  public.list_fundamentals_progress_current_candidate_generations(),
  public.rollback_fundamentals_progress_current_candidate_cutover(bigint),
  public.assert_fundamentals_progress_current_candidate_retirement(bigint) to service_role;
