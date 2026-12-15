import type { AuthStore } from '../auth/AuthStore';
import type { ProgressConfiguration } from './coordinatorTypes';
import type { BrowserStorage } from './guest';
import { createMemberClient } from './memberClient';
import { createProgressStore } from './store';
import type { ProgressStore } from './storeTypes';
import type { ProgressOwner } from './types';

export function createCoordinatorStore(input: {
  authStore: AuthStore;
  configuration: ProgressConfiguration | null;
  historyCertificationId?: string;
  historyQuestionIds?: ReadonlySet<string>;
  isCurrent: () => boolean;
  loadHistory: boolean;
  owner: ProgressOwner;
  storage: BrowserStorage;
}): ProgressStore {
  let store: ProgressStore | null = null;
  const client =
    input.owner.kind === 'member'
      ? createMemberClient(input.authStore, input.configuration, input.owner, input.isCurrent)
      : undefined;
  store = createProgressStore({
    client,
    isCurrent: input.isCurrent,
    loadHistory: input.loadHistory,
    historyCertificationId: input.historyCertificationId,
    historyQuestionIds: input.historyQuestionIds,
    onStaleGeneration: () => void store?.initialize(),
    owner: input.owner,
    storage: input.storage,
  });
  return store;
}
