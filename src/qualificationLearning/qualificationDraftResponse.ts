import { isQualificationDraftCompatible } from './qualificationDraftPersistence';
import type { StudyCheckpointResponse } from './StudyCheckpoint';
import type { StudyUnit } from './types';

export function qualificationDraftResponse(
  questionId: string | undefined,
  drafts: Record<string, StudyCheckpointResponse>,
  canonical: Pick<StudyUnit, 'checkpoints'>,
) {
  if (!questionId) return undefined;
  const response = drafts[questionId];
  const question = canonical.checkpoints.find((item) => item.id === questionId);
  return isQualificationDraftCompatible(response, question) ? response : undefined;
}
