import { expect, test } from 'bun:test';
import { createCurrentCandidateProgressLoader } from '../../src/fundamentals/state/currentCandidateMemberReads';
import { ProgressApiError } from '../../src/progress/api';

const scoped = 'load_fundamentals_progress_current_candidate_for_unit';
const all = 'load_fundamentals_progress_current_candidate';

test('a deployment without the unit RPC uses the existing all-unit contract', async () => {
  const calls: [string, Record<string, unknown>][] = [];
  const load = createCurrentCandidateProgressLoader({
    async rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
      calls.push([name, args]);
      if (name === scoped) throw new ProgressApiError(404, 'PGRST202');
      return [] as T;
    },
    async select() {
      throw new Error('Unexpected direct select');
    },
  });

  await expect(load('first', 3)).resolves.toEqual([]);
  await expect(load('second', 4)).resolves.toEqual([]);
  expect(calls).toEqual([
    [scoped, { p_unit_id: 'first', p_expected_generation: 3 }],
    [all, { p_expected_generation: 3 }],
    [all, { p_expected_generation: 4 }],
  ]);
});

test('the scope loader propagates a real generation conflict', async () => {
  const conflict = new ProgressApiError(409, 'PT409');
  const calls: string[] = [];
  const load = createCurrentCandidateProgressLoader({
    async rpc(name) {
      calls.push(name);
      throw conflict;
    },
    async select() {
      throw new Error('Unexpected direct select');
    },
  });

  await expect(load('first', 3)).rejects.toBe(conflict);
  expect(calls).toEqual([scoped]);
});
