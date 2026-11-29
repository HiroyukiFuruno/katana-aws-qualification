import { useEffect, useRef, useState } from 'react';
import { canStoreAppliedSlides } from '../slideRecord';
import type { DecisionAnswer } from './assessment';
import { recordServiceAnswer, type ServicePlanProof } from './planCompletion';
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
  const pendingPastOffset = useRef<number | undefined>(undefined);

  function save(next: AppliedServiceLessonRecord) {
    setRecord(next);
    const allowed = canStoreAppliedSlides(accountId);
    let persisted = false;
    if (allowed) {
      try {
        const value = encodeAppliedServiceLessonRecord(next, schema);
        localStorage.setItem(storageKey, value);
        persisted = localStorage.getItem(storageKey) === value;
      } catch {
        persisted = false;
      }
    }
    if (persisted) pendingPastOffset.current = undefined;
    else pendingPastOffset.current ??= record.pastAnswers?.length ?? 0;
    setFailed(allowed && !persisted);
  }

  function current() {
    const persisted = saved();
    if (!persisted) return record;
    if (pendingPastOffset.current === undefined) return persisted;

    // 未保存の再挑戦で取り除いた回答が、保存済みデータから復活するのを防ぐ。
    const newPast = record.pastAnswers?.slice(pendingPastOffset.current) ?? [];
    const pastAnswers = [...(persisted.pastAnswers ?? []), ...newPast];
    const answers = { ...persisted.answers, ...record.answers };
    for (const past of newPast) {
      for (const id of Object.keys(past)) {
        if (!Object.hasOwn(record.answers, id)) delete answers[id];
      }
    }
    const planAssessmentVersion =
      record.planAssessmentVersion === persisted.planAssessmentVersion
        ? record.planAssessmentVersion
        : undefined;
    return {
      stepId: record.stepId,
      answers,
      planAssessmentVersion,
      ...(pastAnswers.length ? { pastAnswers } : {}),
    };
  }

  function goTo(stepId: string) {
    if (schema.stepIds.includes(stepId)) save({ ...current(), stepId });
  }

  function submit(questionId: string, answer: DecisionAnswer, proof?: ServicePlanProof) {
    const previous = current();
    const next = recordServiceAnswer(previous, record.stepId, questionId, answer, proof);
    save(next);
    return { previous, next };
  }

  function restart(lesson: ServiceLesson) {
    const latest = current();
    const { restartQuestionIds } = serviceLessonResults(lesson, latest.answers);
    if (!restartQuestionIds.length) return;
    const answers = { ...latest.answers };
    const past = Object.fromEntries(restartQuestionIds.map((id) => [id, answers[id]]));
    for (const id of restartQuestionIds) delete answers[id];
    save({
      ...latest,
      stepId: schema.stepIds[0],
      answers,
      pastAnswers: [...(latest.pastAnswers ?? []), past],
    });
  }

  function consentChanged() {
    if (canStoreAppliedSlides(accountId)) save({ ...current(), stepId: record.stepId });
    else setFailed(false);
  }

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return;
      if (event.newValue === null) {
        pendingPastOffset.current = undefined;
        setRecord({ stepId: schema.stepIds[0], answers: {} });
        setFailed(false);
        return;
      }
      if (!canStoreAppliedSlides(accountId) || pendingPastOffset.current !== undefined) return;
      const synced = decodeAppliedServiceLessonRecord(event.newValue, schema);
      if (synced) setRecord((local) => ({ ...synced, stepId: local.stepId }));
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [accountId, storageKey, schema]);

  return {
    record,
    failed,
    goTo,
    submit,
    consentChanged,
    restart,
    retry: () => save({ ...current(), stepId: record.stepId }),
  };
}
