import { type Dispatch, type MutableRefObject, type SetStateAction, useCallback, useRef } from 'react';
import { ProgressApiError } from '../progress/api';
import { QualificationProgressConflict } from './guestProgress';
import { decodeQualificationProgress, type QualificationProgress } from './progressCodec';
import { saveChangedQualificationAnswers } from './qualificationAnswerMutations';
import {
  loadQualificationStored,
  reachedProgress,
  retryQualificationSaveLatest,
} from './qualificationConflictResolution';
import type { ParagraphManifest } from './qualificationManifest';
import { storedConflictTarget } from './qualificationMutationTarget';
import type {
  QualificationConflictTarget,
  QualificationProgressView,
  QualificationRepository,
} from './qualificationProgressTypes';
import type { StudyUnit } from './types';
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
  const save = useCallback(
    async (
      next: QualificationProgress,
      optimistic = false,
    ): Promise<QualificationProgress | undefined> => {
      const before = current.current;
      if (!repository || before.status !== 'ready' || busy.current) return undefined;
      const run = active.current;
      busy.current = true;
      pending.current = next;
      setView({ ...before, status: 'saving', progress: optimistic ? next : before.progress });
      try {
        const changed = Object.keys({ ...before.progress.responses, ...next.responses }).filter(
          (id) => JSON.stringify(before.progress.responses[id]) !== JSON.stringify(next.responses[id]),
        );
        const target: QualificationConflictTarget = changed.length
          ? { operation: 'answer', questionId: changed[0] }
          : { operation: 'position', reachedId: positionKeyForStep?.(next.stepId) ?? next.stepId };
        pendingTarget.current = target;
        let record = await saveChangedQualificationAnswers(
          repository,
          before.progress,
          next,
          before.answerRevisions,
          changed,
          (questionId) => {
            pendingTarget.current = { operation: 'answer', questionId };
          },
        );
        const reachedChanged = next.stepId !== before.progress.stepId;
        if (reachedChanged && repository.savePosition && positionKeyForStep)
          record = await repository.savePosition(positionKeyForStep(next.stepId) ?? next.stepId);
        if (!record) record = await repository.save(before.revision, next);
        if (active.current !== run) return undefined;
        const progress = decodeQualificationProgress(record.progress, canonical, stepIds);
        pending.current = undefined;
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
    ],
  );
  const retrySave = useCallback(async () => {
    const before = current.current;
    if (before.status !== 'save-error' || !pending.current) return undefined;
    current.current = { ...before, status: 'ready' };
    return save(pending.current);
  }, [save, current, pending]);
  const loadStored = useCallback(
    () =>
      repository
        ? loadQualificationStored({
            target: storedConflictTarget(
              pendingTarget,
              current,
              current.current.status === 'save-error' ? current.current.progress.stepId : '',
            ),
            repository,
            canonical,
            stepIds,
            manifest,
            active,
            current,
            pending,
            busy,
            setView,
          })
        : Promise.resolve(false),
    [repository, canonical, stepIds, manifest, active, current, pending, busy, setView],
  );
  const retrySaveLatest = useCallback(
    (target: QualificationConflictTarget) =>
      retryQualificationSaveLatest({
        target,
        repository: repository as QualificationRepository,
        canonical,
        stepIds,
        manifest,
        active,
        current,
        pending,
        busy,
        setView,
        save,
      }),
    [repository, canonical, stepIds, manifest, active, current, pending, busy, setView, save],
  );
  return { save, retrySave, retrySaveLatest, loadStored };
}
