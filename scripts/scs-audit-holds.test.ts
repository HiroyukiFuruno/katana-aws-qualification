import { expect, test } from 'bun:test';
import { assertNoHeldReviewedQuestions, loadAuditHolds } from './scs-audit-holds';

const hold = {
  id: 'scs-c03-d5-042',
  revision: 1,
  reason: 'XKS cache exception is missing',
  sourceUrls: ['https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html'],
};

test('held SCS revision cannot be promoted', () => {
  expect(() =>
    assertNoHeldReviewedQuestions(
      {
        course: 'scs-c03',
        bank: 'full-mock-2026-11',
        assets: {},
        entries: [{ id: hold.id, status: 'reviewed' }],
      },
      new Map([[hold.id, { id: hold.id, revision: 1, correct: 'A' }]]),
      [hold],
    ),
  ).toThrow('scs-c03-d5-042@1: held question cannot be reviewed');
});

test('a later revision is allowed after the held revision is superseded', () => {
  expect(() =>
    assertNoHeldReviewedQuestions(
      {
        course: 'scs-c03',
        bank: 'full-mock-2026-11',
        assets: {},
        entries: [{ id: hold.id, status: 'reviewed' }],
      },
      new Map([[hold.id, { id: hold.id, revision: 2, correct: 'A' }]]),
      [hold],
    ),
  ).not.toThrow();
});

test('rejects a hold for an unknown question ID', () => {
  const ledger = {
    course: 'scs-c03',
    bank: 'full-mock-2026-11',
    assets: {},
    entries: [],
  };
  const expected = new Map([['scs-c03-d5-042', { id: 'scs-c03-d5-042', revision: 1, correct: 'A' }]]);
  const holds = [
    {
      id: 'scs-c03-d5-042-typo',
      revision: 1,
      reason: 'hold',
      sourceUrls: ['https://docs.aws.amazon.com/kms/latest/developerguide/unusable-kms-keys.html'],
    },
  ];
  expect(() => assertNoHeldReviewedQuestions(ledger, expected, holds)).toThrow(
    'Unknown SCS audit hold question: scs-c03-d5-042-typo',
  );
});

test('rejects malformed hold registry entries', () => {
  const base = {
    course: 'scs-c03',
    bank: 'full-mock-2026-11',
    holds: [hold],
  };
  for (const invalid of [
    { ...hold, id: '' },
    { ...hold, revision: 0 },
    { ...hold, reason: ' ' },
    { ...hold, sourceUrls: [] },
    { ...hold, sourceUrls: ['file:///tmp/hold'] },
  ]) {
    expect(() =>
      loadAuditHolds(
        '/repo',
        { course: 'scs-c03', bank: 'full-mock-2026-11', assets: {}, entries: [] },
        (_root, _path) => JSON.stringify({ ...base, holds: [invalid] }),
      ),
    ).toThrow('Invalid SCS audit hold entry');
  }
});

test('rejects duplicate hold revisions', () => {
  expect(() =>
    loadAuditHolds(
      '/repo',
      { course: 'scs-c03', bank: 'full-mock-2026-11', assets: {}, entries: [] },
      (_root, _path) =>
        JSON.stringify({ course: 'scs-c03', bank: 'full-mock-2026-11', holds: [hold, hold] }),
    ),
  ).toThrow('Duplicate SCS audit hold: scs-c03-d5-042@1');
});
