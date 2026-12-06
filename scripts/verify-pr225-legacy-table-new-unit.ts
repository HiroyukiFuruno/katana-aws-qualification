import { createCurrentCandidateMemberLessonRepository } from '../src/fundamentals/state/currentCandidateMemberRepository';
import { startCandidateDatabase, stopCandidateDatabase } from './current-candidate-integration-shared';
import { asset, setupSql, unitId } from './current-candidate-member-fixture';
import { createCandidateRpcClient, psql, rpc } from './current-candidate-test-shared';

const newUserId = '97979797-9797-4979-8979-979797979999';
const receiptId = 'a3a3a3a3-a3a3-43a3-83a3-a3a3a3a3a303';

try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  psql(`${setupSql}
insert into auth.users(id,email) values ('${newUserId}','legacy-table-new-unit@example.test');
insert into public.learning_state(user_id) values ('${newUserId}');
select set_config('request.jwt.claims','{"sub":"${newUserId}","role":"authenticated"}',false);
`);

  const client = {
    ...createCandidateRpcClient(),
    rpc: <T>(name: string, args: Record<string, unknown>) => rpc<T>(name, args, newUserId),
  };
  await client.rpc('initialize_learning_state', {});
  const seeded = await client.rpc<Record<string, unknown>>(
    'ensure_fundamentals_progress_current_candidate_for_current_user',
    { p_unit_id: unitId, p_content_version: asset.contentVersion, p_generation: 0 },
  );
  const sourceWatermarks = seeded.sourceWatermarks as { events?: unknown } | undefined;
  if (sourceWatermarks?.events !== 0)
    throw new Error(`initial candidate events watermark was not zero: ${JSON.stringify(seeded)}`);

  const repository = createCurrentCandidateMemberLessonRepository({
    client,
    isCurrent: () => true,
  });
  await repository.initialize();
  const loaded = await repository.load(asset);
  if (loaded.progress.revision !== 0)
    throw new Error(`new unit unexpectedly had progress: ${JSON.stringify(loaded.progress)}`);
  const saved = await repository.recordStep(asset, {
    stepId: asset.steps[0].id,
    expectedRevision: loaded.progress.revision,
    receiptId,
    durationMs: 10,
  });
  const reloaded = await repository.load(asset);
  if (!reloaded.progress.completedSlideIds.includes(asset.steps[0].id))
    throw new Error('first step was not persisted after candidate reload');
  if (saved.progress.revision !== reloaded.progress.revision)
    throw new Error('candidate revision changed between step response and reload');
  console.log('PR225 legacy-table new-unit ensure/reload/step regression passed');
} finally {
  stopCandidateDatabase();
}
