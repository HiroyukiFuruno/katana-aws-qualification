import { clearPracticeDraftsForOwner } from '../practiceSessionDraft';
import { clearQualificationDraftsForOwner } from '../qualificationLearning/qualificationDraftPersistence';
import type { ProgressOwner } from './types';

export async function resetProgressWithDrafts(reset: () => Promise<void>, owner: ProgressOwner) {
  await reset();
  clearQualificationDraftsForOwner(owner);
  clearPracticeDraftsForOwner(owner);
}
