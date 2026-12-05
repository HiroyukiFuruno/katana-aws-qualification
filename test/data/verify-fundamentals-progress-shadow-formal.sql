-- Formal stage-1 shadow contract: old tables remain the source of truth.
begin;
insert into auth.users (id, email) values
  ('90909090-9090-4090-8090-909090909090', 'fundamentals-formal-shadow-a@example.test'),
  ('91919191-9191-4191-8191-919191919191', 'fundamentals-formal-shadow-b@example.test');
insert into public.learning_state(user_id) values
  ('90909090-9090-4090-8090-909090909090'), ('91919191-9191-4191-8191-919191919191');
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values ('fundamentals.formal-shadow', 'v1', extensions.digest('formal-shadow-v1', 'sha256'),
  jsonb_build_array(jsonb_build_object('position', 0, 'kind', 'slide', 'id', 'formal-slide-1', 'required', true)),
  '[]'::jsonb),
  ('fundamentals.formal-shadow', 'v2', extensions.digest('formal-shadow-v2', 'sha256'),
  jsonb_build_array(jsonb_build_object('position', 0, 'kind', 'slide', 'id', 'formal-slide-2', 'required', true)),
  '[]'::jsonb);

insert into public.fundamentals_unit_progress(
  user_id, unit_id, content_version, completed_slide_ids, completed_checkpoint_ids,
  furthest_plan_position, resume_stage, resume_step_id, revision
) values (
  '90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 'v1',
  '["formal-slide-1"]'::jsonb, '["formal-checkpoint-1"]'::jsonb, 3, 'checkpoint',
  'formal-checkpoint-1', 1
);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, required_score, revision
) values (
  '90909090-9090-4090-8090-909090909090', '93939393-9393-4393-8393-939393939393',
  'fundamentals.formal-shadow', 'v1', extensions.digest('formal-shadow-v1', 'sha256'),
  extensions.digest('formal-shadow-start', 'sha256'), '["q1"]'::jsonb,
  '{"q1":{"selected":["a"],"submitted":false}}'::jsonb, 2, 'draft', 1, 1
);
reset role;
set local role authenticated;
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '90909090-9090-4090-8090-909090909090', 'role', 'authenticated')::text, true);

do $test$
declare v_rows jsonb; v_revision bigint; v_generation bigint;
begin
  select generation into v_generation from public.learning_state
   where user_id = '90909090-9090-4090-8090-909090909090';
  if has_table_privilege('authenticated', 'public.fundamentals_progress_shadow', 'SELECT') then
    raise exception 'formal shadow table is directly readable';
  end if;
  select public.load_fundamentals_progress_shadow(v_generation) into v_rows;
  if jsonb_array_length(v_rows) <> 1 or v_rows->0->'snapshot'->'reached' <> '["formal-checkpoint-1", "formal-slide-1"]'::jsonb
     or v_rows->0->'snapshot'->'answers'->'final'->'93939393-9393-4393-8393-939393939393'->>'position' <> '2'
     or v_rows->0->'snapshot'->'answers'->'final'->'93939393-9393-4393-8393-939393939393'->>'revision' <> '1'
     or v_rows->0->'snapshot'->'answers'->'final'->'93939393-9393-4393-8393-939393939393'->'responses'->'q1'->>'submitted' <> 'false'
     or v_rows->0->'snapshot'->'byVersion'->'v1'->'completedCheckpointIds' <> '["formal-checkpoint-1"]'::jsonb
     or v_rows->0->'snapshot'->'byVersion'->'v1'->>'resumeStage' <> 'checkpoint'
     or v_rows->0->'snapshot'->'byVersion'->'v1'->>'resumeStepId' <> 'formal-checkpoint-1' then
    raise exception 'insert was not shadowed: %', v_rows;
  end if;
  v_revision := (v_rows->0->>'revision')::bigint;
  if v_revision <> 1 then raise exception 'initial shadow revision was not one: %', v_revision; end if;
end $test$;
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '91919191-9191-4191-8191-919191919191', 'role', 'authenticated')::text, true);
do $test$
declare v_rows jsonb;
begin
  select public.load_fundamentals_progress_shadow(0) into v_rows;
  if v_rows <> '[]'::jsonb then raise exception 'formal shadow leaked across owners: %', v_rows; end if;
end $test$;
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '90909090-9090-4090-8090-909090909090', 'role', 'authenticated')::text, true);

reset role;
update public.fundamentals_unit_progress
   set completed_slide_ids = '["formal-slide-1", "formal-slide-2"]'::jsonb,
       completed_checkpoint_ids = '["formal-checkpoint-1", "formal-checkpoint-2"]'::jsonb,
       furthest_plan_position = 5, resume_stage = 'final', resume_step_id = 'final-1', revision = 2
 where user_id = '90909090-9090-4090-8090-909090909090'
   and unit_id = 'fundamentals.formal-shadow' and content_version = 'v1';
reset role;
set local role authenticated;
do $test$
declare v_rows jsonb;
begin
  select public.load_fundamentals_progress_shadow(0) into v_rows;
  if (v_rows->0->>'revision')::bigint <> 2 or
     v_rows->0->'snapshot'->'reached' <> '["formal-checkpoint-1", "formal-checkpoint-2", "formal-slide-1", "formal-slide-2"]'::jsonb
     or v_rows->0->'snapshot'->'byVersion'->'v1'->>'furthestPlanPosition' <> '5'
     or v_rows->0->'snapshot'->'byVersion'->'v1'->>'resumeStage' <> 'final'
     or v_rows->0->'snapshot'->'byVersion'->'v1'->>'resumeStepId' <> 'final-1' then
    raise exception 'update was not shadowed exactly once: %', v_rows;
  end if;
end $test$;

reset role;
do $test$
declare v_audit jsonb;
begin
  select public.audit_fundamentals_progress_shadow(
    '90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 0
  ) into v_audit;
  if v_audit->>'sourceProgressCount' <> '1'
     or v_audit->>'sourceSessionCount' <> '1'
     or v_audit->>'watermarksMatch' <> 'true'
     or v_audit->>'finalSessionsMatch' <> 'true'
     or v_audit->>'snapshotMatches' <> 'true' then
    raise exception 'full formal shadow audit mismatch: %', v_audit;
  end if;
end $test$;
set local role authenticated;

reset role;
do $test$
declare v_audit jsonb;
begin
  update public.fundamentals_progress_shadow
     set snapshot = jsonb_set(snapshot, '{answers,final,93939393-9393-4393-8393-939393939393,catalogHash}', '"00"')
   where user_id = '90909090-9090-4090-8090-909090909090'
     and unit_id = 'fundamentals.formal-shadow';
  select public.audit_fundamentals_progress_shadow(
    '90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 0
  ) into v_audit;
  if v_audit->>'differenceDetected' <> 'true'
     or v_audit->>'repaired' <> 'true'
     or v_audit->>'snapshotMatches' <> 'true'
     or v_audit->>'finalSessionsMatch' <> 'true'
     or v_audit->>'retryPerformed' <> 'true' then
    raise exception 'catalog hash corruption was not repaired: %', v_audit;
  end if;
end $test$;

reset role;
do $test$
declare v_audit jsonb;
begin
  update public.fundamentals_progress_shadow
     set generation = 1
   where user_id = '90909090-9090-4090-8090-909090909090'
     and unit_id = 'fundamentals.formal-shadow';
  select public.audit_fundamentals_progress_shadow(
    '90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 0
  ) into v_audit;
  if v_audit->>'differenceDetected' <> 'true'
     or v_audit->>'repaired' <> 'true'
     or v_audit->>'shadowGeneration' <> '0'
     or v_audit->>'snapshotMatches' <> 'true' then
    raise exception 'shadow generation mismatch was not repaired: %', v_audit;
  end if;
end $test$;

set local lock_timeout = '7s';
update public.fundamentals_unit_progress
   set revision = 3
 where user_id = '90909090-9090-4090-8090-909090909090'
   and unit_id = 'fundamentals.formal-shadow' and content_version = 'v1';
do $test$
begin
  if current_setting('lock_timeout') <> '7s' then
    raise exception 'shadow trigger did not restore caller lock_timeout: %', current_setting('lock_timeout');
  end if;
end $test$;
set local lock_timeout = '0';

set local lock_timeout = '100ms';
update public.fundamentals_unit_progress
   set revision = 4
 where user_id = '90909090-9090-4090-8090-909090909090'
   and unit_id = 'fundamentals.formal-shadow' and content_version = 'v1';
do $test$
begin
  if current_setting('lock_timeout') <> '100ms' then
    raise exception 'shadow trigger extended caller lock_timeout: %', current_setting('lock_timeout');
  end if;
end $test$;
set local lock_timeout = '0';

reset role;
insert into public.fundamentals_unit_progress(
  user_id, unit_id, content_version, completed_slide_ids, revision
) values (
  '90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 'v2',
  '["formal-slide-2"]'::jsonb, 1
);
reset role;
set local role authenticated;
do $test$
declare v_rows jsonb;
begin
  select public.load_fundamentals_progress_shadow(0) into v_rows;
  if v_rows->0->'snapshot'->>'status' <> 'needs_review' or
     v_rows->0->'snapshot'->'reached' <> '[]'::jsonb or
     v_rows->0->'snapshot'->'byVersion'->'v1'->>'revision' <> '4' or
     v_rows->0->'snapshot'->'byVersion'->'v2'->>'revision' <> '1' then
    raise exception 'mixed versions were merged instead of held: %', v_rows;
  end if;
end $test$;

reset role;
delete from public.fundamentals_unit_progress
 where user_id = '90909090-9090-4090-8090-909090909090'
   and unit_id = 'fundamentals.formal-shadow';
delete from public.fundamentals_final_sessions
 where user_id = '90909090-9090-4090-8090-909090909090'
   and unit_id = 'fundamentals.formal-shadow';
reset role;
set local role authenticated;
do $test$
declare v_rows jsonb;
begin
  select public.load_fundamentals_progress_shadow(0) into v_rows;
  if v_rows <> '[]'::jsonb then raise exception 'delete left formal shadow row: %', v_rows; end if;
end $test$;

reset role;
insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason)
values ('90909090-9090-4090-8090-909090909090', 'fundamentals.formal-dirty-only', 0, 'refresh_failed');
insert into public.fundamentals_progress_shadow(user_id, unit_id, generation, revision, snapshot)
values ('90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow-only', 0, 1,
  '{"status":"active","answers":{"final":{}}}'::jsonb);
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '90909090-9090-4090-8090-909090909090', 'role', 'service_role')::text, true);
do $test$
declare v_audit jsonb;
begin
  select public.audit_fundamentals_progress_shadow_all(
    '90909090-9090-4090-8090-909090909090', 0
  ) into v_audit;
  if v_audit->>'unitCount' <> '2' or v_audit->>'differenceCount' <> '2'
     or v_audit->>'repairedCount' <> '2' or v_audit->>'unresolvedCount' <> '0' then
    raise exception 'union audit did not repair dirty/shadow-only keys: %', v_audit;
  end if;
end $test$;
insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason)
values ('90909090-9090-4090-8090-909090909090', 'fundamentals.formal-dirty-only', 0, 'refresh_failed');
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '90909090-9090-4090-8090-909090909090', 'role', 'authenticated')::text, true);
set local role authenticated;
do $test$
begin
  perform public.audit_fundamentals_progress_shadow_all(
    '90909090-9090-4090-8090-909090909090', 0
  );
  raise exception 'authenticated audit_all unexpectedly succeeded';
exception when sqlstate '42501' then null;
end $test$;
reset role;
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '90909090-9090-4090-8090-909090909090', 'role', 'anon')::text, true);
set local role anon;
do $test$
begin
  perform public.audit_fundamentals_progress_shadow_all(
    '90909090-9090-4090-8090-909090909090', 0
  );
  raise exception 'anon audit_all unexpectedly succeeded';
exception when insufficient_privilege then null;
end $test$;
reset role;
select set_config('request.jwt.claims', jsonb_build_object(
  'sub', '90909090-9090-4090-8090-909090909090', 'role', 'service_role')::text, true);
set local role authenticated;
do $test$
declare v_rows jsonb;
begin
  select public.load_fundamentals_progress_shadow(0) into v_rows;
  if not exists (select 1 from jsonb_array_elements(v_rows) item
    where item->>'unitId' = 'fundamentals.formal-dirty-only'
      and item->'snapshot'->>'status' = 'dirty') then
    raise exception 'dirty-only unit disappeared from load: %', v_rows;
  end if;
end $test$;
reset role;

do $test$
declare v_audit jsonb; v_rows jsonb;
begin
  insert into public.fundamentals_unit_progress(
    user_id, unit_id, content_version, completed_slide_ids, completed_checkpoint_ids, revision
  ) values (
    '90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 'v1',
    '["formal-slide-1"]'::jsonb, '[]'::jsonb, 10
  ) on conflict (user_id, unit_id, content_version) do update set
    completed_slide_ids = excluded.completed_slide_ids, revision = excluded.revision;
  update public.learning_state
     set generation = 1
   where user_id = '90909090-9090-4090-8090-909090909090';
  insert into public.fundamentals_progress_shadow(user_id, unit_id, generation, revision, snapshot)
  values ('90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 0, 9,
    '{"status":"stale"}'::jsonb);
  insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason, revision)
  values ('90909090-9090-4090-8090-909090909090', 'fundamentals.formal-dirty-only', 0, 'refresh_failed', 0);
  insert into public.fundamentals_progress_shadow_dirty(user_id, unit_id, generation, reason, revision)
  values ('90909090-9090-4090-8090-909090909090', 'fundamentals.formal-shadow', 1, 'refresh_failed', 0)
  on conflict (user_id, unit_id) do update set generation = excluded.generation, revision = excluded.revision;
  perform set_config('request.jwt.claims', jsonb_build_object(
    'sub', '90909090-9090-4090-8090-909090909090', 'role', 'service_role')::text, true);
  set local role service_role;
  select public.audit_fundamentals_progress_shadow_all(
    '90909090-9090-4090-8090-909090909090', 1
  ) into v_audit;
  if v_audit->>'staleShadowRemoved' <> '1'
     or v_audit->>'staleDirtyRemoved' <> '1' then
    raise exception 'audit did not remove only stale generations: %', v_audit;
  end if;
end $test$;
reset role;
do $test$
declare v_shadow_count integer; v_dirty_count integer;
begin
  select count(*) into v_shadow_count from public.fundamentals_progress_shadow
   where user_id = '90909090-9090-4090-8090-909090909090'
     and unit_id = 'fundamentals.formal-shadow';
  select count(*) into v_dirty_count from public.fundamentals_progress_shadow_dirty
   where user_id = '90909090-9090-4090-8090-909090909090'
     and unit_id = 'fundamentals.formal-shadow';
  if not exists (select 1 from public.fundamentals_progress_shadow
    where user_id = '90909090-9090-4090-8090-909090909090'
      and unit_id = 'fundamentals.formal-shadow' and generation = 1)
     or exists (select 1 from public.fundamentals_progress_shadow_dirty
       where user_id = '90909090-9090-4090-8090-909090909090'
         and unit_id = 'fundamentals.formal-shadow') then
    raise exception 'audit did not preserve current generation progress: shadow %, dirty %', v_shadow_count, v_dirty_count;
  end if;
end $test$;

do $test$
declare v_old_generation bigint; v_new_generation bigint; v_rows jsonb;
begin
  select generation into v_old_generation from public.learning_state
   where user_id = '90909090-9090-4090-8090-909090909090';
  select public.reset_my_learning_data(v_old_generation) into v_new_generation;
  select public.load_fundamentals_progress_shadow(v_new_generation) into v_rows;
  if v_rows <> '[]'::jsonb then raise exception 'reset left formal shadow row: %', v_rows; end if;
  begin
    perform public.load_fundamentals_progress_shadow(v_old_generation);
    raise exception 'stale generation was accepted after formal shadow reset';
  exception when sqlstate 'PT409' then null;
  end;
end $test$;
rollback;
select 'formal shadow: complete source audit, corruption repair, dirty/shadow-only union cleanup, lock_timeout restoration, owner boundary, mixed-version review, and reset verified.' as verification;
