begin;

do $test$
begin
  if has_function_privilege('anon', 'public.load_latest_submitted_exam_v2(text,bigint)', 'EXECUTE')
    or not has_function_privilege('authenticated', 'public.load_latest_submitted_exam_v2(text,bigint)', 'EXECUTE') then
    raise exception 'exam history read RPC permissions are incorrect';
  end if;
  if has_function_privilege('anon', 'public.load_course_history_v2(text[],text,bigint)', 'EXECUTE')
    or not has_function_privilege('authenticated', 'public.load_course_history_v2(text[],text,bigint)', 'EXECUTE') then
    raise exception 'course history read RPC permissions are incorrect';
  end if;
  if not exists (
    select 1 from pg_indexes
    where schemaname = 'public' and indexname = 'exam_sessions_user_cert_submitted_idx'
  ) or not exists (
    select 1 from pg_indexes
    where schemaname = 'public' and indexname = 'learning_events_user_cert_exam_answered_idx'
  ) then
    raise exception 'exam history read indexes are missing';
  end if;
end $test$;

set local role authenticated;
select set_config('request.jwt.claims', jsonb_build_object('sub', :'user_a', 'role', 'authenticated')::text, true);
select public.initialize_learning_state();
reset role;

-- 一般sessionと、日時を持たない旧移行sessionを同一資格へ作る。
insert into public.exam_sessions (
  user_id, exam_id, start_hash, certification_id, source_version, question_order,
  legacy_import, started_at, deadline_at, position, state, submitted_at,
  submitted_received_at, submission_hash, presentation
) values
  (
    :'user_a', '60000000-0000-4000-8000-000000000010', extensions.digest('exam-modern', 'sha256'),
    'saa-c03', 'mock-v1', jsonb_build_array(jsonb_build_object('question_id', 'exam-modern', 'question_revision', 1)),
    false, '2026-12-10T00:00:00Z', '2026-12-10T01:00:00Z', 0, 'submitted',
    '2026-12-10T00:30:00Z', '2026-12-10T00:30:01Z', extensions.digest('submit-modern', 'sha256'),
    jsonb_build_object('choiceOrders', jsonb_build_object())
  ),
  (
    :'user_a', '60000000-0000-4000-8000-000000000001', extensions.digest('exam-legacy-1', 'sha256'),
    'saa-c03', 'mock-v0', jsonb_build_array(jsonb_build_object('question_id', 'exam-legacy-1', 'question_revision', 1)),
    true, null, null, 0, 'submitted', null, null, extensions.digest('submit-legacy-1', 'sha256'),
    jsonb_build_object('choiceOrders', jsonb_build_object())
  ),
  (
    :'user_a', '60000000-0000-4000-8000-000000000002', extensions.digest('exam-legacy-2', 'sha256'),
    'saa-c03', 'mock-v0', jsonb_build_array(jsonb_build_object('question_id', 'exam-legacy-2', 'question_revision', 1)),
    true, null, null, 0, 'submitted', null, null, extensions.digest('submit-legacy-2', 'sha256'),
    jsonb_build_object('choiceOrders', jsonb_build_object())
  );

insert into public.learning_events (
  user_id, event_id, payload_hash, schema_version, certification_id, question_id,
  question_revision, source_version, category, mode, exam_id, answered_at,
  selected, correct, is_correct, duration_ms, attempt_number, prior_incorrect_count,
  review_correct, reward
) values
  (
    :'user_a', '61000000-0000-4000-8000-000000000010', extensions.digest('event-modern', 'sha256'),
    1, 'saa-c03', 'exam-modern', 1, 'mock-v1', 'security', 'exam',
    '60000000-0000-4000-8000-000000000010', '2026-12-10T00:20:00Z', '[]', '[]', false, 0, 1, 0, null, 0
  ),
  (
    :'user_a', '61000000-0000-4000-8000-000000000001', extensions.digest('event-legacy-1', 'sha256'),
    1, 'saa-c03', 'exam-legacy-1', 1, 'mock-v0', 'security', 'exam',
    '60000000-0000-4000-8000-000000000001', '2026-12-20T00:00:00Z', '[]', '[]', false, 0, 1, 0, null, 0
  ),
  (
    :'user_a', '61000000-0000-4000-8000-000000000002', extensions.digest('event-legacy-2', 'sha256'),
    1, 'saa-c03', 'exam-legacy-2', 1, 'mock-v0', 'security', 'exam',
    '60000000-0000-4000-8000-000000000002', '2026-12-20T00:00:00.0009Z', '[]', '[]', false, 0, 1, 0, null, 0
  );

insert into public.learning_events (
  user_id, event_id, payload_hash, schema_version, certification_id, question_id,
  question_revision, source_version, category, mode, answered_at, received_at,
  selected, correct, is_correct, duration_ms, attempt_number, prior_incorrect_count,
  review_correct, reward
) values
  (:'user_a', '61000000-0000-4000-8000-000000000021', extensions.digest('shared', 'sha256'),
   1, 'other-cert', 'exam-modern', 1, 'mock-v1', 'security', 'study', '2026-12-01',
   '2026-12-01', '[]', '[]', false, 0, 1, 0, null, 0),
  (:'user_a', '61000000-0000-4000-8000-000000000022', extensions.digest('unrelated', 'sha256'),
   1, 'other-cert', 'unrelated', 1, 'mock-v1', 'security', 'study', '2026-12-01',
   '2026-12-01', '[]', '[]', false, 0, 1, 0, null, 0);

set local role authenticated;
select set_config('request.jwt.claims', jsonb_build_object('sub', :'user_a', 'role', 'authenticated')::text, true);

do $test$
declare
  v_result record;
  v_history jsonb;
begin
  v_history := public.load_course_history_v2(array['exam-modern'], 'saa-c03', 0);
  if jsonb_array_length(v_history) <> 4
    or v_history->0->>'event_id' <> '61000000-0000-4000-8000-000000000021'
    or exists (select 1 from jsonb_array_elements(v_history) item where item->>'question_id' = 'unrelated')
    or exists (select 1 from jsonb_array_elements(v_history) item where item ? 'payload_hash') then
    raise exception 'course history scope, ordering, or projection is incorrect';
  end if;
  select * into v_result
  from public.load_latest_submitted_exam_v2('saa-c03', 0);
  if v_result.exam_id <> '60000000-0000-4000-8000-000000000001'
    or v_result.certification_id <> 'saa-c03'
    or v_result.state <> 'submitted'
    or v_result.deadline_at is not null
    or v_result.presentation is null
    or to_jsonb(v_result) ? 'start_hash'
    or to_jsonb(v_result) ? 'submission_hash' then
    raise exception 'latest submitted exam did not preserve legacy chronology or minimal row shape';
  end if;
end $test$;

do $test$
declare
  v_other record;
begin
  select * into v_other
  from public.load_latest_submitted_exam_v2('clf-c02', 0);
  if v_other.exam_id is not null then
    raise exception 'exam history read returned another certification';
  end if;
  begin
    perform public.load_latest_submitted_exam_v2('saa-c03', 1);
    raise exception 'stale learning generation was accepted';
  exception when sqlstate 'PT409' then null;
  end;
end $test$;

select set_config('request.jwt.claims', jsonb_build_object('sub', :'user_b', 'role', 'authenticated')::text, true);
select public.initialize_learning_state();
do $test$
begin
  if exists (select 1 from public.load_latest_submitted_exam_v2('saa-c03', 0)) then
    raise exception 'another user can read submitted exams';
  end if;
  if public.load_course_history_v2(array['exam-modern'], 'saa-c03', 0) <> '[]'::jsonb then
    raise exception 'another user can read course history';
  end if;
end $test$;
select set_config('request.jwt.claims', jsonb_build_object('sub', :'user_a', 'role', 'authenticated')::text, true);

-- 旧日時候補がある場合、submitted sessionに属さないexam eventを拒否する。
reset role;
insert into public.exam_sessions (
  user_id, exam_id, start_hash, certification_id, source_version, question_order,
  legacy_import, started_at, deadline_at, position, state, submission_hash
) values (
  :'user_a', '60000000-0000-4000-8000-000000000099', extensions.digest('exam-draft', 'sha256'),
  'saa-c03', 'mock-v1', jsonb_build_array(jsonb_build_object('question_id', 'exam-draft', 'question_revision', 1)),
  false, '2026-12-20T00:00:00Z', '2026-12-20T01:00:00Z', 0, 'draft', null
);
insert into public.learning_events (
  user_id, event_id, payload_hash, schema_version, certification_id, question_id,
  question_revision, source_version, category, mode, exam_id, answered_at,
  selected, correct, is_correct, duration_ms, attempt_number, prior_incorrect_count,
  review_correct, reward
) values (
  :'user_a', '61000000-0000-4000-8000-000000000099', extensions.digest('event-unknown', 'sha256'),
  1, 'saa-c03', 'exam-draft', 1, 'mock-v1', 'security', 'exam',
  '60000000-0000-4000-8000-000000000099', '2026-12-20T00:10:00Z', '[]', '[]', false, 0, 1, 0, null, 0
);
set local role authenticated;
do $test$
begin
  perform public.load_latest_submitted_exam_v2('saa-c03', 0);
  raise exception 'unknown submitted exam event source was accepted';
exception when sqlstate '22023' then
  if sqlerrm <> 'Unknown submitted exam event source.' then raise; end if;
end $test$;

reset role;
delete from public.learning_events where event_id = '61000000-0000-4000-8000-000000000099';
delete from public.exam_sessions where exam_id = '60000000-0000-4000-8000-000000000099';
insert into public.exam_sessions (
  user_id, exam_id, start_hash, certification_id, source_version, question_order,
  legacy_import, started_at, deadline_at, position, state, submission_hash
) values (
  :'user_a', '60000000-0000-4000-8000-000000000098', extensions.digest('exam-missing-date', 'sha256'),
  'saa-c03', 'mock-v0', jsonb_build_array(jsonb_build_object('question_id', 'exam-missing-date', 'question_revision', 1)),
  true, null, null, 0, 'submitted', extensions.digest('submit-missing-date', 'sha256')
);
set local role authenticated;
do $test$
begin
  perform public.load_latest_submitted_exam_v2('saa-c03', 0);
  raise exception 'submitted exam with unavailable chronology was accepted';
exception when sqlstate '22023' then
  if sqlerrm not like 'Submitted exam date unavailable:%' then raise; end if;
end $test$;

set local role anon;
do $test$
begin
  begin
    perform public.load_latest_submitted_exam_v2('saa-c03', 0);
    raise exception 'anonymous exam history read was accepted';
  exception when insufficient_privilege then null;
  end;
end $test$;

rollback;
