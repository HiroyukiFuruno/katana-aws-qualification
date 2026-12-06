import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const locales = ['de', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
type Question = {
  id: string;
  correct: string[];
  revision: number;
  title: string;
  prompt: string;
  choices: Array<{ id: string }>;
  learning: { reason: string; concept: string };
};

const readQuestion = (locale: string, id: string) => {
  const path =
    locale === 'en'
      ? 'public/courses/mla-c02/mock-2026-11.json'
      : `public/translations/${locale}/courses/mla-c02/mock-2026-11.json`;
  const questions = JSON.parse(readFileSync(path, 'utf8')) as Question[];
  const question = questions.find((item) => item.id === id);
  if (!question) throw new Error(`${locale}/${id} is missing`);
  return question;
};

test('MLA d1-092 remains a distinct NFC question in every published locale', () => {
  const english = readQuestion('en', 'mla-c02-d1-092');
  const sourceNeighbor = readQuestion('en', 'mla-c02-d1-093');
  expect(english.correct).toEqual(['B']);
  expect(english.revision).toBe(1);

  for (const locale of locales) {
    const question = readQuestion(locale, 'mla-c02-d1-092');
    const neighbor = readQuestion(locale, 'mla-c02-d1-093');
    expect(question.correct, locale).toEqual(['B']);
    expect(question.revision, locale).toBe(english.revision);
    expect(question.prompt, locale).not.toBe(neighbor.prompt);
    expect(question.title, locale).not.toBe(neighbor.title);
    expect(question.choices, locale).toHaveLength(4);
    expect(question.choices[1].id, locale).toBe('B');
    expect(question.choices[0].text, locale).toMatch(/Unicode/i);
    expect(question.choices[0].text, locale).toMatch(/KC/);
    expect(question.choices[1].text, locale).toMatch(/Unicode/i);
    expect(question.choices[1].text, locale).toMatch(/C/);
    expect(question.choices[1].text, locale).not.toMatch(/KC/);
    expect(question.learning.reason, locale).toMatch(/NFC/);
    expect(question.learning.reason, locale).toBeTruthy();
    expect(question.learning.concept, locale).toBeTruthy();
  }

  expect(sourceNeighbor.correct).toEqual(['C']);
});
