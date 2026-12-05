import { useState } from 'react';
import { usePreferences } from '../preferences';
import { isAnswerComplete, isCorrectAnswer } from '../questions';
import { shuffle } from '../randomization';
import type { StudyCheckpoint } from './types';

export type StudyCheckpointResponse = {
  selected: string[];
  submitted: boolean;
  signature?: string;
  pending?: boolean;
};

const unanswered: StudyCheckpointResponse = { selected: [], submitted: false };

export function StudyCheckpointForm({
  question,
  response,
  waiting = false,
  lockSelection = false,
  onChange,
}: {
  question: StudyCheckpoint;
  response?: StudyCheckpointResponse;
  waiting?: boolean;
  lockSelection?: boolean;
  onChange?: (response: StudyCheckpointResponse) => void;
}) {
  const { t } = usePreferences();
  const [choices] = useState(() => (onChange ? question.choices : shuffle(question.choices)));
  const [local, setLocal] = useState(unanswered);
  const { selected, submitted } = response ?? local;
  const update = onChange ?? setLocal;
  const single = question.correct.length === 1;
  const complete = isAnswerComplete(question, selected);
  const correct = submitted && isCorrectAnswer(question, selected);
  function choose(id: string) {
    if (submitted) return;
    const next = single
      ? [id]
      : selected.includes(id)
        ? selected.filter((choice) => choice !== id)
        : [...selected, id];
    update({ selected: next, submitted: false });
  }
  return (
    <form
      className="card qualification-checkpoint"
      onSubmit={(event) => {
        event.preventDefault();
        if (!waiting && complete && !submitted) update({ selected, submitted: true });
      }}
    >
      <fieldset disabled={submitted || lockSelection}>
        <legend>{question.prompt}</legend>
        <p>{t('choose', { count: question.correct.length })}</p>
        {choices.map(({ id, text, explanation }) => {
          const checked = selected.includes(id);
          const answer = question.correct.includes(id);
          return (
            <div className="choice-wrap" key={id}>
              <label className={submitted && answer ? 'choice right' : 'choice'}>
                <input
                  type={single ? 'radio' : 'checkbox'}
                  name={question.id}
                  value={id}
                  checked={checked}
                  onChange={() => choose(id)}
                />
                <span>{text}</span>
              </label>
              {submitted && <p>{explanation}</p>}
            </div>
          );
        })}
      </fieldset>
      {submitted ? (
        <>
          <p className={correct ? 'good-text' : 'bad-text'} role="status">
            {t(correct ? 'correct' : 'incorrect')}
          </p>
          <button type="button" onClick={() => update(unanswered)} disabled={waiting}>
            {t('lessonCheckpointRetry')}
          </button>
        </>
      ) : (
        <button type="submit" className="primary" disabled={waiting || !complete}>
          {t('lessonCheckpointSubmit')}
        </button>
      )}
    </form>
  );
}
