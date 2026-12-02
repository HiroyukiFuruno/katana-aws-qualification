import type { savedPlanAlignment } from '../../learningPlan/savedPlanAlignment';
import { usePreferences } from '../../preferences';
import { useDashboardDisplayLabels } from '../displayLabels';

const statusCopy = {
  completed: 'dashboardPlanCompleted',
  overdue: 'dashboardPlanOverdue',
  upcoming: 'dashboardPlanUpcoming',
  'outside-records': 'dashboardPlanOutsideRecords',
} as const;

type Week = Pick<
  ReturnType<typeof savedPlanAlignment>,
  'week' | 'trackedStudy' | 'completedStudy' | 'outsideRecords'
>;

export function DashboardPlanWeekRows({ week, trackedStudy, completedStudy, outsideRecords }: Week) {
  const { locale, t } = usePreferences();
  const display = useDashboardDisplayLabels();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const number = new Intl.NumberFormat(locale).format;
  if (!week.length) return null;
  return (
    <>
      {trackedStudy > 0 && (
        <p>
          {t('dashboardPlanWeekCompletion', {
            completed: number(completedStudy),
            total: number(trackedStudy),
          })}
        </p>
      )}
      {outsideRecords > 0 && (
        <p className="dashboard-viz-note">
          {t('dashboardPlanWeekOutside', { count: number(outsideRecords) })}
        </p>
      )}
      <ul>
        {week.slice(0, 3).map(({ certificationId, id, date: day, title, href, status }) => (
          <li key={`${certificationId}/${id}`}>
            <div className="dashboard-plan-date">
              <time dateTime={day}>{date.format(new Date(`${day}T00:00:00Z`))}</time>
              <span className={`dashboard-plan-status dashboard-plan-status-${status}`}>
                {t(statusCopy[status])}
              </span>
            </div>
            <strong>
              {href ? (
                <a className="dashboard-week-material" href={href}>
                  {title}
                </a>
              ) : (
                title
              )}
            </strong>
            <span className="dashboard-viz-note">{display.certification(certificationId)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
