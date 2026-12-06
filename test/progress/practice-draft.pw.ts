import { expect, type Page, test } from '@playwright/test';
import { allowGuestStorage, historyKey } from './guest-exam.helpers';

const draftPrefix = 'katana.practice-draft.v1.guest.';

async function answerFirstChoice(page: Page) {
  const grade = page.getByRole('button', { name: '採点する', exact: true });
  const choices = page.locator('input[name="answer"]');
  if (await choices.count()) {
    await choices.first().check();
    if (!(await grade.isEnabled())) await choices.nth(1).check();
    return choices.first();
  }
  const fields = page.locator('.structured-answer-fields select');
  const first = fields.first();
  const value = await first.locator('option:not([value=""])').first().getAttribute('value');
  if (!value) throw new Error('The study question has no answer option.');
  await first.selectOption(value);
  return first;
}

async function savedDraft(page: Page, mode = 'study') {
  return page.evaluate(
    ({ prefix, mode }) => {
      const key = Object.keys(localStorage).find(
        (item) => item.startsWith(prefix) && item.endsWith(`.${mode}`),
      );
      return key ? { key, value: localStorage.getItem(key) } : undefined;
    },
    { prefix: draftPrefix, mode },
  );
}

test('consented guest study restores an unsent answer after reload and clears it after submit', async ({
  browser,
}) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/saa-c03/');
    await allowGuestStorage(page);
    await page.getByRole('button', { name: '学習を始める', exact: true }).click();
    await expect(page.locator('#question-title')).toBeVisible();

    const title = await page.locator('#question-title').textContent();
    const answer = await answerFirstChoice(page);
    const answerValue = await answer.inputValue();
    await expect
      .poll(async () => {
        const saved = await savedDraft(page);
        if (!saved?.value) return 0;
        const value = JSON.parse(saved.value) as { selections?: Record<string, string[]> };
        return Object.keys(value.selections ?? {}).length;
      })
      .toBeGreaterThan(0);
    const saved = await savedDraft(page);
    if (!saved?.value) throw new Error('The unsent study draft was not saved.');
    const beforeReload = JSON.parse(saved.value) as { questions: unknown[]; index: number };
    expect(beforeReload.index).toBe(0);

    await page.reload();
    await expect(page.locator('#question-title')).toHaveText(title ?? '');
    if (
      (await answer.getAttribute('type')) === 'radio' ||
      (await answer.getAttribute('type')) === 'checkbox'
    ) {
      await expect
        .poll(() =>
          page
            .locator('input[name="answer"]')
            .evaluateAll(
              (inputs, value) => inputs.some((input) => input.value === value && input.checked),
              answerValue,
            ),
        )
        .toBe(true);
    } else {
      await expect(page.locator('.structured-answer-fields select').first()).toHaveValue(answerValue);
    }

    await page.getByRole('button', { name: '採点する', exact: true }).click();
    await expect(
      page.locator('section[aria-labelledby="question-title"]').getByRole('status'),
    ).toBeVisible();
    await expect.poll(() => savedDraft(page)).toBeUndefined();
    const startedWaiting = await page.evaluate(() => performance.now());
    await page.waitForFunction((start) => performance.now() >= start + 3000, startedWaiting);
    await page.reload();
    await expect(page.locator('#question-title')).toHaveCount(0);
    await expect(page.getByRole('button', { name: '学習を始める', exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('answered study result survives settings round trip without duplicate history', async ({
  browser,
}) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/saa-c03/');
    await allowGuestStorage(page);
    await page.getByRole('button', { name: '学習を始める', exact: true }).click();
    await expect(page.locator('#question-title')).toBeVisible();
    await answerFirstChoice(page);
    await page.getByRole('button', { name: '採点する', exact: true }).click();
    await expect(
      page.locator('section[aria-labelledby="question-title"]').getByRole('status'),
    ).toBeVisible();

    await page.locator('.course-nav').getByRole('button', { name: '設定', exact: true }).click();
    await page.locator('.course-nav').getByRole('button', { name: '学ぶ', exact: true }).click();
    await expect(
      page.locator('section[aria-labelledby="question-title"]').getByRole('status'),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: '採点する', exact: true })).toHaveCount(0);
    await expect
      .poll(() =>
        page.evaluate((key) => {
          const raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw).length : 0;
        }, historyKey),
      )
      .toBe(1);
  } finally {
    await context.close();
  }
});
