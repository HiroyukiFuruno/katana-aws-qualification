begin;

create function public.fail_test_learning_plan_item() returns trigger language plpgsql as $$
begin
  raise exception 'test failure after the plan header was updated' using errcode = 'P0001';
end $$;
create trigger fail_test_learning_plan_item
  before insert on public.learning_plan_items for each row
  when (new.activity_id = 'fail-after-header') execute function public.fail_test_learning_plan_item();

set local role authenticated;
select set_config('request.jwt.claims', jsonb_build_object('sub', :'user_a', 'role', 'authenticated')::text, true);
select public.initialize_learning_state();

do $test$
declare
  v_draft jsonb := '{
    "certificationId":"clf-c02","status":"active","startOn":"2027-05-01","deadline":null,
    "weeklyMinutes":240,"freeWeekdays":[0,1,2,3,4,5,6],"daysOff":[],
    "items":[{"id":"first-unit","kind":"lesson","date":"2027-05-01","minutes":30}]
  }';
  v_initial jsonb;
  v_change jsonb;
begin
  v_initial := public.save_learning_plan(v_draft, null, 0);
  v_change := jsonb_set(v_draft, '{items}', v_draft->'items' ||
    '[{"id":"fail-after-header","kind":"review","date":"2027-05-02","minutes":10}]'::jsonb);
  begin
    perform public.save_learning_plan(v_change, 0, 0);
    raise exception 'partial-save failure was not raised' using errcode = 'XX000';
  exception when sqlstate 'P0001' then
    if sqlerrm <> 'test failure after the plan header was updated' then raise; end if;
  end;
  if public.list_learning_plans(0) <> jsonb_build_array(v_initial) then
    raise exception 'plan header or items changed after an item write failed';
  end if;
end $test$;

reset role;
delete from auth.users where id = :'user_a';
do $test$
begin
  if exists(select 1 from public.learning_plans) or exists(select 1 from public.learning_plan_items) then
    raise exception 'owner deletion left plan data behind';
  end if;
end $test$;

rollback;
