import { withOutboxLock } from '../progress/retryOutboxStorage';
import type { ProgressRpcClient } from '../progress/types';
import type { MemberQualificationOperationOutbox } from './memberOutbox';
import type { QualificationDiscardTarget, QualificationOperation } from './memberOutboxTypes';
import { loadQualificationProgress } from './memberProgressRpc';
import type { QualificationProgressRecord } from './memberProgressRpcCodec';
import {
  flushMemberQualificationOperations,
  type MemberProgressSaveContext,
} from './memberProgressSave';

export function retryPendingQualificationProgress(
  outbox: MemberQualificationOperationOutbox,
  client: ProgressRpcClient,
  isCurrent: () => boolean,
  generation: () => number,
  context: () => MemberProgressSaveContext,
  remember: (record: QualificationProgressRecord) => QualificationProgressRecord,
  courseId: string,
  unitId: string,
  target: QualificationDiscardTarget,
) {
  return withOutboxLock(outbox.key, async () => {
    const current = generation();
    const pending = outbox.pending(current, { courseId, unitId, ...target })[0];
    if (!pending) throw new Error('Qualification pending operation not found.');
    const latest = await loadQualificationProgress(client, isCurrent, current, courseId, unitId);
    outbox.discard(current, courseId, unitId, target);
    remember(latest);
    const replacement: QualificationOperation =
      pending.operation === 'answer'
        ? {
            ...pending,
            requestId: crypto.randomUUID(),
            expectedRevision: latest.progress.answers[pending.questionId]?.revision ?? 0,
            expectedUnitRevision: latest.revision,
          }
        : { ...pending, requestId: crypto.randomUUID(), expectedUnitRevision: latest.revision };
    outbox.enqueue(current, replacement);
    await flushMemberQualificationOperations(context(), { courseId, unitId });
    return remember(await loadQualificationProgress(client, isCurrent, current, courseId, unitId));
  });
}
