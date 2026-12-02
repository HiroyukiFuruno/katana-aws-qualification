import { useState } from 'react';
import { usePreferences } from '../../preferences';
import { type Choice, type DecisionAnswer, type DecisionQuestion, evaluateDecision } from './assessment';

function DecisionChoices({
  name,
  choices,
  label,
  value,
  submitted,
  onChange,
}: {
  name: string;
  choices: readonly Choice[];
  label: string;
  value: string;
  submitted: boolean;
  onChange(id: string): void;
}) {
  return (
    <fieldset disabled={submitted}>
      <legend>{label}</legend>
      {choices.map((choice) => (
        <label className="choice" key={choice.id}>
          <input
            type="radio"
            name={name}
            value={choice.id}
            checked={value === choice.id}
            onChange={() => onChange(choice.id)}
          />
          <span>{choice.text}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function ServiceLessonDecision({
  question,
  actionLabel,
  reasonLabel,
  submitted,
  waiting = false,
  onSubmit,
}: {
  question: DecisionQuestion;
  actionLabel: string;
  reasonLabel: string;
  submitted?: DecisionAnswer;
  waiting?: boolean;
  onSubmit(answer: DecisionAnswer): void;
}) {
  const { t } = usePreferences();
  const [draft, setDraft] = useState<DecisionAnswer>({ actionId: '', reasonId: '' });
  const answer = submitted ?? draft;
  const result = submitted ? evaluateDecision(question, submitted) : undefined;

  return (
    <form
      className="card qualification-checkpoint"
      onSubmit={(event) => {
        event.preventDefault();
        if (!waiting && !submitted && draft.actionId && draft.reasonId) onSubmit(draft);
      }}
    >
      <p>{question.scenario}</p>
      <DecisionChoices
        name={`${question.id}-action`}
        choices={question.actions}
        label={actionLabel}
        value={answer.actionId}
        submitted={Boolean(submitted)}
        onChange={(actionId) => setDraft((current) => ({ ...current, actionId }))}
      />
      <DecisionChoices
        name={`${question.id}-reason`}
        choices={question.reasons}
        label={reasonLabel}
        value={answer.reasonId}
        submitted={Boolean(submitted)}
        onChange={(reasonId) => setDraft((current) => ({ ...current, reasonId }))}
      />
      {result ? (
        <>
          <p role="status" className={result === 'correct' ? 'good-text' : 'bad-text'}>
            {t(result === 'correct' ? 'correct' : 'incorrect')}
          </p>
          <p>{question.explanation}</p>
        </>
      ) : (
        <button
          type="submit"
          className="primary"
          disabled={waiting || !draft.actionId || !draft.reasonId}
        >
          {t('lessonCheckpointSubmit')}
        </button>
      )}
    </form>
  );
}
