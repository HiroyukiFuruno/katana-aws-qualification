import { localePath } from '../locales';
import { usePreferences } from '../preferences';
import type { Schedule } from './planSchedule';
import { SavedPlanCalendarExport } from './SavedPlanCalendarExport';
import { SavedPlanDateForm } from './SavedPlanDateForm';
import type { StudyPlanDraft } from './StudyPlanForm';
import type { PlanToSave, SavedPlan } from './savedPlanCodec';
import { planFromDraft } from './savedPlanDraft';
import type { useSavedLearningPlans } from './useSavedLearningPlans';

export function PlanSaveActions({
  draft,
  schedule,
  saved,
  model,
  onSave,
}: {
  draft: StudyPlanDraft;
  schedule: Extract<Schedule, { status: 'scheduled' }>;
  saved?: SavedPlan;
  model: ReturnType<typeof useSavedLearningPlans>;
  onSave(plan: PlanToSave): void;
}) {
  const { locale, t } = usePreferences();
  if (!model.memberId) {
    return <a href={localePath(locale, 'login')}>{t('learningPlanSignInToSave')}</a>;
  }
  const busy = ['load-error', 'loading', 'saving', 'conflict'].includes(model.notice);
  const items = schedule.weeks.flatMap(({ activities }) => activities);
  return (
    <div className="saved-plan-actions">
      {model.notice === 'save-error' && <p role="alert">{t('learningPlanSaveError')}</p>}
      {model.notice === 'saved' && <p role="status">{t('learningPlanSaved')}</p>}
      {saved ? (
        <>
          {saved.status === 'active' && (
            <>
              <SavedPlanDateForm
                items={items}
                startOn={saved.startOn}
                disabled={busy}
                onChange={(id, date) =>
                  onSave({
                    ...saved,
                    items: saved.items.map((item) => (item.id === id ? { ...item, date } : item)),
                  })
                }
              />
              <SavedPlanCalendarExport
                key={`${saved.certificationId}:${saved.revision}`}
                accountId={model.memberId}
                certificationId={saved.certificationId}
                revision={saved.revision}
                items={items}
                disabled={busy}
              />
            </>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              onSave({
                ...saved,
                status: saved.status === 'active' ? 'cancelled' : 'active',
              })
            }
          >
            {t(saved.status === 'active' ? 'learningPlanCancelSaved' : 'learningPlanResumeSaved')}
          </button>
        </>
      ) : (
        <button
          type="button"
          className="primary"
          disabled={busy}
          onClick={() => onSave(planFromDraft(draft, schedule))}
        >
          {t('learningPlanSave')}
        </button>
      )}
    </div>
  );
}
