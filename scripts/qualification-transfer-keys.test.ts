import { expect, test } from 'bun:test';
import { guestProgressConsentKey } from '../src/progress/guest';
import { qualificationTransferItems } from '../src/qualificationLearning/qualificationTransferKeys';

function storage(initial: Record<string, string>): Storage {
  const values = new Map(Object.entries(initial));
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
    clear: () => values.clear(),
  };
}

test('guest qualification records are listed only with consent and with localized titles', () => {
  const disk = storage({ 'katana.qualification-progress.v1.saa-c03.secure-architecture': '{}' });
  expect(qualificationTransferItems(disk, 'ja').items).toEqual([]);
  disk.setItem(guestProgressConsentKey, 'granted');
  const result = qualificationTransferItems(disk, 'ja');
  expect(result.invalid).toBe(false);
  expect(result.items).toEqual([
    {
      courseId: 'saa-c03',
      unitId: 'secure-architecture',
      title: 'セキュアなアーキテクチャを設計する',
      course: expect.any(String),
    },
  ]);
});

test('unknown qualification records are retained and reported instead of silently imported', () => {
  const disk = storage({
    [guestProgressConsentKey]: 'granted',
    'katana.qualification-progress.v1.missing.unit': '{}',
  });
  expect(qualificationTransferItems(disk, 'ja')).toEqual({ items: [], invalid: true });
  expect(disk.length).toBe(2);
});
