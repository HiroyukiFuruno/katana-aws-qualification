-- Full non-production retirement rehearsal. All table reads use service-role audit RPCs.
begin;
set local lock_timeout = '250ms';
select set_config('request.jwt.claim.role', 'service_role', false);

-- Preserve a candidate-only checkpoint answer while the legacy source is
-- audited and retired; the post-retirement load must expose this value.
set local role postgres;
update public.fundamentals_progress_current_candidate
   set snapshot = jsonb_set(
     snapshot,
     '{answers}',
     '{"checkpoints":{"guard-question":["choice-a"]}}'::jsonb,
     true
   )
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
reset role;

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

-- Two-connection rehearsal: a legacy writer holds its row lock while the
-- retirement transaction waits for the table lock.  The writer must finish,
-- then retirement must complete without a deadlock and roll back cleanly.
commit;
begin;
do $retirement_race$
declare
  v_waiting boolean := false;
  v_result text;
  v_discard bigint;
begin
  perform dblink_connect(
    'retirement_writer',
    'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=retirement-writer'
  );
  perform dblink_connect(
    'retirement_rpc',
    'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=retirement-rpc options=''-c statement_timeout=3000'''
  );
  perform dblink_exec('retirement_writer', 'set role postgres');
  perform dblink_exec(
    'retirement_writer',
    $outer$do $inner$begin perform set_config('request.jwt.claims','{"sub":"78787878-7878-4787-8787-787878787878","role":"authenticated"}',false); end$inner$;$outer$
  );
  perform dblink_exec('retirement_writer', 'begin');
  perform dblink_exec(
    'retirement_writer',
    $outer$do $inner$begin perform 1 from public.fundamentals_unit_progress
      where user_id = '78787878-7878-4787-8787-787878787878'
        and unit_id = 'fundamentals.cutover-guard' for update; end$inner$;$outer$
  );
  perform dblink_exec('retirement_rpc', 'set role service_role');
  perform dblink_exec('retirement_rpc', $outer$do $inner$begin perform set_config('request.jwt.claim.role','service_role',false); end$inner$;$outer$);
  perform dblink_exec('retirement_rpc', 'begin');
  perform dblink_send_query(
    'retirement_rpc',
    $$select public.retire_fundamentals_progress_current_candidate(0)$$
  );
  for attempt in 1..50 loop
    select exists (
      select 1 from pg_stat_activity
       where application_name = 'retirement-rpc'
         and wait_event_type = 'Lock'
    ) into v_waiting;
    exit when v_waiting;
    perform pg_sleep(0.01);
  end loop;
  if not v_waiting then
    raise exception 'retirement connection did not wait for the writer lock';
  end if;
  perform dblink_exec('retirement_writer', 'commit');
  select string_agg(result, E'\n') into v_result from dblink_get_result('retirement_rpc') as result(result text);
  select count(*) into v_discard from dblink_get_result('retirement_rpc') as result(result text);
  if v_result is null then
    raise exception 'retirement returned no result after writer commit';
  end if;
  perform dblink_exec('retirement_rpc', 'rollback');
  perform dblink_disconnect('retirement_writer');
  perform dblink_disconnect('retirement_rpc');
exception when others then
  begin perform dblink_exec('retirement_writer', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('retirement_rpc', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('retirement_writer'); exception when others then null; end;
  begin perform dblink_disconnect('retirement_rpc'); exception when others then null; end;
  raise;
end $retirement_race$;

select public.assert_fundamentals_progress_current_candidate_retirement(0);
drop table public.fundamentals_unit_progress;
set role authenticated;
select set_config('request.jwt.claim.sub', '78787878-7878-4787-8787-787878787878', false);
do $candidate_load$
declare
  v_rows jsonb;
begin
  select public.load_fundamentals_progress_current_candidate(0) into v_rows;
  if not exists (
    select 1 from jsonb_array_elements(v_rows) row_value
     where row_value->'snapshot'->'answers'->'checkpoints'->'guard-question'->>0 = 'choice-a'
  ) then
    raise exception 'candidate-only checkpoint answer was not readable after legacy removal: %', v_rows;
  end if;
end $candidate_load$;
reset role;

savepoint reset_after_retirement_probe;
select set_config('request.jwt.claim.sub', '78787878-7878-4787-8787-787878787878', false);
insert into public.exam_sessions(
  user_id, exam_id, start_hash, certification_id, source_version,
  question_order, legacy_import
) values (
  '78787878-7878-4787-8787-787878787878',
  '78787878-7878-4787-8787-787878787870',
  extensions.digest('reset-exam', 'sha256'), 'reset-exam', 'reset-v1', '[]'::jsonb, true
);
insert into public.exam_responses(user_id, exam_id, question_key, selected, duration_ms)
values ('78787878-7878-4787-8787-787878787878', '78787878-7878-4787-8787-787878787870', 'q1', '[]'::jsonb, 0);
insert into public.earned_certifications(user_id, certification_id)
values ('78787878-7878-4787-8787-787878787878', 'reset-cert');
insert into public.assessment_answers(user_id, assessment_id, answer)
values ('78787878-7878-4787-8787-787878787878', 'reset-assessment', 1);
insert into public.migration_manifests(
  user_id, manifest_id, source_name, source_schema_version, source_fingerprint, declared_rows
) values (
  '78787878-7878-4787-8787-787878787878',
  '78787878-7878-4787-8787-787878787871', 'profile-local-storage', 1,
  repeat('a', 64), 1
);
insert into public.roadmap_profiles(user_id, revision)
values ('78787878-7878-4787-8787-787878787878', 1);
select public.reset_my_learning_data(0);
do $reset_contract$
begin
  if exists (select 1 from public.exam_sessions where user_id = '78787878-7878-4787-8787-787878787878')
     or exists (select 1 from public.earned_certifications where user_id = '78787878-7878-4787-8787-787878787878')
     or exists (select 1 from public.assessment_answers where user_id = '78787878-7878-4787-8787-787878787878')
     or exists (select 1 from public.migration_manifests where user_id = '78787878-7878-4787-8787-787878787878')
     or exists (select 1 from public.roadmap_profiles where user_id = '78787878-7878-4787-8787-787878787878') then
    raise exception 'retired reset did not preserve the established deletion contract';
  end if;
end $reset_contract$;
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
