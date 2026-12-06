import { useEffect, useState } from 'react';
import { usePreferences } from '../../preferences';
import type { DeliveryUnitAsset } from '../delivery/artifactTypes';
import type { LessonRoute } from '../delivery/navigation';
import { reachableLessonHref, resumeLessonHref, routedLessonStep } from '../delivery/planNavigation';
import { contentVersionForUnit } from '../delivery/routePages';
import { navigateLesson } from '../delivery/useLessonLocation';
import type { LessonServices } from '../state/services';
import type { LessonSnapshot } from '../state/types';
import { LessonResultControl } from './LessonResultControl';
import { LessonStepScreen } from './LessonStepScreen';
import { useCompatibleSelections } from './useCompatibleSelections';

type Props = {
  services: LessonServices;
  asset: DeliveryUnitAsset;
  snapshot: LessonSnapshot;
  route: LessonRoute;
  update: (snapshot: LessonSnapshot) => void;
};

function viewFor(route: LessonRoute, asset: DeliveryUnitAsset, snapshot: LessonSnapshot) {
  try {
    return {
      redirect: reachableLessonHref(route, asset, snapshot),
      step: routedLessonStep(route, asset),
    };
  } catch (error) {
    return { error };
  }
}

export function LessonLoaded({ services, asset, snapshot, route, update }: Props) {
  const { t } = usePreferences();
  const navigationRoute = (() => {
    if (route.contentVersion && route.contentVersion === asset.contentVersion) return route;
    if (route.contentVersion) return { ...route, contentVersion: undefined };
    try {
      if (contentVersionForUnit(route.unitId) === asset.contentVersion) return route;
    } catch {
      // An omitted current unit is expected for retained historical records.
    }
    return { ...route, contentVersion: asset.contentVersion };
  })();
  const [reloadVersion, setReloadVersion] = useState(0);
  const compatibleSelections = useCompatibleSelections(services, asset);
  const view = viewFor(navigationRoute, asset, snapshot);
  useEffect(() => {
    if (view.redirect) navigateLesson(view.redirect, true);
  }, [view.redirect]);
  const path = location.pathname + location.search;
  const confirm = (result: LessonSnapshot, href?: string) => {
    update(result);
    if (href && location.pathname + location.search === path) navigateLesson(href);
  };
  const reloadSaved = async () => {
    const refreshed = await services.loadSaved(asset, {
      allowHistoricalDraft: Boolean(navigationRoute.contentVersion),
    });
    update(refreshed);
    if (location.pathname + location.search !== path) return;
    setReloadVersion((version) => version + 1);
    if (refreshed.progress.activeFinalSessionId !== snapshot.progress.activeFinalSessionId) {
      navigateLesson(
        resumeLessonHref(navigationRoute.locale, asset, refreshed, navigationRoute.contentVersion),
        true,
      );
    }
  };
  if (view.error)
    return (
      <main id="main" className="shell">
        <p role="alert">{t('fundamentalsLoadError')}</p>
      </main>
    );
  if (view.redirect)
    return (
      <main id="main" className="shell">
        <p role="status">{t('fundamentalsLoading')}</p>
      </main>
    );
  if (route.stage === 'result') {
    return (
      <LessonResultControl
        asset={asset}
        snapshot={snapshot}
        services={services}
        confirm={confirm}
        reloadSaved={reloadSaved}
        contentVersion={navigationRoute.contentVersion}
      />
    );
  }
  if (!view.step) return null;
  return (
    <LessonStepScreen
      key={`${view.step.id}:${snapshot.progress.activeFinalSessionId ?? ''}:${reloadVersion}`}
      asset={asset}
      snapshot={snapshot}
      services={services}
      step={view.step}
      route={navigationRoute}
      confirm={confirm}
      reloadSaved={reloadSaved}
      commit={update}
      compatibleSelections={compatibleSelections.failed ? false : compatibleSelections.selections}
    />
  );
}
