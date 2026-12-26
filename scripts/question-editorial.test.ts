import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import type { Question } from '../src/questions';
import { assess, minimum } from './question-editorial';

const bank: Question[] = JSON.parse(readFileSync('public/courses/saa-c03/mock-questions.json', 'utf8'));
const single = bank.find((q) => q.correct.length === 1);
const multi = bank.find((q) => q.correct.length === 2);
if (!single || !multi) throw new Error('Missing exam examples');

test('a passing answer cannot offset an ambiguous or contradictory prompt', () => {
  const vague = assess({ ...single, prompt: 'どれか。' }, single, 'ja');
  expect(vague.prompt).toBeLessThan(minimum);
  expect(vague.answer).toBeGreaterThanOrEqual(minimum);
  for (const tail of ['3つ選んでください。', 'どの組み合わせか。', '2つ選べ。3つ選べ。']) {
    const prompt =
      '本社には3つの拠点がある。プライベート接続を構成するために必要な変更はどれか。' + tail;
    expect(assess({ ...multi, prompt }, multi, 'ja').pass).toBe(false);
  }
  expect(assess({ ...single, prompt: single.prompt + '2つ選んでください。' }, single, 'ja').pass).toBe(
    false,
  );
});

test('a fluent translation cannot change the key or give two alternatives the same rationale', () => {
  const q = structuredClone(single);
  q.correct = [single.choices.find((c) => !single.correct.includes(c.id))?.id ?? ''];
  expect(assess(q, single, 'en').answer).toBeLessThan(minimum);
  q.correct = single.correct;
  q.choices[1].explanation = q.choices[0].explanation;
  expect(assess(q, single, 'en').pass).toBe(false);
  q.choices[1].explanation = 'Incorrect.';
  expect(assess(q, single, 'en').pass).toBe(false);
});

test('an answer needs reasoning beyond repeating its choice', () => {
  const q = structuredClone(single);
  const choice = q.choices[0];
  choice.explanation = choice.text;
  expect(assess(q, single, 'ja').answer).toBeLessThan(minimum);
  choice.explanation = '強制しない。';
  expect(assess(q, single, 'ja').pass).toBe(false);
});

test('the threshold is inclusive and grading is independent of editorial scores', () => {
  expect(minimum).toBe(90);
  const q = structuredClone(single);
  q.choices[0].text = q.choices[0].text.repeat(20);
  if (!q.learning) throw new Error('Missing study notes');
  q.learning.reason = q.choices[0].explanation;
  const result = assess(q, single, 'ja');
  expect(result.answer).toBe(90);
  expect(result.pass).toBe(true);
});

test('scenario quantities never override an explicit selection count', () => {
  for (const [locale, prompt] of [
    ['ja', '2つの拠点を接続したい。接続に必要な構成要素はどれか。'],
    ['en', 'Two sites require private connectivity. Which three services should the team use?'],
    ['ko', '두 리전에서 독립적으로 실행할 수 있도록 필요한 설정 세 개를 선택하세요.'],
    ['zh-TW', '公司使用兩個區域，需要建立備援網路並改善可用性。請選擇三項。'],
  ] as const) {
    expect(assess({ ...multi, prompt }, multi, locale).deductions['prompt.count']).toBe(30);
  }
});

test('mixed-script words in translated choices and explanations cannot pass', () => {
  const q = structuredClone(single);
  q.choices[0].text = 'Sommarе il numero di prove';
  expect(assess(q, single, 'it').deductions['answer.script']).toBe(25);
  q.choices[0].text = 'Sommare il numero di prove';
  q.choices[1].explanation = '不能将多个区域 объедин合在一起。';
  expect(assess(q, single, 'zh-CN').deductions['answer.script']).toBe(25);
  q.choices[1].explanation = '不能合并多个区域。';
  q.prompt = 'Si queda хотя sea un permiso, ¿qué ocurre?';
  expect(assess(q, single, 'es').deductions['prompt.script']).toBe(25);
  q.prompt = 'Si queda algún permiso, ¿qué ocurre?';
  const score = assess(q, single, 'es');
  expect(score.deductions['prompt.script']).toBeUndefined();
  expect(score.deductions['answer.script']).toBeUndefined();
});
