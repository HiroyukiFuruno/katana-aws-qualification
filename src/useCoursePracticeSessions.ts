import { type SetStateAction, useCallback, useEffect, useState } from 'react';
import type { PracticeSession } from './practiceSession';
import type { ProgressOwner } from './progress/types';
import type { Question } from './questions';
import { usePracticeSessionDraft } from './usePracticeSessionDraft';

type PracticePage = 'study' | 'review' | 'exam' | 'settings';

export function useCoursePracticeSessions(
  owner: ProgressOwner | undefined,
  certificationId: string,
  page: PracticePage,
  questions: Question[],
  resetVersion: number,
) {
  const [sessions, setSessions] = useState<Partial<Record<'study' | 'review', PracticeSession>>>({});
  const practicePage = page === 'study' || page === 'review' ? page : undefined;
  const setModeSession = useCallback(
    (mode: 'study' | 'review', next: SetStateAction<PracticeSession | undefined>) => {
      setSessions((current) => {
        const value = typeof next === 'function' ? next(current[mode]) : next;
        return value === current[mode] ? current : { ...current, [mode]: value };
      });
    },
    [],
  );
  const setStudySession = useCallback(
    (next: SetStateAction<PracticeSession | undefined>) => setModeSession('study', next),
    [setModeSession],
  );
  const setReviewSession = useCallback(
    (next: SetStateAction<PracticeSession | undefined>) => setModeSession('review', next),
    [setModeSession],
  );
  const study = usePracticeSessionDraft(
    owner,
    certificationId,
    'study',
    questions,
    sessions.study,
    setStudySession,
    page === 'study',
  );
  const review = usePracticeSessionDraft(
    owner,
    certificationId,
    'review',
    questions,
    sessions.review,
    setReviewSession,
    page === 'review',
  );
  useEffect(() => {
    if (resetVersion > 0) setSessions({});
  }, [resetVersion]);
  const session = practicePage ? sessions[practicePage] : undefined;
  const setSession = useCallback(
    (next: SetStateAction<PracticeSession | undefined>) => {
      if (practicePage) setModeSession(practicePage, next);
    },
    [practicePage, setModeSession],
  );
  const updateSelection = useCallback(
    (selected: string[]) =>
      setSession((current) =>
        current
          ? { ...current, selections: { ...current.selections, [current.index]: selected } }
          : current,
      ),
    [setSession],
  );
  const updateElapsed = useCallback(
    (elapsedMs: number) =>
      setSession((current) =>
        current && !current.answers?.[current.index]
          ? { ...current, elapsedMs: { ...current.elapsedMs, [current.index]: elapsedMs } }
          : current,
      ),
    [setSession],
  );
  const clearDraft = practicePage === 'review' ? review.clear : study.clear;
  const clearDrafts = practicePage === 'review' ? review.clearAll : study.clearAll;
  const resetSessions = useCallback(() => {
    setSessions({});
    study.clearAll();
    review.clearAll();
  }, [review, study]);
  return { session, setSession, updateSelection, updateElapsed, resetSessions, clearDraft, clearDrafts };
}
