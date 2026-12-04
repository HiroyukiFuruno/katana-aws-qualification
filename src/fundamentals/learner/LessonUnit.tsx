import { useState } from 'react';
import { localePath } from '../../locales';
import { usePreferences } from '../../preferences';
import type { LessonRoute } from '../delivery/navigation';
import { GuestLessonConflictError, MemberDraftConflictError } from '../state/conflicts';
import type { LessonServices } from '../state/services';
import { useLessonUnit } from '../state/useLessonUnit';
import { LessonLoaded } from './LessonLoaded';

export function LessonUnit({ services, route }: { services: LessonServices; route: LessonRoute }) {
  const { locale, t } = usePreferences();
  const unit = useLessonUnit(services, route.unitId, locale, route.contentVersion);
  const [actionError, setActionError] = useState<unknown>();
  const [busy, setBusy] = useState(false);
  async function resolve(choice: 'pending' | 'stored') {
    if (!unit.asset || !services.guest || busy) return;
    setBusy(true);
    setActionError(undefined);
    try {
      await services.guest.resolve(unit.asset, choice);
      unit.reload();
    } catch (cause) {
      setActionError(cause);
    } finally {
      setBusy(false);
    }
  }
  async function saved() {
    if (!unit.asset || busy) return;
    setBusy(true);
    try {
      await services.loadSaved(unit.asset);
      unit.reload();
    } catch (cause) {
      setActionError(cause);
    } finally {
      setBusy(false);
    }
  }
  if (unit.loaded) {
    return (
      <>
        {unit.error ? (
          <div className="shell">
            <p role="alert">{t('fundamentalsLoadError')}</p>
            <button type="button" onClick={unit.retry}>
              {t('fundamentalsReload')}
            </button>
          </div>
        ) : null}
        <LessonLoaded key="lesson-loaded" {...unit.loaded} route={route} update={unit.update} />
      </>
    );
  }
  const error = unit.error || actionError;
  const conflict = unit.error instanceof GuestLessonConflictError;
  const draftConflict = unit.error instanceof MemberDraftConflictError;
  const stale =
    unit.error && typeof unit.error === 'object' && 'code' in unit.error && unit.error.code === 'PT412';
  return (
    <main id="main" className="shell" aria-busy={busy || !error}>
      <p role={error ? 'alert' : 'status'}>
        {t(
          conflict
            ? 'progressStorageConflictDescription'
            : draftConflict
              ? 'fundamentalsDraftConflict'
              : error
                ? 'fundamentalsLoadError'
                : 'fundamentalsLoading',
        )}
      </p>
      {conflict && <p>{t('progressStorageConflictChoiceDescription')}</p>}
      {draftConflict && <p>{t('fundamentalsDraftConflictAction')}</p>}
      <div className="lesson-recovery-actions">
        {conflict ? (
          <>
            <button type="button" disabled={busy} onClick={() => void resolve('stored')}>
              {t('progressStorageConflictUseStored')}
            </button>
            <button type="button" disabled={busy} onClick={() => void resolve('pending')}>
              {t('progressStorageConflictUseCurrent')}
            </button>
          </>
        ) : stale ? (
          <button type="button" disabled={busy} onClick={() => void saved()}>
            {t('examReloadSaved')}
          </button>
        ) : error ? (
          <button type="button" onClick={unit.retry}>
            {t('fundamentalsReload')}
          </button>
        ) : null}
        <a href={localePath(locale, 'study/fundamentals')}>{t('lessonExit')}</a>
      </div>
    </main>
  );
}
