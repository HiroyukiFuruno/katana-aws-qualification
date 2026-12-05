import { useEffect, useState } from 'react';
import { type Locale, localePath } from '../../locales';
import { usePreferences } from '../../preferences';
import { TermsEntry } from '../../terms/TermsEntry';
import { isLegacyLessonVersion } from '../delivery/legacyRecordAsset';
import { lessonPath, lessonRouteAt } from '../delivery/navigation';
import { stepHref } from '../delivery/planNavigation';
import { contentVersionForUnit, isRetiredLessonPath } from '../delivery/routePages';
import { navigateLesson, useLessonLocation } from '../delivery/useLessonLocation';
import { useLessonServices } from '../state/useLessonServices';
import { LessonCatalogPage } from './LessonCatalogPage';
import { LessonUnit } from './LessonUnit';

export function LessonExperience() {
  const url = useLessonLocation();
  const { locale } = usePreferences();
  const fundamentalsPath = localePath(locale, 'study/fundamentals');
  const legacyUnit =
    (url.pathname === fundamentalsPath || url.pathname === fundamentalsPath.slice(0, -1)) &&
    url.searchParams.getAll('unit').length === 1 &&
    url.searchParams.getAll('review').length <= 1 &&
    [...url.searchParams.keys()].every((key) => key === 'unit' || key === 'review')
      ? url.searchParams.get('unit')
      : null;
  if (legacyUnit)
    return (
      <TermsEntry locale={locale}>
        <GatedLessonRedirect
          locale={locale}
          unitId={legacyUnit}
          mode="legacy"
          review={url.searchParams.get('review') === '1'}
        />
      </TermsEntry>
    );
  const compatibility = compatibilityFor(url);
  if (compatibility) {
    return (
      <TermsEntry locale={locale}>
        <GatedLessonRedirect {...compatibility} locale={locale} />
      </TermsEntry>
    );
  }
  return <LessonExperienceContent />;
}

function compatibilityFor(url: URL) {
  const route = lessonRouteAt(url.pathname, url.search);
  const historical = Boolean(
    route?.contentVersion && isLegacyLessonVersion(route.unitId, route.contentVersion),
  );
  let unknown: string | undefined;
  if (route?.contentVersion && !historical)
    try {
      if (contentVersionForUnit(route.unitId) !== route.contentVersion) unknown = route.unitId;
    } catch {}
  const retired = !historical && isRetiredLessonPath(url.pathname) ? route?.unitId : undefined;
  return retired
    ? { mode: 'retired' as const, unitId: retired }
    : unknown
      ? { mode: 'unknown' as const, unitId: unknown }
      : null;
}

type GatedLessonRedirectProps = {
  locale: Locale;
  unitId: string;
  mode: 'legacy' | 'retired' | 'unknown';
  review?: boolean;
};
function GatedLessonRedirect({ locale, unitId, mode, review = false }: GatedLessonRedirectProps) {
  const { t } = usePreferences();
  const { services, status } = useLessonServices();
  const [error, setError] = useState<unknown>();
  useEffect(() => {
    let current = true;
    if (mode === 'unknown') return navigateLesson(lessonPath({ locale, unitId, stage: 'resume' }), true);
    if (!services || status !== 'ready') return;
    const load =
      mode === 'legacy'
        ? services.assets.unit(unitId, undefined, locale).then((asset) => {
            const first = asset.steps[0];
            if (!first) throw new Error('A lesson reading slide is missing.');
            return review
              ? stepHref(locale, first, asset)
              : lessonPath({ locale, unitId, stage: 'resume' });
          })
        : services.assets.index().then((index) => {
            const currentUnit = index.units.find((unit) => unit.unitId === unitId);
            if (currentUnit?.state !== 'published')
              throw new Error('The lesson is no longer published.');
            return lessonPath({ locale, unitId, stage: 'resume' });
          });
    void load
      .then((asset) => current && navigateLesson(asset, true))
      .catch((cause: unknown) => {
        if (current) setError(cause);
      });
    return () => {
      current = false;
    };
  }, [services, status, unitId, mode, review, locale]);
  if (error || status === 'error') return <p role="alert">{t('fundamentalsLoadError')}</p>;
  return <p role="status">{t('fundamentalsLoading')}</p>;
}

function LessonExperienceContent() {
  const url = useLessonLocation();
  const { locale, t } = usePreferences();
  const { services, status, cleanupError, retry, migrationAccess } = useLessonServices();
  const route = lessonRouteAt(url.pathname, url.search);
  if (cleanupError || status === 'error') {
    return (
      <main id="main" className="shell">
        <p role="alert">{t('fundamentalsLoadError')}</p>
        <div className="lesson-recovery-actions">
          <button type="button" onClick={retry}>
            {t('fundamentalsReload')}
          </button>
          <a href={localePath(locale, 'study/fundamentals')}>{t('fundamentalsBackToCatalog')}</a>
        </div>
      </main>
    );
  }
  if (!services || status !== 'ready') {
    return (
      <main id="main" className="shell">
        <p role="status">{t('fundamentalsLoading')}</p>
      </main>
    );
  }
  if (!route && (url.pathname !== localePath(locale, 'study/fundamentals') || url.search))
    return (
      <main id="main" className="shell">
        <p role="alert">{t('fundamentalsLoadError')}</p>
        <a href={localePath(locale, 'study/fundamentals')}>{t('fundamentalsBackToCatalog')}</a>
      </main>
    );
  if (!route) return <LessonCatalogPage services={services} migrationAccess={migrationAccess} />;
  return (
    <TermsEntry locale={route.locale}>
      <LessonUnit
        key={`${route.unitId}:${route.contentVersion ?? 'current'}`}
        services={services}
        route={route}
      />
    </TermsEntry>
  );
}
