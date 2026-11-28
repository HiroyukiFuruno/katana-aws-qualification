import { useEffect, useRef, useState } from 'react';
import { GlossaryLinks } from '../../GlossaryLinks';
import type { Locale } from '../../locales';
import { usePreferences } from '../../preferences';
import type { DecisionQuestion } from './assessment';
import copy from './copy.json' with { type: 'json' };
import { ServiceLessonDecision } from './ServiceLessonDecision';
import { retentionAvailableAt } from './serviceRetention';
import type { useServiceRetention } from './useServiceRetention';

export function ServiceRetentionPanel({
  questions,
  glossaryTerms,
  model,
  locale,
}: {
  questions: readonly DecisionQuestion[];
  glossaryTerms: readonly string[];
  model: ReturnType<typeof useServiceRetention>;
  locale: Locale;
}) {
  const { t } = usePreferences();
  const [opened, setOpened] = useState(false);
  const moveFocus = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const progress = useRef<HTMLParagraphElement>(null);
  const next = questions.find(({ id }) => !model.record?.answers[id]);
  const resumed = Boolean(model.record && Object.keys(model.record.answers).length);
  const focusedQuestion = model.phase === 'available' && (opened || resumed) ? next?.id : undefined;
  const date = (instant: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(instant));
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (focusedQuestion ? progress.current : heading.current)?.focus();
  }, [focusedQuestion]);

  if (!questions.length) return null;
  return (
    <section className="layout-stack service-retention" aria-labelledby="service-retention-title">
      <h2 id="service-retention-title" tabIndex={-1} ref={heading}>
        {t('appliedRetentionTitle')}
      </h2>
      <p className="muted">{copy[locale].scope}</p>
      {model.failed && <p role="alert">{t('progressStorageFailed')}</p>}
      {!model.allowed && <p>{t('appliedRetentionAllowStorage')}</p>}
      {model.record && (
        <>
          {(model.phase === 'waiting' || model.phase === 'waiting-to-retry') && (
            <p role="status">
              {t(model.phase === 'waiting' ? 'appliedRetentionAvailable' : 'appliedRetentionRetry', {
                date: date(retentionAvailableAt(model.record)),
              })}
            </p>
          )}
          {model.phase === 'mastered' && model.record.masteredAt && (
            <>
              <p role="status">
                {t('appliedRetentionMastered', { date: date(model.record.masteredAt) })}
              </p>
              <details>
                <summary>{t('appliedRetentionReview')}</summary>
                <ol>
                  {questions.map(({ id, explanation }) => (
                    <li key={id}>{explanation}</li>
                  ))}
                </ol>
              </details>
            </>
          )}
          {focusedQuestion && next && (
            <>
              <p ref={progress} tabIndex={-1}>
                {t('appliedRetentionProgress', {
                  current: questions.indexOf(next) + 1,
                  total: questions.length,
                })}
              </p>
              <ServiceLessonDecision
                key={next.id}
                question={next}
                actionLabel={copy[locale].action}
                reasonLabel={copy[locale].reason}
                onSubmit={async (answer) => {
                  moveFocus.current = true;
                  if (!(await model.submit(next.id, answer))) moveFocus.current = false;
                }}
              />
              <GlossaryLinks locale={locale} terms={glossaryTerms} openInNewTab />
            </>
          )}
          {model.phase === 'available' && !opened && !resumed && (
            <button
              type="button"
              className="primary"
              onClick={() => {
                moveFocus.current = true;
                setOpened(true);
              }}
            >
              {t('appliedRetentionStart')}
            </button>
          )}
        </>
      )}
    </section>
  );
}
