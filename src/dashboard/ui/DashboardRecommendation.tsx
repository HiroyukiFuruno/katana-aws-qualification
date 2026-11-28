import { dateInTimezone } from '../../milestones/dates';
import type { MilestonesModel } from '../../milestones/modelTypes';
import { usePreferences } from '../../preferences';
import { useDashboardDisplayLabels } from '../displayLabels';
import { dashboardRecentExam, dashboardRecommendation } from '../recommendation';
import type { DashboardViewProps } from '../viewTypes';
import { DashboardWeek } from './DashboardWeek';

type Props = Pick<
  DashboardViewProps,
  | 'recommendation'
  | 'lessons'
  | 'pendingLearning'
  | 'syncUnreadable'
  | 'onRefresh'
  | 'recommendationSyncing'
> & {
  milestones: MilestonesModel | null;
  timezone: string;
  onPlanning: () => void;
};

export function DashboardRecommendation({
  recommendation,
  lessons,
  pendingLearning,
  syncUnreadable,
  recommendationSyncing,
  onRefresh,
  milestones,
  timezone,
  onPlanning,
}: Props) {
  const { locale, t } = usePreferences();
  const display = useDashboardDisplayLabels(lessons.items);
  const decision = dashboardRecommendation({
    locale,
    history: recommendation,
    lessons,
    syncing: recommendationSyncing,
    pending: pendingLearning || Boolean(syncUnreadable),
  });
  const number = new Intl.NumberFormat(locale).format;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format;
  const recent =
    recommendation.status === 'ready' &&
    !pendingLearning &&
    !syncUnreadable &&
    recommendation.excludedRecords === 0
      ? recommendation.summary
      : undefined;
  const exam = recent ? dashboardRecentExam(recent) : undefined;

  function nextAction() {
    switch (decision.kind) {
      case 'loading':
        return <p role="status">{t('accountLoading')}</p>;
      case 'unavailable':
        return (
          <>
            <p role="status">{t('dashboardRecommendationUnavailable')}</p>
            <div className="dashboard-next-action-links">
              <button type="button" className="primary" onClick={onRefresh}>
                {t('progressRetry')}
              </button>
              <a className="dashboard-secondary-action" href={decision.href}>
                {t('learnFundamentals')}
              </a>
            </div>
          </>
        );
      case 'review': {
        const { followup } = decision;
        const subject = followup.title ?? display.certification(followup.certificationId ?? '');
        return (
          <>
            <p>{subject}</p>
            <a className="primary" href={followup.href}>
              {t('review')}
            </a>
          </>
        );
      }
      case 'resume':
        return (
          <>
            <p>{decision.title}</p>
            <a className="primary" href={decision.href}>
              {t('dashboardRecommendationResume')}
            </a>
          </>
        );
      case 'fundamentals':
      case 'applied':
        return (
          <a className="primary" href={decision.href}>
            {t(
              decision.kind === 'fundamentals'
                ? 'dashboardRecommendationStart'
                : 'dashboardRecommendationApplied',
            )}
          </a>
        );
    }
  }
  return (
    <div className="dashboard-recommendations">
      <section className="card dashboard-next-action" aria-labelledby="dashboard-next-action-title">
        <h2 id="dashboard-next-action-title">{t('dashboardRecommendationTitle')}</h2>
        <div className="dashboard-next-action-body">{nextAction()}</div>
        {recent && (
          <details>
            <summary>{t('dashboardRecommendationEvidence')}</summary>
            <p>
              {recent.query.range.from === null
                ? t('dashboardAllTime')
                : date(
                    new Date(
                      `${dateInTimezone(recent.query.range.from, recent.query.range.timezone)}T00:00:00Z`,
                    ),
                  )}
              {' – '}
              {date(
                new Date(
                  `${dateInTimezone(new Date(Date.parse(recent.query.range.to) - 1).toISOString(), recent.query.range.timezone)}T00:00:00Z`,
                ),
              )}
            </p>
            <p>
              {recent.total.answered > 0
                ? t('dashboardRecommendationAttempts', {
                    count: number(recent.total.answered),
                    correct: number(recent.total.correct),
                  })
                : t('dashboardRecommendationNoRecentAnswers')}
            </p>
            {decision.kind === 'review' && (
              <p>{t('dashboardRecommendationReviewCount', { questions: number(decision.count) })}</p>
            )}
            {exam && (
              <p>
                {t('dashboardRecommendationRecentExam', {
                  certification: display.certification(exam.certificationId),
                  correct: number(exam.allAnswers.correct),
                  answered: number(exam.allAnswers.answered),
                  questions: number(exam.questionCount ?? 0),
                })}
              </p>
            )}
          </details>
        )}
      </section>
      <DashboardWeek milestones={milestones} timezone={timezone} onPlanning={onPlanning} />
    </div>
  );
}
