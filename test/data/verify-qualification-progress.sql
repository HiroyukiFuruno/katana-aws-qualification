-- #204 2表JSONB: union、問題別CAS、receipt、owner、reset/cascade。
begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub', :'user_a','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ declare p jsonb; r jsonb; begin
  p:=public.save_qualification_progress('saa-c03','secure-architecture',jsonb_build_object('reached',jsonb_build_array('p1'),'answer',jsonb_build_object('questionId','q1','selected',jsonb_build_array('B'),'submitted',true,'signature','v1-0123456789abcdef','expectedRevision',0)),0,0,'a0000000-0000-0000-0000-000000000001');
  if p->>'revision'<>'1' or p->'progress'->'answers'->'q1'->>'revision'<>'1' then raise exception 'initial progress save'; end if;
  r:=public.save_qualification_progress('saa-c03','secure-architecture',jsonb_build_object('reached',jsonb_build_array('p2'),'answer',jsonb_build_object('questionId','q2','selected',jsonb_build_array('A'),'submitted',false,'signature','v1-0123456789abcdef','expectedRevision',0)),1,0,'a0000000-0000-0000-0000-000000000002');
  if r->'progress'->'reached' <> '["p1", "p2"]'::jsonb then raise exception 'JSONB union lost: %', r->'progress'->'reached'; end if;
  if r->'progress'->'answers'->'q1' is null then raise exception 'q1 lost: %', r->'progress'; end if;
  if r->'progress'->'answers'->'q2' is null then raise exception 'q2 lost: %', r->'progress'; end if;
  begin perform public.save_qualification_progress('saa-c03','secure-architecture',jsonb_build_object('answer',jsonb_build_object('questionId','q1','selected',jsonb_build_array('B'),'submitted',false,'signature','v1-0123456789abcdef','expectedRevision',0)),2,0,'a0000000-0000-0000-0000-000000000003'); raise exception 'stale answer accepted'; exception when sqlstate 'PT412' then null; end;
  r:=public.save_qualification_progress('saa-c03','secure-architecture',jsonb_build_object('answer',jsonb_build_object('questionId','q1','selected',jsonb_build_array('B'),'submitted',true,'signature','v1-0123456789abcdef','expectedRevision',1)),2,0,'a0000000-0000-0000-0000-000000000004');
  if r->'progress'->'answers'->'q1'->>'revision'<>'2' then raise exception 'answer CAS'; end if;
  if public.save_qualification_progress('saa-c03','secure-architecture',jsonb_build_object('answer',jsonb_build_object('questionId','q1','selected',jsonb_build_array('B'),'submitted',true,'signature','v1-0123456789abcdef','expectedRevision',1)),2,0,'a0000000-0000-0000-0000-000000000004') <> r then raise exception 'same request not idempotent'; end if;
  begin perform public.save_qualification_progress('saa-c03','secure-architecture',jsonb_build_object('reached',jsonb_build_array('other')),3,0,'a0000000-0000-0000-0000-000000000004'); raise exception 'request reuse accepted'; exception when unique_violation then null; end;
  p:=public.load_qualification_progress('saa-c03','secure-architecture',0); if p->'progress'->'reached' <> '["p1", "p2"]'::jsonb then raise exception 'load changed reached'; end if;
end $$;
select set_config('request.jwt.claims',jsonb_build_object('sub',:'user_b','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ begin if public.load_qualification_progress('saa-c03','secure-architecture',0)->'progress'->'answers' <> '{}'::jsonb then raise exception 'owner isolation'; end if; end $$;
rollback;

-- 別接続で同時request、別問題、同問題、reset競合を確認する。
create extension if not exists dblink;
begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub', :'user_b','role','authenticated')::text,true);
do $$
declare claim text:=current_setting('request.jwt.claims'); sql text;
begin
  perform dblink_connect('qp_same_request','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_connect('qp_same_request_2','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only');
  perform dblink_exec('qp_same_request','set role authenticated'); perform dblink_exec('qp_same_request_2','set role authenticated'); perform dblink_exec('qp_same_request',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qp_same_request_2',format('set request.jwt.claims=%L',claim));
  perform dblink_exec('qp_same_request','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_exec('qp_same_request_2','do $remote$ begin perform public.initialize_learning_state(); end $remote$');
  sql:='select public.save_qualification_progress(''saa-c03'',''parallel-request'',jsonb_build_object(''reached'',jsonb_build_array(''p1'')),0,0,''f0000000-0000-0000-0000-000000000001'')';
  perform dblink_send_query('qp_same_request',sql); perform dblink_send_query('qp_same_request_2',sql);
end $$;
do $$ begin perform result from dblink_get_result('qp_same_request') as x(result jsonb); perform result from dblink_get_result('qp_same_request_2') as x(result jsonb); exception when others then raise exception 'same-request dblink failed: %',sqlerrm; end $$;
select public.initialize_learning_state();
do $$ declare v jsonb; begin v:=public.load_qualification_progress('saa-c03','parallel-request',0); if v->'progress'->'reached' <> '["p1"]'::jsonb then raise exception 'same request parallel result'; end if; end $$;
select dblink_disconnect('qp_same_request'); select dblink_disconnect('qp_same_request_2');
rollback;

begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub', :'user_b','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ declare claim text:=current_setting('request.jwt.claims'); begin perform dblink_connect('qp_diff_a','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_connect('qp_diff_b','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_exec('qp_diff_a','set role authenticated'); perform dblink_exec('qp_diff_b','set role authenticated'); perform dblink_exec('qp_diff_a',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qp_diff_b',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qp_diff_a','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_exec('qp_diff_b','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_send_query('qp_diff_a','select public.save_qualification_progress(''saa-c03'',''parallel-different'',jsonb_build_object(''reached'',jsonb_build_array(''p1''),''answer'',jsonb_build_object(''questionId'',''q1'',''selected'',jsonb_build_array(''A''),''submitted'',false,''signature'',''v1-0123456789abcdef'',''expectedRevision'',0)),0,0,''f0000000-0000-0000-0000-000000000002'')'); perform dblink_send_query('qp_diff_b','select public.save_qualification_progress(''saa-c03'',''parallel-different'',jsonb_build_object(''reached'',jsonb_build_array(''p2''),''answer'',jsonb_build_object(''questionId'',''q2'',''selected'',jsonb_build_array(''B''),''submitted'',false,''signature'',''v1-0123456789abcdef'',''expectedRevision'',0)),0,0,''f0000000-0000-0000-0000-000000000003'')'); end $$;
do $$ begin perform result from dblink_get_result('qp_diff_a') as x(result jsonb); perform result from dblink_get_result('qp_diff_b') as x(result jsonb); exception when others then raise exception 'different-question concurrent update failed'; end $$;
do $$ declare v jsonb; begin v:=public.load_qualification_progress('saa-c03','parallel-different',0); if v->'progress'->'reached' <> '["p1", "p2"]'::jsonb or v->'progress'->'answers'->'q1' is null or v->'progress'->'answers'->'q2' is null then raise exception 'different-question merge'; end if; end $$;
select dblink_disconnect('qp_diff_a'); select dblink_disconnect('qp_diff_b'); rollback;

begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub', :'user_b','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ declare claim text:=current_setting('request.jwt.claims'); begin perform dblink_connect('qp_same_a','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_connect('qp_same_b','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_exec('qp_same_a','set role authenticated'); perform dblink_exec('qp_same_b','set role authenticated'); perform dblink_exec('qp_same_a',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qp_same_b',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qp_same_a','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_exec('qp_same_b','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_send_query('qp_same_a','create temp table qp_result(outcome text); do $remote$ begin perform public.save_qualification_progress(''saa-c03'',''parallel-same'',jsonb_build_object(''answer'',jsonb_build_object(''questionId'',''q1'',''selected'',jsonb_build_array(''A''),''submitted'',false,''signature'',''v1-0123456789abcdef'',''expectedRevision'',0)),0,0,''f0000000-0000-0000-0000-000000000004''); insert into qp_result values (''OK''); exception when sqlstate ''PT412'' then insert into qp_result values (''PT412''); end $remote$; select outcome from qp_result'); perform dblink_send_query('qp_same_b','create temp table qp_result(outcome text); do $remote$ begin perform public.save_qualification_progress(''saa-c03'',''parallel-same'',jsonb_build_object(''answer'',jsonb_build_object(''questionId'',''q1'',''selected'',jsonb_build_array(''B''),''submitted'',false,''signature'',''v1-0123456789abcdef'',''expectedRevision'',0)),0,0,''f0000000-0000-0000-0000-000000000005''); insert into qp_result values (''OK''); exception when sqlstate ''PT412'' then insert into qp_result values (''PT412''); end $remote$; select outcome from qp_result'); end $$;
do $$ declare a text; b text; begin perform result from dblink_get_result('qp_same_a') as x(result text); perform result from dblink_get_result('qp_same_b') as x(result text); perform result from dblink_get_result('qp_same_a') as x(result text); perform result from dblink_get_result('qp_same_b') as x(result text); select outcome into a from dblink_get_result('qp_same_a') as x(outcome text); select outcome into b from dblink_get_result('qp_same_b') as x(outcome text); if not ((a='OK' and b='PT412') or (a='PT412' and b='OK')) then raise exception 'same-question concurrent outcomes: %, %',a,b; end if; end $$;
select dblink_disconnect('qp_same_a'); select dblink_disconnect('qp_same_b'); rollback;
