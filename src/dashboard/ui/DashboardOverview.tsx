import type { ReactNode } from 'react';
import { usePreferences } from '../../preferences';
import { useDashboardDisplayLabels } from '../displayLabels';
import type { DashboardSummary } from '../summaryTypes';
import type { DashboardViewProps } from '../viewTypes';
import { dashboardCalendarDays } from '../visual/daily';
import { DashboardDailyOverview } from './DashboardDailyOverview';
import './dashboard-overview.css';

const visibleRows = 4;

type BreakdownRow = {
  id: string;
  label: ReactNode;
  value: string;
  annotation?: string;
  share: number;
};

function BreakdownChart({ rows }: { rows: BreakdownRow[] }) {
  return (
    <ul className="dashboard-overview-bars">
      {rows.map(({ id, label, value, annotation, share }) => (
        <li key={id}>
          <div className="dashboard-overview-bar-label">
            <span>{label}</span>
            <span className="dashboard-overview-bar-value">
              <strong>{value}</strong>
              {annotation && <small>{annotation}</small>}
            </span>
          </div>
          <div className="dashboard-overview-track" aria-hidden="true">
            <span style={{ inlineSize: `${share}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function aggregateCategories(summary: DashboardSummary) {
  const categories = new Map<
    string,
    { id: string; certificationId: string; category: string; answered: number; correct: number }
  >();
  for (const row of summary.groups.categories) {
    if (row.answered === 0) continue;
    const id = JSON.stringify([row.certificationId, row.category]);
    const entry = categories.get(id) ?? {
      id,
      certificationId: row.certificationId,
      category: row.category,
      answered: 0,
      correct: 0,
    };
    entry.answered += row.answered;
    entry.correct += row.correct;
    categories.set(id, entry);
  }
  return [...categories.values()].sort((a, b) => b.answered - a.answered);
}

function OverviewCharts({
  summary,
  lessons,
}: {
  summary: DashboardSummary;
  lessons: DashboardViewProps['lessons'];
}) {
  const { locale, t } = usePreferences();
  const display = useDashboardDisplayLabels(lessons.items);
  const number = new Intl.NumberFormat(locale).format;
  const percentage = new Intl.NumberFormat(locale, {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const days = dashboardCalendarDays(summary.daily, summary.query);
  const first = new Date(`${days[0]?.date}T00:00:00Z`);
  const last = new Date(`${days.at(-1)?.date}T00:00:00Z`);
  const certificationRows = summary.groups.certifications
    .filter((row) => row.answered > 0)
    .sort((a, b) => b.answered - a.answered);
  const categories = aggregateCategories(summary);
  return (
    <>
      <p className="dashboard-overview-period">{date.formatRange(first, last)}</p>
      <div className="dashboard-overview-grid">
        <DashboardDailyOverview days={days} first={first} last={last} total={summary.total.answered} />
        <section className="dashboard-overview-chart" aria-labelledby="dashboard-overview-certs">
          <h3 id="dashboard-overview-certs">{t('dashboardOverviewCertifications')}</h3>
          {certificationRows.length > visibleRows && (
            <p className="dashboard-overview-note">
              {t('dashboardOverviewTop', { count: number(visibleRows) })}
            </p>
          )}
          <BreakdownChart
            rows={certificationRows.slice(0, visibleRows).map((row) => ({
              id: row.key,
              label: display.certification(row.key),
              value: number(row.answered),
              share: (row.answered / summary.total.answered) * 100,
            }))}
          />
        </section>
        <section className="dashboard-overview-chart" aria-labelledby="dashboard-overview-accuracy">
          <h3 id="dashboard-overview-accuracy">{t('dashboardOverviewAccuracy')}</h3>
          {categories.length > visibleRows && (
            <p className="dashboard-overview-note">
              {t('dashboardOverviewTop', { count: number(visibleRows) })}
            </p>
          )}
          <BreakdownChart
            rows={categories.slice(0, visibleRows).map((row) => ({
              id: row.id,
              label: (
                <>
                  {display.category(row.category)}
                  <small>{display.certification(row.certificationId)}</small>
                </>
              ),
              value: percentage(row.correct / row.answered),
              annotation: t('dashboardOverviewSample', {
                correct: number(row.correct),
                answered: number(row.answered),
              }),
              share: (row.correct / row.answered) * 100,
            }))}
          />
        </section>
      </div>
    </>
  );
}

export function DashboardOverview({
  recommendation,
  lessons,
}: Pick<DashboardViewProps, 'recommendation' | 'lessons'>) {
  const { t } = usePreferences();
  return (
    <section className="dashboard-overview" aria-labelledby="dashboard-overview-title">
      <h2 id="dashboard-overview-title">{t('dashboardOverviewTitle')}</h2>
      {recommendation.status === 'loading' && <p role="status">{t('dashboardLoading')}</p>}
      {recommendation.status === 'error' && (
        <div className="dashboard-overview-error">
          <p role="status">{t('dashboardError')}</p>
          <button type="button" onClick={recommendation.retry}>
            {t('progressRetry')}
          </button>
        </div>
      )}
      {recommendation.status === 'ready' && (
        <>
          {recommendation.excludedRecords > 0 && (
            <p className="dashboard-overview-note">{t('dashboardOverviewPartial')}</p>
          )}
          {recommendation.summary.total.answered > 0 ? (
            <OverviewCharts summary={recommendation.summary} lessons={lessons} />
          ) : (
            <p className="dashboard-overview-note">{t('dashboardOverviewEmpty')}</p>
          )}
        </>
      )}
    </section>
  );
}
