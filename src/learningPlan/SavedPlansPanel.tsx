import { usePreferences } from '../preferences';
import { useContent } from '../useContent';
import type { SavedPlan } from './savedPlanCodec';
import type { useSavedLearningPlans } from './useSavedLearningPlans';

export function SavedPlansPanel({
  model,
  disabled,
  onOpen,
  onReload,
}: {
  model: ReturnType<typeof useSavedLearningPlans>;
  disabled: boolean;
  onOpen(plan: SavedPlan): void;
  onReload(): void;
}) {
  const { t } = usePreferences();
  const { content } = useContent();
  if (!model.memberId) return null;
  if (model.notice === 'loading') return <p role="status">{t('accountLoading')}</p>;
  if (model.notice === 'load-error' || model.notice === 'conflict') {
    return (
      <section className="card saved-plans">
        <p role="alert">
          {t(model.notice === 'conflict' ? 'learningPlanSaveConflict' : 'learningPlanSavedLoadError')}
        </p>
        <button type="button" onClick={onReload}>
          {t('progressRetry')}
        </button>
      </section>
    );
  }
  if (!model.plans.length) return null;
  return (
    <section className="card saved-plans" aria-labelledby="saved-plan-list-heading">
      <h2 id="saved-plan-list-heading">{t('learningPlanSavedList')}</h2>
      <ul>
        {model.plans.map((plan) => {
          const name =
            content.certifications[plan.certificationId]?.name ?? plan.certificationId.toUpperCase();
          return (
            <li key={plan.certificationId}>
              <strong>{name}</strong>
              {plan.status === 'cancelled' && <span>{t('learningPlanCancelled')}</span>}
              <button type="button" disabled={disabled} onClick={() => onOpen(plan)}>
                {t('learningPlanOpenSaved', { certification: name })}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
