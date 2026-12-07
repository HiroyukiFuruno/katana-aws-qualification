import { useEffect, useRef, useState } from 'react';
import type { Locale } from '../../locales';
import type { DeliveryUnitAsset } from '../delivery/artifactTypes';
import { guestLessonPrefix } from './guestStorage';
import { type Loaded, replaceLoadedAsset } from './lessonAssetState';
import type { LessonServices } from './services';
import type { LessonSnapshot } from './types';

export { replaceLoadedAsset } from './lessonAssetState';

export function useLessonUnit(
  services: LessonServices | null,
  unitId: string,
  locale: Locale,
  contentVersion?: string,
) {
  const [loaded, setLoaded] = useState<Loaded>();
  const [asset, setAsset] = useState<DeliveryUnitAsset>();
  const [error, setError] = useState<unknown>();
  const [version, setVersion] = useState(0);
  const [assetRequest, setAssetRequest] = useState(0);
  const latest = useRef<Loaded | undefined>(undefined);
  const latestAssetRequest = useRef(assetRequest);
  latest.current = loaded;
  latestAssetRequest.current = assetRequest;
  useEffect(() => {
    const guest = services?.guest;
    if (!guest) return;
    const refresh = () => setVersion((version) => version + 1);
    const unsubscribe = guest.subscribe(refresh);
    const changed = (event: StorageEvent) => {
      if (event.key === null) guest.clearMemory();
      else if (event.key.startsWith(`${guestLessonPrefix}${unitId}.`) && event.newValue === null)
        guest.clearMemory(event.key);
    };
    window.addEventListener('storage', changed);
    return () => {
      unsubscribe();
      window.removeEventListener('storage', changed);
    };
  }, [services, unitId]);
  useEffect(() => {
    let current = true;
    const request = assetRequest;
    const retained = latest.current;
    const keepSnapshot =
      retained?.services === services &&
      retained.asset.unit.id === unitId &&
      retained.version === version &&
      (contentVersion === undefined || retained.asset.contentVersion === contentVersion);
    setError(undefined);
    if (!keepSnapshot) {
      setLoaded(undefined);
      setAsset(undefined);
    }
    if (services) {
      void (async () => {
        try {
          const draft = services.guest === null ? await services.resolveDraft(unitId) : undefined;
          const requestedVersion = contentVersion ?? draft?.candidates[0]?.contentVersion;
          let asset: DeliveryUnitAsset;
          try {
            asset = await services.assets.unit(unitId, requestedVersion, locale);
          } catch (cause) {
            const unavailableHistoricalAsset =
              cause instanceof Error &&
              (cause.message === 'Historical lesson plan is unavailable.' ||
                cause.message === 'Historical full delivery is unavailable.');
            const unknownRequestedVersion =
              contentVersion !== undefined &&
              draft?.status === 'none' &&
              cause instanceof Error &&
              cause.message === 'Historical lesson plan is unavailable.';
            const matchingDraft =
              draft?.status === 'ready' && draft.candidates[0]?.contentVersion === requestedVersion;
            if (
              services.guest !== null ||
              requestedVersion === undefined ||
              (!unknownRequestedVersion && !matchingDraft) ||
              !unavailableHistoricalAsset
            )
              throw cause;
            asset = await services.assets.unit(unitId, undefined, locale);
          }
          if (!current || latestAssetRequest.current !== request) return;
          setAsset(asset);
          if (
            keepSnapshot &&
            retained?.asset.unit.id === asset.unit.id &&
            retained.asset.contentVersion === asset.contentVersion
          ) {
            setLoaded((current) =>
              replaceLoadedAsset(current, asset, { services, unitId, version, contentVersion }),
            );
            return;
          }
          const snapshot = await services.load(asset, {
            allowHistoricalDraft:
              contentVersion !== undefined && asset.contentVersion === contentVersion,
          });
          if (current && latestAssetRequest.current === request)
            setLoaded({ asset, snapshot, services, version });
        } catch (cause: unknown) {
          if (current && latestAssetRequest.current === request) setError(cause);
        }
      })();
    }
    return () => {
      current = false;
    };
  }, [services, unitId, locale, version, contentVersion, assetRequest]);
  return {
    loaded:
      loaded?.services === services && loaded.asset.unit.id === unitId && loaded.version === version
        ? loaded
        : undefined,
    error,
    asset: asset?.unit.id === unitId ? asset : undefined,
    reload: () => setVersion((current) => current + 1),
    retry: () => setAssetRequest((current) => current + 1),
    update: (snapshot: LessonSnapshot) =>
      setLoaded((current) =>
        current?.services === services &&
        current.version === version &&
        current.asset.unit.id === unitId &&
        snapshot.unitId === unitId &&
        snapshot.contentVersion === current.asset.contentVersion
          ? { ...current, snapshot }
          : current,
      ),
  };
}
