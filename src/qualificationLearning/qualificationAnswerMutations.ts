import type { QualificationProgress } from './progressCodec';
import type { QualificationRecord, QualificationRepository } from './qualificationProgressTypes';

export async function saveChangedQualificationAnswers(
  repository: QualificationRepository,
  before: QualificationProgress,
  next: QualificationProgress,
  answerRevisions: Record<string, number> | undefined,
  changed: string[],
  onTarget: (questionId: string) => void,
  skipQuestionIds: readonly string[] = [],
  onSaved?: (questionId: string) => void,
) {
  let record: QualificationRecord | undefined;
  if (!repository.saveAnswer) return record;
  const skipped = new Set(skipQuestionIds);
  for (const questionId of changed) {
    if (skipped.has(questionId)) continue;
    onTarget(questionId);
    const response = next.responses[questionId] ?? {
      selected: [],
      submitted: false,
      signature: before.responses[questionId]?.signature ?? '',
    };
    record = await repository.saveAnswer(
      questionId,
      response.selected,
      response.submitted,
      response.signature,
      answerRevisions?.[questionId] ?? 0,
    );
    onSaved?.(questionId);
  }
  return record;
}
