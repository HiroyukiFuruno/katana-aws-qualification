import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { certifications } from '../src/certifications';
import { examDurationMinutes, examQuestionPool, newExam, selectExamQuestions } from '../src/exam';
import { examDomainOf, type Question, questionGroupKey, questionKey } from '../src/questions';

const course = certifications.find(({ id }) => id === 'saa-c03')?.course;
if (!course) throw new Error('SAA-C03 course missing');
const blueprint = course.exam;
const bank = JSON.parse(readFileSync(`public/${course.mock}`, 'utf8')) as Question[];

test('the calibrated SAA pool is an explicit subset of the unchanged practice bank', () => {
  const pool = examQuestionPool(bank, blueprint);
  expect(bank).toHaveLength(325);
  expect(pool).toHaveLength(106);
  expect(new Set(blueprint.questionIds).size).toBe(pool.length);
  expect(pool.some(({ correct }) => correct.length > 1)).toBe(true);
  const unsupportedInStandard = [
    'mock-secure-09', // OU-level SCP exceptions
    'saa-c03-sec06-001', // KMS grant condition details
    'saa-c03-perf05-002', // AWS Batch N_TO_N
    'saa-c03-res06-001', // ARC safety rule implementation
  ];
  for (const id of unsupportedInStandard) {
    expect(bank.some((q) => q.id === id)).toBe(true);
    expect(pool.some((q) => q.id === id)).toBe(false);
  }
  expect(certifications.filter(({ course }) => course?.exam.questionIds).map(({ id }) => id)).toEqual([
    'saa-c03',
  ]);
});

test('every custom length can start with calibrated questions without repetitions', () => {
  const ready = new Map(examQuestionPool(bank, blueprint).map((q) => [questionKey(q), q]));
  for (let count = 1; count <= 65; count++) {
    const draft = newExam(bank, blueprint, 0, count);
    expect(draft.order).toHaveLength(count);
    expect(draft.deadline).toBe(examDurationMinutes(blueprint, count) * 60_000);
    const questions = draft.order.map((key) => {
      const question = ready.get(key);
      if (!question) throw new Error(`Unexpected question ${key}`);
      return question;
    });
    expect(new Set(questions.map(questionGroupKey)).size).toBe(count);
    if (count === 65) {
      expect(draft.deadline).toBe(130 * 60_000);
      for (const [domain, quota] of Object.entries(blueprint.distribution)) {
        expect(questions.filter((q) => examDomainOf(q) === domain)).toHaveLength(quota);
      }
    }
  }
});

test('a missing calibrated domain cannot silently fall back to advanced questions', () => {
  const advanced = bank.filter(({ id }) => !blueprint.questionIds?.includes(id));
  expect(selectExamQuestions(advanced, blueprint)).toEqual([]);
});
