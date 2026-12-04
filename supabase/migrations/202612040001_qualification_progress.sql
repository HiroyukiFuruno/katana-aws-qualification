-- #204: 資格進捗の最小正本。unit行のJSONB部分更新と永続receiptだけを持つ。
create table public.qualification_learning_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null check (course_id ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  unit_id text not null check (unit_id ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  progress jsonb not null check (jsonb_typeof(progress) = 'object'),
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, course_id, unit_id)
);
create table public.qualification_learning_receipt (
  user_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  payload_hash bytea not null check (octet_length(payload_hash) = 32),
  expected_generation bigint not null check (expected_generation >= 0),
  result jsonb not null check (jsonb_typeof(result) = 'object'),
  received_at timestamptz not null default clock_timestamp(),
  primary key (user_id, request_id)
);
alter table public.qualification_learning_progress enable row level security;
alter table public.qualification_learning_receipt enable row level security;
revoke all on table public.qualification_learning_progress, public.qualification_learning_receipt from public, anon, authenticated, service_role;

create or replace function public.validate_qualification_identity(p_value text,p_label text) returns void language plpgsql immutable security definer set search_path=public as $$
begin
  if p_value is null or p_value !~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' then
    raise exception 'invalid qualification %',p_label using errcode='22023';
  end if;
end $$;

create or replace function public.validate_qualification_progress_patch(p_patch jsonb) returns void language plpgsql immutable security definer set search_path=public,auth as $$
declare v_answer jsonb; v_id text; v_item jsonb;
begin
  if p_patch is null or jsonb_typeof(p_patch)<>'object' or p_patch ? 'currentPosition'
    or exists(select 1 from jsonb_object_keys(p_patch) k where k not in ('reached','answer'))
    or not (p_patch ? 'reached' or p_patch ? 'answer')
    or (p_patch ? 'reached' and (jsonb_typeof(p_patch->'reached')<>'array' or jsonb_array_length(p_patch->'reached')>512)) then raise exception 'invalid qualification progress patch' using errcode='22023'; end if;
  if p_patch ? 'reached' then
    for v_item in select value from jsonb_array_elements(p_patch->'reached') loop
      if jsonb_typeof(v_item)<>'string' or length(v_item #>> '{}') not between 1 and 240 then raise exception 'invalid qualification reached position' using errcode='22023'; end if;
    end loop;
  end if;
  if p_patch ? 'answer' then
    v_answer:=p_patch->'answer';
    if jsonb_typeof(v_answer)<>'object' or v_answer->>'questionId' is null or length(v_answer->>'questionId') not between 1 and 240
      or jsonb_typeof(v_answer->'selected')<>'array' or jsonb_array_length(v_answer->'selected')>32
      or jsonb_typeof(v_answer->'submitted')<>'boolean' or jsonb_typeof(v_answer->'signature')<>'string'
      or v_answer->>'signature' !~ '^v1-[0-9a-f]{16}$' or (v_answer->>'expectedRevision')::bigint is null
      or (v_answer->>'expectedRevision')::bigint < 0 then raise exception 'invalid qualification answer patch' using errcode='22023'; end if;
    for v_item in select value from jsonb_array_elements(v_answer->'selected') loop
      if jsonb_typeof(v_item)<>'string' or length(v_item #>> '{}') not between 1 and 80 then raise exception 'invalid qualification selected choice' using errcode='22023'; end if;
    end loop;
    if (select count(*) from jsonb_array_elements_text(v_answer->'selected')) <> (select count(distinct value) from jsonb_array_elements_text(v_answer->'selected')) then raise exception 'duplicate qualification selected choice' using errcode='22023'; end if;
    if (v_answer->>'submitted')::boolean and jsonb_array_length(v_answer->'selected')=0 then raise exception 'submitted qualification answer is empty' using errcode='22023'; end if;
  end if;
end $$;

create or replace function public.load_qualification_progress(p_course_id text,p_unit_id text,p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path=public,auth as $$
declare v_user_id uuid:=public.require_learning_generation(p_expected_generation); v_row record;
begin
  perform public.validate_qualification_identity(p_course_id,'course id');
  perform public.validate_qualification_identity(p_unit_id,'unit id');
  select * into v_row from public.qualification_learning_progress where user_id=v_user_id and course_id=p_course_id and unit_id=p_unit_id;
  return jsonb_build_object('courseId',p_course_id,'unitId',p_unit_id,'progress',coalesce(v_row.progress,jsonb_build_object('reached','[]'::jsonb,'answers','{}'::jsonb)),'revision',coalesce(v_row.revision,0));
end $$;

create or replace function public.save_qualification_progress(p_course_id text,p_unit_id text,p_patch jsonb,p_expected_revision bigint,p_expected_generation bigint,p_request_id uuid) returns jsonb language plpgsql security definer set search_path=public,auth,extensions as $$
declare v_user_id uuid:=public.require_learning_generation(p_expected_generation); v_hash bytea; v_receipt record; v_row record; v_progress jsonb; v_reached jsonb; v_answer jsonb; v_answers jsonb; v_old_answer jsonb; v_new_answer jsonb; v_new_revision bigint; v_result jsonb;
begin
  perform public.validate_qualification_identity(p_course_id,'course id');
  perform public.validate_qualification_identity(p_unit_id,'unit id');
  if p_request_id is null or p_expected_revision is null or p_expected_revision<0 then raise exception 'invalid qualification progress request' using errcode='22023'; end if;
  perform public.validate_qualification_progress_patch(p_patch);
  v_hash:=extensions.digest(jsonb_build_object('courseId',p_course_id,'unitId',p_unit_id,'patch',p_patch,'expectedRevision',p_expected_revision,'expectedGeneration',p_expected_generation)::text,'sha256');
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text||':request:'||p_request_id::text,0));
  select * into v_receipt from public.qualification_learning_receipt where user_id=v_user_id and request_id=p_request_id for update;
  if found then if v_receipt.payload_hash is distinct from v_hash then raise exception 'qualification request reused with different payload' using errcode='23505'; end if; return v_receipt.result; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user_id::text||':unit:'||p_course_id||':'||p_unit_id,0));
  perform public.require_learning_generation(p_expected_generation);
  select * into v_row from public.qualification_learning_progress where user_id=v_user_id and course_id=p_course_id and unit_id=p_unit_id for update;
  if not found then v_progress:=jsonb_build_object('reached','[]'::jsonb,'answers','{}'::jsonb); else v_progress:=v_row.progress; end if;
  if p_patch ? 'reached' then select coalesce(jsonb_agg(value order by value),'[]'::jsonb) into v_reached from (select distinct value from jsonb_array_elements(coalesce(v_progress->'reached','[]'::jsonb) || coalesce(p_patch->'reached','[]'::jsonb))) s; v_progress:=jsonb_set(v_progress,'{reached}',v_reached,true); end if;
  if p_patch ? 'answer' then
    v_answer:=p_patch->'answer'; v_answers:=coalesce(v_progress->'answers','{}'::jsonb); v_old_answer:=v_answers->(v_answer->>'questionId');
    if coalesce((v_old_answer->>'revision')::bigint,0)<>(v_answer->>'expectedRevision')::bigint then raise exception 'stale qualification answer' using errcode='PT412'; end if;
    v_new_revision:=(v_answer->>'expectedRevision')::bigint+1;
    v_new_answer:=jsonb_build_object('selected',v_answer->'selected','submitted',v_answer->'submitted','signature',v_answer->'signature','revision',v_new_revision);
    v_progress:=jsonb_set(v_progress,array['answers',v_answer->>'questionId'],v_new_answer,true);
  end if;
  if (select count(*) from jsonb_object_keys(coalesce(v_progress->'answers','{}'::jsonb)))>512 or octet_length(v_progress::text)>262144 then raise exception 'qualification progress is too large' using errcode='22023'; end if;
  v_new_revision:=coalesce(v_row.revision,0)+1;
  insert into public.qualification_learning_progress(user_id,course_id,unit_id,progress,revision) values(v_user_id,p_course_id,p_unit_id,v_progress,v_new_revision) on conflict(user_id,course_id,unit_id) do update set progress=excluded.progress,revision=excluded.revision,updated_at=clock_timestamp();
  v_result:=jsonb_build_object('courseId',p_course_id,'unitId',p_unit_id,'progress',v_progress,'revision',v_new_revision);
  insert into public.qualification_learning_receipt values(v_user_id,p_request_id,v_hash,p_expected_generation,v_result);
  return v_result;
end $$;

create or replace function public.reset_qualification_progress_on_generation() returns trigger language plpgsql security definer set search_path=public as $$ begin if old.generation is distinct from new.generation then delete from public.qualification_learning_receipt where user_id=old.user_id; delete from public.qualification_learning_progress where user_id=old.user_id; end if; return new; end $$;
create trigger reset_qualification_progress after update of generation on public.learning_state for each row when(old.generation is distinct from new.generation) execute function public.reset_qualification_progress_on_generation();
revoke all on function public.validate_qualification_identity(text,text),public.validate_qualification_progress_patch(jsonb),public.reset_qualification_progress_on_generation() from public,anon,authenticated,service_role;
revoke all on function public.load_qualification_progress(text,text,bigint),public.save_qualification_progress(text,text,jsonb,bigint,bigint,uuid) from public,anon,authenticated,service_role;
grant execute on function public.load_qualification_progress(text,text,bigint),public.save_qualification_progress(text,text,jsonb,bigint,bigint,uuid) to authenticated;
