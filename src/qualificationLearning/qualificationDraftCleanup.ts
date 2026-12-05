import { isQualificationDraftCompatible } from './qualificationDraftPersistence';
import type { StudyCheckpointResponse } from './StudyCheckpoint';
import type { StudyUnit } from './types';

export function incompatibleQualificationDraftIds(
  drafts: Record<string, StudyCheckpointResponse>,
  canonical: Pick<StudyUnit, 'checkpoints'>,
) {
  const questions = new Map(canonical.checkpoints.map((question) => [question.id, question]));
  return Object.entries(drafts)
    .filter(([id, response]) => !isQualificationDraftCompatible(response, questions.get(id)))
    .map(([id]) => id);
}
