import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

type Question = { id: string; prompt: string; correct: string[] };

const readQuestion = (locale: string, id: string) => {
  const path = `public/translations/${locale}/courses/aif-c01/mock-2026-11.json`;
  const questions = JSON.parse(readFileSync(path, 'utf8')) as Question[];
  const question = questions.find((item) => item.id === id);
  if (!question) throw new Error(`${locale}/${id} is missing`);
  return question;
};

test('AIF d3-05-002 simplified-Chinese prompt contains no Korean word contamination', () => {
  const question = readQuestion('zh-CN', 'aif-c01-d3-05-002');
  expect(question.correct).toEqual(['A']);
  expect(question.prompt).toContain('获得足够的 GPU 内存');
  expect(question.prompt).not.toContain('확보');
});
