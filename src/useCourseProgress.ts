import { useEffect, useRef, useState } from 'react';
import { createAsyncSubmissionGuard } from './asyncSubmissionGuard';
import type { CoursePage } from './CourseNavigation';
import { exportCourseHistory } from './courseHistoryExport';
import { type Attempt, getActiveProgressStore, resetHistory, saveAttempt } from './history';
import type { Message } from './messages';
import { localizePracticeSession, practiceMetrics, practiceQuestion } from './practiceSession';
import { usePreferences } from './preferences';
import { resetProgressWithDrafts } from './progress/storeReset';
import { useLearningHistory } from './progress/useLearningHistory';
import { type Question, questionKey } from './questions';
import { randomizePracticeQuestions } from './randomization';
import { useCoursePageNavigation } from './useCoursePageNavigation';
import { useCoursePracticeSessions } from './useCoursePracticeSessions';

export function useCourseProgress(
  certificationId: string,
  questions: Question[],
  archivedBank: Question[],
) {
  const progressStore = getActiveProgressStore();
  const { t } = usePreferences();
  const {
    attempts: history,
    setAttempts: setHistory,
    historyError,
    resetVersion,
  } = useLearningHistory();
  const [notice, setNotice] = useState<Message | ''>('');
  const [busy, setBusy] = useState(false);
  const answerSubmissions = useRef(createAsyncSubmissionGuard<string, Attempt>());
  const { page, navigate: changePage } = useCoursePageNavigation(() => setNotice(''));
  const owner = progressStore?.getSnapshot().owner;
  const mode = page === 'review' ? 'review' : 'study';
  const practice = useCoursePracticeSessions(owner, certificationId, mode, questions, resetVersion);
  const { session, setSession, updateSelection, updateElapsed, clearDraft, resetSessions } = practice;
  const known = new Map(questions.map((item) => [questionKey(item), item]));
  const current = session?.questions[session.index];
  const question = practiceQuestion(current, known);
  const { courseIds, review, answerCount, rate } = practiceMetrics(
    history,
    [...known.values()],
    archivedBank,
  );
  useEffect(() => {
    if (historyError) setNotice('historyFailed');
  }, [historyError]);
  useEffect(() => {
    if (!questions.length) return;
    setSession((current) => localizePracticeSession(current, questions));
  }, [questions, setSession]);
  function navigate(next: CoursePage) {
    changePage(next);
    setNotice('');
  }
  const start = (items: Question[]) =>
    setSession({ questions: randomizePracticeQuestions(items), index: 0, correct: 0 });
  const close = () => setSession(undefined);
  const next = () => setSession((current) => current && { ...current, index: current.index + 1 });
  async function answer(selected: string[], elapsed: number) {
    if (!question || !session || (page !== 'study' && page !== 'review'))
      throw new Error(t('questionMissing'));
    const existing = session?.answers?.[session.index];
    if (existing) return existing;
    const answerKey = `${page}:${questionKey(question)}:${session.index}`;
    return answerSubmissions.current.run(answerKey, async () => {
      setBusy(true);
      try {
        const result = await saveAttempt(
          question,
          selected,
          page,
          elapsed,
          certificationId,
          progressStore,
        );
        setHistory(result.history);
        clearDraft();
        setSession((current) =>
          current
            ? {
                ...current,
                correct: current.correct + result.attempt.reward,
                answers: { ...current.answers, [current.index]: result.attempt },
                selections: { ...current.selections, [current.index]: result.attempt.selected },
              }
            : current,
        );
        if (result.indexFailed) setNotice('wrongIndexFailed');
        return result.attempt;
      } finally {
        setBusy(false);
      }
    });
  }
  function updateExamHistory(updated: Attempt[], indexFailed: boolean) {
    setHistory(updated);
    if (indexFailed) setNotice('wrongIndexFailed');
  }
  async function reset() {
    setBusy(true);
    try {
      if (owner) await resetProgressWithDrafts(resetHistory, owner);
      else await resetHistory();
      resetSessions();
      setHistory([]);
      setSession(undefined);
      changePage('study', true);
      setNotice('resetDone');
    } catch {
      setNotice('resetFailed');
    } finally {
      setBusy(false);
    }
  }

  function download() {
    try {
      exportCourseHistory(courseIds);
    } catch {
      setNotice('exportFailed');
    }
  }

  return {
    history,
    page,
    session,
    question,
    translationError: Boolean(
      session?.translationError || session?.questions.some((item) => !known.has(questionKey(item))),
    ),
    notice,
    busy,
    review,
    answerCount,
    rate,
    navigate,
    start,
    close,
    next,
    answer,
    onSelection: updateSelection,
    onElapsed: updateElapsed,
    updateExamHistory,
    reset,
    download,
  };
}
