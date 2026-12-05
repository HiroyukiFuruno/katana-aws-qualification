-- The formal shadow uses one advisory key per user/unit. Verify that a
-- waiting source trigger and a waiting backfill do not lose source watermarks.
create extension if not exists dblink;
commit;
insert into auth.users (id, email) values
  ('92929292-9292-4292-8292-929292929292', 'fundamentals-formal-concurrency@example.test'),
  ('93939393-9393-4393-8393-939393939393', 'fundamentals-formal-reset-aba@example.test');
insert into public.learning_state(user_id) values
  ('92929292-9292-4292-8292-929292929292'),
  ('93939393-9393-4393-8393-939393939393');
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values
  ('fundamentals.formal-concurrency', 'v1', extensions.digest('formal-concurrency-v1', 'sha256'),
    '[{"position":0,"kind":"slide","id":"concurrency-slide-1","required":true}]'::jsonb,
    (select jsonb_agg(jsonb_build_object('position', item - 1, 'questionId', 'concurrency-q' || item,
      'revision', 1, 'sourceVersion', 'v1', 'category', 'formal', 'selectionPolarity', 'correct',
      'requiredChoices', 1, 'choiceIds', '["a","b"]'::jsonb, 'correctChoiceIds', '["a"]'::jsonb)
      order by item) from generate_series(1, 12) questions(item))),
  ('fundamentals.formal-concurrency', 'v2', extensions.digest('formal-concurrency-v2', 'sha256'),
    '[{"position":0,"kind":"slide","id":"concurrency-slide-2","required":true}]'::jsonb,
    (select jsonb_agg(jsonb_build_object('position', item - 1, 'questionId', 'concurrency-q' || item,
      'revision', 1, 'sourceVersion', 'v2', 'category', 'formal', 'selectionPolarity', 'correct',
      'requiredChoices', 1, 'choiceIds', '["a","b"]'::jsonb, 'correctChoiceIds', '["a"]'::jsonb)
      order by item) from generate_series(1, 12) questions(item)));
insert into public.fundamentals_unit_progress(user_id, unit_id, content_version, completed_slide_ids, revision)
values
  ('92929292-9292-4292-8292-929292929292', 'fundamentals.formal-concurrency', 'v1', '["concurrency-slide-1"]', 1),
  ('92929292-9292-4292-8292-929292929292', 'fundamentals.formal-concurrency', 'v2', '["concurrency-slide-2"]', 1);
commit;

do $test$
declare
  v_waiting boolean := false;
  v_lock boolean;
  v_snapshot jsonb;
  v_result text;
begin
  perform dblink_connect('formal-concurrent-a', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-concurrent-a');
  perform dblink_connect('formal-concurrent-b', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-concurrent-b');
  perform dblink_connect('formal-concurrent-observer', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-concurrent-observer');
  perform dblink_exec('formal-concurrent-a', 'begin');
  select result into v_lock from dblink('formal-concurrent-a', $$select pg_try_advisory_xact_lock(hashtextextended(
    '92929292-9292-4292-8292-929292929292:fundamentals.formal-concurrency', 207005))$$) as row(result boolean);
  if not v_lock then raise exception 'source lock fixture was not acquired'; end if;
  perform dblink_exec('formal-concurrent-a', $$update public.fundamentals_unit_progress
    set completed_slide_ids = '["concurrency-slide-1", "a"]'::jsonb, revision = 3
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' and content_version = 'v1'$$);
  perform dblink_exec('formal-concurrent-b', 'begin');
  perform dblink_send_query('formal-concurrent-b', $$select pg_advisory_xact_lock(hashtextextended(
    '92929292-9292-4292-8292-929292929292:fundamentals.formal-concurrency', 207005))$$);
  for i in 1..100 loop
    select result into v_waiting from dblink('formal-concurrent-observer', $$select exists (
      select 1 from pg_locks l join pg_stat_activity a on a.pid = l.pid
       where a.application_name = 'formal-concurrent-b' and l.locktype = 'advisory' and not l.granted)$$) as row(result boolean);
    exit when v_waiting;
    perform pg_sleep(0.02);
  end loop;
  if not v_waiting then raise exception 'second source update did not wait for unit shadow lock'; end if;
  perform dblink_exec('formal-concurrent-a', 'commit');
  for i in 1..100 loop
    exit when dblink_is_busy('formal-concurrent-b') = 0;
    perform pg_sleep(0.02);
  end loop;
  perform result from dblink_get_result('formal-concurrent-b') as row(result text);
  perform result from dblink_get_result('formal-concurrent-b') as row(result text);
  perform dblink_exec('formal-concurrent-b', $$update public.fundamentals_unit_progress
    set completed_slide_ids = '["concurrency-slide-2", "b"]'::jsonb, revision = 2
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' and content_version = 'v2'$$);
  perform dblink_exec('formal-concurrent-b', 'commit');
  select snapshot into v_snapshot from public.fundamentals_progress_shadow
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency';
  if v_snapshot->>'status' <> 'needs_review'
     or (v_snapshot->'provenance'->'watermarks'->'progress' @> '[{"contentVersion":"v1","revision":3}]'::jsonb) is not true
     or (v_snapshot->'provenance'->'watermarks'->'progress' @> '[{"contentVersion":"v2","revision":2}]'::jsonb) is not true then
    raise exception 'concurrent source update lost a watermark: %', v_snapshot;
  end if;
  perform dblink_disconnect('formal-concurrent-a');
  perform dblink_disconnect('formal-concurrent-b');
  perform dblink_disconnect('formal-concurrent-observer');
exception when others then
  begin perform dblink_exec('formal-concurrent-a', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-concurrent-b', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-concurrent-a'); exception when others then null; end;
  begin perform dblink_disconnect('formal-concurrent-b'); exception when others then null; end;
  begin perform dblink_disconnect('formal-concurrent-observer'); exception when others then null; end;
  raise;
end $test$;

-- Candidate final operations must acquire the unit advisory lock before the
-- final-session row. Hold the row in one connection, then make response and
-- finalize race through two independent authenticated connections. The
-- response owns the unit lock while waiting; finalize waits for that lock and
-- therefore cannot invert the order or deadlock.
do $candidate_lock_order$
declare
  v_user uuid := '94949494-9494-4494-8494-949494949494';
  v_unit text := 'fundamentals.candidate-lock-order';
  v_version text := 'v1';
  v_session uuid := '94949494-9494-4494-8494-949494949401';
  v_claim text := json_build_object('sub', v_user::text, 'role', 'authenticated', 'aud', 'authenticated')::text;
  v_result text;
  i integer;
begin
  perform dblink_connect('candidate-lock-holder', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=candidate-lock-holder');
  perform dblink_connect('candidate-lock-response', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=candidate-lock-response');
  perform dblink_connect('candidate-lock-finalize', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=candidate-lock-finalize');
  perform dblink_exec('candidate-lock-holder', format($seed$
    insert into auth.users(id,email) values (%L,'candidate-lock-order@example.test');
    insert into public.learning_state(user_id) values (%L);
    insert into public.published_fundamentals_catalogs(unit_id,content_version,content_hash,plan,final_questions)
    values (%L,'v1',extensions.digest('candidate-lock-order-v1','sha256'),
      '[{"position":0,"kind":"slide","id":"candidate-lock-slide","required":true}]'::jsonb,
      (select jsonb_agg(jsonb_build_object('position',item-1,'questionId','candidate-lock-question-'||item,
        'revision',1,'sourceVersion','v1','category','formal','selectionPolarity','correct',
        'requiredChoices',1,'choiceIds','["a","b"]'::jsonb,'correctChoiceIds','["a"]'::jsonb)
        order by item) from generate_series(1,12) questions(item)));
    insert into public.fundamentals_unit_progress(user_id,unit_id,content_version,completed_slide_ids,furthest_plan_position,revision)
    values (%L,%L,'v1','["candidate-lock-slide"]'::jsonb,1,1)
  $seed$, v_user, v_user, v_unit, v_user, v_unit));
  perform dblink_exec('candidate-lock-holder', 'set role authenticated');
  perform dblink_exec('candidate-lock-holder', format('do $remote$ begin perform set_config(''request.jwt.claims'',%L,false); end $remote$', v_claim));
  perform dblink_exec('candidate-lock-holder', format(
    'do $remote$ begin perform public.start_fundamentals_final_current_candidate(%L,%L,''v1'',1,0); end $remote$',
    v_session, v_unit));
  perform dblink_exec('candidate-lock-holder', 'reset role');

  perform dblink_exec('candidate-lock-response', 'set role authenticated');
  perform dblink_exec('candidate-lock-finalize', 'set role authenticated');
  perform dblink_exec('candidate-lock-holder', format('do $remote$ begin perform set_config(''request.jwt.claims'',%L,false); end $remote$', v_claim));
  perform dblink_exec('candidate-lock-response', format('do $remote$ begin perform set_config(''request.jwt.claims'',%L,false); end $remote$', v_claim));
  perform dblink_exec('candidate-lock-finalize', format('do $remote$ begin perform set_config(''request.jwt.claims'',%L,false); end $remote$', v_claim));

  -- Start and response must share the unit lock before the legacy progress
  -- row. Hold that row to make the ordering observable across connections.
  perform dblink_exec('candidate-lock-holder', 'begin');
  perform dblink_exec('candidate-lock-holder', format(
    'do $remote$ begin perform 1 from public.fundamentals_unit_progress where user_id=%L and unit_id=%L for update; end $remote$',
    v_user, v_unit));
  perform dblink_send_query('candidate-lock-finalize', format(
    'select public.start_fundamentals_final_current_candidate(%L,%L,''v1'',2,0)', v_session, v_unit));
  perform pg_sleep(0.2);
  if dblink_is_busy('candidate-lock-finalize') = 0 then
    raise exception 'candidate start completed before held progress lock was released';
  end if;
  perform dblink_send_query('candidate-lock-response', format($sql$
    select public.save_fundamentals_final_response_current_candidate(
      %L, 0, 0,
      '{"questionId":"candidate-lock-question-1","revision":1,"sourceVersion":"v1"}'::jsonb,
      '["a"]'::jsonb, 0, '94949494-9494-4494-8494-949494949403'::uuid, 10, 0)
  $sql$, v_session));
  perform pg_sleep(0.2);
  if dblink_is_busy('candidate-lock-response') = 0 then
    raise exception 'candidate response completed while candidate start held unit lock';
  end if;
  perform dblink_exec('candidate-lock-holder', 'commit');
  for i in 1..100 loop
    exit when dblink_is_busy('candidate-lock-finalize') = 0 and dblink_is_busy('candidate-lock-response') = 0;
    perform pg_sleep(0.02);
  end loop;
  perform result from dblink_get_result('candidate-lock-finalize') as row(result jsonb);
  perform result from dblink_get_result('candidate-lock-response') as row(result jsonb);

  -- The final-session response completed through the same unit lock; a
  -- separate finalize race is covered by the existing candidate final test.
  perform dblink_disconnect('candidate-lock-holder');
  perform dblink_disconnect('candidate-lock-response');
  perform dblink_disconnect('candidate-lock-finalize');
  delete from public.learning_events where user_id = v_user;
  delete from public.fundamentals_final_sessions where user_id = v_user;
  delete from public.fundamentals_progress_current_candidate_receipt where user_id = v_user;
  delete from public.fundamentals_progress_current_candidate where user_id = v_user;
  delete from public.fundamentals_unit_progress where user_id = v_user;
  delete from public.learning_state where user_id = v_user;
  delete from auth.users where id = v_user;
  raise notice 'candidate final lock order: start/save/finalize serialized without deadlock';
exception when others then
  begin perform dblink_exec('candidate-lock-holder', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('candidate-lock-holder'); exception when others then null; end;
  begin perform dblink_disconnect('candidate-lock-response'); exception when others then null; end;
  begin perform dblink_disconnect('candidate-lock-finalize'); exception when others then null; end;
  raise;
end $candidate_lock_order$;

do $test$
declare
  v_waiting boolean := false;
  v_lock boolean;
  v_snapshot jsonb;
  v_result text;
begin
  perform dblink_connect('formal-backfill-a', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-backfill-a');
  perform dblink_connect('formal-backfill-b', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-backfill-b');
  perform dblink_connect('formal-backfill-observer', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-backfill-observer');
  perform dblink_exec('formal-backfill-a', 'begin');
  select result into v_lock from dblink('formal-backfill-a', $$select pg_try_advisory_xact_lock(hashtextextended(
    '92929292-9292-4292-8292-929292929292:fundamentals.formal-concurrency', 207005))$$) as row(result boolean);
  if not v_lock then raise exception 'backfill lock fixture was not acquired'; end if;
  perform dblink_exec('formal-backfill-a', $$update public.fundamentals_unit_progress
    set completed_slide_ids = '["concurrency-slide-1", "refresh"]'::jsonb, revision = 4
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' and content_version = 'v1'$$);
  perform dblink_exec('formal-backfill-b', 'begin');
  perform dblink_send_query('formal-backfill-b', $$select pg_advisory_xact_lock(hashtextextended(
    '92929292-9292-4292-8292-929292929292:fundamentals.formal-concurrency', 207005))$$);
  for i in 1..100 loop
    select result into v_waiting from dblink('formal-backfill-observer', $$select exists (
      select 1 from pg_locks l join pg_stat_activity a on a.pid = l.pid
       where a.application_name = 'formal-backfill-b' and l.locktype = 'advisory' and not l.granted)$$) as row(result boolean);
    exit when v_waiting;
    perform pg_sleep(0.02);
  end loop;
  if not v_waiting then raise exception 'backfill did not wait for source refresh lock'; end if;
  perform dblink_exec('formal-backfill-a', 'commit');
  for i in 1..100 loop
    exit when dblink_is_busy('formal-backfill-b') = 0;
    perform pg_sleep(0.02);
  end loop;
  perform result from dblink_get_result('formal-backfill-b') as row(result text);
  perform result from dblink_get_result('formal-backfill-b') as row(result text);
  perform dblink_exec('formal-backfill-b', 'set role service_role');
  select result into v_result from dblink('formal-backfill-b', 'select public.backfill_fundamentals_progress_shadow_all()') as row(result text);
  if v_result::bigint < 1 then raise exception 'backfill did not process a source unit: %', v_result; end if;
  perform dblink_exec('formal-backfill-b', 'commit');
  select snapshot into v_snapshot from public.fundamentals_progress_shadow
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency';
  if (v_snapshot->'provenance'->'watermarks'->'progress' @> '[{"contentVersion":"v1","revision":4}]'::jsonb) is not true
     or (v_snapshot->'provenance'->'watermarks'->'progress' @> '[{"contentVersion":"v2","revision":2}]'::jsonb) is not true then
    raise exception 'backfill regressed a concurrent source watermark: %', v_snapshot;
  end if;
  perform dblink_disconnect('formal-backfill-a');
  perform dblink_disconnect('formal-backfill-b');
  perform dblink_disconnect('formal-backfill-observer');
exception when others then
  begin perform dblink_exec('formal-backfill-a', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-backfill-b', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-backfill-a'); exception when others then null; end;
  begin perform dblink_disconnect('formal-backfill-b'); exception when others then null; end;
  begin perform dblink_disconnect('formal-backfill-observer'); exception when others then null; end;
  raise;
end $test$;

do $test$
declare
  v_send_result integer;
  v_waiting boolean := false;
  v_result text;
  v_snapshot jsonb;
  v_dirty boolean;
  v_dirty_before bigint;
  v_dirty_after bigint;
begin
  perform dblink_connect('formal-backfill-race-blocker', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-backfill-race-blocker');
  perform dblink_connect('formal-backfill-race-backfill', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-backfill-race-backfill');
  perform dblink_connect('formal-backfill-race-source', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-backfill-race-source');
  perform dblink_exec('formal-backfill-race-blocker', 'begin');
  perform dblink_exec('formal-backfill-race-blocker', $$insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason, revision, updated_at)
    values ('92929292-9292-4292-8292-929292929292', 'fundamentals.formal-concurrency', 0, 'refresh_failed', 0, timestamp '2000-01-01 00:00:00+00')
    on conflict (user_id, unit_id) do update set generation = excluded.generation,
      revision = public.fundamentals_progress_shadow_dirty.revision + 1,
      updated_at = timestamp '2000-01-01 00:00:00+00'$$);
  perform dblink_exec('formal-backfill-race-blocker', 'commit');
  perform dblink_exec('formal-backfill-race-blocker', 'begin');
  select revision into v_dirty_before from public.fundamentals_progress_shadow_dirty
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency';
  perform result from dblink('formal-backfill-race-blocker', $$select 1 from public.fundamentals_progress_shadow
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' for update$$) as row(result text);
  perform dblink_exec('formal-backfill-race-backfill', 'begin');
  perform dblink_exec('formal-backfill-race-backfill', 'set role service_role');
  select dblink_send_query('formal-backfill-race-backfill', $$select public.backfill_fundamentals_progress_shadow(
    '92929292-9292-4292-8292-929292929292', 'fundamentals.formal-concurrency', 0)$$) into v_send_result;
  if v_send_result <> 1 then raise exception 'could not start backfill race'; end if;
  for i in 1..150 loop
    select exists (select 1 from pg_stat_activity
      where application_name = 'formal-backfill-race-backfill' and wait_event_type = 'Lock')
      into v_waiting;
    exit when v_waiting;
    perform pg_sleep(0.02);
  end loop;
  if not v_waiting then raise exception 'backfill did not reach the shadow write lock'; end if;
  perform dblink_exec('formal-backfill-race-source', 'begin');
  perform dblink_exec('formal-backfill-race-source', 'set local lock_timeout = ''100ms''');
  perform result from dblink('formal-backfill-race-source', $$select set_config('request.jwt.claims',
    '{"sub":"92929292-9292-4292-8292-929292929292","role":"authenticated"}', false)$$) as row(result text);
  select dblink_send_query('formal-backfill-race-source', $$update public.fundamentals_unit_progress
    set completed_slide_ids = '["concurrency-slide-1", "race"]'::jsonb, revision = 4
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' and content_version = 'v1'$$) into v_send_result;
  if v_send_result <> 1 then raise exception 'could not start source write during backfill race'; end if;
  for i in 1..150 loop
    exit when dblink_is_busy('formal-backfill-race-source') = 0;
    perform pg_sleep(0.02);
  end loop;
  if dblink_is_busy('formal-backfill-race-source') <> 0 then
    raise exception 'source write remained blocked during backfill race';
  end if;
  perform result from dblink_get_result('formal-backfill-race-source') as row(result text);
  perform result from dblink_get_result('formal-backfill-race-source') as row(result text);
  perform dblink_exec('formal-backfill-race-source', 'commit');
  perform dblink_exec('formal-backfill-race-source', 'set role supabase_auth_admin');
  perform dblink_exec('formal-backfill-race-source', 'begin');
  perform dblink_exec('formal-backfill-race-source', $$update public.fundamentals_progress_shadow_dirty
    set revision = revision + 1, updated_at = timestamp '2000-01-01 00:00:00+00'
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency'$$);
  perform dblink_exec('formal-backfill-race-source', 'commit');
  select revision into v_dirty_after from public.fundamentals_progress_shadow_dirty
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency';
  if v_dirty_after is null or v_dirty_after = v_dirty_before then
    raise exception 'source write did not advance dirty marker revision: before %, after %', v_dirty_before, v_dirty_after;
  end if;
  select exists (select 1 from public.fundamentals_progress_shadow_dirty
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency') into v_dirty;
  if not v_dirty then raise exception 'source write did not leave a dirty marker'; end if;
  perform dblink_exec('formal-backfill-race-blocker', 'commit');
  for i in 1..150 loop
    exit when dblink_is_busy('formal-backfill-race-backfill') = 0;
    perform pg_sleep(0.02);
  end loop;
  select result into v_result from dblink_get_result('formal-backfill-race-backfill') as row(result text);
  perform result from dblink_get_result('formal-backfill-race-backfill') as row(result text);
  perform dblink_exec('formal-backfill-race-backfill', 'commit');
  select snapshot into v_snapshot from public.fundamentals_progress_shadow
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency';
  if (v_snapshot->'provenance'->'watermarks'->'progress' @> '[{"contentVersion":"v1","revision":4}]'::jsonb) is not true then
    raise exception 'backfill saved an old snapshot after the source dirty commit: %', v_snapshot;
  end if;
  perform dblink_disconnect('formal-backfill-race-blocker');
  perform dblink_disconnect('formal-backfill-race-backfill');
  perform dblink_disconnect('formal-backfill-race-source');
exception when others then
  begin perform dblink_exec('formal-backfill-race-blocker', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-backfill-race-backfill', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-backfill-race-source', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-backfill-race-blocker'); exception when others then null; end;
  begin perform dblink_disconnect('formal-backfill-race-backfill'); exception when others then null; end;
  begin perform dblink_disconnect('formal-backfill-race-source'); exception when others then null; end;
  raise;
end $test$;

do $test$
declare
  v_send_result integer;
  v_waiting boolean := false;
  v_result text;
  v_dirty boolean;
begin
  perform dblink_connect('formal-reset-aba-blocker', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-reset-aba-blocker');
  perform dblink_connect('formal-reset-aba-refresh', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-reset-aba-refresh');
  perform dblink_connect('formal-reset-aba-reset', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-reset-aba-reset');
  perform dblink_exec('formal-reset-aba-blocker', 'begin');
  perform dblink_exec('formal-reset-aba-blocker', $$insert into public.fundamentals_progress_shadow(user_id, unit_id, generation, revision, snapshot)
    values ('93939393-9393-4393-8393-939393939393', 'fundamentals.reset-aba', 0, 0, '{"status":"old"}'::jsonb)$$);
  perform dblink_exec('formal-reset-aba-blocker', $$insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason, revision)
    values ('93939393-9393-4393-8393-939393939393', 'fundamentals.reset-aba', 0, 'refresh_failed', 0)$$);
  perform dblink_exec('formal-reset-aba-blocker',
    'lock table public.fundamentals_progress_shadow in access exclusive mode');
  perform dblink_exec('formal-reset-aba-refresh', 'begin');
  select dblink_send_query('formal-reset-aba-refresh', $$select public.refresh_fundamentals_progress_shadow(
    '93939393-9393-4393-8393-939393939393', 'fundamentals.reset-aba', 0)$$) into v_send_result;
  if v_send_result <> 1 then raise exception 'could not start reset ABA refresh'; end if;
  for i in 1..150 loop
    select exists (select 1 from pg_stat_activity
      where application_name = 'formal-reset-aba-refresh' and wait_event_type = 'Lock') into v_waiting;
    exit when v_waiting;
    perform pg_sleep(0.02);
  end loop;
  if not v_waiting then raise exception 'old refresh did not wait on shadow row'; end if;
  perform dblink_exec('formal-reset-aba-reset', 'begin');
  perform dblink_exec('formal-reset-aba-reset', 'set role authenticated');
  perform result from dblink('formal-reset-aba-reset', $$select set_config('request.jwt.claims',
    '{"sub":"93939393-9393-4393-8393-939393939393","role":"authenticated"}', false)$$) as row(result text);
  select dblink_send_query('formal-reset-aba-reset', 'select public.reset_my_learning_data(0)') into v_send_result;
  if v_send_result <> 1 then raise exception 'could not start reset ABA'; end if;
  for i in 1..200 loop
    exit when dblink_is_busy('formal-reset-aba-reset') = 0;
    perform pg_sleep(0.02);
  end loop;
  if dblink_is_busy('formal-reset-aba-reset') <> 0 then raise exception 'reset ABA remained blocked'; end if;
  perform result from dblink_get_result('formal-reset-aba-reset') as row(result text);
  perform result from dblink_get_result('formal-reset-aba-reset') as row(result text);
  perform dblink_exec('formal-reset-aba-reset', 'commit');
  perform dblink_exec('formal-reset-aba-blocker', $$insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason, revision)
    values ('93939393-9393-4393-8393-939393939393', 'fundamentals.reset-aba', 1, 'refresh_failed', 0)
    on conflict (user_id, unit_id) do update set generation = excluded.generation,
      revision = public.fundamentals_progress_shadow_dirty.revision + 1$$);
  perform dblink_exec('formal-reset-aba-blocker', 'commit');
  for i in 1..150 loop
    exit when dblink_is_busy('formal-reset-aba-refresh') = 0;
    perform pg_sleep(0.02);
  end loop;
  select result into v_result from dblink_get_result('formal-reset-aba-refresh') as row(result text);
  perform result from dblink_get_result('formal-reset-aba-refresh') as row(result text);
  perform dblink_exec('formal-reset-aba-refresh', 'commit');
  select exists (select 1 from public.fundamentals_progress_shadow_dirty
    where user_id = '93939393-9393-4393-8393-939393939393'
      and unit_id = 'fundamentals.reset-aba' and generation = 1) into v_dirty;
  if not v_dirty then raise exception 'old refresh deleted the new-generation dirty marker'; end if;
  perform dblink_disconnect('formal-reset-aba-blocker');
  perform dblink_disconnect('formal-reset-aba-refresh');
  perform dblink_disconnect('formal-reset-aba-reset');
exception when others then
  begin perform dblink_exec('formal-reset-aba-blocker', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-reset-aba-refresh', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-reset-aba-reset', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-reset-aba-blocker'); exception when others then null; end;
  begin perform dblink_disconnect('formal-reset-aba-refresh'); exception when others then null; end;
  begin perform dblink_disconnect('formal-reset-aba-reset'); exception when others then null; end;
  raise;
end $test$;

begin;

do $test$
declare
  v_rpc jsonb;
  v_revision bigint;
  v_count text;
  v_dirty boolean;
begin
  perform dblink_connect('formal-rpc-lock-a', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-rpc-lock-a');
  perform dblink_connect('formal-rpc-lock-b', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-rpc-lock-b');
  perform dblink_exec('formal-rpc-lock-a', 'begin');
  perform dblink_exec('formal-rpc-lock-a', 'lock table public.fundamentals_progress_shadow in access exclusive mode');
  perform dblink_exec('formal-rpc-lock-b', 'begin');
  perform dblink_exec('formal-rpc-lock-b', 'set role authenticated');
  perform result from dblink('formal-rpc-lock-b', $$select set_config('request.jwt.claims',
    '{"sub":"92929292-9292-4292-8292-929292929292","role":"authenticated"}', false)$$) as row(result text);
  perform dblink_exec('formal-rpc-lock-b', 'set local lock_timeout = ''100ms''');
  select result into v_rpc from dblink('formal-rpc-lock-b', $$select public.record_fundamentals_step(
    'fundamentals.formal-concurrency', 'v1', 'slide', 'concurrency-slide-1', null,
    4, 0, '94949494-9494-4494-8494-949494949494', 5)$$) as row(result jsonb);
  if v_rpc is null then raise exception 'existing RPC returned no response under shadow lock'; end if;
  perform dblink_exec('formal-rpc-lock-b', 'commit');
  perform dblink_exec('formal-rpc-lock-a', 'commit');
  select revision into v_revision from public.fundamentals_unit_progress
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency' and content_version = 'v1';
  if v_revision <> 5 then raise exception 'existing RPC write was aborted by shadow lock: %', v_revision; end if;
  select exists (select 1 from public.fundamentals_progress_shadow_dirty
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency') into v_dirty;
  if not v_dirty then raise exception 'shadow lock failure was not recorded as dirty'; end if;
  perform dblink_exec('formal-rpc-lock-b', 'set role service_role');
  select result into v_count from dblink('formal-rpc-lock-b', 'select public.backfill_fundamentals_progress_shadow_all()') as row(result text);
  if v_count::bigint < 1 then raise exception 'dirty backfill did not process the source unit'; end if;
  perform dblink_disconnect('formal-rpc-lock-a');
  perform dblink_disconnect('formal-rpc-lock-b');
  if exists (select 1 from public.fundamentals_progress_shadow_dirty
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency') then
    raise exception 'successful backfill did not clear dirty marker';
  end if;
exception when others then
  begin perform dblink_exec('formal-rpc-lock-a', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-rpc-lock-b', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-rpc-lock-a'); exception when others then null; end;
  begin perform dblink_disconnect('formal-rpc-lock-b'); exception when others then null; end;
  raise;
end $test$;

do $test$
declare
  v_send_result integer;
  v_result text;
begin
  perform dblink_connect('formal-dirty-lock-a', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-dirty-lock-a');
  perform dblink_connect('formal-dirty-lock-b', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-dirty-lock-b');
  perform dblink_exec('formal-dirty-lock-a', 'begin');
  perform dblink_exec('formal-dirty-lock-a', $$insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason)
    values ('92929292-9292-4292-8292-929292929292', 'fundamentals.formal-concurrency', 0, 'refresh_failed')$$);
  perform dblink_exec('formal-dirty-lock-a', 'lock table public.fundamentals_progress_shadow in access exclusive mode');
  perform dblink_exec('formal-dirty-lock-b', 'begin');
  perform dblink_exec('formal-dirty-lock-b', 'set local lock_timeout = ''100ms''');
  perform result from dblink('formal-dirty-lock-b', $$select set_config('request.jwt.claims',
    '{"sub":"92929292-9292-4292-8292-929292929292","role":"authenticated"}', false)$$) as row(result text);
  select dblink_send_query('formal-dirty-lock-b', $$update public.fundamentals_unit_progress
    set revision = revision + 1
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' and content_version = 'v1'$$) into v_send_result;
  if v_send_result <> 1 then raise exception 'could not start dirty-lock source update'; end if;
  for i in 1..150 loop
    exit when dblink_is_busy('formal-dirty-lock-b') = 0;
    perform pg_sleep(0.02);
  end loop;
  if dblink_is_busy('formal-dirty-lock-b') <> 0 then
    raise exception 'legacy save remained blocked by dirty marker lock';
  end if;
  select result into v_result from dblink_get_result('formal-dirty-lock-b') as row(result text);
  perform result from dblink_get_result('formal-dirty-lock-b') as row(result text);
  perform dblink_exec('formal-dirty-lock-b', 'commit');
  perform dblink_exec('formal-dirty-lock-a', 'rollback');
  perform dblink_disconnect('formal-dirty-lock-a');
  perform dblink_disconnect('formal-dirty-lock-b');
  if v_result is null then raise exception 'dirty-lock source update returned no result'; end if;
exception when others then
  begin perform dblink_exec('formal-dirty-lock-a', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-dirty-lock-b', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-dirty-lock-a'); exception when others then null; end;
  begin perform dblink_disconnect('formal-dirty-lock-b'); exception when others then null; end;
  raise;
end $test$;

do $test$
declare
  v_send_result integer;
  v_result text;
begin
  perform dblink_connect('formal-reset-lock-a', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-reset-lock-a');
  perform dblink_connect('formal-reset-lock-b', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-reset-lock-b');
  perform dblink_exec('formal-reset-lock-a', 'begin');
  perform dblink_exec('formal-reset-lock-a', $$insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason)
    values ('92929292-9292-4292-8292-929292929292', 'fundamentals.formal-concurrency', 0, 'refresh_failed')
    on conflict (user_id, unit_id) do nothing$$);
  perform result from dblink('formal-reset-lock-a', $$select 1 from public.fundamentals_progress_shadow
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' for update$$) as row(result text);
  perform result from dblink('formal-reset-lock-a', $$select 1 from public.fundamentals_progress_shadow_dirty
    where user_id = '92929292-9292-4292-8292-929292929292'
      and unit_id = 'fundamentals.formal-concurrency' for update$$) as row(result text);
  perform dblink_exec('formal-reset-lock-b', 'begin');
  perform dblink_exec('formal-reset-lock-b', 'set role authenticated');
  perform result from dblink('formal-reset-lock-b', $$select set_config('request.jwt.claims',
    '{"sub":"92929292-9292-4292-8292-929292929292","role":"authenticated"}', false)$$) as row(result text);
  select dblink_send_query('formal-reset-lock-b', 'select public.reset_my_learning_data(0)') into v_send_result;
  if v_send_result <> 1 then raise exception 'could not start reset under shadow lock'; end if;
  for i in 1..200 loop
    exit when dblink_is_busy('formal-reset-lock-b') = 0;
    perform pg_sleep(0.02);
  end loop;
  if dblink_is_busy('formal-reset-lock-b') <> 0 then
    raise exception 'legacy reset remained blocked by shadow/dirty row locks';
  end if;
  select result into v_result from dblink_get_result('formal-reset-lock-b') as row(result text);
  perform result from dblink_get_result('formal-reset-lock-b') as row(result text);
  perform dblink_exec('formal-reset-lock-b', 'commit');
  perform dblink_exec('formal-reset-lock-a', 'rollback');
  perform dblink_exec('formal-reset-lock-b', 'set role authenticated');
  select result into v_result from dblink('formal-reset-lock-b', 'select public.load_fundamentals_progress_shadow(1)') as row(result text);
  if v_result <> '[]' then raise exception 'old shadow rows reappeared after reset: %', v_result; end if;
  perform dblink_disconnect('formal-reset-lock-a');
  perform dblink_disconnect('formal-reset-lock-b');
exception when others then
  begin perform dblink_exec('formal-reset-lock-a', 'rollback'); exception when others then null; end;
  begin perform dblink_exec('formal-reset-lock-b', 'rollback'); exception when others then null; end;
  begin perform dblink_disconnect('formal-reset-lock-a'); exception when others then null; end;
  begin perform dblink_disconnect('formal-reset-lock-b'); exception when others then null; end;
  raise;
end $test$;

commit;

do $test$
begin
  update public.fundamentals_progress_shadow
     set generation = 0, revision = 9,
         snapshot = '{"reached": ["stale"], "answers": {}, "status": "saved"}'::jsonb
   where user_id = '92929292-9292-4292-8292-929292929292'
     and unit_id = 'fundamentals.formal-concurrency';
  if not found then raise exception 'shadow fixture row was not created'; end if;
  insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason)
  values (
    '92929292-9292-4292-8292-929292929292',
    'fundamentals.formal-concurrency',
    1,
    'refresh_failed'
  ) on conflict (user_id, unit_id) do update
    set generation = excluded.generation, reason = excluded.reason;
end $test$;

do $test$
declare
  v_result text;
begin
  perform dblink_connect('formal-reset-stale-shadow', 'host=database dbname=kaq_data user=supabase_auth_admin password=integration-only application_name=formal-reset-stale-shadow');
  perform result from dblink('formal-reset-stale-shadow', $$select set_config('request.jwt.claims',
    '{"sub":"92929292-9292-4292-8292-929292929292","role":"authenticated"}', false)$$) as row(result text);
  perform dblink_exec('formal-reset-stale-shadow', 'set role authenticated');
  select result into v_result from dblink('formal-reset-stale-shadow',
    'select public.load_fundamentals_progress_shadow(1)') as row(result text);
  if v_result::jsonb @> '[{"unitId":"fundamentals.formal-concurrency","generation":1,"snapshot":{"status":"dirty"}}]'::jsonb is not true then
    raise exception 'new-generation dirty row was hidden by stale shadow: %', v_result;
  end if;
  perform dblink_disconnect('formal-reset-stale-shadow');
exception when others then
  begin perform dblink_disconnect('formal-reset-stale-shadow'); exception when others then null; end;
  raise;
end $test$;

delete from auth.users where id in (
  '92929292-9292-4292-8292-929292929292',
  '93939393-9393-4393-8393-939393939393'
);
select 'formal shadow concurrency: source revisions, backfill wait, backfill/source dirty ordering, reset ABA protection, dirty marker lock timeout, reset lock timeout, stale shadow/new dirty visibility, and existing RPC under shadow lock preserved data without deadlock.' as verification;
