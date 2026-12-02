import type { AppliedServiceLessonRecord } from './record';
import { serviceLessonResults } from './steps';
import type { ServiceLesson } from './types';

export function restartServiceLesson(
  lesson: ServiceLesson,
  record: AppliedServiceLessonRecord,
  firstStepId: string,
): AppliedServiceLessonRecord | undefined {
  const { restartQuestionIds } = serviceLessonResults(lesson, record.answers);
  if (!restartQuestionIds.length) return undefined;
  const answers = { ...record.answers };
  const past = Object.fromEntries(restartQuestionIds.map((id) => [id, answers[id]]));
  for (const id of restartQuestionIds) delete answers[id];
  return {
    ...record,
    stepId: firstStepId,
    answers,
    pastAnswers: [...(record.pastAnswers ?? []), past],
  };
}

export function restartServiceLessonAssessment(
  record: AppliedServiceLessonRecord,
  firstQuestionId: string | undefined,
): AppliedServiceLessonRecord | undefined {
  if (!firstQuestionId) return undefined;
  const previousAnswers = record.answers;
  return {
    stepId: `check/${firstQuestionId}`,
    answers: {},
    ...(Object.keys(previousAnswers).length
      ? { pastAnswers: [...(record.pastAnswers ?? []), previousAnswers] }
      : record.pastAnswers?.length
        ? { pastAnswers: record.pastAnswers }
        : {}),
  };
}
