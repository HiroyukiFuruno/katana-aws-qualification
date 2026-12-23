import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { Question } from '../../src/questions';
import { saaExamQuestionIds } from '../../src/saaExamQuestionIds';
import { openExam } from '../progress/course';
import { allowGuestStorage, examKey } from '../progress/guest-exam.helpers';

const base = '/ja/study/saa-c03/?mode=study';

test.beforeEach(async ({ page }) => {
  await page.goto(base);
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await allowGuestStorage(page);
});

test('mobile SAA starts 65 calibrated questions and still offers advanced practice', async ({
  page,
}) => {
  const picker = page.locator('.question-set-picker select').first();
  await expect(picker.locator('option')).toHaveText([
    /ランダム/,
    /第1回.*65/,
    /公式.*10/,
    /短縮版.*4/,
    /発展演習.*219/,
  ]);
  await picker.selectOption('3');
  await page.getByRole('button', { name: '学習を始める', exact: true }).click();
  await expect(page.locator('input[name="answer"]').first()).toBeVisible();
  await openExam(page);
  await page.locator('.exam-format-picker select').selectOption('full');
  await page.getByRole('button', { name: '模擬試験を開始', exact: true }).click();
  await expect(page.getByRole('heading', { name: /第1問/ })).toBeVisible();
  const draft = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), examKey);
  const ids = new Set<string>(saaExamQuestionIds);
  expect(draft.order).toHaveLength(65);
  expect(draft.order.every((key: string) => ids.has(JSON.parse(key)[0]))).toBe(true);
});

test('an existing exam can resume and grade a question now assigned to advanced practice', async ({
  page,
}) => {
  const bank = JSON.parse(
    readFileSync('public/courses/saa-c03/mock-questions.json', 'utf8'),
  ) as Question[];
  const question = bank.find((q) => q.id === 'saa-c03-perf05-002');
  if (!question) throw new Error('Advanced fixture missing');
  await page.evaluate(
    ({ examKey, question }) => {
      const key = JSON.stringify([question.id, question.revision]);
      localStorage.setItem(
        examKey,
        JSON.stringify({
          id: crypto.randomUUID(),
          deadline: Date.now() + 3600000,
          order: [key],
          position: 0,
          responses: { [key]: { selected: question.correct, flagged: false, durationMs: 1200 } },
        }),
      );
    },
    { examKey, question },
  );
  await page.goto('/ja/study/saa-c03/?mode=exam');
  await expect(page.locator('.prompt')).toHaveText(question.prompt);
  await page.getByRole('button', { name: '試験を提出する' }).click();
  await page.getByRole('dialog').getByRole('button', { name: '提出する', exact: true }).click();
  await expect(page.locator('.exam-score')).toHaveText('1問中 1問正解');
});
