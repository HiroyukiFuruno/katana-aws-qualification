import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import type { QualificationProgress } from './progressCodec';
import type { ParagraphManifest } from './qualificationManifest';
import type { StudyUnit } from './types';

export type QualificationConflictTarget =
  | { operation: 'answer'; questionId: string }
  | { operation: 'position'; reachedId: string };
export type QualificationRecord = {
  revision: number;
  progress: unknown;
  reached?: readonly string[];
  answerRevisions?: Record<string, number>;
  pendingConflict?: QualificationConflictTarget;
  generation?: number;
};
export type QualificationRepository = {
  getGeneration?(): number | undefined;
  load(): Promise<QualificationRecord | undefined>;
  save(revision: number, progress: QualificationProgress): Promise<QualificationRecord>;
  savePosition?(reachedId: string): Promise<QualificationRecord>;
  saveAnswer?(
    questionId: string,
    selected: string[],
    submitted: boolean,
    signature: string,
    expectedRevision: number,
  ): Promise<QualificationRecord>;
  retryPending?(target: QualificationConflictTarget): Promise<QualificationRecord>;
  discardAndLoad(target?: QualificationConflictTarget): Promise<QualificationRecord | undefined>;
};
export type QualificationProgressView =
  | { status: 'loading' | 'load-error' }
  | {
      status: 'ready' | 'saving';
      revision: number;
      progress: QualificationProgress;
      answerRevisions?: Record<string, number>;
      generation?: number;
    }
  | {
      status: 'save-error';
      revision: number;
      progress: QualificationProgress;
      answerRevisions?: Record<string, number>;
      generation?: number;
      conflict: boolean;
      conflictTarget?: QualificationConflictTarget;
      resolveError?: boolean;
    };
export type QualificationResolutionRefs = {
  active: MutableRefObject<number>;
  current: MutableRefObject<QualificationProgressView>;
  pending: MutableRefObject<QualificationProgress | undefined>;
  busy: MutableRefObject<boolean>;
  setView: Dispatch<SetStateAction<QualificationProgressView>>;
  canonical: StudyUnit;
  stepIds: readonly string[];
  manifest: ParagraphManifest | undefined;
};

export type QualificationRecoveryContext = {
  repository: QualificationRepository;
  canonical: StudyUnit;
  stepIds: readonly string[];
  manifest: ParagraphManifest | undefined;
  active: MutableRefObject<number>;
  current: MutableRefObject<QualificationProgressView>;
  pending: MutableRefObject<QualificationProgress | undefined>;
  busy: MutableRefObject<boolean>;
  setView: Dispatch<SetStateAction<QualificationProgressView>>;
};
