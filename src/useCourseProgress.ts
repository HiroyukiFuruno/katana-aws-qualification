import { useEffect, useState } from 'react';
import type { CoursePage } from './CourseNavigation';
import { coursePageFromSearch } from './coursePageQuery';
import {
  type Attempt,
  exportHistory,
  getActiveProgressStore,
  readHistory,
  resetHistory,
  saveAttempt,
} from './history';
import type { Message } from './messages';
import { localizePracticeSession, practiceMetrics, practiceQuestion } from './practiceSession';
import { usePreferences } from './preferences';
import { useLearningHistory } from './progress/useLearningHistory';
import { type Question, questionKey } from './questions';
import { randomizePracticeQuestions } from './randomization';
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
  const [page, setPage] = useState<CoursePage>(() => coursePageFromSearch(location.search));
  const [notice, setNotice] = useState<Message | ''>('');
  const [busy, setBusy] = useState(false);
  const owner = progressStore?.getSnapshot().owner;
  const mode = page === 'review' ? 'review' : 'study';
  const practice = useCoursePracticeSessions(owner, certificationId, mode, questions, resetVersion);
  const { session, setSession, updateSelection, updateElapsed, clearDraft, clearDrafts } = practice;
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
    if (page === next) return;
    setPage(next);
    setSession(undefined);
    setNotice('');
  }
  const start = (items: Question[]) =>
    setSession({ questions: randomizePracticeQuestions(items), index: 0, correct: 0 });
  const close = () => setSession(undefined);
  const next = () => setSession((current) => current && { ...current, index: current.index + 1 });

  async function answer(selected: string[], elapsed: number) {
    if (!question || (page !== 'study' && page !== 'review')) throw new Error(t('questionMissing'));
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
      setSession(
        (current) => current && { ...current, correct: current.correct + result.attempt.reward },
      );
      if (result.indexFailed) setNotice('wrongIndexFailed');
      return result.attempt;
    } finally {
      setBusy(false);
    }
  }

  function updateExamHistory(updated: Attempt[], indexFailed: boolean) {
    setHistory(updated);
    if (indexFailed) setNotice('wrongIndexFailed');
  }

  async function reset() {
    setBusy(true);
    try {
      await resetHistory();
      clearDrafts();
      setHistory([]);
      setSession(undefined);
      setPage('study');
      setNotice('resetDone');
    } catch {
      setNotice('resetFailed');
    } finally {
      setBusy(false);
    }
  }

  function download() {
    try {
      const current = readHistory().filter((attempt) => courseIds.has(attempt.questionId));
      if (current.length) exportHistory(current);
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
