-- Keep an unfinished final session aligned with the published catalog before
-- accepting a response.  A delivery revision may change wording metadata while
-- leaving the scoring contract intact; the catalog remains authoritative.
alter function public.save_fundamentals_final_response_current_candidate(
  uuid, bigint, integer, jsonb, jsonb, bigint, uuid, integer, integer
) rename to save_fundamentals_final_response_current_candidate_v1;

create function public.save_fundamentals_final_response_current_candidate(
  p_session_id uuid, p_expected_revision bigint, p_position integer, p_question_ref jsonb,
  p_selected jsonb, p_expected_generation bigint, p_receipt_id uuid,
  p_duration_ms integer, p_cursor_position integer
) returns jsonb language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_unit_id text;
  v_session public.fundamentals_final_sessions%rowtype;
  v_catalog public.published_fundamentals_catalogs%rowtype;
  v_contract_mismatch boolean;
begin
  -- The candidate final RPCs and the legacy sync trigger both acquire the
  -- unit advisory lock before the session row.  Acquire it before this
  -- wrapper's FOR UPDATE so response/finalize cannot invert that order.
  select unit_id into v_unit_id
    from public.fundamentals_final_sessions
   where user_id = v_user_id and session_id = p_session_id;
  if v_unit_id is null then
    raise exception 'final session is not an active draft' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(
    v_user_id::text || ':candidate:unit:' || v_unit_id, 207006));
  select * into v_session
    from public.fundamentals_final_sessions
   where user_id = v_user_id and session_id = p_session_id
   for update;
  if found and v_session.state = 'draft' then
    select * into v_catalog
      from public.published_fundamentals_catalogs
     where unit_id = v_session.unit_id and content_version = v_session.content_version;
    if found and jsonb_array_length(v_session.question_order) = jsonb_array_length(v_catalog.final_questions) then
      select exists (
        select 1
          from jsonb_array_elements(v_session.question_order) with ordinality old_item(value, ordinality)
          join jsonb_array_elements(v_catalog.final_questions) with ordinality current_item(value, ordinality)
            on current_item.ordinality = old_item.ordinality
         where coalesce(old_item.value->>'questionId', old_item.value->>'id') is distinct from
               coalesce(current_item.value->>'questionId', current_item.value->>'id')
            or old_item.value->>'requiredChoices' is distinct from current_item.value->>'requiredChoices'
            or old_item.value->>'selectionPolarity' is distinct from current_item.value->>'selectionPolarity'
            or old_item.value->'choiceIds' is distinct from current_item.value->'choiceIds'
            or old_item.value->'correctChoiceIds' is distinct from current_item.value->'correctChoiceIds'
      ) into v_contract_mismatch;
      if not v_contract_mismatch and v_session.question_order is distinct from v_catalog.final_questions then
        update public.fundamentals_final_sessions
           set question_order = v_catalog.final_questions
         where user_id = v_user_id and session_id = p_session_id;
      end if;
    end if;
  end if;
  return public.save_fundamentals_final_response_current_candidate_v1(
    p_session_id, p_expected_revision, p_position, p_question_ref, p_selected,
    p_expected_generation, p_receipt_id, p_duration_ms, p_cursor_position
  );
end $$;

revoke all on function public.save_fundamentals_final_response_current_candidate(
  uuid, bigint, integer, jsonb, jsonb, bigint, uuid, integer, integer
) from public, anon, service_role;
grant execute on function public.save_fundamentals_final_response_current_candidate(
  uuid, bigint, integer, jsonb, jsonb, bigint, uuid, integer, integer
) to authenticated;
