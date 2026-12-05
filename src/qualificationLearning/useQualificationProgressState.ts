import { useEffect, useMemo, useRef, useState } from 'react';
import { decodeQualificationProgress, type QualificationProgress } from './progressCodec';
import { reachedProgress } from './qualificationConflictResolution';
import type { ParagraphManifest } from './qualificationManifest';
import type { StudyUnit } from './types';
import { useQualificationProgressMutations } from './useQualificationProgressMutations';
import {
  shouldApplyQualificationRecordRefresh,
  useQualificationProgressRefresh,
} from './useQualificationProgressRefresh';

export type {
  QualificationConflictTarget,
  QualificationProgressView,
  QualificationRecord,
  QualificationRepository,
} from './qualificationProgressTypes';

import type { QualificationProgressView, QualificationRepository } from './qualificationProgressTypes';

export function useQualificationProgress(
  repository: QualificationRepository | null,
  canonical: StudyUnit,
  stepIds: readonly string[],
  unavailable: boolean,
  manifest?: ParagraphManifest,
  positionKeyForStep?: (stepId: string) => string | undefined,
  isDirty: () => boolean = () => false,
) {
  const [view, setView] = useState<QualificationProgressView>({ status: 'loading' });
  const [refreshVersion, setRefreshVersion] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const active = useRef(0);
  const current = useRef<QualificationProgressView>(view);
  current.current = view;
  const pending = useRef<QualificationProgress | undefined>(undefined);
  const busy = useRef(false);
  const request = useMemo(
    () => ({ repository, canonical, stepIds, attempt, unavailable }),
    [repository, canonical, stepIds, attempt, unavailable],
  );
  useQualificationProgressRefresh(
    repository,
    () => current.current.status === 'ready' && !isDirty(),
    active,
    busy,
    (record, run) => {
      const currentRevision = 'revision' in current.current ? current.current.revision : 0;
      if (
        !record ||
        !shouldApplyQualificationRecordRefresh(
          active.current,
          run,
          () => current.current.status === 'ready' && !isDirty(),
          record.revision,
          currentRevision,
        )
      )
        return;
      const progress = decodeQualificationProgress(record.progress, canonical, stepIds);
      setView({
        status: 'ready',
        revision: record.revision,
        answerRevisions: record.answerRevisions,
        generation: record.generation,
        progress: reachedProgress(progress, record.reached, canonical, stepIds, manifest),
      });
      setRefreshVersion((value) => value + 1);
    },
  );

  useEffect(() => {
    if (!request.repository) {
      setView({ status: request.unavailable ? 'load-error' : 'loading' });
      return;
    }
    const run = ++active.current;
    setView({ status: 'loading' });
    void request.repository
      .load()
      .then(
        (record) => {
          if (active.current !== run) return;
          const initial = { stepId: request.stepIds[0], responses: {} };
          const progress = record
            ? decodeQualificationProgress(record.progress, request.canonical, request.stepIds)
            : initial;
          const resolved = reachedProgress(
            progress,
            record?.reached,
            request.canonical,
            request.stepIds,
            manifest,
          );
          setView(
            record?.pendingConflict
              ? {
                  status: 'save-error',
                  revision: record.revision,
                  answerRevisions: record.answerRevisions,
                  generation: record.generation,
                  progress: resolved,
                  conflict: true,
                  conflictTarget: record.pendingConflict,
                }
              : {
                  status: 'ready',
                  revision: record?.revision ?? 0,
                  answerRevisions: record?.answerRevisions,
                  generation: record?.generation,
                  progress: resolved,
                },
          );
        },
        () => {
          if (active.current === run) setView({ status: 'load-error' });
        },
      )
      .catch(() => {
        if (active.current === run) setView({ status: 'load-error' });
      });
    return () => {
      active.current++;
      busy.current = false;
      pending.current = undefined;
    };
  }, [request, manifest]);
  const { save, retrySave, retrySaveLatest, loadStored } = useQualificationProgressMutations(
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
  );
  return {
    view,
    save,
    retrySave,
    retrySaveLatest,
    loadStored,
    refreshVersion,
    reload: () => setAttempt((value) => value + 1),
  };
}
