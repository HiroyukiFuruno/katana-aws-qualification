-- #163: 生成計画は手入力予定と混在させず、再送と競合はDBで判定する。
create function public.learning_plan_sorted_smallints(p_values smallint[]) returns boolean language sql immutable strict as $$
  select p_values = array(select value from unnest(p_values) value order by value) and cardinality(p_values) = cardinality(array(select distinct value from unnest(p_values) value));
$$;
create function public.learning_plan_sorted_dates(p_values date[]) returns boolean language sql immutable strict as $$
  select p_values = array(select value from unnest(p_values) value order by value) and cardinality(p_values) = cardinality(array(select distinct value from unnest(p_values) value));
$$;

create function public.learning_plan_valid_dates(p_values jsonb, p_max integer) returns boolean language plpgsql immutable strict as $$
declare v_value jsonb; v_text text; v_previous date; v_date date;
begin
  if jsonb_typeof(p_values) is distinct from 'array' or jsonb_array_length(p_values) > p_max then return false; end if;
  for v_value in select value from jsonb_array_elements(p_values) loop
    if jsonb_typeof(v_value) is distinct from 'string' then return false; end if;
    v_text := v_value #>> '{}';
    if v_text !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then return false; end if;
    v_date := to_date(v_text, 'YYYY-MM-DD');
    if to_char(v_date, 'YYYY-MM-DD') <> v_text or (v_previous is not null and v_date <= v_previous) then return false; end if;
    v_previous := v_date;
  end loop;
  return true;
exception when others then return false;
end $$;
create function public.learning_plan_valid_weekdays(p_values jsonb) returns boolean language plpgsql immutable strict as $$
declare v_value jsonb; v_text text; v_day smallint; v_previous smallint := -1;
begin
  if jsonb_typeof(p_values) is distinct from 'array' or jsonb_array_length(p_values) not between 1 and 7 then return false; end if;
  for v_value in select value from jsonb_array_elements(p_values) loop
    if jsonb_typeof(v_value) is distinct from 'number' then return false; end if;
    v_text := v_value #>> '{}';
    if v_text !~ '^[0-9]$' then return false; end if;
    v_day := v_text::smallint;
    if v_day not between 0 and 6 or v_day <= v_previous then return false; end if;
    v_previous := v_day;
  end loop;
  return true;
end $$;
create function public.learning_plan_valid_item(p_item jsonb) returns boolean language plpgsql immutable strict as $$
declare v_date_text text; v_date date; v_minutes_text text;
begin
  if jsonb_typeof(p_item) is distinct from 'object' then return false; end if;
  if (select count(*) from jsonb_object_keys(p_item)) <> 4
    or exists (select 1 from jsonb_object_keys(p_item) key where key not in ('id','kind','date','minutes'))
    or jsonb_typeof(p_item->'id') is distinct from 'string'
    or jsonb_typeof(p_item->'kind') is distinct from 'string'
    or jsonb_typeof(p_item->'date') is distinct from 'string'
    or jsonb_typeof(p_item->'minutes') is distinct from 'number' then return false; end if;
  if char_length(p_item->>'id') > 96 or p_item->>'id' !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or p_item->>'kind' not in ('lesson','applied','review','mock') then return false; end if;
  v_date_text := p_item->>'date'; v_minutes_text := p_item->>'minutes';
  if v_date_text !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' or v_minutes_text !~ '^[1-9][0-9]{0,3}$' then return false; end if;
  v_date := to_date(v_date_text, 'YYYY-MM-DD');
  return to_char(v_date, 'YYYY-MM-DD') = v_date_text and v_minutes_text::integer between 1 and 1440;
exception when others then return false;
end $$;

create table public.learning_plans (
  user_id uuid not null references auth.users(id) on delete cascade,
  certification_id text not null check (certification_id in (
    'clf-c02','aif-c01','saa-c03','dva-c03','soa-c03','dea-c01','mla-c01',
    'sap-c03','dop-c02','aip-c01','scs-c03','ans-c01','ai-business-strategist'
  )),
  status text not null check (status in ('active','cancelled')),
  start_on date not null check (start_on between date '0001-01-01' and date '9999-12-31'),
  deadline date check (deadline is null or (deadline between date '0001-01-01' and date '9999-12-31' and deadline >= start_on)),
  weekly_minutes integer not null check (weekly_minutes between 1 and 10080),
  free_weekdays smallint[] not null check (
    cardinality(free_weekdays) between 1 and 7
    and free_weekdays <@ array[0,1,2,3,4,5,6]::smallint[]
    and public.learning_plan_sorted_smallints(free_weekdays)
  ),
  days_off date[] not null check (
    cardinality(days_off) <= 366 and coalesce(array_position(days_off, null), 0) = 0
    and public.learning_plan_sorted_dates(days_off)
  ),
  revision bigint not null default 0 check (revision >= 0),
  payload_hash bytea not null check (octet_length(payload_hash) = 32),
  primary key (user_id, certification_id)
);
create table public.learning_plan_items (
  user_id uuid not null,
  certification_id text not null,
  position integer not null check (position between 0 and 149),
  activity_id text not null check (char_length(activity_id) <= 96 and activity_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind text not null check (kind in ('lesson','applied','review','mock')),
  planned_on date not null check (planned_on between date '0001-01-01' and date '9999-12-31'),
  minutes integer not null check (minutes between 1 and 1440),
  primary key (user_id, certification_id, position),
  unique (user_id, certification_id, activity_id),
  foreign key (user_id, certification_id) references public.learning_plans(user_id, certification_id) on delete cascade
);
alter table public.learning_plans enable row level security;
alter table public.learning_plan_items enable row level security;
revoke all on table public.learning_plans, public.learning_plan_items from public, anon, authenticated, service_role;

create function public.learning_plan_json(p_plan public.learning_plans)
returns jsonb language sql stable set search_path = public as $$
  select jsonb_build_object(
    'certificationId', p_plan.certification_id, 'status', p_plan.status,
    'startOn', p_plan.start_on, 'deadline', p_plan.deadline,
    'weeklyMinutes', p_plan.weekly_minutes, 'freeWeekdays', to_jsonb(p_plan.free_weekdays),
    'daysOff', to_jsonb(p_plan.days_off),
    'items', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', item.activity_id, 'kind', item.kind,
        'date', item.planned_on, 'minutes', item.minutes
      ) order by item.position)
      from public.learning_plan_items item
      where item.user_id = p_plan.user_id and item.certification_id = p_plan.certification_id
    ), '[]'::jsonb),
    'revision', p_plan.revision
  );
$$;
create function public.list_learning_plans(p_expected_generation bigint) returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare v_user_id uuid := public.require_learning_generation(p_expected_generation);
begin
  return coalesce((
    select jsonb_agg(public.learning_plan_json(plan) order by plan.start_on, plan.certification_id)
    from public.learning_plans plan where plan.user_id = v_user_id
  ), '[]'::jsonb);
end $$;

create function public.save_learning_plan(
  p_plan jsonb, p_expected_revision bigint, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_certification_id text;
  v_status text;
  v_start_on date;
  v_deadline date;
  v_weekly_minutes integer;
  v_free_weekdays jsonb;
  v_days_off jsonb;
  v_items jsonb;
  v_weekdays smallint[];
  v_excluded_dates date[];
  v_payload_hash bytea;
  v_row public.learning_plans%rowtype;
begin
  if jsonb_typeof(p_plan) is distinct from 'object' then
    raise exception 'invalid learning plan' using errcode = '22023';
  end if;
  if (select count(*) from jsonb_object_keys(p_plan)) <> 8
    or exists (select 1 from jsonb_object_keys(p_plan) key where key not in ('certificationId','status','startOn','deadline','weeklyMinutes','freeWeekdays','daysOff','items'))
    or jsonb_typeof(p_plan->'certificationId') is distinct from 'string'
    or jsonb_typeof(p_plan->'status') is distinct from 'string'
    or jsonb_typeof(p_plan->'startOn') is distinct from 'string'
    or (jsonb_typeof(p_plan->'deadline') is distinct from 'string' and jsonb_typeof(p_plan->'deadline') is distinct from 'null')
    or jsonb_typeof(p_plan->'weeklyMinutes') is distinct from 'number'
    or jsonb_typeof(p_plan->'freeWeekdays') is distinct from 'array'
    or jsonb_typeof(p_plan->'daysOff') is distinct from 'array'
    or jsonb_typeof(p_plan->'items') is distinct from 'array'
    or (p_expected_revision is not null and p_expected_revision < 0) then
    raise exception 'invalid learning plan' using errcode = '22023';
  end if;
  v_certification_id := p_plan->>'certificationId';
  v_status := p_plan->>'status';
  v_free_weekdays := p_plan->'freeWeekdays';
  v_days_off := p_plan->'daysOff';
  v_items := p_plan->'items';
  if v_certification_id not in ('clf-c02','aif-c01','saa-c03','dva-c03','soa-c03','dea-c01','mla-c01','sap-c03','dop-c02','aip-c01','scs-c03','ans-c01','ai-business-strategist')
    or v_status not in ('active','cancelled')
    or p_plan->>'startOn' !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
    or (p_plan->>'deadline' is not null and p_plan->>'deadline' !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$')
    or p_plan->>'weeklyMinutes' !~ '^[1-9][0-9]{0,4}$'
    or not public.learning_plan_valid_weekdays(v_free_weekdays)
    or not public.learning_plan_valid_dates(v_days_off,366)
    or jsonb_array_length(v_items) not between 1 and 150
    or exists (
      select 1 from jsonb_array_elements(v_items) item(value)
      where not public.learning_plan_valid_item(item.value)
    ) then raise exception 'invalid learning plan' using errcode = '22023'; end if;
  if exists (
    select 1 from jsonb_array_elements(v_items) item(value)
    group by item.value->>'id' having count(*) > 1
  ) then raise exception 'invalid learning plan' using errcode = '22023'; end if;
  begin
    v_start_on := to_date(p_plan->>'startOn', 'YYYY-MM-DD');
    if to_char(v_start_on, 'YYYY-MM-DD') <> p_plan->>'startOn' then raise exception 'invalid date'; end if;
    if p_plan->>'deadline' is not null then
      v_deadline := to_date(p_plan->>'deadline', 'YYYY-MM-DD');
      if to_char(v_deadline, 'YYYY-MM-DD') <> p_plan->>'deadline' then raise exception 'invalid date'; end if;
    end if;
  exception when others then
    raise exception 'invalid learning plan' using errcode = '22023';
  end;
  v_weekly_minutes := (p_plan->>'weeklyMinutes')::integer;
  if v_weekly_minutes not between 1 and 10080
    or (v_deadline is not null and v_deadline < v_start_on)
    or exists (
      select 1 from jsonb_array_elements(v_items) item(value)
      where to_date(item.value->>'date', 'YYYY-MM-DD') < v_start_on
    ) then raise exception 'invalid learning plan' using errcode = '22023'; end if;
  v_weekdays := array(
    select value::smallint from jsonb_array_elements_text(v_free_weekdays) with ordinality day(value, ord)
    order by day.ord
  );
  v_excluded_dates := array(
    select to_date(value, 'YYYY-MM-DD') from jsonb_array_elements_text(v_days_off) with ordinality day(value, ord)
    order by day.ord
  );
  v_payload_hash := extensions.digest(p_plan::text, 'sha256');
  select * into v_row from public.learning_plans
    where user_id = v_user_id and certification_id = v_certification_id for update;
  if found then
    if v_row.payload_hash = v_payload_hash then return public.learning_plan_json(v_row); end if;
    if p_expected_revision is null or v_row.revision <> p_expected_revision then
      raise exception 'stale learning plan' using errcode = 'PT412';
    end if;
    update public.learning_plans
      set status = v_status, start_on = v_start_on, deadline = v_deadline,
        weekly_minutes = v_weekly_minutes, free_weekdays = v_weekdays, days_off = v_excluded_dates,
        revision = revision + 1, payload_hash = v_payload_hash
      where user_id = v_user_id and certification_id = v_certification_id returning * into v_row;
    delete from public.learning_plan_items
      where user_id = v_user_id and certification_id = v_certification_id;
  else
    if p_expected_revision is not null then raise exception 'stale learning plan' using errcode = 'PT412'; end if;
    insert into public.learning_plans (
      user_id, certification_id, status, start_on, deadline, weekly_minutes, free_weekdays, days_off, payload_hash
    ) values (
      v_user_id, v_certification_id, v_status, v_start_on, v_deadline, v_weekly_minutes, v_weekdays,
      v_excluded_dates, v_payload_hash
    ) on conflict (user_id, certification_id) do nothing returning * into v_row;
    if not found then
      select * into v_row from public.learning_plans
        where user_id = v_user_id and certification_id = v_certification_id for update;
      if v_row.payload_hash = v_payload_hash then return public.learning_plan_json(v_row); end if;
      raise exception 'stale learning plan' using errcode = 'PT412';
    end if;
  end if;
  insert into public.learning_plan_items (user_id, certification_id, position, activity_id, kind, planned_on, minutes)
    select v_user_id, v_certification_id, item.ord - 1, item.value->>'id', item.value->>'kind',
      to_date(item.value->>'date', 'YYYY-MM-DD'), (item.value->>'minutes')::integer
    from jsonb_array_elements(v_items) with ordinality item(value, ord) order by item.ord;
  return public.learning_plan_json(v_row);
end $$;
revoke all on function public.learning_plan_sorted_smallints(smallint[]),public.learning_plan_sorted_dates(date[]),public.learning_plan_valid_dates(jsonb,integer),public.learning_plan_valid_weekdays(jsonb),public.learning_plan_valid_item(jsonb),public.learning_plan_json(public.learning_plans),public.list_learning_plans(bigint),public.save_learning_plan(jsonb,bigint,bigint) from public,anon,authenticated,service_role;
grant execute on function public.list_learning_plans(bigint),public.save_learning_plan(jsonb,bigint,bigint) to authenticated;
