import { useRef, useState } from 'react';
import { Announcements } from '../../announcements/Announcements';
import { savedPlanAlignment } from '../../learningPlan/savedPlanAlignment';
import { localePath } from '../../locales';
import { MilestonesPanel } from '../../milestones/MilestonesPanel';
import { useMilestones } from '../../milestones/useMilestones';
import { PageIntro } from '../../PageIntro';
import { usePreferences } from '../../preferences';
import type { DashboardViewProps } from '../viewTypes';
import { DashboardDensityContext } from '../visual/DashboardDensity';
import { DashboardControls } from './DashboardControls';
import { DashboardOverview } from './DashboardOverview';
import { DashboardRecommendation } from './DashboardRecommendation';
import { DashboardSections } from './DashboardSections';
import { DashboardWeek } from './DashboardWeek';
import { dashboardDisplayFacets } from './dashboardDisplayFacets';
import {
  type DashboardDensity,
  readDashboardDensity,
  saveDashboardDensity,
} from './dashboardPresentation';
import './dashboard.css';
import './dashboard-recommendation.css';

export function DashboardView(props: DashboardViewProps) {
  const { locale, t } = usePreferences();
  const [density, setDensity] = useState(readDashboardDensity);
  const [section, setSection] = useState('activity');
  const [showUnconfiguredPlans, setShowUnconfiguredPlans] = useState(false);
  const details = useRef<HTMLHeadingElement>(null);
  const allowed = props.owner === 'member' || props.consented;
  const milestones = useMilestones(allowed ? (props.milestoneApi ?? null) : null);
  const timezone = props.preferences.filters.timezone;
  const planProgress = milestones?.tracking
    ? savedPlanAlignment(milestones.tracking, locale, new Date().toISOString(), timezone)
    : undefined;
  const completedPlanRows = new Set(
    planProgress?.activities
      .filter(({ status }) => status === 'completed')
      .map(({ certificationId, id }) => `plan:${certificationId}:${id}`),
  );
  const planning =
    milestones && completedPlanRows.size > 0
      ? {
          ...milestones,
          items: milestones.items.map((row) =>
            completedPlanRows.has(row.id) ? { ...row, completed: true } : row,
          ),
        }
      : milestones;
  const hasPlanningWidget = props.preferences.widgets.some(
    ({ kind, visible }) => kind === 'milestones' && visible,
  );
  const showPlanning = () => {
    if (hasPlanningWidget) setSection('planning');
    else setShowUnconfiguredPlans(true);
    requestAnimationFrame(() => {
      details.current?.focus();
      details.current?.scrollIntoView({ block: 'start' });
    });
  };
  const changeDensity = (next: DashboardDensity) => {
    setDensity(next);
    saveDashboardDensity(next);
  };
  const ready = [...props.data.values()].find((state) => state.status === 'ready');
  const facets = dashboardDisplayFacets(
    ready?.status === 'ready' ? ready.summary.facets : undefined,
    props.lessons.items,
  );
  return (
    <main id="main" className="shell dashboard-page">
      <PageIntro>
        <header className="dashboard-heading">
          <h1>{t('dashboardTitle')}</h1>
          <div className="dashboard-identity-row">
            <p className="dashboard-source">
              {props.owner === 'member' ? t('progressAccountSource') : t('progressGuestSource')}
            </p>
            {props.owner === 'guest' && !props.consented && (
              <a href={localePath(locale, 'login')}>{t('accountCreateCta')}</a>
            )}
          </div>
        </header>
        <Announcements />
      </PageIntro>
      {!props.consented && props.owner === 'guest' && (
        <section className="notice dashboard-consent">
          <p>{t('dashboardConsent')}</p>
          {!props.storageControl && (
            <button type="button" onClick={props.onConsent}>
              {t('progressStorageAllow')}
            </button>
          )}
          <div className="dashboard-action-links">
            <a className="primary" href={localePath(locale, 'study/fundamentals')}>
              {t('dashboardRecommendationStart')}
            </a>
            <a className="dashboard-secondary-action" href={localePath(locale, 'dashboard/plan')}>
              {t('learningPlanTitle')}
            </a>
          </div>
        </section>
      )}
      {allowed && (
        <div className="dashboard-recommendations">
          <DashboardRecommendation {...props} planProgress={planProgress} />
          <DashboardOverview recommendation={props.recommendation} lessons={props.lessons} />
          <DashboardWeek
            milestones={milestones}
            timezone={timezone}
            aligned={planProgress}
            onPlanning={showPlanning}
          />
        </div>
      )}
      <div className="dashboard-toolbar">
        {props.storageControl}
        {allowed && (
          <DashboardControls {...props} facets={facets} density={density} onDensity={changeDensity} />
        )}
      </div>
      {allowed && props.pendingLearning && (
        <p className="notice" role="status">
          {t('dashboardPending')}{' '}
          <a href={localePath(locale, 'study/fundamentals')}>{t('dashboardPendingReview')}</a>
        </p>
      )}
      {allowed && props.syncUnreadable && (
        <p className="notice" role="alert">
          {t('dashboardPendingReadFailed')}
        </p>
      )}
      {allowed && props.dirty && (
        <p className="notice" role="status">
          {t('dashboardUnsaved')}
        </p>
      )}
      {allowed && (
        <section className="dashboard-detail-section" aria-labelledby="dashboard-details-title">
          <h2 id="dashboard-details-title" ref={details} tabIndex={-1}>
            {t('dashboardRecommendationDetails')}
          </h2>
          {showUnconfiguredPlans && !hasPlanningWidget && (
            <MilestonesPanel
              model={planning}
              timezone={props.preferences.filters.timezone}
              certificationIds={null}
              chart="table"
              id="dashboard-plan-management"
            />
          )}
          <DashboardDensityContext.Provider value={density}>
            <DashboardSections
              {...props}
              density={density}
              milestones={planning}
              requestedSection={section}
              onSection={setSection}
            />
          </DashboardDensityContext.Provider>
        </section>
      )}
      {props.owner === 'guest' && props.consented && (
        <aside className="card dashboard-account-pitch">
          <div>
            <p className="eyebrow">{t('accountBenefitsEyebrow')}</p>
            <h2>{t('accountBenefitsTitle')}</h2>
            <p>{t('accountBenefitSync')}</p>
          </div>
          <a className="primary" href={localePath(locale, 'login')}>
            {t('accountCreateCta')}
          </a>
        </aside>
      )}
    </main>
  );
}
