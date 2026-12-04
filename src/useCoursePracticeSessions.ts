import { type SetStateAction, useCallback, useState } from 'react';
import type { PracticeSession } from './practiceSession';

export function useCoursePracticeSessions(page: 'study' | 'review' | 'exam' | 'settings') {
  const [sessions, setSessions] = useState<Partial<Record<'study' | 'review', PracticeSession>>>({});
  const practicePage = page === 'study' || page === 'review' ? page : undefined;
  const session = practicePage ? sessions[practicePage] : undefined;
  const setSession = useCallback(
    (next: SetStateAction<PracticeSession | undefined>) => {
      if (!practicePage) return;
      setSessions((current) => ({
        ...current,
        [practicePage]: typeof next === 'function' ? next(current[practicePage]) : next,
      }));
    },
    [practicePage],
  );
  const resetSessions = useCallback(() => setSessions({}), []);
  return { session, setSession, resetSessions };
}
