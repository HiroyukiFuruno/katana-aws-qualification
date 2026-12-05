import { canPersistGuestProgress } from '../progress/guest';
import type { ProgressOwner } from '../progress/types';
import type { StudyCheckpointResponse } from './StudyCheckpoint';
import type { StudyCheckpoint } from './types';

export {
  clearGuestQualificationDraftStorage,
  clearQualificationDraftsForOwner,
  consumeQualificationDraftReset,
  qualificationDraftPrefix,
  registerQualificationDraftReset,
  removeQualificationDraftStorage,
} from './qualificationDraftReset';

export function draftScope(owner: ProgressOwner | undefined, courseId: string, unitId: string) {
  const ownerScope = owner
    ? `${owner.kind}.${owner.generation}.${owner.kind === 'member' ? owner.userId : 'current'}`
    : 'unknown';
  return `${ownerScope}.${courseId}.${unitId}`;
}

export function isQualificationDraftCompatible(
  response: StudyCheckpointResponse | undefined,
  question: StudyCheckpoint | undefined,
) {
  if (
    !response ||
    !question ||
    typeof response.submitted !== 'boolean' ||
    !Array.isArray(response.selected) ||
    !response.selected.every((choice): choice is string => typeof choice === 'string')
  )
    return false;
  const choices = new Set(question.choices.map((choice) => choice.id));
  if (
    new Set(response.selected).size !== response.selected.length ||
    !response.selected.every((choice) => choices.has(choice))
  )
    return false;
  return (
    !response.submitted ||
    (response.selected.length > 0 && response.selected.length === question.correct.length)
  );
}

export function shouldPersistQualificationDraft(owner: ProgressOwner | undefined) {
  if (owner?.kind === 'member') return true;
  return owner?.kind === 'guest' && typeof localStorage !== 'undefined'
    ? canPersistGuestProgress(localStorage)
    : false;
}
