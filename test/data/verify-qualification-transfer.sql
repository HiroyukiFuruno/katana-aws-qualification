-- #204 2表JSONB import/export: owner、衝突、receipt、reset。
begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub',:'user_a','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ declare s jsonb:=jsonb_build_object('reached',jsonb_build_array('p1'),'answers',jsonb_build_object('q1',jsonb_build_object('selected',jsonb_build_array('B'),'submitted',true,'signature','v1-0123456789abcdef'))); v jsonb; e jsonb; g bigint; message text; begin
  select generation into g from public.learning_state where user_id=auth.uid();
  v:=public.import_qualification_progress('saa-c03','secure-architecture',s,g,'e0000000-0000-0000-0000-000000000001');
  if v->>'revision'<>'1' or v->'progress'->'answers'->'q1'->>'revision'<>'1' then raise exception 'import'; end if;
  e:=public.import_qualification_progress('saa-c03','secure-architecture',s,g,'e0000000-0000-0000-0000-000000000001'); if e<>v then raise exception 'import retry'; end if;
  begin perform public.import_qualification_progress('saa-c03','secure-architecture',jsonb_set(s,'{reached,0}','"p2"'),0,'e0000000-0000-0000-0000-000000000001'); raise exception 'request reuse'; exception when unique_violation then null; end;
  begin perform public.import_qualification_progress('saa-c03','secure-architecture',s,g,'e0000000-0000-0000-0000-000000000002'); raise exception 'existing import'; exception when sqlstate 'PT412' then null; end;
  begin
    perform public.import_qualification_progress('saa-c03','oversized-count',jsonb_build_object('reached',jsonb_build_array(),'answers',(select jsonb_object_agg('q'||i,jsonb_build_object('selected',jsonb_build_array('A'),'submitted',false,'signature','v1-0123456789abcdef')) from generate_series(1,513) i)),g,'e0000000-0000-0000-0000-000000000003');
    raise exception 'import accepted more than 512 answers';
  exception when sqlstate '22023' then null; end;
  begin
    perform public.import_qualification_progress('saa-c03','oversized-json',jsonb_build_object('reached',jsonb_build_array(),'answers',(select jsonb_object_agg(repeat('q',200)||i,jsonb_build_object('selected',(select jsonb_agg(repeat('A',78)||lpad(i::text,2,'0')) from generate_series(1,32) i),'submitted',false,'signature','v1-0123456789abcdef')) from generate_series(1,100) i)),g,'e0000000-0000-0000-0000-000000000007');
    raise exception 'import accepted oversized JSON';
  exception when sqlstate '22023' then
    get stacked diagnostics message=message_text;
    if message<>'qualification progress is too large' then raise exception 'unexpected oversized JSON error: %',message; end if;
  end;
  e:=public.export_qualification_progress(g); if not exists(select 1 from jsonb_array_elements(e) x where x->>'courseId'='saa-c03' and x->>'unitId'='secure-architecture') then raise exception 'export owner: %',e; end if; if e::text like '%request_id%' then raise exception 'export leaked: %',e; end if;
end $$;
rollback;

-- reset と保存の別接続競合。後続テストの世代を汚染しないよう最後に実行する。
begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub',:'user_a','role','authenticated')::text,false);
select public.initialize_learning_state();
commit;
do $$ declare claim text:=current_setting('request.jwt.claims'); begin perform dblink_connect('qt_reset_save','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_connect('qt_reset_reset','host=database dbname=kaq_data user=supabase_auth_admin password=integration-only'); perform dblink_exec('qt_reset_save','set role authenticated'); perform dblink_exec('qt_reset_reset','set role authenticated'); perform dblink_exec('qt_reset_save',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qt_reset_reset',format('set request.jwt.claims=%L',claim)); perform dblink_exec('qt_reset_save','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_exec('qt_reset_reset','do $remote$ begin perform public.initialize_learning_state(); end $remote$'); perform dblink_exec('qt_reset_reset','do $remote$ begin perform public.reset_my_learning_data(0); end $remote$'); perform dblink_send_query('qt_reset_save','create temp table qp_reset_result(outcome text); do $remote$ begin perform public.save_qualification_progress(''saa-c03'',''parallel-reset'',jsonb_build_object(''reached'',jsonb_build_array(''p1'')),0,0,''f0000000-0000-0000-0000-000000000006''); insert into qp_reset_result values (''OK''); exception when sqlstate ''PT409'' then insert into qp_reset_result values (''PT409''); end $remote$; select outcome from qp_reset_result'); end $$;
do $$ declare v_outcome text; begin perform result from dblink_get_result('qt_reset_save') as x(result text); perform result from dblink_get_result('qt_reset_save') as x(result text); select x.outcome into v_outcome from dblink_get_result('qt_reset_save') as x(outcome text); if v_outcome<>'PT409' then raise exception 'old-generation save outcome: %',v_outcome; end if; end $$;
select dblink_disconnect('qt_reset_save'); select dblink_disconnect('qt_reset_reset');
begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub',:'user_a','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ declare v jsonb; begin v:=public.load_qualification_progress('saa-c03','parallel-reset',1); if v->'progress'->'reached' <> '[]'::jsonb then raise exception 'reset/save race retained progress'; end if; end $$;
rollback;
-- dblink の reset は別接続で確定するため、後続の既存統合検査へ世代を持ち越さない。
delete from public.qualification_learning_receipt where user_id=:'user_a'::uuid;
delete from public.qualification_learning_progress where user_id=:'user_a'::uuid;
update public.learning_state set generation=0 where user_id=:'user_a'::uuid;
begin;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub',:'user_b','role','authenticated')::text,true);
select public.initialize_learning_state();
do $$ declare e jsonb; begin e:=public.export_qualification_progress(0); if exists(select 1 from jsonb_array_elements(e) x where x->>'courseId'='saa-c03' and x->>'unitId'='secure-architecture') then raise exception 'owner export leak: %',e; end if; end $$;
rollback;
