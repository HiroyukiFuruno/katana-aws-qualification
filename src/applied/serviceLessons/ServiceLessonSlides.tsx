import { useMemo } from 'react';
import { useAccount } from '../../auth/AuthContext';
import { LessonSlideShell } from '../../fundamentals/learner/LessonSlideShell';
import { GlossaryLinks } from '../../GlossaryLinks';
import { type Locale, localePath } from '../../locales';
import { usePreferences } from '../../preferences';
import { ProgressConsent } from '../../progress/ProgressConsent';
import { appliedIndexPage, appliedSlideHref } from '../routes';
import { appliedSlideCopy } from '../slideContent';
import copy from './copy.json' with { type: 'json' };
import { appliedServiceLessonRecordKey } from './record';
import { ServiceLessonDecision } from './ServiceLessonDecision';
import { ServiceLessonReading } from './ServiceLessonReading';
import { ServiceLessonResult } from './ServiceLessonResult';
import {
  serviceLessonNavigation,
  serviceLessonResults,
  serviceLessonSchema,
  serviceLessonSteps,
} from './steps';
import type { ServiceLesson } from './types';
import { useServiceLessonRecord } from './useServiceLessonRecord';

type Props = {
  lesson: ServiceLesson;
  locale: Locale;
  articleHref: string;
  requestedStep?: string;
};

export function ServiceLessonSlides(props: Props) {
  const { state } = useAccount();
  const { t } = usePreferences();
  if (state.status === 'error' || state.status === 'loading') {
    return (
      <main id="main" className="shell progress-status layout-stack">
        <p role={state.status === 'error' ? 'alert' : 'status'}>
          {t(state.status === 'error' ? 'progressAuthFailed' : 'progressAuthLoading')}
        </p>
        <a href={props.articleHref}>{appliedSlideCopy(props.locale).article}</a>
      </main>
    );
  }
  const accountId = state.account?.id;
  const storageKey = appliedServiceLessonRecordKey(
    props.lesson.id,
    accountId ? { kind: 'member', userId: accountId } : { kind: 'guest' },
  );
  return (
    <ServiceLessonSession {...props} key={storageKey} accountId={accountId} storageKey={storageKey} />
  );
}

function ServiceLessonSession({
  lesson,
  locale,
  articleHref,
  requestedStep,
  accountId,
  storageKey,
}: Props & { accountId?: string; storageKey: string }) {
  const { t } = usePreferences();
  const labels = copy[locale];
  const steps = useMemo(() => serviceLessonSteps(lesson), [lesson]);
  const schema = useMemo(() => serviceLessonSchema(steps), [steps]);
  const { record, failed, goTo, submit, consentChanged, restart, retry } = useServiceLessonRecord(
    storageKey,
    schema,
    accountId,
    requestedStep,
  );
  const result = serviceLessonResults(lesson, record.answers);
  const { step, position, total, previousId, nextId } = serviceLessonNavigation(
    steps,
    record.stepId,
    result.retryQuestions,
  );
  const question = 'question' in step ? step.question : undefined;
  const submitted = question ? record.answers[question.id] : undefined;
  const label =
    step.kind === 'reading'
      ? step.section.title
      : step.kind === 'result'
        ? labels.results
        : step.kind === 'reassessment'
          ? labels.reassess
          : labels.practice;
  const directory = localePath(locale, appliedIndexPage);
  const leave = () => location.assign(directory);

  function move(action: () => void) {
    const url = new URL(location.href);
    if (url.searchParams.has('step')) {
      url.searchParams.delete('step');
      history.replaceState(history.state, '', url);
    }
    action();
  }

  return (
    <LessonSlideShell
      step={{
        id: step.id,
        kind: step.kind === 'checkpoint' ? 'checkpoint' : 'reading',
        label,
        position: position + 1,
        totalSteps: total,
        remainingSteps: total - position - 1,
      }}
      unitTitle={lesson.title}
      catalogHref={directory}
      catalogLabel={appliedSlideCopy(locale).contents}
      onCatalog={leave}
      previousHref={previousId ? appliedSlideHref(articleHref, previousId) : undefined}
      onPrevious={previousId ? () => move(() => goTo(previousId)) : undefined}
      nextLabel={nextId ? undefined : appliedSlideCopy(locale).contents}
      onNext={question && !submitted ? undefined : nextId ? () => move(() => goTo(nextId)) : leave}
      error={failed ? t('progressStorageFailed') : undefined}
      onRetry={retry}
    >
      <div className="applied-case applied-slide-body">
        {step === steps[0] && <p>{lesson.objective}</p>}
        {step.kind === 'reading' ? (
          <ServiceLessonReading
            locale={locale}
            lessonId={lesson.id}
            section={step.section}
            sourceLabel={t('lessonSources')}
          />
        ) : question ? (
          <ServiceLessonDecision
            key={question.id}
            question={question}
            actionLabel={labels.action}
            reasonLabel={labels.reason}
            submitted={submitted}
            onSubmit={(answer) => submit(question.id, answer)}
          />
        ) : (
          <ServiceLessonResult
            lesson={lesson}
            locale={locale}
            answers={record.answers}
            result={result}
            onReassess={(id) => move(() => goTo(id))}
            onRestart={() => move(() => restart(lesson))}
          />
        )}
        {step.kind !== 'result' && (
          <GlossaryLinks key={step.id} locale={locale} terms={lesson.glossaryTerms} openInNewTab />
        )}
        {(step === steps[0] || step.kind === 'result') &&
          (accountId ? (
            <p className="muted">{labels.scope}</p>
          ) : (
            <ProgressConsent compact onChange={consentChanged} />
          ))}
      </div>
    </LessonSlideShell>
  );
}
