import { readLessonSnapshot } from '../src/fundamentals/state/snapshotCodec';
import { createCurrentCandidateMemberLessonRepository } from '../src/fundamentals/state/currentCandidateMemberRepository';
import {
  asset,
  checkpoint,
  checkpointStep,
  client,
  draftSessionId,
} from './verify-pr225-historical-legacy-load-fixture';

export async function verifyHistoricalClientContract() {
  const directLoad = await client.rpc<unknown>('load_fundamentals_snapshot', {
    p_unit_id: asset.unit.id,
    p_content_version: asset.contentVersion,
    p_expected_generation: 0,
  });
  const decoded = readLessonSnapshot(directLoad, asset);
  if (decoded.progress.activeFinalSessionId !== draftSessionId)
    throw new Error('Historical draft identity was lost.');
  if (!decoded.progress.completedCheckpointIds.includes(checkpointStep.id))
    throw new Error('Historical checkpoint progress was lost.');
  if (
    !decoded.sessions.some(
      (session) => session.sessionId === draftSessionId && session.state === 'draft',
    )
  )
    throw new Error('Historical draft session was lost.');

  const oldCheckpoint = await client.rpc<unknown>('load_fundamentals_checkpoint_selection', {
    p_unit_id: asset.unit.id,
    p_content_version: asset.contentVersion,
    p_question_id: checkpoint.id,
    p_question_revision: checkpoint.revision,
    p_source_version: checkpoint.version,
    p_expected_generation: 0,
  });
  if (JSON.stringify(oldCheckpoint) !== JSON.stringify(checkpoint.correct))
    throw new Error('Legacy checkpoint answer contract changed.');

  const repository = createCurrentCandidateMemberLessonRepository({
    client,
    isCurrent: () => true,
  });
  await repository.initialize();
  const loaded = await repository.load(asset);
  if (loaded.progress.activeFinalSessionId !== draftSessionId)
    throw new Error('Historical repository load did not preserve the draft.');
  const resolved = await repository.resolveDraft(asset.unit.id);
  if (resolved.status !== 'ready' || resolved.candidates[0]?.sessionId !== draftSessionId)
    throw new Error('Historical draft resume contract changed.');
  const checkpointAnswer = await repository.checkpointSelection(asset, checkpoint);
  if (JSON.stringify(checkpointAnswer) !== JSON.stringify(checkpoint.correct))
    throw new Error('Current repository checkpoint history contract changed.');
}
