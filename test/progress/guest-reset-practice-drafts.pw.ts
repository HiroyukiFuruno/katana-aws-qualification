import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';
import { allowGuestStorage } from './guest-exam.helpers';

const practiceDraftPrefix = 'katana.practice-draft.v1.guest.';

test('guest reset clears practice drafts from another certification', async ({ browser }) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/saa-c03/?mode=study');
    await allowGuestStorage(page);
    await page.getByRole('button', { name: '学習を始める', exact: true }).click();
    await expect(page.locator('input[name="answer"]').first()).toBeVisible();
    await page.locator('input[name="answer"]').first().check();
    await expect
      .poll(() =>
        page.evaluate(
          (prefix) => Object.keys(localStorage).some((key) => key.startsWith(prefix)),
          practiceDraftPrefix,
        ),
      )
      .toBe(true);

    await page.goto('/ja/study/clf-c02/?mode=study');
    await acceptTermsIfNeeded(page);
    await page.getByRole('button', { name: '設定', exact: true }).click();
    await page.getByRole('button', { name: '学習データをリセット' }).click();
    await page.getByRole('dialog').getByRole('button', { name: '削除する' }).click();
    await expect(page.getByText('学習データをリセットしました。')).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(
          (prefix) => Object.keys(localStorage).some((key) => key.startsWith(prefix)),
          practiceDraftPrefix,
        ),
      )
      .toBe(false);
  } finally {
    await context.close();
  }
});

test('guest reset clears the active review session and review draft', async ({ browser }) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/saa-c03/?mode=study');
    await allowGuestStorage(page);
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
    await page.reload();
    await acceptTermsIfNeeded(page);
    await page.getByRole('button', { name: '誤回答', exact: true }).click();
    await page.getByRole('button', { name: '復習を始める', exact: true }).click();
    await expect(page.locator('input[name="answer"]').first()).toBeVisible();
    await page.locator('input[name="answer"]').first().check();
    await expect
      .poll(() =>
        page.evaluate(
          (prefix) =>
            Object.keys(localStorage).some((key) => key.endsWith('.review') && key.startsWith(prefix)),
          practiceDraftPrefix,
        ),
      )
      .toBe(true);

    await page.getByRole('button', { name: '設定', exact: true }).click();
    await page.getByRole('button', { name: '学習データをリセット' }).click();
    await page.getByRole('dialog').getByRole('button', { name: '削除する' }).click();
    await expect(page.getByText('学習データをリセットしました。')).toBeVisible();
    await page.getByRole('button', { name: '誤回答', exact: true }).click();
    await expect(page.getByText('現在の問題セットに誤答履歴はありません。')).toBeVisible();
    await expect(page.getByRole('button', { name: '復習を始める', exact: true })).toHaveCount(0);
  } finally {
    await context.close();
  }
});
