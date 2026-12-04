import { useCallback, useEffect, useRef } from 'react';
import type { QualificationProgress } from './progressCodec';
import { saveChangedQualificationAnswers } from './qualificationAnswerMutations';
import type { QualificationRecord, QualificationRepository } from './qualificationProgressTypes';

export function useSavedAnswerScope(repository: QualificationRepository | null, unitId: string) {
  const savedAnswers = useRef(new Map<string, string>());
  const scope = useRef({ repository, unitId });
  useEffect(
    () => resetSavedAnswerScope(scope, savedAnswers.current, repository, unitId),
    [repository, unitId],
  );
  return {
    savedAnswers: savedAnswers.current,
    clearSavedAnswers: useCallback(() => savedAnswers.current.clear(), []),
  };
}

export function resetSavedAnswerScope(
  scope: { current: { repository: QualificationRepository | null; unitId: string } },
  savedAnswers: Map<string, string>,
  repository: QualificationRepository | null,
  unitId: string,
) {
  if (scope.current.repository === repository && scope.current.unitId === unitId) return;
  savedAnswers.clear();
  scope.current = { repository, unitId };
}

export function changedQualificationAnswerIds(
  before: QualificationProgress,
  next: QualificationProgress,
  savedAnswers: Map<string, string>,
) {
  return Object.keys({ ...before.responses, ...next.responses }).filter(
    (id) =>
      JSON.stringify(before.responses[id]) !== JSON.stringify(next.responses[id]) &&
      !savedAnswers.has(id),
  );
}

export function retainSavedAnswersForRetry(
  savedAnswers: Map<string, string>,
  pending: QualificationProgress | undefined,
  next: QualificationProgress,
) {
  if (pending !== next) savedAnswers.clear();
}

export async function saveQualificationAnswerChanges(input: {
  repository: QualificationRepository;
  before: QualificationProgress;
  next: QualificationProgress;
  answerRevisions: Record<string, number> | undefined;
  savedAnswers: Map<string, string>;
  fingerprint: (response: QualificationProgress['responses'][string] | undefined) => string;
  onTarget: (questionId: string) => void;
}) {
  const { repository, before, next, answerRevisions, savedAnswers, fingerprint, onTarget } = input;
  const changed = changedQualificationAnswerIds(before, next, savedAnswers);
  let record: QualificationRecord | undefined;
  if (changed.length || repository.saveAnswer) {
    record = await saveChangedQualificationAnswers(
      repository,
      before,
      next,
      answerRevisions,
      changed,
      onTarget,
      [...savedAnswers.keys()],
      (questionId) => savedAnswers.set(questionId, fingerprint(next.responses[questionId])),
    );
  }
  return { record, changed };
}
