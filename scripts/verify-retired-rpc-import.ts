import { readLessonSnapshot } from '../src/fundamentals/state/snapshotCodec';
import { requestAsRole } from '../test/data/rest-client';
import { asset, unitId, userId, version } from './current-candidate-member-fixture';

export async function verifyRetiredRpcImport(client: {
  rpc<T>(name: string, args: Record<string, unknown>): Promise<T>;
}) {
  await client.rpc('begin_migration', {
    p_declared_rows: 1,
    p_expected_generation: 0,
    p_fingerprint: 'e'.repeat(64),
    p_manifest_id: '97979797-9797-4979-8979-979797979980',
    p_schema_version: 1,
    p_source_name: 'fundamentals-progress-local-storage',
  });
  const imported = await requestAsRole('/rpc/import_fundamentals_unit', 'authenticated', userId, {
    method: 'POST',
    body: {
      p_expected_generation: 0,
      p_manifest_id: '97979797-9797-4979-8979-979797979980',
      p_source_row_id: `${unitId}:${version}`,
      p_payload: {
        unitId,
        contentVersion: version,
        completedSlideIds: ['candidate-member-slide'],
        completedCheckpointIds: ['candidate-member-checkpoint'],
        furthestPlanPosition: 2,
        resumeStage: 'result',
        resumeStepId: null,
        checkpointReceipts: [],
        activeFinal: null,
        submittedFinals: [],
      },
    },
  });
  if (!imported.ok) throw new Error(`legacy import failed: ${imported.status} ${await imported.text()}`);
  readLessonSnapshot(await imported.json(), asset);

  const importHelper = await requestAsRole(
    '/rpc/fundamentals_import_candidate_payload',
    'authenticated',
    userId,
    { method: 'POST', body: {} },
  );
  if (importHelper.status !== 404)
    throw new Error(`privileged import helper exposed through REST: ${importHelper.status}`);
}
