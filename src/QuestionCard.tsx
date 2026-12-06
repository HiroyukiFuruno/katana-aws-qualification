import { useEffect, useRef, useState } from 'react';
import { answerLabels, choiceLabel } from './choiceLabels';
import type { Attempt } from './history';
import { LearningNotes } from './LearningNotes';
import { usePreferences } from './preferences';
import { QuestionClarifications } from './QuestionClarifications';
import { isAnswerComplete, type Question } from './questions';
import { StructuredAnswerFields, StructuredAnswerReview } from './StructuredAnswer';

type Props = {
  question: Question;
  onAnswer: (selected: string[], elapsed: number) => Promise<Attempt>;
  onNext: () => void;
  last: boolean;
  saved?: Attempt;
  savedSelection?: string[];
  savedElapsedMs?: number;
  onSelection?: (selected: string[]) => void;
  onElapsed?: (elapsedMs: number) => void;
};
export function QuestionCard({
  question,
  onAnswer,
  onNext,
  last,
  saved,
  savedSelection,
  savedElapsedMs = 0,
  onSelection,
  onElapsed,
}: Props) {
  const { locale, t } = usePreferences();
  const [selected, setSelected] = useState<string[]>(() => saved?.selected ?? savedSelection ?? []);
  const [result, setResult] = useState<Attempt | undefined>(() => saved);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const resultSummary = useRef<HTMLParagraphElement>(null);
  const [error, setError] = useState(false);
  const [started] = useState(() => performance.now() - savedElapsedMs);
  const elapsedRef = useRef(onElapsed);
  elapsedRef.current = onElapsed;
  useEffect(() => {
    if (!elapsedRef.current || result) return;
    const timer = window.setInterval(() => {
      elapsedRef.current?.(Math.round(performance.now() - started));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [result, started]);
  const changeSelection = (next: string[]) => {
    setSelected(next);
    onSelection?.(next);
  };
  const count = question.correct.length;
  const complete = isAnswerComplete(question, selected);
  useEffect(() => {
    if (result) resultSummary.current?.focus();
  }, [result]);
  useEffect(() => {
    if (!result && saved) {
      setSelected(saved.selected);
      setResult(saved);
    }
  }, [result, saved]);
  async function submit() {
    if (pending.current || result || !complete) return;
    pending.current = true;
    setBusy(true);
    setError(false);
    try {
      const elapsed = Math.round(performance.now() - started);
      onElapsed?.(elapsed);
      setResult(await onAnswer(selected, elapsed));
    } catch {
      setError(true);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="card" aria-labelledby="question-title">
      <div className="question-meta">
        <span lang={question.locale ?? locale}>{question.categoryLabel ?? question.category}</span>
        <span>
          {question.format === 'ordering'
            ? t('orderSteps')
            : question.format === 'matching'
              ? t('matchPairs')
              : t('choose', { count })}
        </span>
      </div>
      <h2 id="question-title" lang={result ? (question.locale ?? locale) : locale}>
        {result ? question.title : t('question')}
      </h2>
      <p className="prompt" lang={question.locale ?? locale}>
        {question.prompt}
      </p>
      <QuestionClarifications question={question} />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        {result && (
          <p
            ref={resultSummary}
            tabIndex={-1}
            role="status"
            className={result.isCorrect ? 'good-text' : 'bad-text'}
          >
            <strong>
              {result.isCorrect ? t('correct') : t('incorrect')}
              {!question.format &&
                ` · ${t('correct')} ${answerLabels(question.choices, result.correct)}`}
            </strong>
          </p>
        )}
        {result && <LearningNotes question={question} selected={result.selected} showFigure />}
        {question.format ? (
          result ? (
            <StructuredAnswerReview question={question} selected={result.selected} />
          ) : (
            <fieldset disabled={busy}>
              <legend className="sr-only">{t('choices')}</legend>
              <StructuredAnswerFields
                question={question}
                selected={selected}
                onChange={changeSelection}
              />
            </fieldset>
          )
        ) : (
          <fieldset disabled={busy || !!result}>
            <legend className={result ? 'choice-legend' : 'sr-only'}>
              {result ? t('optionExplanations') : t('choices')}
            </legend>
            {question.choices.map((choice) => {
              const checked = selected.includes(choice.id);
              const correct = result?.correct.includes(choice.id);
              return (
                <div key={choice.id} className="choice-wrap">
                  <label
                    className={`choice ${result ? (correct ? 'right' : checked ? 'wrong' : '') : checked ? 'picked' : ''}`}
                  >
                    <input
                      type={count === 1 ? 'radio' : 'checkbox'}
                      name="answer"
                      value={choice.id}
                      checked={checked}
                      disabled={!result && count > 1 && !checked && selected.length === count}
                      onChange={() =>
                        (() => {
                          const next =
                            count === 1
                              ? [choice.id]
                              : checked
                                ? selected.filter((id) => id !== choice.id)
                                : [...selected, choice.id];
                          changeSelection(next);
                        })()
                      }
                    />
                    <span className="letter">{choiceLabel(question.choices, choice.id)}</span>
                    <span lang={question.locale ?? locale}>{choice.text}</span>
                  </label>
                  {result && (
                    <p className="explanation">
                      <strong>{correct ? t('correct') : t('incorrect')}</strong>{' '}
                      <span lang={question.locale ?? locale}>{choice.explanation}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </fieldset>
        )}
        {error && <p role="alert">{t('studySaveFailed')}</p>}
        {result ? (
          <div className="answer-footer">
            <button type="button" className="primary" onClick={onNext}>
              {last ? t('viewResults') : t('next')}
            </button>
          </div>
        ) : (
          <div className="answer-footer">
            <span>{t('selectedCount', { selected: selected.filter(Boolean).length, count })}</span>
            <button type="submit" className="primary" disabled={!complete || busy}>
              {t('grade')}
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
