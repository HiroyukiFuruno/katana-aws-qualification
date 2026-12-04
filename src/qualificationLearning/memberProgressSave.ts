import { withOutboxLock } from '../progress/retryOutboxStorage';
import type { ProgressRpcClient } from '../progress/types';
import type { MemberQualificationOperationOutbox } from './memberOutboxOperations';
import {
  isQualificationSnapshot,
  type QualificationOperation,
  type QualificationOperationTarget,
} from './memberOutboxTypes';
import { loadQualificationProgress } from './memberProgressRpc';
import type { QualificationProgressRecord } from './memberProgressRpcCodec';
import type { QualificationProgress } from './progressCodec';

export type KnownQualificationProgress = {
  progress: QualificationProgress;
  reached: Set<string>;
  revisions: Record<string, number>;
};
export type MemberProgressSaveContext = {
  outbox: MemberQualificationOperationOutbox;
  generation: () => number;
  isCurrent: () => boolean;
  loadClient: ProgressRpcClient;
  known: Map<string, KnownQualificationProgress>;
  revisions: Map<string, number>;
  send: (operation: QualificationOperation) => Promise<unknown>;
  remember: (record: QualificationProgressRecord) => QualificationProgressRecord;
};
const key = (courseId: string, unitId: string) => `${courseId}.${unitId}`;
const same = (left: unknown, right: unknown) => JSON.stringify(left) === JSON.stringify(right);
const sameOperationPayload = (left: QualificationOperation, right: QualificationOperation) => {
  const { requestId: _left, ...leftPayload } = left;
  const { requestId: _right, ...rightPayload } = right;
  return same(leftPayload, rightPayload);
};

export async function flushMemberQualificationOperations(
  context: MemberProgressSaveContext,
  target: QualificationOperationTarget,
) {
  if (!context.isCurrent()) throw new Error('Progress owner changed.');
  const generation = context.generation();
  for (const operation of context.outbox.pending(generation, target)) {
    await context.send(operation);
    context.outbox.acknowledge(generation, operation.requestId);
  }
}

export async function saveQualificationOperation(
  context: MemberProgressSaveContext,
  operation: QualificationOperation,
) {
  return withOutboxLock(context.outbox.key, async () => {
    const generation = context.generation();
    const target =
      operation.operation === 'answer'
        ? {
            courseId: operation.courseId,
            unitId: operation.unitId,
            operation: 'answer' as const,
            questionId: operation.questionId,
          }
        : {
            courseId: operation.courseId,
            unitId: operation.unitId,
            operation: 'position' as const,
            reachedId: operation.reachedId,
          };
    const existing = context.outbox.pending(generation, target)[0];
    const reusable = existing && sameOperationPayload(existing, operation) ? existing : operation;
    context.outbox.enqueue(generation, reusable);
    await flushMemberQualificationOperations(context, target);
    const record = await loadQualificationProgress(
      context.loadClient,
      context.isCurrent,
      generation,
      operation.courseId,
      operation.unitId,
    );
    return context.remember(record);
  });
}

export async function saveQualificationSnapshot(
  context: MemberProgressSaveContext,
  courseId: string,
  unitId: string,
  snapshot: QualificationProgress,
) {
  if (!isQualificationSnapshot(snapshot)) throw new Error('Invalid qualification progress save.');
  return withOutboxLock(context.outbox.key, async () => {
    const generation = context.generation();
    const previous = context.known.get(key(courseId, unitId));
    if ((!previous || (snapshot.stepId && !previous.reached.has(snapshot.stepId))) && snapshot.stepId)
      context.outbox.enqueue(generation, {
        operation: 'position',
        requestId: crypto.randomUUID(),
        courseId,
        unitId,
        reachedId: snapshot.stepId,
        expectedUnitRevision: context.revisions.get(key(courseId, unitId)) ?? 0,
      });
    for (const [questionId, response] of Object.entries(snapshot.responses)) {
      if (previous && same(previous.progress.responses[questionId], response)) continue;
      context.outbox.enqueue(generation, {
        operation: 'answer',
        requestId: crypto.randomUUID(),
        courseId,
        unitId,
        questionId,
        selectedChoices: [...response.selected],
        submitted: response.submitted,
        questionSignature: response.signature,
        expectedRevision: previous?.revisions[questionId] ?? 0,
        expectedUnitRevision: context.revisions.get(key(courseId, unitId)) ?? 0,
      });
    }
    await flushMemberQualificationOperations(context, { courseId, unitId });
    const record = await loadQualificationProgress(
      context.loadClient,
      context.isCurrent,
      generation,
      courseId,
      unitId,
    );
    return context.remember(record);
  });
}
