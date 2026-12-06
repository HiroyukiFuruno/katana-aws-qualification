-- Guest imports after the fundamentals cutover must retain the same attempt
-- semantics as member writes. The old candidate importer supplied 1/0 for
-- every imported checkpoint and final answer, discarding prior events.
create or replace function public.set_fundamentals_learning_event_attempt_stats()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if new.certification_id <> 'fundamentals' or new.mode not in ('study', 'review') then
    return new;
  end if;
  select count(*)::integer + 1,
    count(*) filter (where not is_correct)::integer
    into new.attempt_number, new.prior_incorrect_count
    from public.learning_events
   where user_id = new.user_id
     and question_id = new.question_id
     and question_revision = new.question_revision;
  return new;
end;
$$;

drop trigger if exists fundamentals_learning_event_attempt_stats on public.learning_events;
create trigger fundamentals_learning_event_attempt_stats
before insert on public.learning_events
for each row
execute function public.set_fundamentals_learning_event_attempt_stats();

revoke all on function public.set_fundamentals_learning_event_attempt_stats()
  from public, anon, authenticated, service_role;
