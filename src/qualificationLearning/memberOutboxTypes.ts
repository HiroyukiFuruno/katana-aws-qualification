import type { QualificationProgress } from './progressCodec';

export type PendingQualificationWrite = {
  requestId: string;
  courseId: string;
  unitId: string;
  snapshot: QualificationProgress;
  expectedRevision: number;
};
export type QualificationAnswerOperation = {
  operation: 'answer';
  requestId: string;
  courseId: string;
  unitId: string;
  questionId: string;
  selectedChoices: string[];
  submitted: boolean;
  questionSignature: string;
  expectedRevision: number;
};
export type QualificationPositionOperation = {
  operation: 'position';
  requestId: string;
  courseId: string;
  unitId: string;
  reachedId: string;
};
export type QualificationOperation = QualificationAnswerOperation | QualificationPositionOperation;
export type QualificationOperationTarget = {
  courseId?: string;
  unitId?: string;
  questionId?: string;
  reachedId?: string;
  operation?: QualificationOperation['operation'];
};
export type QualificationDiscardTarget =
  | { operation: 'answer'; questionId: string }
  | { operation: 'position'; reachedId: string };
export type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export const MAX_OPERATION_COUNT = 512;
export const MAX_ID_LENGTH = 240;
export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export type StoredOperations = { version: 1; generation: number; operations: QualificationOperation[] };

export class QualificationOperationGenerationMismatchError extends Error {
  constructor() {
    super('Qualification operation outbox generation does not match the server generation.');
    this.name = 'QualificationOperationGenerationMismatchError';
  }
}
export class QualificationOperationRequestReuseError extends Error {
  constructor() {
    super('Qualification operation request id was reused with a different payload.');
    this.name = 'QualificationOperationRequestReuseError';
  }
}
export function qualificationOperationOutboxKey(userId: string) {
  return `katana.qualification-operation-outbox.v1.${encodeURIComponent(userId)}`;
}
export function isQualificationSnapshot(value: unknown): value is QualificationProgress {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.stepId === 'string' &&
    !!record.responses &&
    typeof record.responses === 'object' &&
    !Array.isArray(record.responses)
  );
}
export class QualificationOutboxGenerationAheadError extends Error {
  constructor() {
    super('Qualification progress outbox is newer than the server generation.');
    this.name = 'QualificationOutboxGenerationAheadError';
  }
}
export function qualificationProgressOutboxKey(userId: string, courseId?: string, unitId?: string) {
  const suffix = courseId === undefined || unitId === undefined ? '' : `.${courseId}.${unitId}`;
  return `katana.qualification-progress-outbox.v1.${encodeURIComponent(userId)}${suffix}`;
}
