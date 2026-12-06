import { expect, test } from '@playwright/test';

test('does not save an answer twice after a pending save and session refresh', async ({ page }) => {
  await page.goto('/test/course-navigation-harness.html?delay=1');
  await page.getByRole('button', { name: 'Start draft' }).click();
  await page.getByRole('radio', { name: /Answer A/ }).check();
  await page.locator('form button.primary').click();
  await expect(page.getByTestId('save-calls')).toHaveText('1');

  await page.getByRole('button', { name: 'Refresh elapsed' }).click();
  await page.getByRole('button', { name: 'Review' }).click();
  await page.getByRole('button', { name: 'Study' }).click();
  await page.locator('form button.primary').click();
  await expect(page.getByTestId('save-calls')).toHaveText('1');

  await page.getByRole('button', { name: 'Release save' }).click();
  await expect(page.getByTestId('history-count')).toHaveText('1');
  await expect(page.getByTestId('answered')).toHaveText('yes');
});
