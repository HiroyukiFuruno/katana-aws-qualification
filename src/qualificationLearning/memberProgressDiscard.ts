import type { ProgressRpcClient } from '../progress/types';
import type { MemberQualificationOperationOutbox } from './memberOutboxOperations';
import type { QualificationDiscardTarget } from './memberOutboxTypes';
import { discardAndLoadQualificationProgress } from './memberProgressRecovery';
import type { QualificationProgressRecord } from './memberProgressRpcCodec';

export function discardAndLoadMemberProgress(
  outbox: MemberQualificationOperationOutbox,
  client: ProgressRpcClient,
  isCurrent: () => boolean,
  generation: () => number,
  remember: (record: QualificationProgressRecord) => QualificationProgressRecord,
  courseId: string,
  unitId: string,
  target: QualificationDiscardTarget,
) {
  return discardAndLoadQualificationProgress(
    outbox,
    client,
    isCurrent,
    generation(),
    courseId,
    unitId,
    target,
  ).then(remember);
}
