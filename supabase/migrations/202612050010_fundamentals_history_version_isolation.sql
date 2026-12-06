-- A candidate row kept checkpoint answers under questionId only.  When an
-- amended catalog reuses that questionId, the event for the requested
-- content version is authoritative; never return another version's answer.
create or replace function public.load_fundamentals_checkpoint_selection_current_candidate(
  p_unit_id text, p_content_version text, p_question_id text,
  p_question_revision integer, p_source_version text, p_expected_generation bigint
) returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_selected jsonb;
begin
  if nullif(p_unit_id, '') is null or nullif(p_content_version, '') is null
     or nullif(p_question_id, '') is null or p_question_revision is null
     or nullif(p_source_version, '') is null then
    raise exception 'invalid current candidate checkpoint selection' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.published_fundamentals_catalogs catalog,
      jsonb_array_elements(catalog.plan) entry(value)
     where catalog.unit_id = p_unit_id and catalog.content_version = p_content_version
       and entry.value->>'kind' = 'checkpoint'
       and entry.value->'question'->>'questionId' = p_question_id
       and (entry.value->'question'->>'revision')::integer = p_question_revision
       and entry.value->'question'->>'sourceVersion' = p_source_version
  ) then
    raise exception 'current candidate checkpoint question does not match catalog' using errcode = '22023';
  end if;
  select coalesce(
    (
      select event.selected from public.learning_events event
       where event.user_id = v_user_id and event.certification_id = 'fundamentals'
         and event.learning_context->>'kind' = 'lesson-checkpoint'
         and event.learning_context->>'unitId' = p_unit_id
         and event.learning_context->>'contentVersion' = p_content_version
         and event.question_id = p_question_id
         and event.question_revision = p_question_revision
         and event.source_version = p_source_version
       order by event.answered_at desc, event.event_id desc limit 1
    ),
    case when row.snapshot->'legacy'->'sourceSnapshot'->'byVersion' ? p_content_version
      and (
        select count(*) from jsonb_object_keys(
          coalesce(row.snapshot->'legacy'->'sourceSnapshot'->'byVersion', '{}'::jsonb)
        )
      ) = 1 then row.snapshot->'answers'->'checkpoints'->p_question_id end
  ) into v_selected
    from public.fundamentals_progress_current_candidate row
   where row.user_id = v_user_id and row.unit_id = p_unit_id
     and row.generation = p_expected_generation;
  if v_selected is null or v_selected = 'null'::jsonb then return null; end if;
  if jsonb_typeof(v_selected) <> 'array' then
    raise exception 'invalid current candidate checkpoint selection' using errcode = '22023';
  end if;
  return v_selected;
end $$;
