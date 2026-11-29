import type { savedPlanAlignment } from '../../learningPlan/savedPlanAlignment';
import { localePath } from '../../locales';
import type { MilestonesModel } from '../../milestones/modelTypes';
import { usePreferences } from '../../preferences';
import { useDashboardDisplayLabels } from '../displayLabels';
import { dashboardWeek } from '../recommendation';
import { DashboardPlanWeekRows } from './DashboardPlanWeekRows';

export function DashboardWeek({
  milestones,
  timezone,
  aligned,
  onPlanning,
}: {
  milestones: MilestonesModel | null;
  timezone: string;
  aligned?: ReturnType<typeof savedPlanAlignment>;
  onPlanning(): void;
}) {
  const { locale, t } = usePreferences();
  const display = useDashboardDisplayLabels();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format;
  const time = new Intl.DateTimeFormat(locale, { timeStyle: 'short', timeZone: timezone }).format;
  const now = new Date().toISOString();
  const upcoming =
    milestones && !milestones.loading && milestones.notice !== 'load-error'
      ? dashboardWeek(
          milestones.items.filter(({ id }) => !aligned || !id.startsWith('plan:')),
          now,
          timezone,
        )
      : [];
  return (
    <section className="card dashboard-week" aria-labelledby="dashboard-week-title">
      <h2 id="dashboard-week-title">{t('dashboardRecommendationWeek')}</h2>
      {milestones === null ? (
        <div className="dashboard-action-links">
          <a className="dashboard-secondary-action" href={localePath(locale, 'dashboard/plan')}>
            {t('learningPlanTitle')}
          </a>
          <a className="dashboard-tertiary-action" href={localePath(locale, 'login')}>
            {t('dashboardRecommendationSignInForPlans')}
          </a>
        </div>
      ) : milestones.loading ? (
        <p role="status">{t('milestoneLoading')}</p>
      ) : milestones.notice === 'load-error' ? (
        <>
          <p role="alert">{t('milestoneLoadFailed')}</p>
          <button type="button" onClick={milestones.reload}>
            {t('milestoneReload')}
          </button>
        </>
      ) : (
        <>
          {milestones.planLoadFailed && <p role="status">{t('learningPlanSavedLoadError')}</p>}
          {aligned && <DashboardPlanWeekRows {...aligned} />}
          {upcoming.length ? (
            <ul>
              {upcoming.slice(0, 3).map((row) => (
                <li key={row.id}>
                  <span>
                    <time dateTime={row.plannedAt ?? row.date}>
                      {date(new Date(`${row.date}T00:00:00Z`))}
                      {row.plannedAt ? ` ${time(new Date(row.plannedAt))}` : ''}
                    </time>
                  </span>
                  <strong>
                    {row.planHref ? (
                      <a className="dashboard-week-material" href={row.planHref}>
                        {row.title}
                      </a>
                    ) : (
                      row.title
                    )}
                  </strong>
                  <span className="dashboard-viz-note">
                    {display.certification(row.certificationId)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            !milestones.planLoadFailed &&
            !aligned?.week.length && <p>{t('dashboardRecommendationNoWeek')}</p>
          )}
          <div className="dashboard-action-links">
            <a className="dashboard-secondary-action" href={localePath(locale, 'dashboard/plan')}>
              {t('learningPlanTitle')}
            </a>
            <button type="button" className="dashboard-tertiary-action" onClick={onPlanning}>
              {t('dashboardRecommendationManagePlans')}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
