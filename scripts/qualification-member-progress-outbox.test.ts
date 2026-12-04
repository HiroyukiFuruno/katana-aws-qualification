import { expect, test } from 'bun:test';
import type { ProgressRpcClient } from '../src/progress';
import { qualificationOperationOutboxKey } from '../src/qualificationLearning/memberOutbox';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';

test('a corrupt outbox cannot delete an unrelated local storage key', async () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
  };
  values.set(qualificationOperationOutboxKey('member-a'), JSON.stringify(['katana.unrelated-key']));
  values.set('katana.unrelated-key', 'keep');
  const client: ProgressRpcClient = {
    async rpc(name) {
      if (name === 'initialize_learning_state') return 1;
      throw new Error('unexpected');
    },
    async select() {
      return [];
    },
  };
  const progress = new MemberQualificationProgress({
    client,
    storage,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(progress.load('saa-c03', 'unit')).rejects.toThrow(
    'Invalid qualification operation outbox.',
  );
  expect(values.get('katana.unrelated-key')).toBe('keep');
});
