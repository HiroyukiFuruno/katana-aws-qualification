import { expect, test } from 'bun:test';
import { ProgressCoordinator } from '../src/progress/ProgressCoordinator';
import {
  account,
  api,
  authFixture,
  configuration,
  storage,
} from './progress-coordinator-transition-fixture';
import { waitForStatus } from './progress-test-helpers';

test('retry recreates a rejected history scope after store creation failed', async () => {
  const restoreFetch = api();
  const source = authFixture();
  const stopAuth = source.authStore.start();
  let attempts = 0;
  let allowScope = false;
  const coordinator = new ProgressCoordinator(
    source.authStore,
    configuration,
    storage(),
    true,
    'saa-c03',
    () => {
      attempts += 1;
      return allowScope
        ? Promise.resolve(new Set(['q-1']))
        : Promise.reject(new Error('Index unavailable'));
    },
  );
  const stop = coordinator.start();
  try {
    source.emit(account('member-a'));
    await waitForStatus(coordinator, 'error');
    expect(attempts).toBe(1);
    allowScope = true;

    await coordinator.retry();
    await waitForStatus(coordinator, 'ready');
    expect(attempts).toBe(2);
  } finally {
    stop();
    stopAuth();
    restoreFetch();
  }
});
