import type { Locale } from '../../locales';
import type { DecisionAnswer } from './assessment';
import copy from './copy.json' with { type: 'json' };
import type { serviceLessonResults } from './steps';
import type { ServiceLesson } from './types';

export function ServiceLessonResult({
  lesson,
  locale,
  answers,
  result,
  onReassess,
  onRestart,
}: {
  lesson: ServiceLesson;
  locale: Locale;
  answers: Readonly<Record<string, DecisionAnswer>>;
  result: ReturnType<typeof serviceLessonResults>;
  onReassess(stepId: string): void;
  onRestart(): void;
}) {
  const labels = copy[locale];
  const nextQuestion = result.retryQuestions.find(({ id }) => !answers[id]);
  return (
    <section>
      <h2 role="status">{result.complete ? labels.completed : labels.needsReview}</h2>
      <ul>
        {lesson.skills
          .filter(({ id }) => result.complete || result.missingSkillIds.includes(id))
          .map(({ id, outcome }) => (
            <li key={id}>
              {outcome}{' '}
              {!result.complete &&
                (result.unansweredSkills.includes(id) ? labels.unanswered : labels.incorrect)}
            </li>
          ))}
      </ul>
      {nextQuestion ? (
        <button type="button" className="primary" onClick={() => onReassess(`retry/${nextQuestion.id}`)}>
          {labels.reassess}
        </button>
      ) : result.restartQuestionIds.length > 0 ? (
        <button type="button" className="primary" onClick={onRestart}>
          {labels.restart}
        </button>
      ) : null}
    </section>
  );
}
