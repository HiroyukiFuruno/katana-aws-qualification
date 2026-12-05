import { useEffect } from 'react';
import type { QualificationProgressView } from './qualificationProgressTypes';
import type { StudyCheckpointResponse } from './StudyCheckpoint';

export function useQualificationDraftReconciliation(
  view: QualificationProgressView,
  discardMatching: (responses: Record<string, StudyCheckpointResponse>) => void,
) {
  useEffect(() => {
    if (view.status === 'ready') discardMatching(view.progress.responses);
  }, [discardMatching, view]);
}
