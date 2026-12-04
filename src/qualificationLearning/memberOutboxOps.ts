import { withOutboxLock } from '../progress/retryOutboxStorage';
import type { MemberQualificationOperationOutbox } from './memberOutboxOperations';
import type { QualificationOperation, QualificationOperationTarget } from './memberOutboxTypes';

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
