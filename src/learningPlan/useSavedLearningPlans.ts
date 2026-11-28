import { useEffect, useMemo, useRef, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { ProgressApiError } from '../progress/api';
import { useProgress } from '../progress/ProgressProvider';
import type { PlanToSave, SavedPlan } from './savedPlanCodec';
import { createSavedPlanRepository, type SavedPlanSnapshot } from './savedPlanRepository';

type Notice = 'loading' | 'ready' | 'saving' | 'saved' | 'load-error' | 'save-error' | 'conflict';
type LoadingState = { key: object; snapshot: null; notice: 'loading' | 'load-error' };
type LoadedState = {
  key: object;
  snapshot: SavedPlanSnapshot;
  notice: Exclude<Notice, LoadingState['notice']>;
};
type State = LoadingState | LoadedState;

export function useSavedLearningPlans() {
  const { state: auth } = useAccount();
  const progress = useProgress();
  const access = progress.migrationAccess();
  const ref = useRef(access);
  ref.current = access;
  const identity = auth.status === 'ready' ? auth.account?.id : undefined;
  const ownerGeneration = access?.owner.generation;
  const store = progress.store;
  const [refresh, setRefresh] = useState(0);
  const key = useMemo(() => {
    const captured = ref.current;
    return store &&
      captured &&
      captured.owner.userId === identity &&
      captured.owner.generation === ownerGeneration
      ? {
          repository: createSavedPlanRepository(captured.client),
          isCurrent: captured.isCurrent,
          refresh,
        }
      : null;
  }, [identity, ownerGeneration, store, refresh]);
  const active = useRef(key);
  active.current = key;
  const [state, setState] = useState<State | null>(null);
  const busy = useRef<object | null>(null);

  useEffect(() => {
    if (!key) return;
    active.current = key;
    let listening = true;
    void key.repository.load().then(
      (snapshot) => {
        if (listening && key.isCurrent()) setState({ key, snapshot, notice: 'ready' });
      },
      () => {
        if (listening && key.isCurrent()) setState({ key, snapshot: null, notice: 'load-error' });
      },
    );
    return () => {
      listening = false;
      if (active.current === key) active.current = null;
    };
  }, [key]);

  const live = key && state?.key === key && key.isCurrent() ? state : null;

  async function save(plan: PlanToSave, expectedRevision: number | null): Promise<SavedPlan | null> {
    const snapshot = live?.snapshot;
    if (
      !key ||
      !snapshot ||
      active.current !== key ||
      !key.isCurrent() ||
      busy.current === key ||
      live?.notice === 'conflict'
    )
      return null;
    busy.current = key;
    setState({ key, snapshot, notice: 'saving' });
    try {
      const saved = await key.repository.save(plan, expectedRevision, snapshot.generation);
      if (active.current !== key || !key.isCurrent()) return null;
      const plans = snapshot.plans.filter(
        (existing) => existing.certificationId !== saved.certificationId,
      );
      setState({ key, snapshot: { ...snapshot, plans: [...plans, saved] }, notice: 'saved' });
      return saved;
    } catch (error) {
      if (active.current === key && key.isCurrent()) {
        const conflict =
          error instanceof ProgressApiError && (error.code === 'PT409' || error.code === 'PT412');
        setState({ key, snapshot, notice: conflict ? 'conflict' : 'save-error' });
      }
      return null;
    } finally {
      if (busy.current === key) busy.current = null;
    }
  }

  return {
    authLoading: auth.status === 'loading',
    memberId: identity,
    plans: live?.snapshot?.plans ?? [],
    notice: live?.notice ?? (progress.status === 'error' ? 'load-error' : 'loading'),
    reload: () => {
      if (progress.status === 'error') progress.retry();
      setRefresh((current) => current + 1);
    },
    save,
  };
}
