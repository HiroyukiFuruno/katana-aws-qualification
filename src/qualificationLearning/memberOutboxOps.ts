import { withOutboxLock } from '../progress/retryOutboxStorage';
import type { MemberQualificationOperationOutbox } from './memberOutboxOperations';
import type { MemberQualificationOutbox } from './memberOutboxStorage';
import type {
  PendingQualificationWrite,
  QualificationOperation,
  QualificationOperationTarget,
} from './memberOutboxTypes';

export async function flushQualificationOutbox(
  keys: () => string[],
  read: (key: string, generation: number) => PendingQualificationWrite[],
  write: (key: string, generation: number, writes: PendingQualificationWrite[]) => void,
  generation: number,
  send: (item: PendingQualificationWrite) => Promise<unknown>,
  allow: (item: PendingQualificationWrite) => boolean = () => true,
) {
  for (const key of keys())
    for (const item of read(key, generation)) {
      if (!allow(item)) continue;
      await send(item);
      write(
        key,
        generation,
        read(key, generation).filter((entry) => entry.requestId !== item.requestId),
      );
    }
}

export function flushMemberQualificationOutbox(
  outbox: MemberQualificationOutbox,
  generation: number,
  send: (item: PendingQualificationWrite) => Promise<unknown>,
  courseId?: string,
  unitId?: string,
) {
  return flushQualificationOutbox(
    outbox.keys.bind(outbox),
    outbox.read.bind(outbox),
    outbox.write.bind(outbox),
    generation,
    send,
    (item) => courseId === undefined || (item.courseId === courseId && item.unitId === unitId),
  );
}

export function enqueueQualificationOperation(
  outbox: MemberQualificationOperationOutbox,
  generation: number,
  operation: QualificationOperation,
) {
  return withOutboxLock(outbox.key, async () => outbox.enqueue(generation, operation));
}
export function pendingQualificationOperations(
  outbox: MemberQualificationOperationOutbox,
  generation: number,
  target?: QualificationOperationTarget,
) {
  return withOutboxLock(outbox.key, async () => outbox.pending(generation, target));
}
export function acknowledgeQualificationOperation(
  outbox: MemberQualificationOperationOutbox,
  generation: number,
  requestId: string,
) {
  return withOutboxLock(outbox.key, async () => outbox.acknowledge(generation, requestId));
}
export async function flushQualificationOperations(
  outbox: MemberQualificationOperationOutbox,
  generation: number,
  send: (operation: QualificationOperation) => Promise<unknown>,
  target?: QualificationOperationTarget,
) {
  return withOutboxLock(outbox.key, async () => {
    let sent = 0;
    for (const operation of outbox.pending(generation, target)) {
      await send(operation);
      outbox.acknowledge(generation, operation.requestId);
      sent += 1;
    }
    return sent;
  });
}
