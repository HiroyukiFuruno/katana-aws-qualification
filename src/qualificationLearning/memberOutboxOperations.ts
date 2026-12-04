import {
  MAX_OPERATION_COUNT,
  type QualificationDiscardTarget,
  type QualificationOperation,
  QualificationOperationGenerationMismatchError,
  QualificationOperationRequestReuseError,
  type QualificationOperationTarget,
  type StorageLike,
  type StoredOperations,
  validQualificationDiscardTarget,
} from './memberOutboxTypes';
import { validQualificationOperation } from './memberOutboxValidation';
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
      !value.operations.every(validQualificationOperation)
    )
      throw new Error('Invalid qualification operation outbox.');
    if (value.generation < generation) {
      return [];
    }
    if (value.generation > generation) throw new QualificationOperationGenerationMismatchError();
    return value.operations;
  }
  write(generation: number, operations: QualificationOperation[]) {
    if (operations.length > MAX_OPERATION_COUNT || !operations.every(validQualificationOperation))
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
    if (!validQualificationOperation(operation)) throw new Error('Invalid qualification operation.');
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
    if (!validQualificationDiscardTarget(target))
      throw new Error('Invalid qualification discard target.');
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
