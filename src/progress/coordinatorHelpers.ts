import type { AuthStore } from '../auth/AuthStore';
import type { ProgressCoordinatorSnapshot } from './coordinatorTypes';
import type { ProgressStore } from './storeTypes';
import { matchesAuthOwner, type ProgressOwner, sameProgressOwner } from './types';

export function progressStoreSnapshot(store: ProgressStore): ProgressCoordinatorSnapshot {
  const { state: status } = store.getSnapshot();
  return { status, store: status === 'ready' ? store : null };
}

export function isCurrentProgressStore(
  active: boolean,
  authStore: AuthStore,
  owner: ProgressOwner,
  currentOwner: ProgressOwner | null,
  currentStore: ProgressStore | null,
  store: ProgressStore | null,
) {
  return (
    active &&
    matchesAuthOwner(authStore.getSnapshot(), owner) &&
    currentOwner !== null &&
    sameProgressOwner(currentOwner, owner) &&
    currentStore === store
  );
}
