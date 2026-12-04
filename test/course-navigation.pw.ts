import { expect, test } from '@playwright/test';

test('tab navigation updates URL and browser back/reload restore the selected tab', async ({ page }) => {
  await page.goto('/test/course-navigation-harness.html?mode=exam&ref=dashboard#course');
  await page.evaluate(() => history.replaceState({ marker: 'keep' }, '', location.href));
  await expect(page.getByTestId('page')).toHaveText('exam');
  await page.getByRole('button', { name: 'Review' }).click();
  await expect.poll(() => page.evaluate(() => history.state?.marker)).toBe('keep');
  await expect(page).toHaveURL(/course-navigation-harness\.html\?mode=review&ref=dashboard#course$/);
  await expect(page.getByTestId('page')).toHaveText('review');
  await page.getByRole('button', { name: 'Start draft' }).click();
  await expect(page.getByTestId('draft')).toHaveText('active');
  await page.getByRole('radio', { name: /Answer A/ }).check();
  await page.getByRole('button', { name: 'Study' }).click();
  await page.getByRole('button', { name: 'Review' }).click();
  await expect(page.getByRole('radio', { name: /Answer A/ })).toBeChecked();
  await expect(page.getByTestId('selected')).toHaveText('a');
  await expect.poll(() => page.getByTestId('elapsed').textContent()).toMatch(/[1-9]/);
  const answeredElapsed = await page.getByTestId('elapsed').textContent();
  await page.locator('form button.primary').click();
  await page.getByRole('button', { name: 'Study' }).click();
  await page.getByRole('button', { name: 'Review' }).click();
  await expect(page.getByTestId('history-count')).toHaveText('1');
  await expect(page.getByTestId('answered')).toHaveText('yes');
  await expect(page.locator('section[aria-labelledby="question-title"] [role="status"]')).toBeVisible();
  await expect(page.getByTestId('elapsed')).toHaveText(/\d+/);
  expect(Number(await page.getByTestId('elapsed').textContent())).toBeLessThanOrEqual(
    Number(answeredElapsed ?? '0') + 1,
  );
  await expect(page.getByTestId('history-count')).toHaveText('1');
  for (let index = 0; index < 5; index += 1) await page.goBack();
  await expect(page).toHaveURL(/course-navigation-harness\.html\?mode=exam&ref=dashboard#course$/);
  await expect(page.getByTestId('page')).toHaveText('exam');
  await expect(page.getByTestId('draft')).toHaveText('closed');
  await page.goForward();
  await expect(page.getByTestId('page')).toHaveText('review');
  await expect(page.getByTestId('draft')).toHaveText('active');
  await expect(page.locator('section[aria-labelledby="question-title"] [role="status"]')).toBeVisible();
  await expect(page.getByTestId('history-count')).toHaveText('1');
  await page.locator('form button.primary').click();
  await expect(page.getByTestId('session-index')).toHaveText('1');
  await expect(page.getByTestId('history-count')).toHaveText('1');
  await page.reload();
  await expect(page.getByTestId('page')).toHaveText('review');
  await expect(page.getByTestId('draft')).toHaveText('closed');
  await page.getByRole('button', { name: 'Study' }).click();
  await expect.poll(() => page.evaluate(() => history.state?.marker)).toBe('keep');
  await expect(page).toHaveURL(/course-navigation-harness\.html\?ref=dashboard#course$/);
  await expect(page.getByTestId('page')).toHaveText('study');
  await page.getByRole('button', { name: 'Reset URL' }).click();
  await expect.poll(() => page.evaluate(() => history.state?.marker)).toBe('keep');
  await expect(page.getByTestId('page')).toHaveText('study');
  await expect(page.getByTestId('draft')).toHaveText('closed');
});

test('study and review keep separate QuestionCard state for the same question', async ({ page }) => {
  await page.goto('/test/course-navigation-harness.html?ref=dashboard#course');
  await page.getByRole('button', { name: 'Start draft' }).click();
  await page.getByRole('radio', { name: /Answer A/ }).check();
  await page.getByRole('button', { name: 'Review' }).click();
  await page.getByRole('button', { name: 'Start draft' }).click();
  await page.getByRole('radio', { name: /Answer B/ }).check();
  await page.getByRole('button', { name: 'Study' }).click();
  await expect(page.getByRole('radio', { name: /Answer A/ })).toBeChecked();
  await page.getByRole('button', { name: 'Review' }).click();
  await expect(page.getByRole('radio', { name: /Answer B/ })).toBeChecked();
});
