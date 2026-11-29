import { useEffect, useMemo, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { usePreferences } from '../preferences';
import { useProgress } from '../progress/ProgressProvider';
import { PlanCompletionScopeUnavailable } from '../progress/planCompletion';
import type { ProgressStore } from '../progress/storeTypes';
import { type PlanCompletion, planCompletions } from './planCompletionSources';

type Save = {
  store: ProgressStore;
  run: () => Promise<void>;
  status: 'saving' | 'retryable' | 'scope-unavailable';
};

export function usePlanCompletion(kind: PlanCompletion['kind'], id: string, certification?: string) {
  const { store, status, retry: retryProgress } = useProgress();
  const { state: auth } = useAccount();
  const [save, setSave] = useState<Save | null>(null);
  const [attempt, setAttempt] = useState(0);
  const completions = useMemo(() => planCompletions(kind, id, certification), [kind, id, certification]);
  const key = useMemo(
    () => (store && status === 'ready' ? { store, completions, attempt } : null),
    [store, status, completions, attempt],
  );
  const [prepared, setPrepared] = useState<{
    key: NonNullable<typeof key>;
    status: 'ready' | 'load-error';
    run?: Save['run'];
  } | null>(null);
  const scope = prepared?.key === key ? prepared : null;
  const current = save?.store === store ? save : null;
  const member = auth.status === 'loading' || (auth.status === 'ready' && Boolean(auth.account));
  const waiting = member && completions.length > 0 && scope?.status !== 'ready';

  useEffect(() => {
    if (!key) return;
    let active = true;
    void key.store.preparePlanCompletion(key.completions).then(
      (run) => {
        if (active) setPrepared({ key, status: 'ready', run });
      },
      () => {
        if (active) setPrepared({ key, status: 'load-error' });
      },
    );
    return () => {
      active = false;
    };
  }, [key]);

  const retryScope = () => setAttempt((previous) => previous + 1);

  async function runSave(owner: ProgressStore, run: Save['run']) {
    setSave({ store: owner, run, status: 'saving' });
    try {
      await run();
      setSave((current) => (current?.run === run ? null : current));
    } catch (error) {
      const status = error instanceof PlanCompletionScopeUnavailable ? 'scope-unavailable' : 'retryable';
      setSave((current) => (current?.run === run ? { ...current, status } : current));
    }
  }

  return {
    report() {
      if (store && scope?.run && !current) void runSave(store, scope.run);
    },
    refreshScope() {
      setSave(null);
      retryScope();
    },
    saving: current?.status === 'saving',
    waiting,
    retryLoad:
      waiting && status === 'error'
        ? retryProgress
        : scope?.status === 'load-error'
          ? retryScope
          : undefined,
    scopeUnavailable: current?.status === 'scope-unavailable',
    retry: current?.status === 'retryable' ? () => void runSave(current.store, current.run) : undefined,
  };
}

export function PlanCompletionNotice({
  retry,
  retryLoad,
  scopeUnavailable = false,
  restartHref,
}: {
  retry?: () => void;
  retryLoad?: () => void;
  scopeUnavailable?: boolean;
  restartHref?: string;
}) {
  const { t } = usePreferences();
  if (!retry && !retryLoad && !scopeUnavailable) return null;
  const retryAction = retryLoad ?? retry;
  return (
    <div className="notice layout-stack">
      <p role="alert">{t(retryLoad ? 'progressCloudLoadFailed' : 'dashboardPlanCompletionSaveError')}</p>
      {retryAction && (
        <button type="button" onClick={retryAction}>
          {t('progressRetry')}
        </button>
      )}
      {scopeUnavailable && restartHref && <a href={restartHref}>{t('lessonCheckpointRetry')}</a>}
    </div>
  );
}
