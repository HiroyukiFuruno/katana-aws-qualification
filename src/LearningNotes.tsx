import { useId } from 'react';
import { choiceLabel } from './choiceLabels';
import { usePreferences } from './preferences';
import { QuestionSources } from './QuestionSources';
import { QuestionFigure } from './questionFigures/QuestionFigure';
import type { Question } from './questions';

export function LearningNotes({
  question,
  selected,
  showFigure = false,
}: {
  question: Question;
  selected: string[];
  showFigure?: boolean;
}) {
  const { locale, t } = usePreferences();
  const heading = useId();
  const notes = question.learning;
  const selectedWrong = question.choices.filter(
    (choice) => selected.includes(choice.id) && !question.correct.includes(choice.id),
  );
  const missed = question.choices.filter(
    (choice) => !selected.includes(choice.id) && question.correct.includes(choice.id),
  );
  const feedback = [
    ...selectedWrong.map((choice) => ({ choice, label: t('pickedWrong') })),
    ...missed.map((choice) => ({
      choice,
      label: selected.length ? t('missedCorrect') : t('unansweredCorrect'),
    })),
  ];
  if (!notes) {
    return <QuestionSources question={question} />;
  }

  const separateReason =
    question.format ||
    !question.choices.some((choice) => choice.explanation.trim() === notes.reason.trim());
  return (
    <section className="learning-notes" aria-labelledby={heading}>
      <h3 id={heading}>{t('answerReview')}</h3>
      {!question.format && feedback.length > 0 && (
        <div className="answer-feedback">
          <h4>{t('answerTakeaway')}</h4>
          <ul>
            {feedback.map(({ choice, label }) => (
              <li key={choice.id}>
                <strong>
                  {label} {choiceLabel(question.choices, choice.id)} ·{' '}
                  <span lang={question.locale ?? locale}>{choice.text}</span>
                </strong>
              </li>
            ))}
          </ul>
        </div>
      )}
      <dl>
        {separateReason && (
          <>
            <dt>{t('reason')}</dt>
            <dd lang={question.locale ?? locale}>{notes.reason}</dd>
          </>
        )}
        <dt>{t('concept')}</dt>
        <dd lang={question.locale ?? locale}>{notes.concept}</dd>
      </dl>
      {showFigure && <QuestionFigure question={question} />}
      {notes.check && (
        <details>
          <summary>{t('knowledgeCheck')}</summary>
          <p lang={question.locale ?? locale}>{notes.check.prompt}</p>
          <details className="learning-answer">
            <summary>{t('reasoning')}</summary>
            <p lang={question.locale ?? locale}>{notes.check.answer}</p>
          </details>
        </details>
      )}
      <QuestionSources question={question} />
    </section>
  );
}
