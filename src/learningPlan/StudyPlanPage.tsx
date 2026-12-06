import { useState } from 'react';
import { localePath } from '../locales';
import { usePreferences } from '../preferences';
import { useContent } from '../useContent';
import { CalendarAuthorizationNotice } from './CalendarAuthorizationNotice';
import { connectedCalendarsEnabled } from './CalendarProviderConnections';
import { loadPlanContent } from './loadPlanContent';
import { PlanSaveActions } from './PlanSaveActions';
import type { PlanContent } from './planData';
import { planSchedule, type Schedule } from './planSchedule';
import { SavedPlansPanel } from './SavedPlansPanel';
import { type StudyPlanDraft, StudyPlanForm } from './StudyPlanForm';
import { StudyPlanResult } from './StudyPlanResult';
import type { PlanToSave, SavedPlan } from './savedPlanCodec';
import { draftFromPlan } from './savedPlanDraft';
import { presentSavedSchedule } from './savedPlanPresentation';
import { initialStudyPlanDraft } from './studyPlanInitialDraft';
import { useRestoreSavedPlanCalendarReturn } from './useRestoreSavedPlanCalendarReturn';
import { useSavedLearningPlans } from './useSavedLearningPlans';
import './study-plan.css';
import './study-plan-evidence.css';
import './saved-plan.css';

type View =
  | { status: 'initial' | 'loading' | 'failed' }
  | {
      status: 'ready';
      name: string;
      content: PlanContent;
      schedule: Schedule;
      revision: number | null;
      saved?: SavedPlan;
    };

function StudyPlanWorkspace({ model }: { model: ReturnType<typeof useSavedLearningPlans> }) {
  const { locale, t } = usePreferences();
  const { content } = useContent();
  const [draft, setDraft] = useState(initialStudyPlanDraft);
  const [view, setView] = useState<View>({ status: 'initial' });
  const loading = view.status === 'loading';
  const busy = loading || model.notice === 'saving';
  const labels = {
    review: t('learningPlanReviewActivity'),
    mock: t('milestoneKindMockExam'),
    unavailable: t('learningPlanActivityUnavailable'),
  };

  async function prepare(next: StudyPlanDraft, saved?: SavedPlan): Promise<boolean> {
    if (!next.certificationId || busy) return false;
    const { startOn, certificationId, options } = next;
    setDraft(next);
    setView({ status: 'loading' });
    try {
      const planContent = await loadPlanContent(certificationId, locale, labels);
      const schedule = saved
        ? presentSavedSchedule(saved, locale, labels)
        : planSchedule(planContent.activities, {
            startOn,
            weeklyMinutes: Number(options.hours) * 60,
            deadline: options.deadline || undefined,
            freeWeekdays: options.freeWeekdays,
            daysOff: options.daysOff,
          });
      const name = content.certifications[certificationId]?.name ?? certificationId.toUpperCase();
      const revision =
        saved?.revision ??
        model.plans.find((plan) => plan.certificationId === certificationId)?.revision ??
        null;
      setView({ status: 'ready', name, content: planContent, schedule, revision, saved });
      return true;
    } catch {
      setView({ status: 'failed' });
      return false;
    }
  }

  const calendarPlanChanged = useRestoreSavedPlanCalendarReturn({
    accountId: model.memberId,
    busy,
    notice: model.notice,
    plans: model.plans,
    prepare: (next, saved) => prepare(next, saved),
  });

  async function persist(plan: PlanToSave) {
    if (view.status !== 'ready') return;
    const saved = await model.save(plan, view.revision);
    if (!saved) return;
    setView({
      ...view,
      saved,
      revision: saved.revision,
      schedule: presentSavedSchedule(saved, locale, labels),
    });
  }

  return (
    <main id="main" className="shell learning-plan">
      <header className="learning-plan-heading">
        <h1>{t('learningPlanTitle')}</h1>
        <p>{t('learningPlanIntro')}</p>
        <a href={localePath(locale, 'dashboard')}>{t('accountDashboard')}</a>
      </header>
      {connectedCalendarsEnabled && <CalendarAuthorizationNotice />}
      {calendarPlanChanged && <p role="alert">{t('learningPlanCalendarPlanChanged')}</p>}
      <SavedPlansPanel
        model={model}
        disabled={busy}
        onOpen={(plan) => void prepare(draftFromPlan(plan), plan)}
        onReload={() => {
          if (model.notice === 'conflict') {
            setDraft(initialStudyPlanDraft());
            setView({ status: 'initial' });
          }
          model.reload();
        }}
      />
      <StudyPlanForm
        draft={draft}
        disabled={busy}
        onChange={(value) => {
          setDraft(value);
          setView({ status: 'initial' });
        }}
        onSubmit={() => void prepare(draft)}
      />
      {loading && <p role="status">{t('accountLoading')}</p>}
      {view.status === 'failed' && <p role="alert">{t('learningPlanLoadError')}</p>}
      {view.status === 'ready' && (
        <StudyPlanResult
          name={view.name}
          content={view.content}
          schedule={view.schedule}
          actions={
            view.schedule.status === 'scheduled' && (
              <PlanSaveActions
                draft={draft}
                schedule={view.schedule}
                saved={view.saved}
                model={model}
                onSave={(plan) => void persist(plan)}
              />
            )
          }
        />
      )}
    </main>
  );
}

export default function StudyPlanPage() {
  const model = useSavedLearningPlans();
  const { t } = usePreferences();
  if (model.authLoading) {
    return (
      <main id="main" className="shell learning-plan">
        <h1>{t('learningPlanTitle')}</h1>
        <p role="status">{t('accountLoading')}</p>
      </main>
    );
  }
  return <StudyPlanWorkspace key={model.memberId ?? 'guest'} model={model} />;
}
