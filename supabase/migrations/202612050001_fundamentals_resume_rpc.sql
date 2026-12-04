-- 旧draftを通常の「続きから」経路で内部解決する。
-- 旧versionの選択UIや新しい保存表は追加せず、既存catalog/sessionを正本にする。
create function public.resolve_fundamentals_final_draft(
  p_unit_id text,
  p_expected_generation bigint
) returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_candidate_count integer := 0;
  v_inconsistent_count integer := 0;
  v_candidates jsonb := '[]'::jsonb;
  v_row record;
begin
  if p_unit_id is null
    or length(p_unit_id) < 1
    or length(p_unit_id) > 120 then
    raise exception 'invalid fundamentals unit' using errcode = '22023';
  end if;

  for v_row in
    select
      session.session_id,
      session.unit_id,
      session.content_version,
      encode(session.catalog_hash, 'hex') as catalog_hash,
      session.question_order,
      session.responses,
      session.position,
      session.revision,
      progress.revision as progress_revision
    from public.fundamentals_final_sessions session
    left join public.fundamentals_unit_progress progress
      on progress.user_id = session.user_id
      and progress.unit_id = session.unit_id
      and progress.content_version = session.content_version
      and progress.active_final_session_id = session.session_id
    where session.user_id = v_user_id
      and session.unit_id = p_unit_id
      and session.state = 'draft'
    order by session.started_at, session.session_id
    for update of session
  loop
    v_candidate_count := v_candidate_count + 1;
    if v_row.progress_revision is null then
      v_inconsistent_count := v_inconsistent_count + 1;
    end if;
    v_candidates := v_candidates || jsonb_build_array(jsonb_build_object(
      'sessionId', v_row.session_id,
      'unitId', v_row.unit_id,
      'contentVersion', v_row.content_version,
      'catalogHash', v_row.catalog_hash,
      'questionOrder', v_row.question_order,
      'responses', v_row.responses,
      'position', v_row.position,
      'revision', v_row.revision,
      'progressRevision', v_row.progress_revision,
      'progressState', case when v_row.progress_revision is null then 'missing' else 'active' end
    ));
  end loop;

  return jsonb_build_object(
    'status', case when v_inconsistent_count > 0 then 'inconsistent'
                   when v_candidate_count = 0 then 'none'
                   when v_candidate_count = 1 then 'ready'
                   else 'conflict' end,
    'unitId', p_unit_id,
    'candidates', v_candidates
  );
end $$;

revoke all on function public.resolve_fundamentals_final_draft(text,bigint) from public, anon;
grant execute on function public.resolve_fundamentals_final_draft(text,bigint) to authenticated;
