-- Full non-production retirement rehearsal. All table reads use service-role audit RPCs.
begin;
set local lock_timeout = '250ms';
select set_config('request.jwt.claim.role', 'service_role', false);
select pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));

create temp table retirement_history_counts as
select value::bigint as generation,
       public.audit_fundamentals_progress_current_candidate_totals(value::bigint) as report
  from jsonb_array_elements_text(
    public.list_fundamentals_progress_current_candidate_generations()
  ) generations;

do $all_generations$
declare
  generation bigint;
  audit jsonb;
begin
  for generation in
    select h.generation from retirement_history_counts h order by h.generation
  loop
    perform public.backfill_fundamentals_progress_current_candidate(generation);
    select public.audit_fundamentals_progress_current_candidate(generation) into audit;
    if (audit->>'mismatchRows')::bigint <> 0 then
      raise exception 'candidate audit mismatch before retirement for generation %', generation;
    end if;
  end loop;
end $all_generations$;

select public.assert_fundamentals_progress_current_candidate_retirement(0);
drop table public.fundamentals_unit_progress;

savepoint reset_after_retirement_probe;
select set_config('request.jwt.claim.sub', '78787878-7878-4787-8787-787878787878', false);
select public.reset_my_learning_data(0);
rollback to reset_after_retirement_probe;
select set_config('request.jwt.claim.sub', '', false);

do $postflight$
declare
  before_report jsonb;
  after_report jsonb;
  v_generation bigint;
begin
  if to_regclass('public.fundamentals_unit_progress') is not null then
    raise exception 'legacy progress table remains after retirement';
  end if;
  if to_regclass('public.fundamentals_final_sessions') is null
     or to_regclass('public.learning_events') is null
     or to_regclass('public.learning_state') is null then
    raise exception 'required history/state table was removed';
  end if;
  for v_generation in select h.generation from retirement_history_counts h order by h.generation loop
    select h.report into before_report from retirement_history_counts h where h.generation = v_generation;
    select public.audit_fundamentals_progress_current_candidate_totals(v_generation) into after_report;
    if before_report->>'finalRows' <> after_report->>'finalRows'
       or before_report->>'eventRows' <> after_report->>'eventRows'
       or before_report->>'orphanEventRows' <> after_report->>'orphanEventRows' then
      raise exception 'history counts changed during retirement for generation %', v_generation;
    end if;
  end loop;
end $postflight$;
commit;
select 'all-generation retirement: lock, audit, legacy DROP, final/events preservation verified' as verification;
