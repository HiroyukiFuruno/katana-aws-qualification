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

test('対応付けは個々の用語でなく、対応を入れ替えた解答全体で評価する', () => {
  const matching: Question = {
    ...q,
    format: 'matching',
    correct: ['B', 'A', 'D', 'C'],
    prompts: q.choices.map(({ id, text }) => ({ id, text })),
  };
  const variants = [
    ['A', 'B', 'D', 'C'],
    ['B', 'D', 'A', 'C'],
    ['C', 'A', 'D', 'B'],
  ];
  const record = {
    ...review,
    answer: matching.correct,
    sha256: fingerprint(matching),
    alternatives: variants,
    distractors: '211',
  };
  expect(validateDepth(matching, record).plausibility).toBeCloseTo(200 / 3);
  expect(() => validateDepth(matching, { ...record, alternatives: [...variants].reverse() })).toThrow();
  expect(() => validateDepth(matching, { ...record, distractors: '----' })).toThrow();
  expect(() => validateDepth(matching, { ...record, distractors: '111' })).toThrow();
});

test('順序問題の未使用の選択肢も評価対象に含める', () => {
  const ordered: Question = { ...q, format: 'ordering', correct: ['B', 'D', 'A'] };
  const variants = [
    ['D', 'B', 'A'],
    ['B', 'A', 'D'],
    ['A', 'D', 'B'],
    ['B', 'D', 'C'],
  ];
  const record = {
    ...review,
    answer: ordered.correct,
    sha256: fingerprint(ordered),
    alternatives: variants,
    distractors: '1121',
  };
  expect(validateDepth(ordered, record).plausibility).toBeCloseTo(62.5);
  expect(() => validateDepth(ordered, { ...record, distractors: '112' })).toThrow();
  expect(() => validateDepth(ordered, { ...record, distractors: '2220' })).toThrow();
});

test('5択3正答の誤答は2案をそれぞれ審査する', () => {
  const multi: Question = {
    ...q,
    choices: [...q.choices, { id: 'E', text: 'E', explanation: 'E' }],
    correct: ['A', 'B', 'E'],
  };
  const record = {
    ...review,
    answer: multi.correct,
    sha256: fingerprint(multi),
    distractors: '--12-',
    explanation: [2, 2, 2, 2, 2, 2],
  };
  expect(validateDepth(multi, record).plausibility).toBe(75);
  expect(() => validateDepth(multi, { ...record, distractors: '--11-' })).toThrow();
  expect(() => validateDepth(multi, { ...record, distractors: '--20-' })).toThrow();
});
