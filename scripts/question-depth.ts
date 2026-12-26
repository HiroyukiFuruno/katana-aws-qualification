import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import type { Question } from '../src/questions';

export type DepthReview = {
  revision: number;
  bank: string;
  level: number;
  distractors: string;
  contrast: string;
  refs: string[];
  explanation: number[];
  answer: string[];
  sha256: string;
};

type Register = { reviewed: Record<string, DepthReview>; unreviewed: Record<string, string> };
export const fingerprint = (value: unknown) =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');

export function validateDepth(q: Question, review: DepthReview) {
  const { distractors, explanation, level, refs } = review;
  assert.equal(review.revision, q.revision, q.id);
  assert.equal(review.sha256, fingerprint(q), `${q.id} 日本語原稿を再確認してください`);
  assert.deepEqual(review.answer, q.correct, q.id);
  assert(Number.isInteger(level) && level >= 2 && level <= 5, q.id);
  assert(review.contrast?.trim() && refs.length > 0, q.id);
  for (const ref of refs) {
    const url = new URL(ref);
    assert(
      url.protocol === 'https:' && ['docs.aws.amazon.com', 'aws.amazon.com'].includes(url.hostname),
      q.id,
    );
  }
  assert.equal(distractors.length, q.choices.length, q.id);
  let points = 0;
  let count = 0;
  for (const [index, choice] of q.choices.entries()) {
    const grade = distractors[index];
    if (q.correct.includes(choice.id)) {
      assert.equal(grade, '-', q.id);
    } else {
      assert(grade === '1' || grade === '2', `${q.id} 誤答 ${choice.id} の根拠を再確認してください`);
      points += Number(grade);
      count++;
    }
  }
  assert(points >= count + 1, `${q.id} 条件を変えると成立する対案が必要です`);
  assert.equal(explanation.length, q.choices.length + 1, q.id);
  assert(
    explanation.every((grade) => grade === 2),
    `${q.id} 解説に条件不足または未確認の主張があります`,
  );
  return { level, plausibility: (50 * points) / count };
}

export function checkDepth(banks: Map<string, Question[]>) {
  const ledger: Register = JSON.parse(readFileSync('docs/reviews/qualification-depth.json', 'utf8'));
  const seen = new Set<string>();
  let unreviewed = 0;
  let levels = 0;
  let scores = 0;
  for (const [path, questions] of banks) {
    const pending: Question[] = [];
    for (const q of questions) {
      const review = Object.hasOwn(ledger.reviewed, q.id) ? ledger.reviewed[q.id] : undefined;
      if (!review) {
        pending.push(q);
        continue;
      }
      assert(!seen.has(q.id), q.id);
      seen.add(q.id);
      assert.equal(review.bank, path, q.id);
      const result = validateDepth(q, review);
      levels += result.level;
      scores += result.plausibility;
    }
    // 未評価の既存原稿に合格点を与えず、追加・改稿時の評価漏れを検出する。
    assert.equal(fingerprint(pending), ledger.unreviewed[path], `${path} 未評価の原稿に変更があります`);
    unreviewed += pending.length;
  }
  assert(seen.size > 0 && seen.size === Object.keys(ledger.reviewed).length);
  assert.equal(banks.size, Object.keys(ledger.unreviewed).length);
  return {
    reviewed: seen.size,
    unreviewed,
    difficulty: levels / seen.size,
    plausibility: scores / seen.size,
  };
}
