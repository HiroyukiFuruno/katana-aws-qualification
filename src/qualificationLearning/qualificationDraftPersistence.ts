import { canPersistGuestProgress } from '../progress/guest';
import type { ProgressOwner } from '../progress/types';
import { studyCheckpointSignature } from './progressCodec';
import { qualificationDraftPrefix } from './qualificationDraftReset';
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
    ? owner.kind === 'member'
      ? `member.${owner.userId}`
      : 'guest.current'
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
  if (
    typeof response.signature !== 'string' ||
    response.signature !== studyCheckpointSignature(question)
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

export function readQualificationDraftRaw(scope: string) {
  if (typeof sessionStorage === 'undefined') return null;
  const currentKey = `${qualificationDraftPrefix}${scope}`;
  try {
    const current = sessionStorage.getItem(currentKey);
    if (current || !scope.startsWith('member.')) return current;
    const parts = scope.split('.');
    const legacy: { key: string; generation: number }[] = [];
    for (let index = 0; index < sessionStorage.length; index += 1) {
      const key = sessionStorage.key(index);
      if (!key?.startsWith(qualificationDraftPrefix)) continue;
      const candidate = key.slice(qualificationDraftPrefix.length).split('.');
      const generation = Number(candidate[1]);
      if (
        candidate[0] === 'member' &&
        candidate[2] === parts[1] &&
        candidate.at(-2) === parts.at(-2) &&
        candidate.at(-1) === parts.at(-1) &&
        Number.isSafeInteger(generation)
      )
        legacy.push({ key, generation });
    }
    legacy.sort((left, right) => right.generation - left.generation);
    return legacy[0] ? sessionStorage.getItem(legacy[0].key) : null;
  } catch {
    return null;
  }
}
