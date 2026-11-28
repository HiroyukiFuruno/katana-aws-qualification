import { useEffect, useState } from 'react';
import { canStoreAppliedSlides } from '../slideRecord';
import type { DecisionAnswer } from './assessment';
import {
  type AppliedServiceLessonRecord,
  type AppliedServiceLessonSchema,
  decodeAppliedServiceLessonRecord,
  encodeAppliedServiceLessonRecord,
} from './record';
import { serviceLessonResults } from './steps';
import type { ServiceLesson } from './types';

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
      ...verified,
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

  function current() {
    return failed ? record : (saved() ?? record);
  }

  function goTo(stepId: string) {
    if (schema.stepIds.includes(stepId)) save({ ...current(), stepId });
  }

  function submit(questionId: string, answer: DecisionAnswer) {
    const latest = current();
    save({
      ...latest,
      stepId: record.stepId,
      answers: { ...latest.answers, [questionId]: latest.answers[questionId] ?? answer },
    });
  }

  function restart(lesson: ServiceLesson) {
    const latest = current();
    const { restartQuestionIds } = serviceLessonResults(lesson, latest.answers);
    if (!restartQuestionIds.length) return;
    const answers = { ...latest.answers };
    const past = Object.fromEntries(restartQuestionIds.map((id) => [id, answers[id]]));
    for (const id of restartQuestionIds) delete answers[id];
    save({ stepId: schema.stepIds[0], answers, pastAnswers: [...(latest.pastAnswers ?? []), past] });
  }

  function consentChanged() {
    if (canStoreAppliedSlides(accountId)) save({ ...current(), stepId: record.stepId });
    else setFailed(false);
  }

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return;
      if (event.newValue === null) {
        setRecord({ stepId: schema.stepIds[0], answers: {} });
        setFailed(false);
        return;
      }
      const synced = decodeAppliedServiceLessonRecord(event.newValue, schema);
      if (synced) setRecord((local) => ({ ...synced, stepId: local.stepId }));
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [storageKey, schema]);

  return { record, failed, goTo, submit, consentChanged, restart, retry: () => save(record) };
}
