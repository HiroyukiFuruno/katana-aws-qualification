begin;

-- 本番と同じ退役済み経路を、検査用DBのロールバック可能な取引で確認する。
drop table public.fundamentals_unit_progress;
select set_config('request.jwt.claim.role', 'service_role', true);
select public.install_fundamentals_current_candidate_retired_rpc_wrappers();

do $test$
declare
  owner_id constant uuid := '28900000-0000-4000-8000-000000000011';
  stranger_id constant uuid := '28900000-0000-4000-8000-000000000012';
  target record;
  unrelated record;
  scoped jsonb;
  full_result jsonb;
begin
  if has_function_privilege('anon', 'public.load_fundamentals_progress_current_candidate_for_unit(text,bigint)', 'EXECUTE')
     or not has_function_privilege('authenticated', 'public.load_fundamentals_progress_current_candidate_for_unit(text,bigint)', 'EXECUTE')
     or has_function_privilege('authenticated', 'public.fundamentals_current_candidate_progress_snapshot(text,bigint)', 'EXECUTE') then
    raise exception 'unit scope RPC permissions changed';
  end if;

  select * into strict target from public.published_fundamentals_catalogs
  order by unit_id, published_at desc, content_version limit 1;
  select * into strict unrelated from public.published_fundamentals_catalogs
  where unit_id <> target.unit_id order by unit_id, published_at desc, content_version limit 1;
  insert into auth.users(id, email) values
    (owner_id, 'unit-scope-owner@example.test'), (stranger_id, 'unit-scope-stranger@example.test');
  insert into public.learning_state(user_id, generation) values (owner_id, 13), (stranger_id, 13);
  perform public.ensure_fundamentals_progress_current_candidate_base(
    owner_id, target.unit_id, target.content_version, 13);
  perform public.ensure_fundamentals_progress_current_candidate_base(
    stranger_id, target.unit_id, target.content_version, 13);
  update public.fundamentals_progress_current_candidate set revision = 99
  where user_id = stranger_id and unit_id = target.unit_id;
  insert into public.fundamentals_final_sessions(
    user_id, session_id, unit_id, content_version, catalog_hash, start_hash, question_order,
    required_score
  ) values (
    owner_id, '28900000-0000-4000-8000-000000000013', unrelated.unit_id,
    unrelated.content_version, unrelated.content_hash, unrelated.content_hash,
    unrelated.final_questions, 1
  );

  perform set_config('request.jwt.claim.role', 'authenticated', true);
  perform set_config('request.jwt.claim.sub', owner_id::text, true);
  scoped := public.load_fundamentals_progress_current_candidate_for_unit(target.unit_id, 13);
  if jsonb_array_length(scoped) <> 1 or scoped->0->>'unitId' is distinct from target.unit_id
     or scoped->0->>'revision' is distinct from '0' then
    raise exception 'unit scope returned an unexpected candidate';
  end if;
  if public.load_fundamentals_snapshot(target.unit_id, target.content_version, 13)->>'unitId'
     is distinct from target.unit_id then
    raise exception 'legacy RPC lost the selected unit';
  end if;
  if exists (select 1 from public.fundamentals_progress_current_candidate
    where user_id = owner_id and unit_id = unrelated.unit_id) then
    raise exception 'target-only read seeded another unit';
  end if;
  begin
    perform public.load_fundamentals_progress_current_candidate_for_unit(target.unit_id, 12);
    raise exception 'stale generation was accepted';
  exception when sqlstate 'PT409' then null;
  end;
  begin
    perform public.load_fundamentals_progress_current_candidate_for_unit(null, 13);
    raise exception 'an empty unit was accepted';
  exception when sqlstate '22023' then null;
  end;
  full_result := public.load_fundamentals_progress_current_candidate(13);
  if jsonb_array_length(full_result) <> 2 or not full_result @> scoped then
    raise exception 'the all-unit contract or the target unit payload changed';
  end if;
end $test$;

rollback;
