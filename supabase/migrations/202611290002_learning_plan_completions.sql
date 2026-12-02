alter table public.learning_plans
  add column tracking_since timestamptz not null default now();

create function public.learning_plan_start_tracking()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.start_on is distinct from old.start_on then
    new.tracking_since := clock_timestamp();
  end if;
  return new;
end
$$;
revoke all on function public.learning_plan_start_tracking() from public, anon, authenticated, service_role;
create trigger learning_plan_start_tracking
  before update of start_on on public.learning_plans
  for each row execute function public.learning_plan_start_tracking();

create table public.learning_plan_completions (
  user_id uuid not null,
  certification_id text not null,
  tracking_since timestamptz not null,
  kind text not null check (kind in ('lesson', 'applied')),
  activity_id text not null check (char_length(activity_id) <= 96 and activity_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  completion_version text not null check (completion_version ~ '^[a-f0-9]{64}$'),
  completed_at timestamptz not null default clock_timestamp(),
  primary key (user_id, certification_id, tracking_since, kind, activity_id, completion_version),
  foreign key (user_id, certification_id) references public.learning_plans(user_id, certification_id) on delete cascade
);
alter table public.learning_plan_completions enable row level security;
revoke all on table public.learning_plan_completions from public, anon, authenticated, service_role;

create function public.reset_learning_plan_completions()
returns trigger language plpgsql set search_path = public as $$
begin
  delete from public.learning_plan_completions where user_id = new.user_id;
  update public.learning_plans set tracking_since = clock_timestamp() where user_id = new.user_id;
  return new;
end
$$;
revoke all on function public.reset_learning_plan_completions() from public, anon, authenticated, service_role;
create trigger reset_learning_plan_completions
  after update of generation on public.learning_state
  for each row when (old.generation is distinct from new.generation)
  execute function public.reset_learning_plan_completions();

create function public.learning_plan_completion_scope(
  p_kind text,
  p_activity_id text,
  p_expected_generation bigint
)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare v_user_id uuid := public.require_learning_generation(p_expected_generation);
begin
  return coalesce((
    select jsonb_object_agg(plan.certification_id, plan.tracking_since)
    from public.learning_plans plan
    join public.learning_plan_items item using (user_id, certification_id)
    where plan.user_id = v_user_id and plan.status = 'active'
      and item.kind = p_kind and item.activity_id = p_activity_id
      and item.kind in ('lesson', 'applied')
  ), '{}'::jsonb);
end
$$;

create function public.record_learning_plan_completion(
  p_certification_id text,
  p_kind text,
  p_activity_id text,
  p_completion_version text,
  p_expected_tracking_since timestamptz,
  p_expected_generation bigint
)
returns boolean language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_tracking_since timestamptz;
begin
  if p_certification_id is null or p_kind is null or p_activity_id is null or p_completion_version is null
      or p_expected_tracking_since is null
      or p_kind not in ('lesson', 'applied') or length(p_activity_id) > 96
      or p_activity_id !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
      or p_completion_version !~ '^[a-f0-9]{64}$' then
    raise exception 'invalid learning plan completion' using errcode = '22023';
  end if;
  select plan.tracking_since into v_tracking_since
    from public.learning_plans plan
    join public.learning_plan_items item using (user_id, certification_id)
    where plan.user_id = v_user_id and plan.certification_id = p_certification_id
      and plan.status = 'active' and item.kind = p_kind and item.activity_id = p_activity_id
      and plan.tracking_since = p_expected_tracking_since
    for update of plan;
  if not found then return false; end if;
  insert into public.learning_plan_completions (
    user_id, certification_id, tracking_since, kind, activity_id, completion_version
  ) values (v_user_id, p_certification_id, v_tracking_since, p_kind, p_activity_id, p_completion_version)
  on conflict do nothing;
  return true;
end
$$;

create function public.list_learning_plan_tracking(p_expected_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare v_user_id uuid := public.require_learning_generation(p_expected_generation);
begin
  return (
    with active as (
      select certification_id, tracking_since from public.learning_plans
      where user_id = v_user_id and status = 'active'
    ), records as (
      select c.certification_id, c.kind, c.activity_id, c.completion_version, c.completed_at
      from public.learning_plan_completions c
      join active a using (certification_id, tracking_since)
      join public.learning_plan_items i using (user_id, certification_id, kind, activity_id)
      where c.user_id = v_user_id
    )
    select jsonb_build_object(
      'plans', coalesce((
        select jsonb_agg(public.learning_plan_json(plan) order by plan.start_on, plan.certification_id)
        from public.learning_plans plan where plan.user_id = v_user_id
      ), '[]'::jsonb),
      'scopes', coalesce((
        select jsonb_agg(jsonb_build_object(
          'certificationId', certification_id, 'observedFrom', tracking_since
        ) order by certification_id) from active
      ), '[]'::jsonb),
      'observations', coalesce((
        select jsonb_agg(jsonb_build_object(
          'certificationId', certification_id, 'kind', kind, 'activityId', activity_id,
          'completionVersion', completion_version, 'completedAt', completed_at
        ) order by completed_at) from records
      ), '[]'::jsonb)
    )
  );
end
$$;

revoke all on function public.record_learning_plan_completion(text, text, text, text, timestamptz, bigint)
  from public, anon, authenticated, service_role;
revoke all on function public.learning_plan_completion_scope(text, text, bigint)
  from public, anon, authenticated, service_role;
revoke all on function public.list_learning_plan_tracking(bigint)
  from public, anon, authenticated, service_role;
grant execute on function public.record_learning_plan_completion(text, text, text, text, timestamptz, bigint) to authenticated;
grant execute on function public.learning_plan_completion_scope(text, text, bigint) to authenticated;
grant execute on function public.list_learning_plan_tracking(bigint) to authenticated;
