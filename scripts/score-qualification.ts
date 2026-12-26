import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { studyCourses } from '../src/certifications';
import { type Locale, locales } from '../src/locales';
import { sourceLocaleOf } from '../src/questionSourceLocale';
import type { Question } from '../src/questions';
import { checkDepth } from './question-depth';
import { assess, minimum } from './question-editorial';
import { checkTranslatedValues } from './question-translation-values';

const banks = new Set(
  studyCourses.flatMap(({ course }) =>
    course ? [course.mock, ...course.practice.map((p) => p.path)] : [],
  ),
);
const read = (path: string, locale: Locale): Question[] => {
  const root = sourceLocaleOf(path) === locale ? 'public' : `public/translations/${locale}`;
  return JSON.parse(readFileSync(`${root}/${path}`, 'utf8'));
};
const japanese = process.argv.includes('--ja');
const manuscripts = new Map<string, Question[]>();
const rows = [];
for (const path of banks) {
  const original = read(path, sourceLocaleOf(path));
  assert(original.length, path);
  const sourceJa = sourceLocaleOf(path) === 'ja' ? original : read(path, 'ja');
  for (const locale of locales) {
    if (japanese && locale !== 'ja') continue;
    const translated = read(path, locale);
    if (locale === 'ja') manuscripts.set(path, translated);
    assert.equal(translated.length, original.length, `${path} ${locale}`);
    for (const [index, q] of translated.entries()) {
      if (locale !== 'ja') checkTranslatedValues(sourceJa[index], q, locale);
      const score = assess(q, original[index], locale);
      rows.push({ path, locale, id: q.id, revision: q.revision, ...score });
    }
  }
}
const failures = rows.filter((r) => !r.pass);
const stats = (key: 'prompt' | 'answer') => {
  const scores = rows.map((r) => r[key]);
  return {
    minimum: Math.min(...scores),
    mean: Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(3)),
    failed: scores.filter((v) => v < minimum).length,
  };
};
assert(rows.length);
const summary = {
  depth: checkDepth(manuscripts),
  threshold: minimum,
  banks: banks.size,
  records: rows.length,
  prompt: stats('prompt'),
  answer: stats('answer'),
  failed: failures.length,
};
if (process.argv.includes('--json')) console.log(JSON.stringify({ summary, rows }));
else {
  console.log(summary);
  for (const row of failures.slice(0, 20)) console.error(row.locale, row.id, row.deductions);
}
if (failures.length) process.exitCode = 1;
