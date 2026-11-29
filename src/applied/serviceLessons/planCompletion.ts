import { usePlanCompletion } from '../../learningPlan/PlanCompletionNotice';
import { planCompletions } from '../../learningPlan/planCompletionSources';
import type { DecisionAnswer, DecisionQuestion } from './assessment';
import type { AppliedServiceLessonRecord } from './record';
import { type ServiceLessonStep, serviceLessonResults } from './steps';
import type { ServiceLesson } from './types';

export type ServicePlanProof = { version: string; assessmentIds: string[] };

export function recordServiceAnswer(
  previous: AppliedServiceLessonRecord,
  stepId: string,
  questionId: string,
  answer: DecisionAnswer,
  proof?: ServicePlanProof,
): AppliedServiceLessonRecord {
  const version = proof?.assessmentIds.every((id) => !Object.hasOwn(previous.answers, id))
    ? proof.version
    : previous.planAssessmentVersion;
  return {
    ...previous,
    stepId,
    planAssessmentVersion: version,
    answers: { ...previous.answers, [questionId]: previous.answers[questionId] ?? answer },
  };
}

export function useServicePlanCompletion(
  lesson: ServiceLesson,
  submit: (
    questionId: string,
    answer: DecisionAnswer,
    proof?: ServicePlanProof,
  ) => {
    previous: AppliedServiceLessonRecord;
    next: AppliedServiceLessonRecord;
  },
) {
  const completion = usePlanCompletion('applied', lesson.id);
  const version = planCompletions('applied', lesson.id)[0]?.completionVersion;
  return {
    retry: completion.retry,
    retryLoad: completion.retryLoad,
    saving: completion.saving,
    waiting: completion.waiting,
    scopeUnavailable: completion.scopeUnavailable,
    refreshScope: completion.refreshScope,
    submit(kind: ServiceLessonStep['kind'], question: DecisionQuestion, answer: DecisionAnswer) {
      const assessed = kind === 'checkpoint' || kind === 'reassessment';
      const proof =
        assessed && version
          ? {
              version,
              assessmentIds: [...lesson.assessment, ...lesson.reassessment].map(({ id }) => id),
            }
          : undefined;
      const { previous, next } = submit(question.id, answer, proof);
      if (
        proof &&
        next.planAssessmentVersion === proof.version &&
        !serviceLessonResults(lesson, previous.answers).complete &&
        serviceLessonResults(lesson, next.answers).complete
      )
        completion.report();
    },
  };
}
