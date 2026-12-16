import { expect, test } from 'bun:test';
import type { InventoryBank } from './qualification-audit-inventory';
import {
  assertQualificationInventoryCheck,
  compareOriginalScope,
  duplicateKeysByScope,
} from './qualification-audit-inventory-cli';

const bank = (path: string, questions: { id: string; revision: number }[]): InventoryBank => ({
  path,
  questions,
});

const scope = (overrides: Partial<Parameters<typeof compareOriginalScope>[0]> = {}) => ({
  files: 1,
  records: 1,
  paths: ['courses/a.json'],
  sourceRecordCounts: { 'courses/a.json': 1 },
  sourceQuestionKeys: { 'courses/a.json': ['q@1'] },
  ...overrides,
});

test('reports a removed original question as a failed baseline', () => {
  const result = compareOriginalScope(scope(), [bank('courses/a.json', [])]);
  expect(result.passed).toBe(false);
  expect(result.missingIds).toEqual(['courses/a.json:q']);
});

test('allows additions and revision updates while reporting both', () => {
  const result = compareOriginalScope(scope(), [
    bank('courses/a.json', [
      { id: 'q', revision: 2 },
      { id: 'new', revision: 1 },
    ]),
  ]);
  expect(result.passed).toBe(true);
  expect(result.addedIds).toEqual(['courses/a.json:new']);
  expect(result.revisionChanges).toEqual(['courses/a.json:q']);
});

test('rejects inconsistent baseline counts and path-key manifests', () => {
  const countMismatch = compareOriginalScope(scope({ sourceRecordCounts: { 'courses/a.json': 2 } }), [
    bank('courses/a.json', [{ id: 'q', revision: 1 }]),
  ]);
  expect(countMismatch.passed).toBe(false);
  const pathMismatch = compareOriginalScope(scope({ sourceRecordCounts: { 'courses/other.json': 1 } }), [
    bank('courses/a.json', [{ id: 'q', revision: 1 }]),
  ]);
  expect(pathMismatch.passed).toBe(false);
});

test('detects active and archive scope duplicates', () => {
  const banks = [
    bank('courses/a.json', [{ id: 'same', revision: 1 }]),
    bank('courses/b.json', [{ id: 'same', revision: 1 }]),
  ];
  expect(Object.keys(duplicateKeysByScope(['courses/a.json', 'courses/b.json'], banks))).toEqual([
    'same@1',
  ]);
});

test('the --check guard fails on a baseline or scope duplicate', () => {
  expect(() =>
    assertQualificationInventoryCheck({ passed: false }, { active: {}, archive: {} }),
  ).toThrow('original scope');
  expect(() =>
    assertQualificationInventoryCheck({ passed: true }, { active: { 'same@1': [] }, archive: {} }),
  ).toThrow('duplicate');
});
