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

-- Open tabs keep the original RPC names.  After retirement these names must
-- still enforce the same owner/generation boundary while delegating to the
-- candidate store (and not to the dropped legacy/shadow tables).
set role authenticated;
select set_config('request.jwt.claims', '{"sub":"78787878-7878-4787-8787-787878787878","role":"authenticated"}', false);
do $legacy_rpc$
declare
  v_snapshot jsonb;
  v_revision bigint;
  v_summary jsonb;
  v_result jsonb;
begin
  select public.load_fundamentals_snapshot('fundamentals.cutover-guard', 'guard-v1', 0)
    into v_snapshot;
  v_revision := (v_snapshot->'progress'->>'revision')::bigint;
  if v_revision is null then
    raise exception 'retired load wrapper omitted candidate revision';
  end if;
  select public.record_fundamentals_step(
    'fundamentals.cutover-guard', 'guard-v1', 'slide', 'guard-slide', null,
    v_revision, 0, '78787878-7878-4787-8787-787878787880', 10
  ) into v_result;
  if v_result->>'unitId' <> 'fundamentals.cutover-guard' then
    raise exception 'retired record wrapper returned the wrong unit';
  end if;
  select public.load_fundamentals_snapshot('fundamentals.cutover-guard', 'guard-v1', 0)
    into v_snapshot;
  v_revision := (v_snapshot->'progress'->>'revision')::bigint;
  select public.record_fundamentals_step_current_candidate(
    'fundamentals.cutover-guard', 'guard-v1', 'checkpoint', 'guard-check',
    '["choice-a"]'::jsonb, v_revision, 0, '89898989-8989-4899-8899-898989898989', 10
  ) into v_result;
  if v_result->'snapshot'->'answers'->'checkpoints'->'guard-question' is distinct from '["choice-a"]'::jsonb
     or v_result->'snapshot'->'answers'->'checkpoints' ? 'guard-check' then
    raise exception 'retired checkpoint answer was keyed by step ID instead of question ID';
  end if;
  select public.load_fundamentals_progress_summaries(
    '[{"unitId":"fundamentals.cutover-guard","contentVersion":"guard-v1"}]'::jsonb, 0
  ) into v_summary;
  if jsonb_array_length(v_summary) <> 1 then
    raise exception 'retired summary wrapper returned an unexpected result';
  end if;
  select public.finalize_fundamentals_final(
    '77777777-7777-4777-8777-777777777777', 1, 0
  ) into v_result;
  if v_result->>'unitId' <> 'fundamentals.cutover-guard' then
    raise exception 'retired finalize wrapper returned the wrong unit';
  end if;
end $legacy_rpc$;
reset role;

-- If the candidate answer is unavailable, the current loader must recover the
-- same question ID from the immutable learning event rather than a step ID.
set role postgres;
update public.fundamentals_progress_current_candidate
   set snapshot = jsonb_set(snapshot, '{answers,checkpoints}', '{}'::jsonb, true)
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
reset role;
set role authenticated;
select set_config('request.jwt.claims', '{"sub":"78787878-7878-4787-8787-787878787878","role":"authenticated"}', false);
do $checkpoint_fallback$
begin
  if public.load_fundamentals_checkpoint_selection_current_candidate(
       'fundamentals.cutover-guard', 'guard-v1', 'guard-question', 1, 'guard-v1', 0
     ) is distinct from '["choice-a"]'::jsonb then
    raise exception 'learning_events checkpoint fallback did not restore selection';
  end if;
end $checkpoint_fallback$;
reset role;

-- The shadow tables are migration-only. Once the candidate is authoritative,
-- removing them must not make the candidate/history read path empty.
-- Cleanup DDL is performed by the migration owner, not through a public RPC.
reset role;
do $cleanup$
begin
  if to_regclass('public.fundamentals_progress_shadow_dirty') is not null then
    execute 'drop table public.fundamentals_progress_shadow_dirty cascade';
  end if;
  if to_regclass('public.fundamentals_progress_shadow') is not null then
    execute 'drop table public.fundamentals_progress_shadow cascade';
  end if;
end $cleanup$;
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
