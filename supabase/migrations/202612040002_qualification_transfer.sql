-- #204: 2表progressのゲスト取込と資格progress export。
create or replace function public.import_qualification_progress(p_course_id text,p_unit_id text,p_snapshot jsonb,p_expected_generation bigint,p_request_id uuid) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $$
declare v_user_id uuid:=public.require_learning_generation(p_expected_generation); v_hash bytea; v_receipt record; v_row record; v_result jsonb; v_answer record; v_progress jsonb;
begin
  perform public.validate_qualification_identity(p_course_id,'course id');
  perform public.validate_qualification_identity(p_unit_id,'unit id');
  if p_course_id is null or p_unit_id is null or p_snapshot is null or p_request_id is null or jsonb_typeof(p_snapshot)<>'object' or jsonb_typeof(p_snapshot->'answers')<>'object' or jsonb_typeof(p_snapshot->'reached')<>'array' then raise exception 'invalid qualification import request' using errcode='22023'; end if;
  perform public.validate_qualification_progress_patch(jsonb_build_object('reached',p_snapshot->'reached'));
  v_progress:=jsonb_build_object('reached',p_snapshot->'reached','answers','{}'::jsonb);
  for v_answer in select key,value from jsonb_each(p_snapshot->'answers') loop
    perform public.validate_qualification_progress_patch(jsonb_build_object('answer',jsonb_build_object('questionId',v_answer.key,'selected',v_answer.value->'selected','submitted',v_answer.value->'submitted','signature',v_answer.value->'signature','expectedRevision',0)));
    v_progress:=jsonb_set(v_progress,array['answers',v_answer.key],jsonb_build_object('selected',v_answer.value->'selected','submitted',v_answer.value->'submitted','signature',v_answer.value->'signature','revision',1),true);
  end loop;
  if (select count(*) from jsonb_object_keys(v_progress->'answers'))>512 or octet_length(v_progress::text)>262144 then raise exception 'qualification progress is too large' using errcode='22023'; end if;
  v_hash:=extensions.digest(jsonb_build_object('op','import','courseId',p_course_id,'unitId',p_unit_id,'snapshot',v_progress,'expectedGeneration',p_expected_generation)::text,'sha256');
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text||':request:'||p_request_id::text,0));
  select * into v_receipt from public.qualification_learning_receipt where user_id=v_user_id and request_id=p_request_id for update;
  if found then if v_receipt.payload_hash is distinct from v_hash then raise exception 'qualification import request reused with different payload' using errcode='23505'; end if; return v_receipt.result; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text||':unit:'||p_course_id||':'||p_unit_id,0));
  perform public.require_learning_generation(p_expected_generation);
  select * into v_row from public.qualification_learning_progress where user_id=v_user_id and course_id=p_course_id and unit_id=p_unit_id for update;
  if found then raise exception 'qualification import conflicts with existing progress' using errcode='PT412'; end if;
  insert into public.qualification_learning_progress(user_id,course_id,unit_id,progress,revision) values(v_user_id,p_course_id,p_unit_id,v_progress,1);
  v_result:=jsonb_build_object('courseId',p_course_id,'unitId',p_unit_id,'progress',v_progress,'revision',1);
  insert into public.qualification_learning_receipt values(v_user_id,p_request_id,v_hash,p_expected_generation,v_result);
  return v_result;
end $$;
create or replace function public.export_qualification_progress(p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth as $$
declare v_user_id uuid:=public.require_learning_generation(p_expected_generation);
begin return coalesce((select jsonb_agg(jsonb_build_object('courseId',course_id,'unitId',unit_id,'progress',progress,'revision',revision) order by course_id,unit_id) from public.qualification_learning_progress where user_id=v_user_id),'[]'::jsonb); end $$;
revoke all on function public.import_qualification_progress(text,text,jsonb,bigint,uuid),public.export_qualification_progress(bigint) from public,anon,authenticated,service_role;
grant execute on function public.import_qualification_progress(text,text,jsonb,bigint,uuid),public.export_qualification_progress(bigint) to authenticated;
