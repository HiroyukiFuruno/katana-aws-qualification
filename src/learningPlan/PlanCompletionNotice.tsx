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
  const { store, status } = useProgress();
  const { state: auth } = useAccount();
  const [save, setSave] = useState<Save | null>(null);
  const prepared = useRef<{ store: ProgressStore; run: Save['run'] | undefined } | null>(null);
  const current = save?.store === store ? save : null;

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
    waiting:
      status === 'loading' &&
      (auth.status === 'loading' || (auth.status === 'ready' && Boolean(auth.account))) &&
      planCompletions(kind, id, certification).length > 0,
    scopeUnavailable: current?.status === 'scope-unavailable',
    retry: current?.status === 'retryable' ? () => void runSave(current.store, current.run) : undefined,
  };
}

export function PlanCompletionNotice({
  retry,
  scopeUnavailable = false,
  restartHref,
}: {
  retry?: () => void;
  scopeUnavailable?: boolean;
  restartHref?: string;
}) {
  const { t } = usePreferences();
  if (!retry && !scopeUnavailable) return null;
  return (
    <div className="notice layout-stack">
      <p role="alert">{t('dashboardPlanCompletionSaveError')}</p>
      {retry && (
        <button type="button" onClick={retry}>
          {t('progressRetry')}
        </button>
      )}
      {scopeUnavailable && restartHref && <a href={restartHref}>{t('lessonCheckpointRetry')}</a>}
    </div>
  );
}
