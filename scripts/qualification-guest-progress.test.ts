import { expect, test } from 'bun:test';
import {
  type BrowserStorage,
  createGuestProgressRepository,
  guestProgressConsentKey,
} from '../src/progress/guest';
import { clearGuestLearningMemory } from '../src/progress/guestMemoryLifecycle';
import { resetGuestProgress } from '../src/progress/storeGuestExams';
import {
  GuestQualificationProgress,
  qualificationProgressPrefix,
} from '../src/qualificationLearning/guestProgress';

function storage(): BrowserStorage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
  };
}

test('guest qualification responses persist only after consent and survive a new repository', async () => {
  const disk = storage();
  const guest = new GuestQualificationProgress(disk, () => true);
  await guest.save('saa-c03', 'secure-architecture', 0, { stepId: 'check/q1' });
  const key = `${qualificationProgressPrefix}saa-c03.secure-architecture`;
  expect(disk.getItem(key)).toBeNull();
  disk.setItem(guestProgressConsentKey, 'granted');
  await guest.save('saa-c03', 'secure-architecture', 1, { stepId: 'check/q2' });
  const reopened = new GuestQualificationProgress(disk, () => true);
  expect(await reopened.load('saa-c03', 'secure-architecture')).toEqual({
    revision: 2,
    progress: { stepId: 'check/q2' },
  });
  guest.dispose();
  reopened.dispose();
});

test('guest unsubmitted selections survive reload after consent', async () => {
  const disk = storage();
  disk.setItem(guestProgressConsentKey, 'granted');
  const guest = new GuestQualificationProgress(disk, () => true);
  await guest.save('saa-c03', 'secure-architecture', 0, {
    stepId: 'check/q1',
    responses: {
      q1: { selected: ['b'], submitted: false, signature: 'v1-0000000000000000' },
    },
  });
  const reopened = new GuestQualificationProgress(disk, () => true);
  expect(await reopened.load('saa-c03', 'secure-architecture')).toEqual({
    revision: 1,
    progress: {
      stepId: 'check/q1',
      responses: {
        q1: { selected: ['b'], submitted: false, signature: 'v1-0000000000000000' },
      },
    },
  });
  guest.dispose();
  reopened.dispose();
});

test('guest data reset removes saved qualification progress', async () => {
  const disk = storage();
  disk.setItem(guestProgressConsentKey, 'granted');
  const guest = new GuestQualificationProgress(disk, () => true);
  await guest.save('saa-c03', 'secure-architecture', 0, { stepId: 'one' });
  const repository = createGuestProgressRepository({ kind: 'guest', generation: 0 }, disk, {
    isCurrent: () => true,
  });
  resetGuestProgress(repository);
  expect(await guest.load('saa-c03', 'secure-architecture')).toBeUndefined();
  guest.dispose();
});

test('stale writes and owner changes cannot overwrite saved guest progress', async () => {
  const disk = storage();
  disk.setItem(guestProgressConsentKey, 'granted');
  let current = true;
  const first = new GuestQualificationProgress(disk, () => current);
  const second = new GuestQualificationProgress(disk, () => true);
  await first.save('saa-c03', 'secure-architecture', 0, { stepId: 'one' });
  await second.save('saa-c03', 'secure-architecture', 1, { stepId: 'two' });
  await expect(first.save('saa-c03', 'secure-architecture', 1, {})).rejects.toThrow();
  expect(await first.discardAndLoad('saa-c03', 'secure-architecture')).toEqual({
    revision: 2,
    progress: { stepId: 'two' },
  });
  current = false;
  await expect(first.load('saa-c03', 'secure-architecture')).rejects.toThrow();
  expect((await second.load('saa-c03', 'secure-architecture'))?.progress).toEqual({ stepId: 'two' });
  first.dispose();
  second.dispose();
});

test('corrupt saved records do not become an empty progress record', async () => {
  const disk = storage();
  disk.setItem(guestProgressConsentKey, 'granted');
  disk.setItem(`${qualificationProgressPrefix}saa-c03.secure-architecture`, '{broken');
  const guest = new GuestQualificationProgress(disk, () => true);
  await expect(guest.load('saa-c03', 'secure-architecture')).rejects.toThrow();
  guest.dispose();
});

test('reset removes in-memory progress and prevents a queued write from restoring it', async () => {
  const disk = storage();
  const guest = new GuestQualificationProgress(disk, () => true);
  await guest.save('saa-c03', 'secure-architecture', 0, { stepId: 'one' });
  const pending = guest.save('saa-c03', 'secure-architecture', 1, { stepId: 'two' });
  clearGuestLearningMemory();
  await expect(pending).rejects.toThrow();
  expect(await guest.load('saa-c03', 'secure-architecture')).toBeUndefined();
  guest.dispose();
});
