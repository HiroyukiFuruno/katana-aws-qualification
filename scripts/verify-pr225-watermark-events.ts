import { createCurrentCandidateMemberLessonRepository } from '../src/fundamentals/state/currentCandidateMemberRepository';
import { startCandidateDatabase, stopCandidateDatabase } from './current-candidate-integration-shared';
import { asset, setupSql, unitId, userId, version } from './current-candidate-member-fixture';
import { createCandidateRpcClient, psql, psqlAsDatabaseOwner } from './current-candidate-test-shared';

const eventId = 'a1a1a1a1-a1a1-41a1-81a1-a1a1a1a1a101';
const receiptId = 'a2a2a2a2-a2a2-42a2-82a2-a2a2a2a2a202';

try {
  await startCandidateDatabase([
    '202612050006_fundamentals_progress_current_candidate.sql',
    '202612050007_fundamentals_progress_cutover_guard.sql',
    '202612050008_fundamentals_progress_retirement.sql',
  ]);
  psql(`${setupSql}
    insert into public.learning_events(
      user_id, event_id, payload_hash, schema_version, certification_id,
      question_id, question_revision, source_version, category, mode,
      answered_at, selected, correct, is_correct, duration_ms,
      attempt_number, prior_incorrect_count, reward, learning_context,
      selection_polarity, required_choices
    ) values (
      '${userId}', '${eventId}', extensions.digest('watermark-seed', 'sha256'),
      1, 'fundamentals', 'candidate-member-checkpoint', 1, '${version}',
      'fundamentals', 'study', clock_timestamp(), '["a"]', '["a"]', true,
      10, 1, 0, 1,
      jsonb_build_object('kind', 'lesson-checkpoint', 'unitId', '${unitId}'),
      'correct', 1
    );`);
  psqlAsDatabaseOwner(`
    set role service_role;
    select set_config('request.jwt.claim.role', 'service_role', false);
    select public.backfill_fundamentals_progress_current_candidate(0);
    select public.audit_fundamentals_progress_current_candidate(0);
    reset role;
  `);

  const repository = createCurrentCandidateMemberLessonRepository({
    client: createCandidateRpcClient(),
    isCurrent: () => true,
  });
  await repository.initialize();
  const loaded = await repository.load(asset);
  if (loaded.progress.revision < 1)
    throw new Error(`backfilled candidate progress did not load: ${JSON.stringify(loaded.progress)}`);
  const saved = await repository.recordStep(asset, {
    stepId: 'candidate-member-slide',
    expectedRevision: loaded.progress.revision,
    receiptId,
    durationMs: 10,
  });
  const afterStep = await repository.load(asset);
  if (afterStep.progress.revision < 1 || saved.progress.revision < 1)
    throw new Error('next-step save did not return progress');
  psqlAsDatabaseOwner(`
    set role service_role;
    select set_config('request.jwt.claim.role', 'service_role', false);
    select public.audit_fundamentals_progress_current_candidate(0);
    reset role;
    select source_watermarks->>'events' as candidate_events,
      snapshot->'legacy'->'sourceSnapshot'->'provenance'->'watermarks'->>'events' as candidate_snapshot_events,
      public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}')->'provenance'->'watermarks'->>'events' as source_events,
      snapshot->'legacy'->'sourceSnapshot'->'byVersion'->'${version}'->>'revision' as candidate_revision,
      public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}')->'byVersion'->'${version}'->>'revision' as source_revision,
      md5((snapshot->'legacy'->'sourceSnapshot')::text) as candidate_source_hash,
      md5((jsonb_set(public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}'), '{provenance,watermarks,events}', to_jsonb((select count(*) from public.learning_events where user_id = '${userId}' and learning_context->>'unitId' = '${unitId}')), true))::text) as source_hash
      from public.fundamentals_progress_current_candidate
     where user_id = '${userId}' and unit_id = '${unitId}';
    with source as (
      select jsonb_set(public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}'), '{provenance,watermarks,events}', to_jsonb((select count(*) from public.learning_events where user_id = '${userId}' and learning_context->>'unitId' = '${unitId}')), true) value
    ), candidate as (
      select snapshot->'legacy'->'sourceSnapshot' value from public.fundamentals_progress_current_candidate
       where user_id = '${userId}' and unit_id = '${unitId}'
    ) select key from jsonb_each((select value from candidate))
    where md5(value::text) <> md5(((select value from source)->key)::text);
    with source as (
      select jsonb_set(public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}'), '{provenance,watermarks,events}', to_jsonb((select count(*) from public.learning_events where user_id = '${userId}' and learning_context->>'unitId' = '${unitId}')), true)->'byVersion'->'${version}'->>'passedAt' value
    ), candidate as (
      select snapshot->'legacy'->'sourceSnapshot'->'byVersion'->'${version}'->>'passedAt' value from public.fundamentals_progress_current_candidate
       where user_id = '${userId}' and unit_id = '${unitId}'
    ) select (select value from candidate) as candidate_passed_at, (select value from source) as source_passed_at;
    with source as (
      select jsonb_set(public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}'), '{provenance,watermarks,events}', to_jsonb((select count(*) from public.learning_events where user_id = '${userId}' and learning_context->>'unitId' = '${unitId}')), true)->'byVersion'->'${version}' value
    ), candidate as (
      select snapshot->'legacy'->'sourceSnapshot'->'byVersion'->'${version}' value from public.fundamentals_progress_current_candidate
       where user_id = '${userId}' and unit_id = '${unitId}'
    ) select key from jsonb_each((select value from candidate))
    where md5(value::text) <> md5(((select value from source)->key)::text);
    with source as (
      select jsonb_set(public.fundamentals_progress_shadow_source_snapshot('${userId}', '${unitId}'), '{provenance,watermarks,events}', to_jsonb((select count(*) from public.learning_events where user_id = '${userId}' and learning_context->>'unitId' = '${unitId}')), true)->'byVersion' value
    ), candidate as (
      select snapshot->'legacy'->'sourceSnapshot'->'byVersion' value from public.fundamentals_progress_current_candidate
       where user_id = '${userId}' and unit_id = '${unitId}'
    ) select key from jsonb_each((select value from candidate))
    where md5(value::text) <> md5(((select value from source)->key)::text);
  `);

  psqlAsDatabaseOwner(`
    set role service_role;
    select set_config('request.jwt.claim.role', 'service_role', false);
    select public.retire_fundamentals_progress_current_candidate(0);
    reset role;
  `);
  const afterRetirement = await repository.load(asset);
  if (afterRetirement.progress.revision < 1)
    throw new Error('post-retirement candidate progress did not load');
  console.log('PR225 watermark events regression passed');
} finally {
  stopCandidateDatabase();
}
