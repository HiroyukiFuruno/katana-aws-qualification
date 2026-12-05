-- Dedicated-database retirement rehearsal.  This is intentionally run only
-- after the non-destructive guard has verified the source and candidate.
begin;
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
select public.assert_fundamentals_progress_current_candidate_retirement(0);
reset role;
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
select public.retire_fundamentals_progress_current_candidate(0);
reset role;
do $assert$
begin
  if to_regclass('public.fundamentals_unit_progress') is not null then
    raise exception 'legacy progress source was not removed in retirement transaction';
  end if;
  if to_regclass('public.fundamentals_progress_current_candidate') is null
     or to_regclass('public.fundamentals_final_sessions') is null
     or to_regclass('public.learning_state') is null
     or to_regclass('public.learning_events') is null then
    raise exception 'required current/history tables were removed in retirement transaction';
  end if;
  if not exists (
    select 1 from public.fundamentals_progress_current_candidate
    where unit_id = 'fundamentals.cutover-guard'
  ) then
    raise exception 'candidate progress was lost during retirement transaction';
  end if;
end $assert$;
commit;
reset role;
do $postflight$
begin
  if to_regclass('public.fundamentals_unit_progress') is not null then
    raise exception 'retirement commit left the legacy progress source table';
  end if;
  if to_regclass('public.fundamentals_progress_current_candidate') is null
     or to_regclass('public.fundamentals_final_sessions') is null
     or to_regclass('public.learning_state') is null
     or to_regclass('public.learning_events') is null then
    raise exception 'retirement commit removed a required history table';
  end if;
end $postflight$;
set role authenticated;
select set_config('request.jwt.claims', '{"sub":"78787878-7878-4787-8787-787878787878","role":"authenticated"}', false);
do $history$
declare
  v_rows jsonb;
begin
  select public.load_fundamentals_progress_current_candidate(0) into v_rows;
  if not exists (
    select 1
      from jsonb_array_elements(v_rows) row_value
     where row_value->>'unitId' in ('fundamentals.cutover-guard', 'fundamentals.cloud-concepts')
       and row_value->'snapshot'->'legacy'->'finalSessions'->'77777777-7777-4777-8777-777777777777'->>'state' = 'submitted'
       and row_value->'snapshot'->'legacy'->'finalSessions'->'77777777-7777-4777-8777-777777777777'->>'score' = '0'
  ) then
    raise exception 'old submitted final history was not resumable after progress retirement';
  end if;
end $history$;
reset role;

-- The shadow tables are migration-only. Once the candidate is authoritative,
-- removing them must not make the candidate/history read path empty.
-- Cleanup DDL is performed by the migration owner, not through a public RPC.
reset role;
drop table public.fundamentals_progress_shadow_dirty cascade;
drop table public.fundamentals_progress_shadow cascade;
reset role;
set role authenticated;
select set_config('request.jwt.claims', '{"sub":"78787878-7878-4787-8787-787878787878","role":"authenticated"}', false);
do $shadow_cleanup$
declare
  v_rows jsonb;
begin
  select public.load_fundamentals_progress_current_candidate(0) into v_rows;
  if not exists (
    select 1 from jsonb_array_elements(v_rows) row_value
     where row_value->>'unitId' = 'fundamentals.cutover-guard'
       and row_value->'snapshot'->'legacy'->'finalSessions'->'77777777-7777-4777-8777-777777777777'->>'state' = 'submitted'
  ) then
    raise exception 'candidate read failed after migration-only shadow cleanup';
  end if;
end $shadow_cleanup$;
reset role;
select 'retirement commit: final audit, legacy DROP, candidate and history preservation verified' as verification;
