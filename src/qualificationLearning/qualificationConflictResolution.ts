import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import { decodeQualificationProgress, type QualificationProgress } from './progressCodec';
import { mergeConflictAnswer } from './qualificationConflictMerge';
import type { ParagraphManifest } from './qualificationManifest';
import { canonicalPosition, positionKey, stepIdForReached } from './qualificationPosition';
import type {
  QualificationConflictTarget,
  QualificationProgressView,
  QualificationRecord,
  QualificationRepository,
} from './qualificationProgressTypes';
import { readyProgressView } from './qualificationReadyView';
import type { StudyUnit } from './types';

export function reachedProgress(
  progress: QualificationProgress,
  reached: readonly string[] | undefined,
  canonical: StudyUnit,
  stepIds: readonly string[],
  manifest?: ParagraphManifest,
) {
  if (!reached || !manifest) return progress;
  const known = new Set(
    stepIds.flatMap((id) => {
      const position = canonicalPosition(canonical, id, manifest);
      return position ? [positionKey(position)] : [];
    }),
  );
  const unresolvedReached = reached.filter((key) => !known.has(key));
  return {
    ...progress,
    stepId: stepIdForReached(canonical, stepIds, reached, manifest) ?? progress.stepId,
    ...(unresolvedReached.length ? { unresolvedReached } : {}),
  };
}

export async function retryQualificationSaveLatest(input: {
  target: QualificationConflictTarget;
  repository: QualificationRepository;
  canonical: StudyUnit;
  stepIds: readonly string[];
  manifest: ParagraphManifest | undefined;
  active: MutableRefObject<number>;
  current: MutableRefObject<QualificationProgressView>;
  pending: MutableRefObject<QualificationProgress | undefined>;
  busy: MutableRefObject<boolean>;
  setView: Dispatch<SetStateAction<QualificationProgressView>>;
  save: (next: QualificationProgress) => Promise<QualificationProgress | undefined>;
}) {
  const {
    target,
    repository,
    canonical,
    stepIds,
    manifest,
    active,
    current,
    pending,
    busy,
    setView,
    save,
  } = input;
  const before = current.current;
  const next = pending.current;
  if (before.status !== 'save-error' || !before.conflict || busy.current) return undefined;
  const run = active.current;
  busy.current = true;
  setView({ ...before, status: 'saving' });
  try {
    if (!next && !repository.retryPending) return undefined;
    if (!next && repository.retryPending) {
      const record = await repository.retryPending(target);
      if (active.current !== run) return undefined;
      const loaded = readyProgressView(record, canonical, stepIds, manifest, reachedProgress);
      pending.current = undefined;
      current.current = loaded;
      setView(loaded);
      return 'progress' in loaded ? loaded.progress : undefined;
    }
    if (!next) return undefined;
    const record: QualificationRecord | undefined = await repository.discardAndLoad(target);
    if (active.current !== run) return undefined;
    const loaded = readyProgressView(record, canonical, stepIds, manifest, reachedProgress);
    current.current = loaded;
    setView(loaded);
    const merged = 'progress' in loaded ? mergeConflictAnswer(loaded.progress, next, target) : next;
    pending.current = merged;
    busy.current = false;
    return save(merged);
  } catch {
    if (active.current === run) setView({ ...before, resolveError: true });
    return undefined;
  } finally {
    if (active.current === run && busy.current) busy.current = false;
  }
}

export async function loadQualificationStored(input: {
  target: QualificationConflictTarget;
  repository: QualificationRepository;
  canonical: StudyUnit;
  stepIds: readonly string[];
  manifest: ParagraphManifest | undefined;
  active: MutableRefObject<number>;
  current: MutableRefObject<QualificationProgressView>;
  pending: MutableRefObject<QualificationProgress | undefined>;
  busy: MutableRefObject<boolean>;
  setView: Dispatch<SetStateAction<QualificationProgressView>>;
}) {
  const { target, repository, canonical, stepIds, manifest, active, current, pending, busy, setView } =
    input;
  const before = current.current;
  if (before.status !== 'save-error' || !before.conflict || busy.current) return false;
  const run = active.current;
  busy.current = true;
  setView({ ...before, status: 'saving' });
  try {
    const record = await repository.discardAndLoad(target);
    if (active.current !== run) return false;
    const progress = record
      ? decodeQualificationProgress(record.progress, canonical, stepIds)
      : { stepId: stepIds[0], responses: {} };
    pending.current = undefined;
    setView({
      status: 'ready',
      revision: record?.revision ?? 0,
      answerRevisions: record?.answerRevisions,
      progress: reachedProgress(progress, record?.reached, canonical, stepIds, manifest),
    });
    return true;
  } catch {
    if (active.current === run) setView({ ...before, resolveError: true });
    return false;
  } finally {
    if (active.current === run) busy.current = false;
  }
}
