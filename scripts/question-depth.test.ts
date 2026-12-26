import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import type { Question } from '../src/questions';
import { type DepthReview, fingerprint, validateDepth } from './question-depth';

const id = 'aip-c01-d5-035';
const register = JSON.parse(readFileSync('docs/reviews/qualification-depth.json', 'utf8'));
const review: DepthReview = register.reviewed[id];
const rows: Question[] = JSON.parse(readFileSync(`public/${review.bank}`, 'utf8'));
const q = rows.find((row) => row.id === id);
if (!q) throw new Error(id);

test('保存された判定と実際の選択肢を照合する', () => {
  expect(validateDepth(q, review).plausibility).toBeCloseTo(200 / 3);
  expect(() => validateDepth(q, { ...review, answer: ['B'] })).toThrow();
  expect(() => validateDepth(q, { ...review, distractors: '022-' })).toThrow();
  expect(() => validateDepth(q, { ...review, distractors: '111-' })).toThrow();
  expect(() => validateDepth(q, { ...review, distractors: '-211' })).toThrow();
});

test('誤答解説と総合解説の未確認を平均で相殺しない', () => {
  for (const explanation of [
    [2, 2, 2, 2, 1],
    [2, 0, 2, 2, 2],
    [2, 2, 2, 2],
  ]) {
    expect(() => validateDepth(q, { ...review, explanation })).toThrow();
  }
});

test('原稿変更、資料欠落、難度の範囲外を拒否する', () => {
  const next = { ...q, prompt: `${q.prompt} ` };
  expect(fingerprint(next)).not.toBe(review.sha256);
  expect(() => validateDepth(next, review)).toThrow();
  expect(() => validateDepth(q, { ...review, refs: [] })).toThrow();
  expect(() => validateDepth(q, { ...review, level: 1 })).toThrow();
  expect(() => validateDepth(q, { ...review, level: 6 })).toThrow();
  expect(() => validateDepth(q, { ...review, contrast: ' ' })).toThrow();
});
