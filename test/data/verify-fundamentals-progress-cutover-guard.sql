-- Non-destructive cutover rehearsal.  No user identifiers are emitted.
create extension if not exists dblink;
insert into auth.users(id, email)
values ('78787878-7878-4787-8787-787878787878', 'cutover-guard@example.test');
insert into public.learning_state(user_id)
values ('78787878-7878-4787-8787-787878787878');
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values ('fundamentals.cutover-guard', 'guard-v1', extensions.digest('cutover-guard', 'sha256'),
  jsonb_build_array(
    jsonb_build_object('position',1,'kind','slide','id','guard-slide','required',true),
    jsonb_build_object('position',2,'kind','checkpoint','id','guard-check','required',true,
      'question',jsonb_build_object('questionId','guard-question','revision',1,'sourceVersion','guard-v1',
        'category','cutover','selectionPolarity','correct','requiredChoices',1,
        'explanationRef','guard-check-explanation',
        'choiceIds',jsonb_build_array('choice-a','choice-b'),'correctChoiceIds',jsonb_build_array('choice-a')))
  ), (select jsonb_agg(jsonb_build_object(
    'position', item - 1, 'questionId', 'guard-final-' || item, 'revision', 1,
    'sourceVersion', 'guard-v1', 'category', 'cutover', 'selectionPolarity', 'correct',
    'requiredChoices', 1, 'choiceIds', jsonb_build_array('choice-a','choice-b'),
    'correctChoiceIds', jsonb_build_array('choice-a')
  ) order by item) from generate_series(1,12) questions(item)));
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values ('fundamentals.cutover-guard', 'guard-v2', extensions.digest('cutover-guard-v2', 'sha256'),
  '[{"position":1,"kind":"slide","id":"guard-slide-v2","required":true}]'::jsonb,
  (select jsonb_agg(jsonb_build_object(
    'position', item - 1, 'questionId', 'guard-v2-final-' || item, 'revision', 1,
    'sourceVersion', 'guard-v2', 'category', 'cutover', 'selectionPolarity', 'correct',
    'requiredChoices', 1, 'choiceIds', jsonb_build_array('choice-a','choice-b'),
    'correctChoiceIds', jsonb_build_array('choice-a')
  ) order by item) from generate_series(1,12) questions(item)));
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values ('fundamentals.summary-unstarted', 'summary-v1', extensions.digest('summary-unstarted', 'sha256'),
  '[{"position":1,"kind":"slide","id":"summary-slide","required":true}]'::jsonb, '[]'::jsonb);
insert into public.fundamentals_unit_progress(
  user_id, unit_id, content_version, completed_slide_ids, furthest_plan_position, revision
) values (
  '78787878-7878-4787-8787-787878787878', 'fundamentals.cutover-guard', 'guard-v1',
  '["guard-slide"]', 1, 1
);
insert into auth.users(id, email)
values ('80808080-8080-4808-8080-808080808080', 'cutover-guard-events@example.test');
insert into public.learning_state(user_id)
values ('80808080-8080-4808-8080-808080808080');
insert into public.learning_events(
  user_id, event_id, payload_hash, schema_version, certification_id, question_id,
  question_revision, source_version, category, mode, answered_at, selected,
  correct, is_correct, duration_ms, attempt_number, prior_incorrect_count,
  review_correct, reward, fundamentals_session_id, learning_context,
  selection_polarity, required_choices
) values (
  '80808080-8080-4808-8080-808080808080',
  '88888888-8888-4888-8888-888888888888',
  extensions.digest('cutover-event', 'sha256'), 1, 'fundamentals',
  'cutover-question', 1, 'guard-v1', 'cutover', 'study', clock_timestamp(),
  '["choice-a"]'::jsonb, '["choice-a"]'::jsonb, true, 1000, 1, 0, null, 1,
  null,
  '{"kind":"lesson-checkpoint","unitId":"fundamentals.cutover-guard","contentVersion":"guard-v1","stepId":"guard-slide","position":1}'::jsonb,
  'correct', 1
);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  submitted_at, submitted_received_at, submission_hash, revision
) values (
  '78787878-7878-4787-8787-787878787878', '77777777-7777-4777-8777-777777777777',
  'fundamentals.cutover-guard', 'guard-v1', extensions.digest('cutover-guard', 'sha256'),
  extensions.digest('cutover-guard-start', 'sha256'), '[]'::jsonb, '{}'::jsonb, 0, 'submitted', 0,
  10, false, clock_timestamp(), clock_timestamp(), extensions.digest('cutover-guard-submission', 'sha256'), 1
);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  submitted_at, submitted_received_at, submission_hash, revision
) values (
  '78787878-7878-4787-8787-787878787878', '66666666-6666-4666-8666-666666666666',
  'fundamentals.cutover-guard', 'guard-v1', extensions.digest('cutover-guard', 'sha256'),
  extensions.digest('cutover-guard-passed-start', 'sha256'), '[]'::jsonb, '{}'::jsonb, 0,
  'submitted', 12, 10, true, clock_timestamp() - interval '1 hour',
  clock_timestamp() - interval '1 hour', extensions.digest('cutover-guard-passed', 'sha256'), 1
);
update public.fundamentals_unit_progress
   set passed_final_session_id = '66666666-6666-4666-8666-666666666666',
       passed_at = (select submitted_at from public.fundamentals_final_sessions
                     where session_id = '66666666-6666-4666-8666-666666666666')
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard'
   and content_version = 'guard-v1';
insert into auth.users(id, email)
values ('79797979-7979-4797-8797-797979797979', 'cutover-guard-second@example.test');
insert into public.learning_state(user_id)
values ('79797979-7979-4797-8797-797979797979');
update public.learning_state set generation = 1
 where user_id = '79797979-7979-4797-8797-797979797979';
insert into public.fundamentals_unit_progress(
  user_id, unit_id, content_version, completed_slide_ids, furthest_plan_position, revision
) values (
  '79797979-7979-4797-8797-797979797979', 'fundamentals.cutover-guard', 'guard-v1',
  '["guard-slide"]', 1, 1
);
-- Simulate a missed shadow row: the guard must reject retirement until the
-- explicit all-source backfill has repaired it.
delete from public.fundamentals_progress_current_candidate
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
delete from public.fundamentals_progress_current_candidate
 where user_id = '79797979-7979-4797-8797-797979797979'
   and unit_id = 'fundamentals.cutover-guard';

set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
do $test$
declare v_result jsonb;
begin
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if (v_result->>'mismatchRows')::integer = 0 then
    raise exception 'audit did not block before backfill: %', v_result;
  end if;
  begin
    perform public.assert_fundamentals_progress_current_candidate_retirement(0);
    raise exception 'retirement passed before backfill';
  exception when sqlstate 'PT409' then null; end;
  begin
    perform public.retire_fundamentals_progress_current_candidate(0);
    raise exception 'formal retirement passed before backfill';
  exception when sqlstate 'PT409' then null; end;
  if to_regclass('public.fundamentals_unit_progress') is null then
    raise exception 'failed retirement did not roll back the legacy source';
  end if;
  select public.backfill_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'backfilled' or v_result->>'sourceRows' <> '3' then
    raise exception 'backfill result is invalid: %', v_result;
  end if;
  set local role postgres;
  if not exists (
    select 1
      from public.fundamentals_progress_current_candidate candidate
      join public.fundamentals_final_sessions session
        on session.user_id = candidate.user_id
       and session.unit_id = candidate.unit_id
       and session.content_version = 'guard-v1'
       and session.passed
     where candidate.user_id = '78787878-7878-4787-8787-787878787878'
       and candidate.unit_id = 'fundamentals.cutover-guard'
       and candidate.snapshot->'legacy'->'sourceSnapshot'->'byVersion'->'guard-v1'->>'passedAt'
         = to_char(session.submitted_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')
  ) then
    raise exception 'backfill did not preserve a passedAt timestamp in canonical UTC ISO format';
  end if;
  reset role;
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'verified' or v_result->>'mismatchRows' <> '0' then
    raise exception 'clean audit did not verify: %', v_result;
  end if;
  -- A published version added after the legacy row must initialize only that
  -- version while preserving the existing version and advancing the CAS.
  -- The internal seed function is intentionally not executable by postgres or
  -- service_role. Exercise the authenticated wrapper used by the client.
  set local role authenticated;
  perform set_config('request.jwt.claim.sub', '78787878-7878-4787-8787-787878787878', false);
  perform set_config('request.jwt.claim.role', 'authenticated', false);
  select public.ensure_fundamentals_progress_current_candidate_for_current_user(
    'fundamentals.cutover-guard', 'guard-v2', 0
  ) into v_result;
  if v_result->'snapshot'->'legacy'->'sourceSnapshot'->'byVersion'->'guard-v2' is null then
    raise exception 'published new version was not initialized: %', v_result;
  end if;
  if v_result->>'revision' <> '2' then
    raise exception 'new version initialization did not advance candidate revision: %', v_result;
  end if;
  begin
    perform public.ensure_fundamentals_progress_current_candidate_for_current_user(
      'fundamentals.cutover-guard', 'unknown-version', 0
    );
    raise exception 'unknown published version was accepted';
  exception when sqlstate '22023' then null; end;
  -- A summary request containing an untouched published unit must return the
  -- zero-progress row instead of dropping that unit from the dashboard.
  reset role;
  set role authenticated;
  perform set_config('request.jwt.claim.sub', '78787878-7878-4787-8787-787878787878', false);
  select public.load_fundamentals_progress_current_candidate_summaries(
    '[{"unitId":"fundamentals.cutover-guard","contentVersion":"guard-v1"},{"unitId":"fundamentals.summary-unstarted","contentVersion":"summary-v1"}]'::jsonb,
    0
  ) into v_result;
  if jsonb_array_length(v_result) <> 2 then
    raise exception 'summary omitted an untouched unit: %', v_result;
  end if;
  if not exists (
    select 1 from jsonb_array_elements(v_result) item
     where item->>'unitId' = 'fundamentals.summary-unstarted'
       and (item->>'completedSlides')::integer = 0
       and (item->>'totalSlides')::integer = 1
  ) then
    raise exception 'untouched unit summary was not zero-progress: %', v_result;
  end if;
  if not exists (
    select 1 from jsonb_array_elements(v_result) item
     where item->>'unitId' = 'fundamentals.cutover-guard'
       and item->>'passedAt' is not null
  ) then
    raise exception 'summary lost the earlier passedAt after a later failed final: %', v_result;
  end if;
  set role service_role;
  perform set_config('request.jwt.claim.role', 'service_role', false);
  -- A checkpoint answer may exist only on the candidate side while the old
  -- source has no equivalent selection. Backfill must preserve it and the
  -- normal candidate load must expose the same value to the client.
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
  select public.backfill_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'backfilled' then
    raise exception 'candidate-only answer backfill failed: %', v_result;
  end if;
  set local role postgres;
  select jsonb_build_array(jsonb_build_object('snapshot', snapshot))
    into v_result
    from public.fundamentals_progress_current_candidate
   where user_id = '78787878-7878-4787-8787-787878787878'
     and unit_id = 'fundamentals.cutover-guard';
  reset role;
  if not exists (
    select 1 from jsonb_array_elements(v_result) row_value
     where row_value->'snapshot'->'answers'->'checkpoints'->'guard-question'->>0 = 'choice-a'
  ) then
    raise exception 'candidate-only checkpoint answer was lost during backfill: %', v_result;
  end if;
  -- The final response payload is part of the source snapshot.  Tampering
  -- with it must be observable even when progress/watermarks still match.
  set local role postgres;
  update public.fundamentals_progress_current_candidate
     set snapshot = jsonb_set(
       snapshot,
       '{legacy,sourceSnapshot,answers}',
       '{"final":{}}'::jsonb,
       true
     )
   where user_id = '78787878-7878-4787-8787-787878787878'
     and unit_id = 'fundamentals.cutover-guard';
  reset role;
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if (v_result->>'mismatchRows')::integer = 0 then
    raise exception 'audit ignored a changed final response payload';
  end if;
  select public.backfill_fundamentals_progress_current_candidate(0) into v_result;
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'verified' or v_result->>'mismatchRows' <> '0' then
    raise exception 'final response repair did not restore audit equality: %', v_result;
  end if;
  select public.assert_fundamentals_progress_current_candidate_retirement(0) into v_result;
  if v_result->>'dropAllowedInRehearsal' <> 'true' then
    raise exception 'verified retirement gate did not open: %', v_result;
  end if;
end $test$;
reset role;
begin;
set local role service_role;
select set_config('request.jwt.claim.role', 'service_role', true);
do $retirement_timestamp_test$
declare v_result jsonb;
begin
  select public.retire_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'retired' then
    raise exception 'retirement did not complete after timestamp audit: %', v_result;
  end if;
  if to_regclass('public.fundamentals_unit_progress') is not null then
    raise exception 'retirement left the legacy progress source present';
  end if;
end $retirement_timestamp_test$;
rollback;
reset role;
set local role postgres;
update public.fundamentals_unit_progress
   set completed_slide_ids = '["guard-slide", "guard-slide-2"]', revision = revision + 1
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
delete from public.fundamentals_progress_current_candidate
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
reset role;
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
do $test$
declare v_result jsonb;
begin
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'backfilled' or (v_result->>'mismatchRows')::integer = 0 then
    raise exception 'source mutation was not detected: %', v_result;
  end if;
  begin
    perform public.assert_fundamentals_progress_current_candidate_retirement(0);
    raise exception 'retirement passed after source mutation';
  exception when sqlstate 'PT409' then null; end;
  select public.rollback_fundamentals_progress_current_candidate_cutover(0) into v_result;
  if v_result->>'phase' <> 'rolled_back' then raise exception 'rollback failed: %', v_result; end if;
  perform public.backfill_fundamentals_progress_current_candidate(0);
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'verified' then raise exception 'repair audit failed: %', v_result; end if;
end $test$;

reset role;
do $test$
declare v_event_count integer;
begin
  select count(*) into v_event_count
    from public.learning_events
   where user_id = '80808080-8080-4808-8080-808080808080'
     and learning_context->>'unitId' = 'fundamentals.cutover-guard';
  if v_event_count <> 1 then raise exception 'events-only source was not retained'; end if;
  if not exists (
    select 1 from public.fundamentals_progress_current_candidate c
     where c.user_id = '80808080-8080-4808-8080-808080808080'
       and c.unit_id = 'fundamentals.cutover-guard'
       and c.source_watermarks->>'events' = '1'
  ) then
    raise exception 'events-only candidate watermark missing';
  end if;
end $test$;

-- A separate connection holding the cutover lock must prevent audit from
-- observing a moving source. The timeout is intentional and bounded.
select dblink_connect(
  'cutover_guard_lock',
  'host=database port=5432 dbname=kaq_data user=supabase_auth_admin password=integration-only'
);
select dblink_exec(
  'cutover_guard_lock',
  $$begin; do $lock$ begin perform pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007)); end $lock$;$$
);
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
select set_config('statement_timeout', '100ms', false);
do $test$
begin
  begin
    perform public.audit_fundamentals_progress_current_candidate(0);
    raise exception 'audit ignored a lock held by another connection';
  exception when sqlstate '57014' then null;
  end;
end $test$;
select dblink_exec('cutover_guard_lock', 'commit');
select dblink_disconnect('cutover_guard_lock');
select set_config('statement_timeout', '0', false);
select public.audit_fundamentals_progress_current_candidate(0);
reset role;

-- An actual legacy DML must wait on the same lock. After the owner commits,
-- audit must observe the source change before the explicit repair.
select dblink_connect(
  'cutover_guard_dml',
  'host=database port=5432 dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=cutover_guard_dml'
);
begin;
select pg_advisory_xact_lock(hashtextextended('fundamentals:current-candidate:cutover', 207007));
select dblink_send_query(
  'cutover_guard_dml',
  $$update public.fundamentals_unit_progress
       set revision = revision + 1
     where user_id = '78787878-7878-4787-8787-787878787878'
       and unit_id = 'fundamentals.cutover-guard'$$
);
do $wait$
declare v_waiting boolean := false;
begin
  for i in 1..50 loop
    perform pg_stat_clear_snapshot();
    select exists (
      select 1 from pg_stat_activity
       where application_name = 'cutover_guard_dml'
         and query like '%fundamentals_unit_progress%'
         and wait_event_type = 'Lock'
    ) into v_waiting;
    exit when v_waiting;
    perform pg_sleep(0.01);
  end loop;
  if not v_waiting then raise exception 'legacy DML did not wait for cutover lock'; end if;
end $wait$;
commit;
select dblink_get_result('cutover_guard_dml');
select dblink_disconnect('cutover_guard_dml');
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
do $test$
declare v_result jsonb;
begin
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if (v_result->>'mismatchRows')::integer = 0 then
    raise exception 'audit missed committed legacy DML: %', v_result;
  end if;
  perform public.backfill_fundamentals_progress_current_candidate(0);
  select public.audit_fundamentals_progress_current_candidate(0) into v_result;
  if v_result->>'phase' <> 'verified' then raise exception 'DML repair audit failed: %', v_result; end if;
end $test$;
reset role;

-- A failed/rolled-back rehearsal must not remove either source or candidate.
reset role;
begin;
  drop table public.fundamentals_unit_progress;
do $rehearsal$
begin
  if to_regclass('public.fundamentals_unit_progress') is not null then
    raise exception 'source table was not dropped inside rehearsal';
  end if;
  if not exists (select 1 from public.fundamentals_progress_current_candidate where unit_id = 'fundamentals.cutover-guard') then
    raise exception 'candidate row disappeared during rehearsal';
  end if;
end $rehearsal$;
rollback;
set role authenticated;
select set_config('request.jwt.claims', '{"sub":"78787878-7878-4787-8787-787878787878","role":"authenticated"}', false);
do $test$
begin
  if to_regclass('public.fundamentals_unit_progress') is null then
    raise exception 'rollback did not restore legacy source';
  end if;
  if jsonb_array_length(public.load_fundamentals_progress_current_candidate(0)) <> 1 then
    raise exception 'rollback lost candidate row';
  end if;
end $test$;
reset role;

do $test$
begin
  if has_function_privilege('anon', 'public.backfill_fundamentals_progress_current_candidate(bigint)', 'execute')
     or has_function_privilege('authenticated', 'public.audit_fundamentals_progress_current_candidate(bigint)', 'execute') then
    raise exception 'cutover guard leaked to client roles';
  end if;
  if has_function_privilege('anon', 'public.fundamentals_current_candidate_shadow_source(uuid,text)', 'execute')
     or has_function_privilege('authenticated', 'public.fundamentals_current_candidate_shadow_source(uuid,text)', 'execute')
     or has_function_privilege('anon', 'public.fundamentals_current_candidate_shadow_snapshot(uuid,text,bigint)', 'execute')
     or has_function_privilege('authenticated', 'public.fundamentals_current_candidate_shadow_snapshot(uuid,text,bigint)', 'execute') then
    raise exception 'migration shadow helper leaked to an API role';
  end if;
end $test$;
reset role;
select 'cutover guard: backfill, audit mismatch, rollback and transactional retirement rehearsal verified' as verification;
