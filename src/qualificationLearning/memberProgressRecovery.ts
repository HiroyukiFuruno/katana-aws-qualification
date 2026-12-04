import { ProgressApiError } from '../progress/api';
import { withOutboxLock } from '../progress/retryOutboxStorage';
import type { ProgressRpcClient } from '../progress/types';
import type { MemberQualificationOperationOutbox } from './memberOutboxOperations';
import type { QualificationDiscardTarget } from './memberOutboxTypes';
import { loadQualificationProgress } from './memberProgressRpc';
import type { QualificationProgressRecord } from './memberProgressRpcCodec';

export async function initializeQualificationGeneration(
  client: ProgressRpcClient,
  isCurrent: () => boolean,
) {
  if (!isCurrent()) throw new Error('Progress owner changed.');
  const generation = await client.rpc<number>('initialize_learning_state', {});
  if (!isCurrent()) throw new Error('Progress owner changed.');
  if (!Number.isSafeInteger(generation) || generation < 0)
    throw new Error('Invalid learning generation.');
  return generation;
}

export function discardAndLoadQualificationProgress(
  outbox: MemberQualificationOperationOutbox,
  client: ProgressRpcClient,
  isCurrent: () => boolean,
  generation: number,
  courseId: string,
  unitId: string,
  target: QualificationDiscardTarget,
) {
  return withOutboxLock(outbox.key, async (): Promise<QualificationProgressRecord> => {
    const latest = await loadQualificationProgress(client, isCurrent, generation, courseId, unitId);
    if (!isCurrent()) throw new Error('Progress owner changed.');
    outbox.discard(generation, courseId, unitId, target);
    return latest;
  });
}

export function pendingQualificationProgress(
  outbox: MemberQualificationOperationOutbox,
  generation?: number,
) {
  if (generation === undefined) return Promise.resolve([]);
  return withOutboxLock(outbox.key, async () => outbox.read(generation));
}

export function loadQualificationProgressForUnit(
  outbox: MemberQualificationOperationOutbox,
  client: ProgressRpcClient,
  isCurrent: () => boolean,
  generation: number,
  courseId: string,
  unitId: string,
  flush: (courseId: string, unitId: string) => Promise<void>,
) {
  return withOutboxLock(outbox.key, async () => {
    try {
      await flush(courseId, unitId);
    } catch (error) {
      if (!(error instanceof ProgressApiError && error.code === 'PT412')) throw error;
      const pending = outbox.pending(generation, { courseId, unitId })[0];
      if (!pending) throw error;
      const record = await loadQualificationProgress(client, isCurrent, generation, courseId, unitId);
      return {
        ...record,
        pendingConflict:
          pending.operation === 'answer'
            ? { operation: 'answer' as const, questionId: pending.questionId }
            : { operation: 'position' as const, reachedId: pending.reachedId },
      };
    }
    return loadQualificationProgress(client, isCurrent, generation, courseId, unitId);
  });
}
