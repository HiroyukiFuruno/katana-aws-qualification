import { useEffect, useState } from 'react';
import { canStoreAppliedSlides } from '../slideRecord';
import type { DecisionAnswer } from './assessment';
import {
  type AppliedServiceLessonRecord,
  type AppliedServiceLessonSchema,
  decodeAppliedServiceLessonRecord,
  encodeAppliedServiceLessonRecord,
} from './record';

export function useServiceLessonRecord(
  storageKey: string,
  schema: AppliedServiceLessonSchema,
  accountId?: string,
  requestedStep?: string,
) {
  function saved() {
    if (!canStoreAppliedSlides(accountId)) return undefined;
    try {
      const data = localStorage.getItem(storageKey);
      return data === null ? undefined : decodeAppliedServiceLessonRecord(data, schema);
    } catch {
      return undefined;
    }
  }

  const [record, setRecord] = useState<AppliedServiceLessonRecord>(() => {
    const verified = saved();
    return {
      stepId:
        requestedStep && schema.stepIds.includes(requestedStep)
          ? requestedStep
          : (verified?.stepId ?? schema.stepIds[0]),
      answers: verified?.answers ?? {},
    };
  });
  const [failed, setFailed] = useState(false);

  function save(next: AppliedServiceLessonRecord) {
    setRecord(next);
    if (!canStoreAppliedSlides(accountId)) {
      setFailed(false);
      return;
    }
    try {
      const value = encodeAppliedServiceLessonRecord(next, schema);
      localStorage.setItem(storageKey, value);
      setFailed(localStorage.getItem(storageKey) !== value);
    } catch {
      setFailed(true);
    }
  }

  function currentAnswers() {
    return { ...record.answers, ...saved()?.answers };
  }

  function goTo(stepId: string) {
    if (schema.stepIds.includes(stepId)) save({ stepId, answers: currentAnswers() });
  }

  function submit(questionId: string, answer: DecisionAnswer) {
    const answers = currentAnswers();
    save({ ...record, answers: { ...answers, [questionId]: answers[questionId] ?? answer } });
  }

  function consentChanged() {
    if (canStoreAppliedSlides(accountId)) save({ ...record, answers: currentAnswers() });
    else setFailed(false);
  }

  useEffect(() => {
    function clear(event: StorageEvent) {
      if (event.newValue === null && (event.key === storageKey || event.key === null)) {
        setRecord({ stepId: schema.stepIds[0], answers: {} });
        setFailed(false);
      }
    }
    window.addEventListener('storage', clear);
    return () => window.removeEventListener('storage', clear);
  }, [storageKey, schema]);

  return { record, failed, goTo, submit, consentChanged, retry: () => save(record) };
}
