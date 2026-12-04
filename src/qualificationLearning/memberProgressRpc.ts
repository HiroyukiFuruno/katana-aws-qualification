import type { ProgressRpcClient } from '../progress/types';
import type { QualificationOperation } from './memberOutboxTypes';
import {
  patchForOperation,
  validQualificationPatch,
  validQualificationProgressRecord,
} from './memberProgressRpcCodec';

export type { QualificationProgressRecord } from './memberProgressRpcCodec';
export type MemberQualificationProgressOptions = {
  client: ProgressRpcClient;
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
  userId: string;
  isCurrent: () => boolean;
};

export async function saveQualificationProgress(
  client: ProgressRpcClient,
  isCurrent: () => boolean,
  generation: number,
  operation: QualificationOperation,
  expectedRevision = operation.expectedUnitRevision ?? 0,
) {
  if (!isCurrent()) throw new Error('Progress owner changed.');
  const patch = patchForOperation(operation);
  if (!validQualificationPatch(patch)) throw new Error('Invalid qualification progress patch.');
  const result = await client.rpc<unknown>('save_qualification_progress', {
    p_course_id: operation.courseId,
    p_unit_id: operation.unitId,
    p_patch: patch,
    p_expected_revision: expectedRevision,
    p_expected_generation: generation,
    p_request_id: operation.requestId,
  });
  if (!isCurrent()) throw new Error('Progress owner changed.');
  if (!validQualificationProgressRecord(result, operation.courseId, operation.unitId))
    throw new Error('Invalid qualification progress response.');
  return result;
}

export async function loadQualificationProgress(
  client: ProgressRpcClient,
  isCurrent: () => boolean,
  generation: number,
  courseId: string,
  unitId: string,
) {
  if (!isCurrent()) throw new Error('Progress owner changed.');
  const result = await client.rpc<unknown>('load_qualification_progress', {
    p_course_id: courseId,
    p_unit_id: unitId,
    p_expected_generation: generation,
  });
  if (!isCurrent()) throw new Error('Progress owner changed.');
  if (!validQualificationProgressRecord(result, courseId, unitId))
    throw new Error('Invalid qualification progress response.');
  return result;
}
