import { expect, test } from 'bun:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { studyCourses } from '../src/certifications';
import { createLocalizedQuestionResolver } from '../src/progress/questionCatalog';
import sourceLocales from '../src/question-source-locales.json';
import { parseQuestions, questionKey } from '../src/questions';
import { assertExplicitArchiveMatch } from './render-question-index';

const id = 'scs-c03-d5-042';
const archive = 'courses/scs-c03/archive-2026-12-16.json';
const locales = ['en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
const allLocales = ['ja', ...locales] as const;
const read = (path: string) => parseQuestions(JSON.parse(readFileSync(`public/${path}`, 'utf8')));

test('preserves SCS d5-042 revision 1 in an exact archive across all locales', () => {
  const previous = read(archive).find((question) => question.id === id);
  assert(previous, `${id}: archived question is missing`);
  expect(previous.revision).toBe(1);
  expect(previous.correct).toEqual(['A']);
  expect(previous.source.url).toBe(
    'https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html',
  );
  expect(studyCourses.find((course) => course.id === 'scs-c03')?.course?.archives).toContain(archive);
  expect((sourceLocales as Record<string, string>)[archive]).toBe('ja');

  const index = JSON.parse(readFileSync('public/learning-question-index.v1.json', 'utf8'));
  expect(index.questions[questionKey(previous)]).toEqual(['scs-c03', archive]);

  for (const locale of locales) {
    const translated = read(`translations/${locale}/${archive}`).find((question) => question.id === id);
    assert(translated, `${locale}/${archive}: archived question is missing`);
    expect(translated.revision).toBe(1);
    expect(translated.correct).toEqual(['A']);
    expect(translated.source.url).toBe(previous.source.url);
    expect(translated.choices.map(({ id: choiceId }) => choiceId)).toEqual(
      previous.choices.map(({ id: choiceId }) => choiceId),
    );
  }
});

test('resolves the archived answer and source through the localized catalog', async () => {
  for (const locale of allLocales) {
    const resolver = createLocalizedQuestionResolver(locale, async (input) => {
      const path = String(input).replace(/^\//, '');
      const body = readFileSync(`public/${path}`, 'utf8');
      return new Response(body, { status: 200, headers: { 'content-type': 'application/json' } });
    });
    const resolved = await resolver(id, 1);
    assert(resolved, `${locale}/${id}@1: resolver returned no question`);
    expect(resolved.certificationId).toBe('scs-c03');
    expect(resolved.question.correct).toEqual(['A']);
    expect(resolved.question.source.url).toBe(
      'https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html',
    );
  }
});

test('rejects an explicit archive whose content differs from the current question', () => {
  expect(() =>
    assertExplicitArchiveMatch('scs-c03-d5-042@1', { prompt: 'current' }, { prompt: 'old' }),
  ).toThrow('Explicit archive differs from current question');
});
