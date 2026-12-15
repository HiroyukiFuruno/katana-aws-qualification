import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { studyCourses } from '../src/certifications';
import { loadHistoryQuestionIds } from '../src/progress/historyScope';

function response(value: unknown, ok = true) {
  return new Response(JSON.stringify(value), {
    status: ok ? 200 : 503,
    headers: { 'Content-Type': 'application/json' },
  });
}

test('history scope uses course question ids and retains ambiguous index entries', async () => {
  const ids = await loadHistoryQuestionIds('saa-c03', async () =>
    response({
      schemaVersion: 1,
      questions: {
        '["course-q",1]': ['saa-c03', 'courses/saa-c03/questions.json'],
        '["course-q",2]': ['saa-c03', 'courses/saa-c03/questions.json'],
        '["shared-q",1]': ['other-course', 'courses/other-course/questions.json'],
        '["ambiguous-q",4]': null,
      },
    }),
  );

  expect([...ids].sort()).toEqual(['ambiguous-q', 'course-q']);
});

test('history scope failure is surfaced instead of becoming an empty history', async () => {
  await expect(loadHistoryQuestionIds('saa-c03', async () => response({}, false))).rejects.toThrow(
    'Learning question index could not be loaded',
  );
});

test('published scopes cover the question IDs in all active and archived course banks', async () => {
  const index: unknown = JSON.parse(readFileSync('public/learning-question-index.v1.json', 'utf8'));
  for (const { id, course } of studyCourses) {
    if (!course) continue;
    const scope = await loadHistoryQuestionIds(id, async () => response(index));
    const paths = new Set([
      ...course.practice.map((item) => item.path),
      course.mock,
      ...course.archives,
    ]);
    for (const path of paths) {
      const questions = JSON.parse(readFileSync(`public/${path}`, 'utf8')) as { id: string }[];
      for (const question of questions) expect(scope.has(question.id)).toBe(true);
    }
  }
});
