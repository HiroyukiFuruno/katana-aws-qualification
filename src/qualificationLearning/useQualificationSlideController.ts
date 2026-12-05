import { useCallback, useMemo, useRef, useState } from 'react';
import { usePlanCompletion } from '../learningPlan/PlanCompletionNotice';
import { type Locale, localePath } from '../locales';
import { useProgress } from '../progress/ProgressProvider';
import { shuffle } from '../randomization';
import type { LearningRoute } from './LearningViews';
import { draftScope, shouldPersistQualificationDraft } from './qualificationDraftPersistence';
import { qualificationDraftResponse } from './qualificationDraftResponse';
import { canonicalPosition, paragraphManifestFor, positionKey } from './qualificationPosition';
import { qualificationSlideHref, qualificationUnitHref } from './routes';
import { qualificationSlideIndex, qualificationSlides } from './slideSteps';
import type { StudyUnit } from './types';
import { useQualificationDraft } from './useQualificationDraft';
import { useQualificationDraftReconciliation } from './useQualificationDraftReconciliation';
import { useQualificationProgress } from './useQualificationProgress';
import { useQualificationRepository } from './useQualificationRepository';
import { useQualificationResponseActions } from './useQualificationResponseActions';
import { useQualificationSlideActions } from './useQualificationSlideActions';
import { useQualificationStepUrl } from './useQualificationStepUrl';

export function useQualificationSlideController(
  route: LearningRoute,
  unit: StudyUnit,
  canonical: StudyUnit,
  locale: Locale,
  requestedStep?: string,
) {
  const steps = useMemo(() => qualificationSlides(unit, locale), [unit, locale]);
  const stepIds = useMemo(() => steps.map((step) => step.id), [steps]);
  const access = useQualificationRepository(route.courseId, unit.id);
  const progressAccess = useProgress();
  const owner = progressAccess.store?.getSnapshot().owner;
  const persistentDraft = shouldPersistQualificationDraft(owner);
  const draft = useQualificationDraft(draftScope(owner, route.courseId, unit.id), persistentDraft);
  const manifest = paragraphManifestFor(route.courseId, unit.id);
  const saved = useQualificationProgress(
    access.repository,
    canonical,
    stepIds,
    access.status === 'error',
    manifest,
    (stepId) => {
      const position = canonicalPosition(canonical, stepId, manifest);
      return position && positionKey(position);
    },
    () => Object.keys(draft.drafts).length > 0,
  );
  const [choices] = useState(() =>
    Object.fromEntries(unit.checkpoints.map((question) => [question.id, shuffle(question.choices)])),
  );
  const completion = usePlanCompletion('lesson', unit.id, route.courseId);
  const internalStep = useRef<string | undefined>(undefined);
  const localNavigationVersion = useRef(0);
  const [localStep, setLocalStep] = useState<string | undefined>(undefined);
  const progress = 'progress' in saved.view ? saved.view.progress : undefined;
  const responses = progress?.responses ?? {};
  const localStepForDisplay =
    saved.refreshVersion === localNavigationVersion.current &&
    (requestedStep === undefined || requestedStep === internalStep.current)
      ? localStep
      : undefined;
  const externalRefresh = saved.refreshVersion !== localNavigationVersion.current;
  const requestedStepForDisplay =
    localStepForDisplay ??
    (externalRefresh && requestedStep === internalStep.current ? undefined : requestedStep);
  const position = qualificationSlideIndex(steps, requestedStepForDisplay ?? progress?.stepId);
  const step = steps[position];
  const next = steps[position + 1];
  const unitIds = Object.keys(route.course.units);
  const nextUnitId = unitIds[unitIds.indexOf(unit.id) + 1];
  const catalogHref = localePath(locale, route.page);
  const articleHref = qualificationUnitHref(locale, route.courseId, unit.id);
  const href = useCallback(
    (stepId: string) => qualificationSlideHref(locale, route.courseId, unit.id, stepId),
    [locale, route.courseId, unit.id],
  );
  useQualificationStepUrl(
    progress?.stepId,
    requestedStep,
    internalStep,
    saved.refreshVersion,
    locale,
    route.courseId,
    unit.id,
  );
  const questionId = step.kind === 'checkpoint' ? step.question.id : undefined;
  const compatibleDraft = qualificationDraftResponse(questionId, draft.drafts, canonical);
  const response = questionId ? (compatibleDraft ?? responses[questionId]) : undefined;
  useQualificationDraftReconciliation(saved.view, draft.discardMatching);
  const draftConflict = Boolean(
    questionId && compatibleDraft && draft.conflicts(questionId, responses[questionId]),
  );
  const { updateResponse, afterSave, clearPending, retryCurrent } = useQualificationResponseActions({
    unit,
    canonical,
    stepId: step.id,
    questionId,
    saved,
    draft,
    completion,
  });
  const { moveTo, advance, retrySave, loadStored, discardDraft, applyDraft } =
    useQualificationSlideActions({
      route,
      locale,
      next,
      nextUnitId,
      progress,
      saved,
      href,
      internalStep,
      localNavigationVersion,
      onLocalStep: (stepId, refreshVersion) => {
        localNavigationVersion.current = refreshVersion;
        setLocalStep(stepId);
      },
      afterSave,
      clearPending,
      questionId,
      draft,
      updateResponse,
    });
  return {
    steps,
    choices,
    completion,
    saved,
    progress,
    position,
    step,
    previous: steps[position - 1],
    next,
    nextUnitId,
    catalogHref,
    articleHref,
    href,
    response,
    draftConflict,
    discardDraft,
    applyDraft,
    moveTo,
    advance,
    updateResponse,
    retryCurrent,
    retrySave,
    loadStored,
    retryAccess: access.status === 'error' ? access.retry : undefined,
    leave: () => location.assign(catalogHref),
  };
}
