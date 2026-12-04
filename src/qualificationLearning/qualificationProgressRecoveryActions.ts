import type { MutableRefObject } from 'react';
import type { QualificationProgress } from './progressCodec';
import {
  loadQualificationStored,
  retryQualificationSaveLatest,
} from './qualificationConflictResolution';
import { storedConflictTarget } from './qualificationMutationTarget';
import type {
  QualificationConflictTarget,
  QualificationProgressView,
  QualificationRecoveryContext,
} from './qualificationProgressTypes';

export function qualificationProgressRecoveryActions(
  input: QualificationRecoveryContext & {
    pendingTarget: MutableRefObject<QualificationConflictTarget | undefined>;
    clearSavedAnswers: () => void;
    save: (next: QualificationProgress) => Promise<QualificationProgress | undefined>;
  },
) {
  const { pendingTarget, clearSavedAnswers, save, ...recovery } = input;
  const loadStored = async () => {
    const result = await loadQualificationStored({
      ...recovery,
      target: storedConflictTarget(
        pendingTarget,
        recovery.current,
        recovery.current.current.status === 'save-error' ? recovery.current.current.progress.stepId : '',
      ),
    });
    if (result) clearSavedAnswers();
    return result;
  };
  const retrySaveLatest = (target: QualificationConflictTarget) =>
    retryQualificationSaveLatest({
      target,
      ...recovery,
      save,
    });
  return { loadStored, retrySaveLatest };
}

export function retryQualificationSave(input: {
  current: MutableRefObject<QualificationProgressView>;
  pending: MutableRefObject<QualificationProgress | undefined>;
  save: (next: QualificationProgress) => Promise<QualificationProgress | undefined>;
}) {
  const { current, pending, save } = input;
  const before = current.current;
  if (before.status !== 'save-error' || !pending.current) return undefined;
  current.current = { ...before, status: 'ready' };
  return save(pending.current);
}
