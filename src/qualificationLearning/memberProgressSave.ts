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
const targetForOperation = (operation: QualificationOperation): QualificationOperationTarget =>
  operation.operation === 'answer'
    ? {
        courseId: operation.courseId,
        unitId: operation.unitId,
        operation: 'answer',
        questionId: operation.questionId,
      }
    : {
        courseId: operation.courseId,
        unitId: operation.unitId,
        operation: 'position',
        reachedId: operation.reachedId,
      };
const enqueueReusableOperation = (
  outbox: MemberQualificationOperationOutbox,
  generation: number,
  operation: QualificationOperation,
) => {
  const existing = outbox.pending(generation, targetForOperation(operation))[0];
  const reusable = existing && sameOperationPayload(existing, operation) ? existing : operation;
  return outbox.enqueue(generation, reusable);
};
const loadAndRemember = async (
  context: MemberProgressSaveContext,
  generation: number,
  courseId: string,
  unitId: string,
) =>
  context.remember(
    await loadQualificationProgress(context.loadClient, context.isCurrent, generation, courseId, unitId),
  );

export async function flushMemberQualificationOperations(
  context: MemberProgressSaveContext,
  target: QualificationOperationTarget,
  options: { acknowledge?: boolean; acknowledgeOnError?: boolean } = {},
): Promise<QualificationOperation[]> {
  if (!context.isCurrent()) throw new Error('Progress owner changed.');
  const generation = context.generation();
  const sent: QualificationOperation[] = [];
  try {
    for (const operation of context.outbox.pending(generation, target)) {
      await context.send(operation);
      sent.push(operation);
      if (options.acknowledge !== false) context.outbox.acknowledge(generation, operation.requestId);
    }
  } catch (error) {
    if (options.acknowledgeOnError) {
      for (const operation of sent) context.outbox.acknowledge(generation, operation.requestId);
    }
    throw error;
  }
  return sent;
}

export async function saveQualificationOperation(
  context: MemberProgressSaveContext,
  operation: QualificationOperation,
) {
  return withOutboxLock(context.outbox.key, async () => {
    const generation = context.generation();
    const target = targetForOperation(operation);
    enqueueReusableOperation(context.outbox, generation, operation);
    const sent = await flushMemberQualificationOperations(context, target, { acknowledge: false });
    const remembered = await loadAndRemember(context, generation, operation.courseId, operation.unitId);
    for (const sentOperation of sent) context.outbox.acknowledge(generation, sentOperation.requestId);
    return remembered;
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
      enqueueReusableOperation(context.outbox, generation, {
        operation: 'position',
        requestId: crypto.randomUUID(),
        courseId,
        unitId,
        reachedId: snapshot.stepId,
        expectedUnitRevision: context.revisions.get(key(courseId, unitId)) ?? 0,
      });
    for (const [questionId, response] of Object.entries(snapshot.responses)) {
      if (previous && same(previous.progress.responses[questionId], response)) continue;
      enqueueReusableOperation(context.outbox, generation, {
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
    const sent = await flushMemberQualificationOperations(
      context,
      { courseId, unitId },
      { acknowledge: false, acknowledgeOnError: true },
    );
    const remembered = await loadAndRemember(context, generation, courseId, unitId);
    for (const sentOperation of sent) context.outbox.acknowledge(generation, sentOperation.requestId);
    return remembered;
  });
}
