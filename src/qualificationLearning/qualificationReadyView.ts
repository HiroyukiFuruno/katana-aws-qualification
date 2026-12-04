import { decodeQualificationProgress } from './progressCodec';
import type { ParagraphManifest } from './qualificationManifest';
import type { QualificationProgressView, QualificationRecord } from './qualificationProgressTypes';
import type { StudyUnit } from './types';

export function readyProgressView(
  record: QualificationRecord | undefined,
  canonical: StudyUnit,
  stepIds: readonly string[],
  manifest: ParagraphManifest | undefined,
  reach: (
    progress: ReturnType<typeof decodeQualificationProgress>,
    reached: readonly string[] | undefined,
    canonical: StudyUnit,
    stepIds: readonly string[],
    manifest?: ParagraphManifest,
  ) => ReturnType<typeof decodeQualificationProgress>,
): QualificationProgressView {
  const progress = record
    ? decodeQualificationProgress(record.progress, canonical, stepIds)
    : { stepId: stepIds[0], responses: {} };
  return {
    status: 'ready',
    revision: record?.revision ?? 0,
    answerRevisions: record?.answerRevisions,
    progress: reach(progress, record?.reached, canonical, stepIds, manifest),
  };
}
