import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { makeAttempt } from '../src/attempts';
import { ExamSolution } from '../src/ExamSolution';
import { QuestionCard } from '../src/QuestionCard';
import type { Question } from '../src/questions';

const questions: Question[] = JSON.parse(
  readFileSync('public/courses/dop-c02/full-mock-2026-11.json', 'utf8'),
);
const item = questions.find(
  (q) =>
    !q.format &&
    q.correct.length === 1 &&
    q.choices.some((c) => q.correct.includes(c.id) && c.explanation === q.learning?.reason),
);
if (!item) throw new Error('Missing repeated rationale fixture');

test('before grading, no choice explanations are revealed', () => {
  const html = renderToStaticMarkup(
    <QuestionCard
      question={item}
      last={false}
      onNext={() => {}}
      onAnswer={async () => {
        throw new Error();
      }}
    />,
  );
  expect(html).toContain('disabled');
  for (const c of item.choices) expect(html).not.toContain(c.explanation);
});

test('practice and exam review explain every choice once, even after a wrong or skipped answer', () => {
  const wrong = item.choices.filter((c) => !item.correct.includes(c.id))[0].id;
  for (const selection of [item.correct, [wrong], []]) {
    const attempt = makeAttempt([], item, selection, 'study', 100, '2026-12-26T00:00:00Z');
    const views = [
      <ExamSolution key="exam" attempt={attempt} item={item} index={0} choiceOrder={undefined} />,
      <QuestionCard
        key="practice"
        question={item}
        saved={attempt}
        last={false}
        onNext={() => {}}
        onAnswer={async () => attempt}
      />,
    ];
    for (const view of views) {
      const html = renderToStaticMarkup(view);
      for (const c of item.choices) {
        const text = renderToStaticMarkup(<>{c.explanation}</>);
        expect(html.split(text)).toHaveLength(2);
      }
    }
  }
});

test('a separate learning rationale remains visible', () => {
  const q = { ...item, learning: { concept: '概念', reason: 'この要件での判断理由' } };
  const attempt = makeAttempt([], q, q.correct, 'exam', 100, '2026-12-26T00:00:00Z');
  const html = renderToStaticMarkup(
    <ExamSolution attempt={attempt} item={q} index={0} choiceOrder={undefined} />,
  );
  expect(html).toContain(q.learning.reason);
});
