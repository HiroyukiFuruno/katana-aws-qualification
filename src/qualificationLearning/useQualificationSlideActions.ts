import { useRef } from 'react';
import type { LearningRoute } from './LearningViews';
import type { QualificationProgress } from './progressCodec';
import { qualificationExamHref, qualificationSlideHref } from './routes';
import type { useQualificationDraft } from './useQualificationDraft';
import type { useQualificationProgress } from './useQualificationProgress';

export function useQualificationSlideActions(input: {
  route: LearningRoute;
  locale: Parameters<typeof qualificationSlideHref>[0];
  next?: { id: string };
  nextUnitId?: string;
  progress: QualificationProgress | undefined;
  saved: ReturnType<typeof useQualificationProgress>;
  href: (stepId: string) => string;
  internalStep: { current: string | undefined };
  localNavigationVersion: { current: number };
  onLocalStep: (stepId: string, refreshVersion: number) => void;
  afterSave: (progress: QualificationProgress) => void;
  clearPending: () => void;
  questionId: string | undefined;
  draft: ReturnType<typeof useQualificationDraft>;
  updateResponse: (
    id: string,
    response: ReturnType<typeof useQualificationDraft>['drafts'][string],
  ) => Promise<void>;
}) {
  const pendingDestination = useRef<{ id: string; origin: string } | undefined>(undefined);
  const {
    route,
    locale,
    next,
    nextUnitId,
    progress,
    saved,
    href,
    internalStep,
    localNavigationVersion,
    onLocalStep,
    afterSave,
    clearPending,
    questionId,
    draft,
    updateResponse,
  } = input;

  function showStep(id: string) {
    internalStep.current = id;
    localNavigationVersion.current = saved.refreshVersion;
    onLocalStep(id, saved.refreshVersion);
    history.pushState(null, '', href(id));
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  async function moveTo(id: string) {
    if (!progress || saved.view.status !== 'ready') return;
    const destination = { id, origin: location.href };
    pendingDestination.current = destination;
    if (await saved.save({ ...progress, stepId: id })) {
      pendingDestination.current = undefined;
      if (location.href === destination.origin) showStep(id);
    }
  }
  async function advance() {
    if (next) await moveTo(next.id);
    else if (nextUnitId) location.assign(qualificationSlideHref(locale, route.courseId, nextUnitId));
    else location.assign(qualificationExamHref(locale, route.courseId));
  }
  async function retrySave() {
    const stored = await saved.retrySave();
    if (!stored) return;
    afterSave(stored);
    if (pendingDestination.current) {
      const destination = pendingDestination.current;
      pendingDestination.current = undefined;
      if (location.href === destination.origin) showStep(destination.id);
    }
  }
  async function loadStored() {
    const target = 'conflictTarget' in saved.view ? saved.view.conflictTarget : undefined;
    const targetQuestionId = target?.operation === 'answer' ? target.questionId : undefined;
    if (!(await saved.loadStored())) return;
    clearPending();
    pendingDestination.current = undefined;
    if (targetQuestionId) draft.discard(targetQuestionId);
  }
  function discardDraft() {
    if (questionId) draft.discard(questionId);
  }
  function applyDraft() {
    if (questionId && draft.drafts[questionId])
      void updateResponse(questionId, draft.drafts[questionId]);
  }
  return { moveTo, advance, retrySave, loadStored, discardDraft, applyDraft };
}
