import { expect, test } from '@playwright/test';
import { allowGuestStorage } from './guest-exam.helpers';

const prefix = 'katana.practice-draft.v1.guest.';

async function selected(page: import('@playwright/test').Page) {
  const choices = page.locator('input[name="answer"]');
  await choices.first().check();
  return choices.first().inputValue();
}

async function draft(page: import('@playwright/test').Page, mode: string) {
  return page.evaluate(
    ({ key, mode }) => {
      const name = Object.keys(localStorage).find(
        (item) => item.startsWith(key) && item.endsWith(`.${mode}`),
      );
      return name ? localStorage.getItem(name) : undefined;
    },
    { key: prefix, mode },
  );
}

test('study round trip preserves state and review draft restores after reload', async ({ browser }) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/saa-c03/');
    await allowGuestStorage(page);
    await page.getByRole('button', { name: '学習を始める', exact: true }).click();
    const title = await page.locator('#question-title').textContent();
    const studyValue = await selected(page);
    await expect.poll(() => draft(page, 'study')).not.toBeUndefined();
    await page.locator('.course-nav').getByRole('button', { name: '誤回答', exact: true }).click();
    await expect(page).toHaveURL(/mode=review/);
    await page.locator('.course-nav').getByRole('button', { name: '学ぶ', exact: true }).click();
    await expect(page.locator('#question-title')).toHaveText(title ?? '');
    await expect(page.locator(`input[name="answer"][value="${studyValue}"]`)).toBeChecked();

    await page.evaluate(async () => {
      const { loadQuestions } = await import('/src/questions.ts');
      const { saveAttempt } = await import('/src/history.ts');
      const question = (await loadQuestions('courses/saa-c03/questions.json')).find(
        (item) => !item.format && item.correct.length === 1,
      );
      if (!question) throw new Error('A single-answer question is required.');
      const wrong = question.choices.find((choice) => !question.correct.includes(choice.id));
      if (!wrong) throw new Error('A wrong choice is required.');
      await saveAttempt(question, [wrong.id], 'study', 1, 'saa-c03');
    });
    await page.locator('.course-nav').getByRole('button', { name: '誤回答', exact: true }).click();
    await page.getByRole('button', { name: '復習を始める', exact: true }).click();
    const reviewValue = await selected(page);
    await expect.poll(() => draft(page, 'review')).not.toBeUndefined();
    await page.reload();
    await expect(page.locator('#question-title')).toBeVisible();
    await expect(page.locator(`input[name="answer"][value="${reviewValue}"]`)).toBeChecked();
  } finally {
    await context.close();
  }
});

test('practice draft waits for all banks and preserves randomized choice order', async ({ page }) => {
  await page.goto('/ja/study/saa-c03/');
  await allowGuestStorage(page);
  await page.getByRole('button', { name: '学習を始める', exact: true }).click();
  const choices = page.locator('input[name="answer"]');
  await expect(choices.first()).toBeVisible();
  const order = await choices.evaluateAll((inputs) => inputs.map((input) => input.value));
  await choices.first().check();
  await expect.poll(() => draft(page, 'study')).not.toBeUndefined();

  await page.route('**/courses/saa-c03/questions.json', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.continue();
  });
  await page.reload();
  await expect(page.locator('#question-title')).toBeVisible();
  await expect
    .poll(() =>
      page.locator('input[name="answer"]').evaluateAll((inputs) => inputs.map((input) => input.value)),
    )
    .toEqual(order);
  await expect(page.locator(`input[name="answer"][value="${order[0]}"]`)).toBeChecked();
});
