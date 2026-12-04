import { type SetStateAction, useCallback, useState } from 'react';
import type { PracticeSession } from './practiceSession';

export function useCoursePracticeSessions(page: 'study' | 'review' | 'exam' | 'settings') {
  const [sessions, setSessions] = useState<Partial<Record<'study' | 'review', PracticeSession>>>({});
  const practicePage = page === 'study' || page === 'review' ? page : undefined;
  const session = practicePage ? sessions[practicePage] : undefined;
  const setSession = useCallback(
    (next: SetStateAction<PracticeSession | undefined>) => {
      if (!practicePage) return;
      setSessions((current) => {
        const value = typeof next === 'function' ? next(current[practicePage]) : next;
        return value === current[practicePage] ? current : { ...current, [practicePage]: value };
      });
    },
    [practicePage],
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
      setSession((current) => {
        if (!current || current.answers?.[current.index]) return current;
        const previous = current.elapsedMs?.[current.index] ?? 0;
        return elapsedMs <= previous
          ? current
          : { ...current, elapsedMs: { ...current.elapsedMs, [current.index]: elapsedMs } };
      }),
    [setSession],
  );
  const resetSessions = useCallback(() => setSessions({}), []);
  return { session, setSession, updateSelection, updateElapsed, resetSessions };
}
