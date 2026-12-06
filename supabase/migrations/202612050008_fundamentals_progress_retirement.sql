-- Formal, service-only retirement.  The old progress table is the only
-- removable source; final_sessions and learning_events remain history.
alter table public.fundamentals_progress_current_candidate_cutover
  drop constraint if exists fundamentals_progress_current_candidate_cutover_phase_check;
alter table public.fundamentals_progress_current_candidate_cutover
  add constraint fundamentals_progress_current_candidate_cutover_phase_check
  check (phase in ('backfill_required', 'backfilled', 'verified', 'retired', 'rolled_back'));

create or replace function public.retire_fundamentals_progress_current_candidate(
  p_generation bigint
)
returns jsonb
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_state public.fundamentals_progress_current_candidate_cutover%rowtype;
  v_gate jsonb;
  v_final_before bigint;
  v_event_before bigint;
  v_candidate_before bigint;
  v_final_after bigint;
  v_event_after bigint;
  v_candidate_after bigint;
begin
  if coalesce(nullif(current_setting('request.jwt.claim.role', true), ''), current_user) <> 'service_role'
     or p_generation is null or p_generation < 0 then
    raise exception 'candidate retirement requires service_role and a valid generation'
      using errcode = '42501';
  end if;
  if to_regclass('public.fundamentals_unit_progress') is null then
    raise exception 'legacy progress source is already absent' using errcode = 'PT409';
  end if;

  -- Existing reset/save paths lock learning_state before touching source rows.
  -- Take those locks before the shared cutover lock so reset cannot deadlock
  -- with this operation while it advances a user's generation.
  perform 1 from public.learning_state for update;
  -- A legacy DML trigger may already hold a row lock while waiting for the
  -- cutover advisory lock.  Acquire the table lock first so retirement waits
  -- for that DML to finish before taking the advisory lock; this prevents
  -- the reverse lock order from deadlocking retirement and a writer.
  lock table public.fundamentals_unit_progress in access exclusive mode;
  perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));

  select count(*) into v_final_before from public.fundamentals_final_sessions;
  select count(*) into v_event_before from public.learning_events;
  select count(*) into v_candidate_before from public.fundamentals_progress_current_candidate;
  select public.assert_fundamentals_progress_current_candidate_retirement(p_generation) into v_gate;
  if v_gate->>'dropAllowedInRehearsal' <> 'true' then
    raise exception 'candidate retirement gate is not open: %', v_gate using errcode = 'PT409';
  end if;
  select * into v_state from public.fundamentals_progress_current_candidate_cutover where singleton;
  if not found or v_state.phase <> 'verified' or v_state.generation <> p_generation
     or v_state.mismatch_rows <> 0 then
    raise exception 'candidate retirement state is not verified' using errcode = 'PT409';
  end if;

  -- DDL is deliberately in this transaction. Any postflight failure rolls
  -- back the DROP and leaves the legacy source available for recovery.
  execute 'drop table public.fundamentals_unit_progress';
  -- Install the compatibility boundary only after the DROP.  Open tabs and
  -- queued requests retain the old RPC names, while their transaction now
  -- targets the candidate row and retained final/event history.
  perform public.install_fundamentals_current_candidate_retired_rpc_wrappers();
  if to_regclass('public.fundamentals_unit_progress') is not null
     or to_regclass('public.fundamentals_final_sessions') is null
     or to_regclass('public.learning_events') is null
     or to_regclass('public.fundamentals_progress_current_candidate') is null then
    raise exception 'candidate retirement postflight failed' using errcode = 'PT409';
  end if;
  select count(*) into v_final_after from public.fundamentals_final_sessions;
  select count(*) into v_event_after from public.learning_events;
  select count(*) into v_candidate_after from public.fundamentals_progress_current_candidate;
  if v_final_before <> v_final_after or v_event_before <> v_event_after
     or v_candidate_before <> v_candidate_after then
    raise exception 'candidate retirement changed retained data' using errcode = 'PT409';
  end if;
  update public.fundamentals_progress_current_candidate_cutover
     set phase = 'retired', updated_at = clock_timestamp()
   where singleton;
  return jsonb_build_object(
    'phase', 'retired', 'generation', p_generation,
    'finalRows', v_final_after, 'eventRows', v_event_after,
    'candidateRows', v_candidate_after, 'legacySourcePresent', false
  );
end $$;

revoke all on function public.retire_fundamentals_progress_current_candidate(bigint)
  from public, anon, authenticated;
grant execute on function public.retire_fundamentals_progress_current_candidate(bigint)
  to service_role;
