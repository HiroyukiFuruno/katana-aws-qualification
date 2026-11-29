import { useMemo } from 'react';
import { LessonSlideShell } from '../../fundamentals/learner/LessonSlideShell';
import { GlossaryLinks } from '../../GlossaryLinks';
import { PlanCompletionNotice } from '../../learningPlan/PlanCompletionNotice';
import { localePath } from '../../locales';
import { usePreferences } from '../../preferences';
import { ProgressConsent } from '../../progress/ProgressConsent';
import { appliedIndexPage, appliedSlideHref } from '../routes';
import { appliedSlideCopy } from '../slideContent';
import type { DecisionQuestion } from './assessment';
import copy from './copy.json' with { type: 'json' };
import { useServicePlanCompletion } from './planCompletion';
import { ServiceLessonDecision } from './ServiceLessonDecision';
import { ServiceLessonReading } from './ServiceLessonReading';
import { ServiceLessonResult } from './ServiceLessonResult';
import {
  serviceLessonNavigation,
  serviceLessonResults,
  serviceLessonSchema,
  serviceLessonSteps,
} from './steps';
import type { ServiceLessonSlideProps } from './types';
import { useServiceLessonRecord } from './useServiceLessonRecord';
import { useServiceRetention } from './useServiceRetention';

const noRetention: readonly DecisionQuestion[] = [];

export function ServiceLessonSession({
  lesson,
  locale,
  articleHref,
  requestedStep,
  accountId,
  storageKey,
}: ServiceLessonSlideProps & { accountId?: string; storageKey: string }) {
  const { t } = usePreferences();
  const labels = copy[locale];
  const steps = useMemo(() => serviceLessonSteps(lesson), [lesson]);
  const schema = useMemo(() => serviceLessonSchema(steps), [steps]);
  const { record, failed, goTo, submit, consentChanged, restart, restartAssessment, retry } =
    useServiceLessonRecord(storageKey, schema, accountId, requestedStep);
  const result = serviceLessonResults(lesson, record.answers);
  const completion = useServicePlanCompletion(lesson, submit);
  const review = useServiceRetention(
    storageKey,
    lesson.retention ?? noRetention,
    result.complete,
    accountId,
  );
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

  function reassess() {
    completion.refreshScope();
    move(() => restartAssessment(lesson));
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
      saving={completion.saving}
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
            waiting={completion.waiting && step.kind !== 'practice'}
            onSubmit={(answer) => completion.submit(step.kind, question, answer)}
          />
        ) : (
          <ServiceLessonResult
            lesson={lesson}
            locale={locale}
            answers={record.answers}
            result={result}
            review={review}
            onReassess={(id) => move(() => goTo(id))}
            onRestart={() => move(() => restart(lesson))}
            onRestartAssessment={accountId ? reassess : undefined}
          />
        )}
        <PlanCompletionNotice retry={completion.retry} scopeUnavailable={completion.scopeUnavailable} />
        {step.kind !== 'result' && (
          <GlossaryLinks key={step.id} locale={locale} terms={lesson.glossaryTerms} openInNewTab />
        )}
        {(step === steps[0] || step.kind === 'result') &&
          (accountId ? (
            (step === steps[0] || !result.complete || !lesson.retention?.length) && (
              <p className="muted">{labels.scope}</p>
            )
          ) : (
            <ProgressConsent
              compact
              onChange={() => {
                consentChanged();
                review.consentChanged();
              }}
            />
          ))}
      </div>
    </LessonSlideShell>
  );
}
