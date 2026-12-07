import { type MouseEvent, useState } from 'react';
import { appliedDirectory, appliedIndexPage } from '../../applied/routes';
import { localePath } from '../../locales';
import { PageIntro } from '../../PageIntro';
import { usePreferences } from '../../preferences';
import type { DeliveryIndexAsset } from '../delivery/artifactTypes';
import { lessonPath } from '../delivery/navigation';
import type { LessonSummary } from '../state/memberTypes';
import { type CatalogStatus, LessonCatalogCard } from './LessonCatalogCard';
import './lesson-catalog.css';

type LessonCatalogProps = {
  index: DeliveryIndexAsset;
  summaries: readonly LessonSummary[];
  loading?: boolean;
  error?: string;
  summaryUnavailable?: boolean;
  pastPassUnitIds?: readonly string[];
  historyLoading?: boolean;
  historyUnavailable?: boolean;
  pendingUnitIds?: readonly string[];
  onRetry?: () => void | Promise<void>;
  onNavigate: (href: string) => void | Promise<void>;
};

export function statusOf(summary: LessonSummary | undefined): CatalogStatus {
  if (!summary) return 'notStarted';
  if (summary.passedAt) return 'passed';
  if (summary.activeFinalSessionId) return 'takingFinal';
  if (
    summary.latestScore !== null &&
    summary.requiredScore !== null &&
    summary.latestScore < summary.requiredScore
  )
    return 'review';
  return summary.completedSlides || summary.completedCheckpoints ? 'inProgress' : 'notStarted';
}

export function LessonCatalog({
  index,
  summaries,
  loading = false,
  error,
  summaryUnavailable = false,
  pastPassUnitIds = [],
  historyLoading = false,
  historyUnavailable = false,
  pendingUnitIds = [],
  onRetry,
  onNavigate,
}: LessonCatalogProps) {
  const { locale, t } = usePreferences();
  const [actionError, setActionError] = useState<{ cause: unknown }>();
  const byUnit = new Map(summaries.map((summary) => [summary.unitId, summary]));
  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    void Promise.resolve()
      .then(() => onNavigate(href))
      .catch((cause: unknown) => setActionError({ cause }));
  };
  return (
    <main id="main" className="shell fundamentals-page lesson-catalog-page">
      <PageIntro>
        <div className="intro">
          <h1>{t('fundamentalsCatalogTitle')}</h1>
          <p>{t('fundamentalsEntry')}</p>
          <p>
            <a href={localePath(locale, appliedIndexPage)}>{appliedDirectory(locale).title}</a>
          </p>
        </div>
      </PageIntro>
      {loading && <p role="status">{t('fundamentalsLoading')}</p>}
      {error && (
        <div className="notice" role="alert">
          <p>{error}</p>
          {onRetry && (
            <button type="button" onClick={() => void onRetry()}>
              {t('fundamentalsReload')}
            </button>
          )}
        </div>
      )}
      {actionError && (
        <p className="notice" role="alert">
          {t('fundamentalsActionFailed')}
        </p>
      )}
      <div className="lesson-catalog-list">
        {index.units.map((unit) => {
          const summary = byUnit.get(unit.unitId);
          const currentStatus = statusOf(summary);
          const pastPass = pastPassUnitIds.includes(unit.unitId);
          const status = currentStatus === 'notStarted' && pastPass ? 'passed' : currentStatus;
          const waitingForHistory = currentStatus === 'notStarted' && !pastPass;
          const href = lessonPath({ locale, unitId: unit.unitId, stage: 'resume' });
          return (
            <LessonCatalogCard
              key={unit.unitId}
              index={index}
              unit={unit}
              summary={summary}
              summaryUnavailable={summaryUnavailable || (waitingForHistory && historyUnavailable)}
              summaryLoading={currentStatus === 'notStarted' && (loading || historyLoading)}
              previousMaterialPass={pastPass && !summary?.passedAt}
              pending={pendingUnitIds.includes(unit.unitId)}
              status={status}
              href={href}
              action={status === 'notStarted' ? t('fundamentalsStart') : t('fundamentalsResume')}
              onClick={(event) => navigate(event, href)}
            />
          );
        })}
      </div>
    </main>
  );
}
