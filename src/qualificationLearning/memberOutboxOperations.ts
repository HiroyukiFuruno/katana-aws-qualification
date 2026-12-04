import {
  MAX_ID_LENGTH,
  MAX_OPERATION_COUNT,
  type QualificationDiscardTarget,
  type QualificationOperation,
  QualificationOperationGenerationMismatchError,
  QualificationOperationRequestReuseError,
  type QualificationOperationTarget,
  type StorageLike,
  type StoredOperations,
  UUID_PATTERN,
} from './memberOutboxTypes';

function validId(value: unknown) {
  return typeof value === 'string' && value.length > 0 && value.length <= MAX_ID_LENGTH;
}
function validDiscardTarget(value: unknown): value is QualificationDiscardTarget {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if (item.operation === 'answer') return Object.keys(item).length === 2 && validId(item.questionId);
  return item.operation === 'position' && Object.keys(item).length === 2 && validId(item.reachedId);
}

function validOperation(value: unknown): value is QualificationOperation {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  const base = ['operation', 'requestId', 'courseId', 'unitId'];
  if (
    !base.every((key) => key in item) ||
    !UUID_PATTERN.test(String(item.requestId)) ||
    ![item.courseId, item.unitId].every(
      (id) => typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id),
    )
  )
    return false;
  if (item.operation === 'answer')
    return (
      Object.keys(item).length === 9 &&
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
      (!item.submitted || item.selectedChoices.length > 0)
    );
  return item.operation === 'position' && Object.keys(item).length === 5 && validId(item.reachedId);
}

export class MemberQualificationOperationOutbox {
  readonly key: string;

  constructor(
    private readonly storage: StorageLike,
    userId: string,
  ) {
    this.key = `katana.qualification-operation-outbox.v1.${encodeURIComponent(userId)}`;
  }

  read(generation: number) {
    const raw = this.storage.getItem(this.key);
    if (raw === null) return [];
    let value: StoredOperations;
    try {
      value = JSON.parse(raw) as StoredOperations;
    } catch {
      throw new Error('Invalid qualification operation outbox.');
    }
    if (
      value?.version !== 1 ||
      !Number.isSafeInteger(value.generation) ||
      !Array.isArray(value.operations) ||
      value.operations.length > MAX_OPERATION_COUNT ||
      !value.operations.every(validOperation)
    )
      throw new Error('Invalid qualification operation outbox.');
    if (value.generation !== generation) throw new QualificationOperationGenerationMismatchError();
    return value.operations;
  }

  write(generation: number, operations: QualificationOperation[]) {
    if (operations.length > MAX_OPERATION_COUNT || !operations.every(validOperation))
      throw new Error('Invalid qualification operation.');
    if (!operations.length) {
      this.storage.removeItem(this.key);
      return;
    }
    const raw = JSON.stringify({ version: 1, generation, operations } satisfies StoredOperations);
    this.storage.setItem(this.key, raw);
    if (this.storage.getItem(this.key) !== raw)
      throw new Error('Qualification operation outbox save failed.');
  }

  enqueue(generation: number, operation: QualificationOperation) {
    if (!validOperation(operation)) throw new Error('Invalid qualification operation.');
    const operations = this.read(generation);
    const existing = operations.find((item) => item.requestId === operation.requestId);
    if (existing) {
      if (JSON.stringify(existing) !== JSON.stringify(operation))
        throw new QualificationOperationRequestReuseError();
      return existing;
    }
    if (operations.length >= MAX_OPERATION_COUNT) throw new Error('Too many qualification operations.');
    this.write(generation, [...operations, operation]);
    return operation;
  }

  pending(generation: number, target: QualificationOperationTarget = {}) {
    return this.read(generation).filter(
      (item) =>
        (target.operation === undefined || item.operation === target.operation) &&
        (target.courseId === undefined || item.courseId === target.courseId) &&
        (target.unitId === undefined || item.unitId === target.unitId) &&
        (target.questionId === undefined ||
          (item.operation === 'answer' && item.questionId === target.questionId)) &&
        (target.reachedId === undefined ||
          (item.operation === 'position' && item.reachedId === target.reachedId)),
    );
  }

  acknowledge(generation: number, requestId: string) {
    this.write(
      generation,
      this.read(generation).filter((item) => item.requestId !== requestId),
    );
  }

  discard(generation: number, courseId: string, unitId: string, target: QualificationDiscardTarget) {
    if (!validDiscardTarget(target)) throw new Error('Invalid qualification discard target.');
    this.write(
      generation,
      this.read(generation).filter(
        (item) =>
          item.courseId !== courseId ||
          item.unitId !== unitId ||
          (target.operation === 'answer'
            ? item.operation !== 'answer' || item.questionId !== target.questionId
            : item.operation !== 'position' || item.reachedId !== target.reachedId),
      ),
    );
  }
}
