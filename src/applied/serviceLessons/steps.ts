import {
  assessServiceCompletion,
  type DecisionAnswer,
  type DecisionQuestion,
  evaluateDecision,
} from './assessment.ts';
import type { AppliedServiceLessonSchema } from './record.ts';
import type { ServiceLesson, ServiceLessonSection } from './types.ts';

export type ServiceLessonStep =
  | { id: string; kind: 'reading'; section: ServiceLessonSection }
  | { id: string; kind: 'practice' | 'checkpoint' | 'reassessment'; question: DecisionQuestion }
  | { id: string; kind: 'result' };

export function serviceLessonSteps(lesson: ServiceLesson): ServiceLessonStep[] {
  return [
    ...lesson.sections.map(
      (section): ServiceLessonStep => ({
        id: section.id,
        kind: 'reading',
        section,
      }),
    ),
    ...lesson.practice.map(
      (question): ServiceLessonStep => ({
        id: `practice/${question.id}`,
        kind: 'practice',
        question,
      }),
    ),
    ...lesson.assessment.map(
      (question): ServiceLessonStep => ({
        id: `check/${question.id}`,
        kind: 'checkpoint',
        question,
      }),
    ),
    { id: 'result', kind: 'result' },
    ...lesson.reassessment.map(
      (question): ServiceLessonStep => ({
        id: `retry/${question.id}`,
        kind: 'reassessment',
        question,
      }),
    ),
  ];
}

export function serviceLessonSchema(steps: readonly ServiceLessonStep[]): AppliedServiceLessonSchema {
  return {
    stepIds: steps.map(({ id }) => id),
    questions: steps.flatMap((step) =>
      'question' in step
        ? [
            {
              id: step.question.id,
              actionIds: step.question.actions.map(({ id }) => id),
              reasonIds: step.question.reasons.map(({ id }) => id),
            },
          ]
        : [],
    ),
  };
}

export function serviceLessonResults(
  lesson: ServiceLesson,
  answers: Readonly<Record<string, DecisionAnswer | undefined>>,
) {
  const skillIds = lesson.skills.map(({ id }) => id);
  const passed = assessServiceCompletion(skillIds, lesson.assessment, answers);
  const attemptedSkills = new Set(
    lesson.assessment
      .filter((question) => {
        const answer = answers[question.id];
        return answer && evaluateDecision(question, answer) !== 'incomplete';
      })
      .map(({ skillId }) => skillId),
  );
  const retrySkills = new Set(passed.missingSkillIds.filter((id) => attemptedSkills.has(id)));
  const retryQuestions = lesson.reassessment.filter(({ skillId }) => retrySkills.has(skillId));
  const completion = assessServiceCompletion(
    skillIds,
    [...lesson.assessment, ...retryQuestions],
    answers,
  );
  const exhaustedSkills = new Set(
    completion.missingSkillIds.filter(
      (skillId) =>
        retrySkills.has(skillId) &&
        retryQuestions.filter((question) => question.skillId === skillId).every(({ id }) => answers[id]),
    ),
  );
  const restartQuestionIds = [...lesson.assessment, ...retryQuestions]
    .filter(({ skillId }) => exhaustedSkills.has(skillId))
    .map(({ id }) => id);
  return {
    ...completion,
    retryQuestions,
    restartQuestionIds,
    unansweredSkills: skillIds.filter((id) => !attemptedSkills.has(id)),
  };
}

export function serviceLessonNavigation(
  allSteps: readonly ServiceLessonStep[],
  stepId: string,
  retryQuestions: readonly DecisionQuestion[],
) {
  const retrySteps = allSteps.filter(
    (step) => step.kind === 'reassessment' && retryQuestions.includes(step.question),
  );
  const retryPosition = retrySteps.findIndex(({ id }) => id === stepId);
  if (retryPosition >= 0)
    return {
      step: retrySteps[retryPosition],
      position: retryPosition,
      total: retrySteps.length,
      previousId: retrySteps[retryPosition - 1]?.id ?? 'result',
      nextId: retrySteps[retryPosition + 1]?.id ?? 'result',
    };

  const steps = allSteps.filter(({ kind }) => kind !== 'reassessment');
  const position = steps.findIndex(({ id }) => id === stepId);
  const index = position < 0 ? steps.length - 1 : position;
  return {
    step: steps[index],
    position: index,
    total: steps.length,
    previousId: steps[index - 1]?.id,
    nextId: steps[index + 1]?.id,
  };
}
