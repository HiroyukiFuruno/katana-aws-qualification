import { expect, test } from 'bun:test';
import type { ProgressRpcClient } from '../src/progress';
import { ProgressApiError } from '../src/progress/api';
import { createMemberProgressRepository } from '../src/progress/member';
import { memberEventRow, memberStore } from './progress-store-fixture';

test('member history reads can restrict attempts to an exam', async () => {
  let receivedFilters: Record<string, string> | undefined;
  const client: ProgressRpcClient = {
    async rpc() {
      return 1;
    },
    async select(_table, filters) {
      receivedFilters = filters;
      return [];
    },
  };
  const repository = createMemberProgressRepository(
    { kind: 'member', generation: 1, userId: 'member' },
    client,
    { isCurrent: () => true },
  );
  await repository.loadAttempts(undefined, { exam_id: 'eq.exam-1' });
  expect(receivedFilters).toEqual({ exam_id: 'eq.exam-1' });
});

test('course history falls back only when the scoped RPC is unavailable', async () => {
  let failure = new ProgressApiError(404, 'PGRST202');
  let reads = 0;
  const client: ProgressRpcClient = {
    async rpc() {
      throw failure;
    },
    async select() {
      reads += 1;
      return [];
    },
  };
  const repository = createMemberProgressRepository(
    { kind: 'member', generation: 1, userId: 'member' },
    client,
    { isCurrent: () => true },
  );
  expect(await repository.loadAttemptsForQuestions(new Set(['q']), 'saa-c03')).toEqual([]);
  expect(reads).toBe(1);
  failure = new ProgressApiError(500, null);
  await expect(repository.loadAttemptsForQuestions(new Set(['q']), 'saa-c03')).rejects.toBe(failure);
  expect(reads).toBe(1);
});

test('member read rejects a same-count replacement during pagination and keeps the prior snapshot', async () => {
  let generation = 1;
  let replaceDuringRead = false;
  const client: ProgressRpcClient = {
    async rpc(name) {
      if (name === 'initialize_learning_state') return generation;
      if (name === 'load_roadmap_profile_snapshot_v2') return [];
      throw new Error(`unexpected rpc: ${name}`);
    },
    async select(table) {
      if (table !== 'learning_events') return [];
      if (replaceDuringRead) generation = 2;
      return [memberEventRow(replaceDuringRead ? 'event-2' : 'event-1')];
    },
  };
  const store = memberStore(client);
  await store.initialize();
  expect(store.getSnapshot().attempts).toHaveLength(1);
  replaceDuringRead = true;
  await store.initialize();
  expect(store.getSnapshot().error).toBe('load');
  expect(store.getSnapshot().attempts).toHaveLength(1);
  expect(store.getSnapshot().attempts[0].eventId).toBe('event-1');
});
