begin;

create extension if not exists dblink;

do $test$
begin
  if has_function_privilege('anon', 'public.resolve_fundamentals_final_draft(text,bigint)', 'EXECUTE')
    or not has_function_privilege('authenticated', 'public.resolve_fundamentals_final_draft(text,bigint)', 'EXECUTE') then
    raise exception 'fundamentals resume resolver privilege boundary is invalid';
  end if;
end $test$;

insert into auth.users (id, email) values
  ('88888888-8888-4888-8888-888888888888', 'fundamentals-resume-a@example.test'),
  ('99999999-9999-4999-8999-999999999999', 'fundamentals-resume-b@example.test'),
  ('7e777777-7777-4777-8777-777777777777', 'fundamentals-resume-race@example.test');

insert into public.published_fundamentals_catalogs(
  unit_id, content_version, content_hash, plan, final_questions
)
values (
  'fundamentals.resume-test',
  repeat('a', 64),
  extensions.digest('fundamentals-resume-a', 'sha256'),
  jsonb_build_array(jsonb_build_object(
    'position', 1, 'kind', 'slide', 'id', 'resume-slide-1', 'required', true
  )),
  (
    select jsonb_agg(jsonb_build_object(
      'position', n - 1,
      'questionId', case when n = 1 then 'resume-final-1' else 'resume-final-' || n::text end,
      'revision', 1,
      'sourceVersion', repeat('a', 64),
      'category', 'resume',
      'selectionPolarity', 'correct',
      'requiredChoices', 1,
      'choiceIds', jsonb_build_array('a', 'b'),
      'correctChoiceIds', jsonb_build_array('a')
    ) order by n)
    from generate_series(1, 12) as question(n)
  )
);

insert into public.published_fundamentals_catalogs(
  unit_id, content_version, content_hash, plan, final_questions
)
select unit_id, repeat('b', 64), extensions.digest('fundamentals-resume-b', 'sha256'), plan, final_questions
from public.published_fundamentals_catalogs
where unit_id = 'fundamentals.resume-test' and content_version = repeat('a', 64);

insert into public.published_fundamentals_catalogs(
  unit_id, content_version, content_hash, plan, final_questions
)
select 'fundamentals.Resume_TEST', content_version, extensions.digest('fundamentals-resume-compatible-id', 'sha256'), plan, final_questions
from public.published_fundamentals_catalogs
where unit_id = 'fundamentals.resume-test' and content_version = repeat('a', 64);

insert into public.published_fundamentals_catalogs(
  unit_id, content_version, content_hash, plan, final_questions
)
select 'fundamentals.resume-orphan', content_version, extensions.digest('fundamentals-resume-orphan', 'sha256'), plan, final_questions
from public.published_fundamentals_catalogs
where unit_id = 'fundamentals.resume-test' and content_version = repeat('a', 64);

insert into public.published_fundamentals_catalogs(
  unit_id, content_version, content_hash, plan, final_questions
)
select 'fundamentals.resume-race', content_version, extensions.digest('fundamentals-resume-race', 'sha256'), plan, final_questions
from public.published_fundamentals_catalogs
where unit_id = 'fundamentals.resume-test' and content_version = repeat('a', 64);

set local role authenticated;
select set_config(
  'request.jwt.claims',
  jsonb_build_object('sub', '88888888-8888-4888-8888-888888888888', 'role', 'authenticated')::text,
  true
);

do $test$
declare
  v_generation bigint;
  v_progress jsonb;
  v_result jsonb;
  v_session uuid := 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa1';
  v_second_session uuid := 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa2';
begin
  select public.initialize_learning_state() into v_generation;
  if v_generation <> 0 then raise exception 'unexpected initial generation'; end if;

  perform public.record_fundamentals_step(
    'fundamentals.resume-test', repeat('a', 64), 'slide', 'resume-slide-1', null,
    0, v_generation, 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb1'
  );
  select public.start_fundamentals_final(
    v_session, 'fundamentals.resume-test', repeat('a', 64), 1, v_generation
  ) into v_progress;
  select public.resolve_fundamentals_final_draft('fundamentals.resume-test', v_generation)
    into v_result;
  if v_result->>'status' <> 'ready'
    or jsonb_array_length(v_result->'candidates') <> 1
    or v_result->'candidates'->0->>'sessionId' <> v_session::text
    or v_result->'candidates'->0->>'responses' <> '{}' then
    raise exception 'single draft was not safely resolved: %', v_result;
  end if;

  select public.save_fundamentals_final_response(
    v_session, 0, 0,
    jsonb_build_object(
      'questionId', 'resume-final-1', 'revision', 1, 'sourceVersion', repeat('a', 64)
    ),
    jsonb_build_array('a'), v_generation,
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb2', 100, 0
  ) into v_progress;
  select public.resolve_fundamentals_final_draft('fundamentals.resume-test', v_generation)
    into v_result;
  if v_result->'candidates'->0->'responses'->'0'->'selected' <> '["a"]'::jsonb
    or (v_result->'candidates'->0->>'revision')::bigint <> 1 then
    raise exception 'saved response or revision was not preserved: %', v_result;
  end if;

  perform public.record_fundamentals_step(
    'fundamentals.resume-test', repeat('b', 64), 'slide', 'resume-slide-1', null,
    0, v_generation, 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb3'
  );
  perform public.start_fundamentals_final(
    v_second_session, 'fundamentals.resume-test', repeat('b', 64), 1, v_generation
  );
  select public.resolve_fundamentals_final_draft('fundamentals.resume-test', v_generation)
    into v_result;
  if v_result->>'status' <> 'conflict'
    or jsonb_array_length(v_result->'candidates') <> 2 then
    raise exception 'multiple historical drafts were not preserved as a conflict: %', v_result;
  end if;

  begin
    perform public.resolve_fundamentals_final_draft(null, v_generation);
    raise exception 'null unit was accepted';
  exception when sqlstate '22023' then null;
  end;
  begin
    perform public.resolve_fundamentals_final_draft('fundamentals.resume-test', null);
    raise exception 'null generation was accepted';
  exception when sqlstate '22023' then null;
  end;
end $test$;

reset role;
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, required_score
)
select
  '88888888-8888-4888-8888-888888888888',
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa3',
  'fundamentals.resume-orphan',
  repeat('a', 64),
  content_hash,
  extensions.digest('fundamentals-resume-orphan-start', 'sha256'),
  final_questions,
  10
from public.published_fundamentals_catalogs
where unit_id = 'fundamentals.resume-orphan' and content_version = repeat('a', 64);

set local role authenticated;
select set_config(
  'request.jwt.claims',
  jsonb_build_object('sub', '88888888-8888-4888-8888-888888888888', 'role', 'authenticated')::text,
  true
);
do $test$
declare v_generation bigint; v_result jsonb;
begin
  select public.initialize_learning_state() into v_generation;
  select public.resolve_fundamentals_final_draft('fundamentals.resume-orphan', v_generation)
    into v_result;
  if v_result->>'status' <> 'inconsistent'
    or jsonb_array_length(v_result->'candidates') <> 1
    or v_result->'candidates'->0->>'progressState' <> 'missing' then
    raise exception 'orphan draft was hidden instead of reported: %', v_result;
  end if;
  select public.resolve_fundamentals_final_draft('fundamentals.Resume_TEST', v_generation)
    into v_result;
  if v_result->>'status' <> 'none' then
    raise exception 'compatible unit id was rejected: %', v_result;
  end if;
end $test$;

reset role;
set local role authenticated;
select set_config(
  'request.jwt.claims',
  jsonb_build_object('sub', '99999999-9999-4999-8999-999999999999', 'role', 'authenticated')::text,
  true
);
do $test$
declare v_generation bigint; v_result jsonb;
begin
  select public.initialize_learning_state() into v_generation;
  select public.resolve_fundamentals_final_draft('fundamentals.resume-test', v_generation)
    into v_result;
  if v_result->>'status' <> 'none' then
    raise exception 'another owner saw a draft: %', v_result;
  end if;
end $test$;

reset role;
set local role authenticated;
select set_config(
  'request.jwt.claims',
  jsonb_build_object('sub', '88888888-8888-4888-8888-888888888888', 'role', 'authenticated')::text,
  true
);
do $test$
declare v_new_generation bigint; v_result jsonb;
begin
  select public.reset_my_learning_data(0) into v_new_generation;
  begin
    perform public.resolve_fundamentals_final_draft('fundamentals.resume-test', 0);
    raise exception 'old generation was accepted after reset';
  exception when sqlstate 'PT409' then null;
  end;
  select public.resolve_fundamentals_final_draft('fundamentals.resume-test', v_new_generation)
    into v_result;
  if v_result->>'status' <> 'none' then
    raise exception 'reset left a draft candidate: %', v_result;
  end if;
end $test$;

reset role;
commit;

begin;
set local role authenticated;
select set_config(
  'request.jwt.claims',
  jsonb_build_object('sub', '7e777777-7777-4777-8777-777777777777', 'role', 'authenticated')::text,
  true
);
select public.initialize_learning_state();
select public.record_fundamentals_step(
  'fundamentals.resume-race', repeat('a', 64), 'slide', 'resume-slide-1', null,
  0, 0, 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb4'
);
select public.start_fundamentals_final(
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa4', 'fundamentals.resume-race', repeat('a', 64), 1, 0
);
commit;

do $test$
declare
  v_claim text := jsonb_build_object(
    'sub', '7e777777-7777-4777-8777-777777777777', 'role', 'authenticated'
  )::text;
  v_waited boolean := false;
  v_status text;
  v_index integer;
  v_step text := 'connect';
begin
  perform dblink_connect('fundamentals_resume_lock', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only');
  perform dblink_connect('fundamentals_resume_resolve', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only options=''-c statement_timeout=2000''');
  v_step := 'configure';
  perform dblink_exec('fundamentals_resume_lock', 'set role authenticated');
  perform dblink_exec('fundamentals_resume_resolve', 'set role authenticated');
  perform dblink_exec('fundamentals_resume_lock', format('set request.jwt.claims=%L', v_claim));
  perform dblink_exec('fundamentals_resume_resolve', format('set request.jwt.claims=%L', v_claim));
  v_step := 'hold lock';
  perform dblink_exec('fundamentals_resume_lock', 'begin');
  perform dblink_send_query(
    'fundamentals_resume_lock',
    $$select public.resolve_fundamentals_final_draft('fundamentals.resume-race', 0);
      select pg_sleep(1)$$
  );
  v_step := 'send waiter';
  perform dblink_send_query(
    'fundamentals_resume_resolve',
    $$select public.resolve_fundamentals_final_draft('fundamentals.resume-race', 0)$$
  );
  v_step := 'observe waiter';
  for v_index in 1..20 loop
    if dblink_is_busy('fundamentals_resume_resolve') = 1 then
      v_waited := true;
      exit;
    end if;
    perform pg_sleep(0.05);
  end loop;
  if not v_waited then
    raise exception 'resolver did not wait for the held session lock';
  end if;
  v_step := 'finish holder';
  while dblink_is_busy('fundamentals_resume_lock') = 1 loop
    perform pg_sleep(0.05);
  end loop;
  perform * from dblink_get_result('fundamentals_resume_lock') as result(value text);
  perform * from dblink_get_result('fundamentals_resume_lock') as result(value text);
  perform * from dblink_get_result('fundamentals_resume_lock') as result(value text);
  v_step := 'release holder';
  perform dblink_exec('fundamentals_resume_lock', 'commit');
  v_step := 'consume waiter';
  select result into v_status
    from dblink_get_result('fundamentals_resume_resolve') as result(value text);
  if v_status is null or v_status not like '%ready%' then
    raise exception 'resolver did not complete after lock release: %', v_status;
  end if;
  v_step := 'disconnect';
  perform dblink_disconnect('fundamentals_resume_lock');
  perform dblink_disconnect('fundamentals_resume_resolve');
exception when others then
  perform dblink_disconnect('fundamentals_resume_lock');
  perform dblink_disconnect('fundamentals_resume_resolve');
  raise exception 'deterministic concurrent draft resolve failed at %: %', v_step, sqlerrm;
end $test$;

begin;
set local role authenticated;
select set_config(
  'request.jwt.claims',
  jsonb_build_object('sub', '7e777777-7777-4777-8777-777777777777', 'role', 'authenticated')::text,
  true
);
select public.reset_my_learning_data(0);
commit;
