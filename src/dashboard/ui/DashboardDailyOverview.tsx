import { usePreferences } from '../../preferences';
import type { DashboardDailyStats } from '../statTypes';

export function DashboardDailyOverview({
  days,
  first,
  last,
  total,
}: {
  days: DashboardDailyStats[];
  first: Date;
  last: Date;
  total: number;
}) {
  const { locale, t } = usePreferences();
  const number = new Intl.NumberFormat(locale).format;
  const shortDate = new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const max = Math.max(1, ...days.map((day) => day.answered));
  return (
    <section className="dashboard-overview-chart" aria-labelledby="dashboard-overview-daily">
      <h3 id="dashboard-overview-daily">{t('dashboardOverviewDaily')}</h3>
      <p className="dashboard-overview-total">
        {t('dashboardOverviewAnswers', { count: number(total) })}
      </p>
      <div className="dashboard-overview-plot" aria-hidden="true">
        <div className="dashboard-overview-scale">
          <span>{number(max)}</span>
          <span>{number(0)}</span>
        </div>
        <div className="dashboard-overview-columns">
          {days.map(({ date: day, answered }) => (
            <span key={day}>
              <span style={{ blockSize: `${(answered / max) * 100}%` }} />
            </span>
          ))}
        </div>
        <div className="dashboard-overview-axis">
          <span>{shortDate.format(first)}</span>
          <span>{shortDate.format(last)}</span>
        </div>
      </div>
      <details className="dashboard-overview-daily-values">
        <summary>{t('dashboardOverviewDailyValues')}</summary>
        <dl>
          {days.map(({ date: day, answered }) => (
            <div key={day}>
              <dt>{shortDate.format(new Date(`${day}T00:00:00Z`))}</dt>
              <dd>{number(answered)}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
