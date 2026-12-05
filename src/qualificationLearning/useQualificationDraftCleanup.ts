import { useEffect } from 'react';
import { incompatibleQualificationDraftIds } from './qualificationDraftCleanup';
import type { QualificationProgressView } from './qualificationProgressTypes';
import type { StudyUnit } from './types';
import type { useQualificationDraft } from './useQualificationDraft';
import { useQualificationDraftReconciliation } from './useQualificationDraftReconciliation';

export function useQualificationDraftCleanup(
  draft: ReturnType<typeof useQualificationDraft>,
  canonical: Pick<StudyUnit, 'checkpoints'>,
  view: QualificationProgressView,
) {
  useEffect(() => {
    for (const id of incompatibleQualificationDraftIds(draft.drafts, canonical)) draft.discard(id);
  }, [canonical, draft]);
  useQualificationDraftReconciliation(view, draft.discardMatching);
}
