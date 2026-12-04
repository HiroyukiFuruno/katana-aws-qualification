import type { QualificationOperation } from './memberOutboxTypes';
import type { QualificationProgress, QualificationProgressResponse } from './progressCodec';
import type { QualificationConflictTarget } from './qualificationProgressTypes';

export type QualificationAnswerRecord = QualificationProgressResponse & { revision: number };
export type QualificationServerProgress = {
  reached: string[];
  answers: Record<string, QualificationAnswerRecord>;
};
export type QualificationProgressRecord = {
  courseId: string;
  unitId: string;
  progress: QualificationServerProgress;
  revision: number;
  pendingConflict?: QualificationConflictTarget;
};
export type QualificationPatch =
  | { reached: [string] }
  | {
      answer: {
        questionId: string;
        selected: string[];
        submitted: boolean;
        signature: string;
        expectedRevision: number;
      };
    };

const id = (value: unknown) => typeof value === 'string' && value.length > 0 && value.length <= 240;
const selected = (value: unknown): value is string[] =>
  Array.isArray(value) && value.length <= 32 && value.every(id) && new Set(value).size === value.length;
const answer = (value: unknown): value is QualificationAnswerRecord =>
  !!value &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.keys(value).length === 4 &&
  selected((value as Record<string, unknown>).selected) &&
  typeof (value as Record<string, unknown>).submitted === 'boolean' &&
  typeof (value as Record<string, unknown>).signature === 'string' &&
  /^v1-[0-9a-f]{16}$/.test((value as Record<string, unknown>).signature as string) &&
  Number.isSafeInteger((value as Record<string, unknown>).revision) &&
  ((value as Record<string, unknown>).revision as number) >= 0;

export function progressResponses(progress: QualificationServerProgress): QualificationProgress {
  const responses = Object.fromEntries(
    Object.entries(progress.answers).map(([questionId, value]) => [
      questionId,
      {
        selected: [...value.selected],
        submitted: value.submitted,
        signature: value.signature,
      },
    ]),
  );
  return { stepId: '', responses };
}

export function validQualificationProgressRecord(
  value: unknown,
  courseId: string,
  unitId: string,
): value is QualificationProgressRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const row = value as Record<string, unknown>;
  const progress = row.progress;
  if (
    Object.keys(row).length !== 4 ||
    row.courseId !== courseId ||
    row.unitId !== unitId ||
    !Number.isSafeInteger(row.revision) ||
    (row.revision as number) < 0 ||
    !progress ||
    typeof progress !== 'object' ||
    Array.isArray(progress)
  )
    return false;
  const state = progress as Record<string, unknown>;
  return (
    Object.keys(state).length === 2 &&
    Array.isArray(state.reached) &&
    state.reached.length <= 512 &&
    state.reached.every(id) &&
    new Set(state.reached).size === state.reached.length &&
    !!state.answers &&
    typeof state.answers === 'object' &&
    !Array.isArray(state.answers) &&
    Object.values(state.answers).length <= 512 &&
    Object.values(state.answers).every(answer)
  );
}

export function patchForOperation(operation: QualificationOperation): QualificationPatch {
  if (operation.operation === 'position') return { reached: [operation.reachedId] };
  return {
    answer: {
      questionId: operation.questionId,
      selected: [...operation.selectedChoices],
      submitted: operation.submitted,
      signature: operation.questionSignature,
      expectedRevision: operation.expectedRevision,
    },
  };
}

export function validQualificationPatch(value: unknown): value is QualificationPatch {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const row = value as Record<string, unknown>;
  if (Object.keys(row).length === 1 && Array.isArray(row.reached))
    return row.reached.length === 1 && id(row.reached[0]);
  const raw = row.answer;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || Object.keys(row).length !== 1)
    return false;
  const answerValue = raw as Record<string, unknown>;
  return (
    Object.keys(answerValue).length === 5 &&
    id(answerValue.questionId) &&
    selected(answerValue.selected) &&
    typeof answerValue.submitted === 'boolean' &&
    typeof answerValue.signature === 'string' &&
    /^v1-[0-9a-f]{16}$/.test(answerValue.signature) &&
    Number.isSafeInteger(answerValue.expectedRevision) &&
    (answerValue.expectedRevision as number) >= 0
  );
}

export function validateOperation(operation: QualificationOperation) {
  if (!validQualificationPatch(patchForOperation(operation)))
    throw new Error('Invalid qualification operation.');
}
