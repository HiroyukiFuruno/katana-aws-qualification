do $$
declare
  v_user_id uuid := :'user_id'::uuid;
  v_session_id uuid := :'session_id'::uuid;
  v_current_snapshot jsonb;
  v_count integer;
begin
  if to_regprocedure('public.audit_fundamentals_progress_shadow_all(uuid,bigint)') is not null then
    raise exception 'retired audit function still exists';
  end if;
  if to_regprocedure('public.fundamentals_current_candidate_shadow_source(uuid,text)') is null
     or to_regprocedure('public.fundamentals_current_candidate_shadow_snapshot(uuid,text,bigint)') is null then
    raise exception 'current candidate shadow helpers were removed';
  end if;
  if to_regclass('public.migration_manifests') is null
     or to_regclass('public.migration_items') is null then
    raise exception 'guest migration tables were removed';
  end if;

  select count(*) into v_count
    from public.fundamentals_progress_current_candidate
   where user_id = v_user_id and unit_id = 'fundamentals.cloud-concepts';
  if v_count <> 1 then
    raise exception 'existing current progress was not retained: %', v_count;
  end if;
  select snapshot into v_current_snapshot
    from public.fundamentals_progress_current_candidate
   where user_id = v_user_id and unit_id = 'fundamentals.cloud-concepts';
  if v_current_snapshot->>'activeFinalSessionId' <> v_session_id::text then
    raise exception 'existing current progress snapshot changed unexpectedly';
  end if;
  select count(*) into v_count
    from public.fundamentals_final_sessions
   where user_id = v_user_id and session_id = v_session_id;
  if v_count <> 1 then
    raise exception 'existing final session was not retained: %', v_count;
  end if;
end $$;
