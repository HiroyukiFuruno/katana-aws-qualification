import type { AlignedActivity } from '../../learningPlan/planActualAlignment';
import { localePath } from '../../locales';
import { usePreferences } from '../../preferences';
import { useDashboardDisplayLabels } from '../displayLabels';

export function DashboardPlanAction({
  planned,
  deadline,
  reviewHref,
}: {
  planned: AlignedActivity;
  deadline?: string;
  reviewHref?: string;
}) {
  const { locale, t } = usePreferences();
  const display = useDashboardDisplayLabels();
  const format = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const date = (day: string) => format.format(new Date(`${day}T00:00:00Z`));
  const overdue = planned.status === 'overdue';
  return (
    <>
      <p>{planned.title}</p>
      <p className="dashboard-viz-note">
        {display.certification(planned.certificationId)} ·{' '}
        {t(overdue ? 'dashboardPlanActionOverdue' : 'dashboardPlanActionDue', {
          date: date(planned.date),
        })}
      </p>
      {deadline && (
        <p className="dashboard-viz-note">{t('dashboardPlanDeadlineRisk', { date: date(deadline) })}</p>
      )}
      <div className="dashboard-action-links">
        <a className="primary" href={planned.href}>
          {t('dashboardPlanScheduledOpen')}
        </a>
        {(overdue || deadline) && (
          <a className="dashboard-secondary-action" href={localePath(locale, 'dashboard/plan')}>
            {t('dashboardPlanAdjust')}
          </a>
        )}
        {reviewHref && (
          <a className="dashboard-tertiary-action" href={reviewHref}>
            {t('review')}
          </a>
        )}
      </div>
    </>
  );
}
