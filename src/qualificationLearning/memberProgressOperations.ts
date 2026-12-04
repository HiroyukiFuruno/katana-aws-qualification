import { type MemberProgressSaveContext, saveQualificationOperation } from './memberProgressSave';

export function saveQualificationPosition(
  context: MemberProgressSaveContext,
  courseId: string,
  unitId: string,
  reachedId: string,
  expectedUnitRevision: number,
) {
  return saveQualificationOperation(context, {
    operation: 'position',
    requestId: crypto.randomUUID(),
    courseId,
    unitId,
    reachedId,
    expectedUnitRevision,
  });
}

export function saveQualificationAnswer(
  context: MemberProgressSaveContext,
  courseId: string,
  unitId: string,
  questionId: string,
  selected: string[],
  submitted: boolean,
  signature: string,
  expectedRevision: number,
  expectedUnitRevision: number,
) {
  return saveQualificationOperation(context, {
    operation: 'answer',
    requestId: crypto.randomUUID(),
    courseId,
    unitId,
    questionId,
    selectedChoices: [...selected],
    submitted,
    questionSignature: signature,
    expectedRevision,
    expectedUnitRevision,
  });
}
