import { type Dispatch, type MutableRefObject, type SetStateAction, useCallback, useRef } from 'react';
import { ProgressApiError } from '../progress/api';
import { QualificationProgressConflict } from './guestProgress';
import { decodeQualificationProgress, type QualificationProgress } from './progressCodec';
import {
  changedQualificationAnswerIds,
  retainSavedAnswersForRetry,
  saveQualificationAnswerChanges,
  useSavedAnswerScope,
} from './qualificationAnswerSave';
import { reachedProgress } from './qualificationConflictResolution';
import type { ParagraphManifest } from './qualificationManifest';
import {
  qualificationProgressRecoveryActions,
  retryQualificationSave,
} from './qualificationProgressRecoveryActions';
import type {
  QualificationConflictTarget,
  QualificationProgressView,
  QualificationRepository,
} from './qualificationProgressTypes';
import type { StudyUnit } from './types';

const responseFingerprint = (response: QualificationProgress['responses'][string] | undefined) =>
  JSON.stringify(response ?? { selected: [], submitted: false, signature: '' });

export function useQualificationProgressMutations(
  repository: QualificationRepository | null,
  canonical: StudyUnit,
  stepIds: readonly string[],
  manifest: ParagraphManifest | undefined,
  positionKeyForStep: ((stepId: string) => string | undefined) | undefined,
  active: MutableRefObject<number>,
  current: MutableRefObject<QualificationProgressView>,
  pending: MutableRefObject<QualificationProgress | undefined>,
  busy: MutableRefObject<boolean>,
  setView: Dispatch<SetStateAction<QualificationProgressView>>,
) {
  const pendingTarget = useRef<QualificationConflictTarget | undefined>(undefined);
  const { savedAnswers: savedAnswerFingerprints, clearSavedAnswers } = useSavedAnswerScope(
    repository,
    canonical.id,
  );
  const save = useCallback(
    async (
      next: QualificationProgress,
      optimistic = false,
    ): Promise<QualificationProgress | undefined> => {
      const before = current.current;
      if (!repository || before.status !== 'ready' || busy.current) return undefined;
      const run = active.current;
      busy.current = true;
      retainSavedAnswersForRetry(savedAnswerFingerprints, pending.current, next);
      pending.current = next;
      for (const [questionId, fingerprint] of savedAnswerFingerprints) {
        if (fingerprint !== responseFingerprint(next.responses[questionId]))
          savedAnswerFingerprints.delete(questionId);
      }
      setView({ ...before, status: 'saving', progress: optimistic ? next : before.progress });
      try {
        const answerChanges = changedQualificationAnswerIds(
          before.progress,
          next,
          savedAnswerFingerprints,
        );
        const target: QualificationConflictTarget = answerChanges.length
          ? { operation: 'answer', questionId: answerChanges[0] }
          : { operation: 'position', reachedId: positionKeyForStep?.(next.stepId) ?? next.stepId };
        pendingTarget.current = target;
        let record = (
          await saveQualificationAnswerChanges({
            repository,
            before: before.progress,
            next,
            answerRevisions: before.answerRevisions,
            savedAnswers: savedAnswerFingerprints,
            fingerprint: responseFingerprint,
            onTarget: (questionId) => {
              pendingTarget.current = { operation: 'answer', questionId };
            },
          })
        ).record;
        const reachedChanged = next.stepId !== before.progress.stepId;
        if (reachedChanged && repository.savePosition && positionKeyForStep) {
          pendingTarget.current = {
            operation: 'position',
            reachedId: positionKeyForStep(next.stepId) ?? next.stepId,
          };
          record = await repository.savePosition(positionKeyForStep(next.stepId) ?? next.stepId);
        }
        if (!record) record = await repository.save(before.revision, next);
        if (active.current !== run) return undefined;
        const progress = decodeQualificationProgress(record.progress, canonical, stepIds);
        pending.current = undefined;
        savedAnswerFingerprints.clear();
        setView({
          status: 'ready',
          revision: record.revision,
          answerRevisions: record.answerRevisions,
          progress: reachedProgress(progress, record.reached, canonical, stepIds, manifest),
        });
        return progress;
      } catch (error) {
        const conflict =
          error instanceof QualificationProgressConflict ||
          (error instanceof ProgressApiError && error.code === 'PT412');
        if (active.current === run)
          setView({
            ...before,
            status: 'save-error',
            progress: optimistic ? next : before.progress,
            conflict,
            ...(conflict && pendingTarget.current ? { conflictTarget: pendingTarget.current } : {}),
          });
      } finally {
        if (active.current === run) busy.current = false;
      }
    },
    [
      repository,
      canonical,
      stepIds,
      manifest,
      positionKeyForStep,
      active,
      current,
      pending,
      busy,
      setView,
      savedAnswerFingerprints,
    ],
  );
  const recovery = repository
    ? qualificationProgressRecoveryActions({
        repository,
        pendingTarget,
        clearSavedAnswers,
        canonical,
        stepIds,
        manifest,
        active,
        current,
        pending,
        busy,
        setView,
        save,
      })
    : { loadStored: () => Promise.resolve(false), retrySaveLatest: async () => undefined };
  return { save, retrySave: () => retryQualificationSave({ current, pending, save }), ...recovery };
}
