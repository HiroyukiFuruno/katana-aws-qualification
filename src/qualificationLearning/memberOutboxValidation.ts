import { MAX_ID_LENGTH, type QualificationOperation, UUID_PATTERN } from './memberOutboxTypes';

const validId = (value: unknown) =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_ID_LENGTH;
const hasKeys = (
  item: Record<string, unknown>,
  required: readonly string[],
  optional: readonly string[] = [],
) =>
  required.every((key) => key in item) &&
  Object.keys(item).every((key) => required.includes(key) || optional.includes(key));

export function validQualificationOperation(value: unknown): value is QualificationOperation {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if (
    !['operation', 'requestId', 'courseId', 'unitId'].every((key) => key in item) ||
    !UUID_PATTERN.test(String(item.requestId))
  )
    return false;
  if (
    ![item.courseId, item.unitId].every(
      (id) => typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id),
    )
  )
    return false;
  if (item.operation === 'answer')
    return (
      hasKeys(
        item,
        [
          'operation',
          'requestId',
          'courseId',
          'unitId',
          'questionId',
          'selectedChoices',
          'submitted',
          'questionSignature',
          'expectedRevision',
        ],
        ['expectedUnitRevision'],
      ) &&
      validId(item.questionId) &&
      Array.isArray(item.selectedChoices) &&
      item.selectedChoices.length <= 32 &&
      item.selectedChoices.every(validId) &&
      new Set(item.selectedChoices).size === item.selectedChoices.length &&
      typeof item.submitted === 'boolean' &&
      typeof item.questionSignature === 'string' &&
      /^v1-[0-9a-f]{16}$/.test(item.questionSignature) &&
      Number.isSafeInteger(item.expectedRevision) &&
      (item.expectedRevision as number) >= 0 &&
      (item.expectedUnitRevision === undefined ||
        (Number.isSafeInteger(item.expectedUnitRevision) &&
          (item.expectedUnitRevision as number) >= 0)) &&
      (!item.submitted || item.selectedChoices.length > 0)
    );
  return (
    item.operation === 'position' &&
    hasKeys(
      item,
      ['operation', 'requestId', 'courseId', 'unitId', 'reachedId'],
      ['expectedUnitRevision'],
    ) &&
    validId(item.reachedId) &&
    (item.expectedUnitRevision === undefined ||
      (Number.isSafeInteger(item.expectedUnitRevision) && (item.expectedUnitRevision as number) >= 0))
  );
}
