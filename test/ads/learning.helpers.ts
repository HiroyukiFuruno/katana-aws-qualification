import { readFileSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';
import { parseQuestions } from '../../src/questions';
import { acceptTermsIfNeeded } from '../progress/course';

const clfQuestions = parseQuestions(
  JSON.parse(readFileSync('public/courses/clf-c02/mock-2026-11.json', 'utf8')),
);

export const viewports = [
  ['phone', 375],
  ['PC', 1000],
  ['wide', 1600],
] as const;

export async function grantAdvertisingConsent(page: Page) {
  await page.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  await acceptTermsIfNeeded(page);
}

export async function selectIncorrectAnswer(page: Page) {
  const prompt = await page.locator('section[aria-labelledby="question-title"] .prompt').textContent();
  const question = clfQuestions.find((candidate) => candidate.prompt === prompt);
  if (!question) throw new Error('Could not identify the real Cloud Practitioner question.');
  const choices = question.choices
    .filter((choice) => !question.correct.includes(choice.id))
    .slice(0, question.correct.length);
  if (choices.length !== question.correct.length) throw new Error('Missing incorrect choices.');
  for (const choice of choices) await page.locator(`input[name="answer"][value="${choice.id}"]`).check();
}

export async function expectPlacements(page: Page, width: number) {
  const inline = page.locator('.site-ad--inline');
  await expect(inline).toHaveCount(1);
  await expect
    .poll(async () => {
      const frames = await page.locator('.site-ad--inline, .site-ad--bottom').evaluateAll((elements) =>
        elements
          .filter((element) => element.isConnected)
          .map((element) => {
            const { width, x, right } = element.getBoundingClientRect();
            return {
              width,
              x,
              right,
              inlineSize: Number.parseFloat(getComputedStyle(element).inlineSize),
            };
          }),
      );
      return (
        frames.length === (width >= 768 ? 2 : 1) &&
        frames.every(
          (frame) =>
            Math.abs(frame.inlineSize - width * 0.95) < 0.5 &&
            (frame.width === 0 || (frame.x >= 0 && frame.right <= width)),
        )
      );
    })
    .toBe(true);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth))
    .toBeLessThanOrEqual(0);
}
