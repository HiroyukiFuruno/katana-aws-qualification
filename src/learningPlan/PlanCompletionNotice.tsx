import { useState } from 'react';
import { usePreferences } from '../preferences';
import { useProgress } from '../progress/ProgressProvider';
import type { ProgressStore } from '../progress/storeTypes';
import { type PlanCompletion, planCompletions } from './planCompletionSources';

type Save = { store: ProgressStore; run: () => Promise<void>; saving: boolean };

export function usePlanCompletion(kind: PlanCompletion['kind'], id: string, certification?: string) {
  const { store } = useProgress();
  const [save, setSave] = useState<Save | null>(null);
  const current = save?.store === store ? save : null;

  async function runSave(owner: ProgressStore, run: Save['run']) {
    setSave({ store: owner, run, saving: true });
    try {
      await run();
      setSave((current) => (current?.run === run ? null : current));
    } catch {
      setSave((current) => (current?.run === run ? { ...current, saving: false } : current));
    }
  }

  return {
    report() {
      if (!store || current) return;
      const command = store.preparePlanCompletion(planCompletions(kind, id, certification));
      if (command) void runSave(store, command);
    },
    saving: current?.saving === true,
    retry: current && !current.saving ? () => void runSave(current.store, current.run) : undefined,
  };
}

export function PlanCompletionNotice({ retry }: { retry?: () => void }) {
  const { t } = usePreferences();
  if (!retry) return null;
  return (
    <div className="notice layout-stack">
      <p role="alert">{t('dashboardPlanCompletionSaveError')}</p>
      <button type="button" onClick={retry}>
        {t('progressRetry')}
      </button>
    </div>
  );
}
