import { useEffect, useRef, useState } from 'react';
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
  const prepared = useRef<{ store: ProgressStore; run: Save['run'] | undefined } | null>(null);
  const current = save?.store === store ? save : null;
  const waiting =
    status !== 'ready' &&
    (auth.status === 'loading' || (auth.status === 'ready' && Boolean(auth.account))) &&
    planCompletions(kind, id, certification).length > 0;

  useEffect(() => {
    prepared.current =
      store && status === 'ready'
        ? { store, run: store.preparePlanCompletion(planCompletions(kind, id, certification)) }
        : null;
  }, [store, status, kind, id, certification]);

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
      if (!store || current) return;
      const command =
        prepared.current?.store === store
          ? prepared.current.run
          : store.preparePlanCompletion(planCompletions(kind, id, certification));
      if (command) void runSave(store, command);
    },
    refreshScope() {
      setSave(null);
      prepared.current = store
        ? { store, run: store.preparePlanCompletion(planCompletions(kind, id, certification)) }
        : null;
    },
    saving: current?.status === 'saving',
    waiting,
    retryLoad: waiting && status === 'error' ? retryProgress : undefined,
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
