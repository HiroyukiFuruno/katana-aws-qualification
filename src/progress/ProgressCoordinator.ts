import type { AuthStore } from '../auth/AuthStore';
import { setActiveProgressStore } from '../history';
import { isCurrentProgressStore, progressStoreSnapshot } from './coordinatorHelpers';
import { createCoordinatorStore } from './coordinatorStore';
import type { ProgressConfiguration, ProgressCoordinatorSnapshot } from './coordinatorTypes';
import type { BrowserStorage } from './guest';
import type { ProgressStore } from './storeTypes';
import { matchesAuthOwner, type ProgressOwner, progressOwnerFor, sameProgressOwner } from './types';

export type { ProgressCoordinatorSnapshot } from './coordinatorTypes';
export class ProgressCoordinator {
  private active = false;
  private generation = 0;
  private transitionId = 0;
  private owner: ProgressOwner | null = null;
  private store: ProgressStore | null = null;
  private readonly listeners = new Set<() => void>();
  private snapshot: ProgressCoordinatorSnapshot = { status: 'loading', store: null };
  private unsubscribeAuth: (() => void) | null = null;
  private unsubscribeStore: (() => void) | null = null;
  constructor(
    private readonly authStore: AuthStore,
    private readonly configuration: ProgressConfiguration | null,
    private readonly storage: BrowserStorage,
    private readonly loadHistory = true,
    private readonly historyCertificationId?: string,
    private readonly historyQuestionIds?: () => Promise<ReadonlySet<string>>,
  ) {
    setActiveProgressStore(null);
  }
  getSnapshot = () => this.snapshot;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
  start() {
    if (this.active) return () => this.stop();
    this.active = true;
    this.unsubscribeAuth = this.authStore.subscribe(() => this.synchronize());
    this.synchronize();
    return () => this.stop();
  }
  stop() {
    if (!this.active) return;
    this.active = false;
    this.transitionId++;
    this.unsubscribeAuth?.();
    this.unsubscribeAuth = null;
    void this.disposeStore().catch(() => {
      if (this.active) this.publish({ status: 'error', store: null });
    });
    this.publish({ status: 'loading', store: null });
  }
  async retry() {
    const store = this.store;
    if (!store) return this.active ? void this.synchronize() : undefined;
    try {
      await store.retryPending();
    } catch {
      if (this.store === store) this.publishStore(store);
    }
  }
  private publish(snapshot: ProgressCoordinatorSnapshot) {
    this.snapshot = snapshot;
    setActiveProgressStore(snapshot.store ?? null);
    for (const listener of this.listeners) listener();
  }
  private publishStore = (store: ProgressStore) => this.publish(progressStoreSnapshot(store));
  private synchronize() {
    const auth = this.authStore.getSnapshot();
    if (auth.status === 'loading') {
      this.transitionId++;
      this.publish({ status: 'loading', store: null });
      return;
    }
    if (auth.status === 'error') {
      this.transitionId++;
      this.publish({ status: 'error', store: null });
      return;
    }
    const owner = progressOwnerFor(
      auth.status === 'ready' ? auth.account?.id : undefined,
      this.generation,
      !!this.authStore.service && !!this.configuration,
    );
    if (!owner) {
      this.publish({ status: 'error', store: null });
      return;
    }
    if (this.store && this.owner && sameProgressOwner(this.owner, owner)) {
      this.publishStore(this.store);
      if (this.store.getSnapshot().state === 'error') void this.store.initialize();
      return;
    }
    const transitionId = ++this.transitionId;
    void this.replaceStore(owner, transitionId).catch(() => {
      if (this.active && this.transitionId === transitionId)
        this.publish({ status: 'error', store: null });
    });
  }
  private async replaceStore(nextOwner: ProgressOwner, transitionId: number) {
    if (this.owner) this.generation++;
    const owner = progressOwnerFor(
      nextOwner.kind === 'member' ? nextOwner.userId : undefined,
      this.generation,
      !!this.authStore.service && !!this.configuration,
    );
    if (!owner) throw new Error('Member progress requires authentication.');
    await this.disposeStore();
    const historyQuestionIds =
      owner.kind === 'member' && this.loadHistory && this.historyQuestionIds
        ? await this.historyQuestionIds()
        : undefined;
    if (
      !this.active ||
      this.transitionId !== transitionId ||
      !matchesAuthOwner(this.authStore.getSnapshot(), owner)
    )
      return;
    let store: ProgressStore | null = null;
    store = createCoordinatorStore({
      authStore: this.authStore,
      configuration: this.configuration,
      historyCertificationId: this.historyCertificationId,
      historyQuestionIds,
      isCurrent: () => this.isCurrent(owner, store),
      loadHistory: this.loadHistory,
      owner,
      storage: this.storage,
    });
    this.owner = owner;
    this.store = store;
    this.unsubscribeStore = store.subscribe(() => {
      if (this.isCurrent(owner, store)) this.publishStore(store);
    });
    this.publishStore(store);
    void store.initialize();
  }
  private isCurrent = (owner: ProgressOwner, store: ProgressStore | null) =>
    isCurrentProgressStore(this.active, this.authStore, owner, this.owner, this.store, store);
  private async disposeStore() {
    setActiveProgressStore(null);
    this.unsubscribeStore?.();
    this.unsubscribeStore = null;
    const store = this.store;
    this.store = this.owner = null;
    if (store) await store.dispose();
  }
}
