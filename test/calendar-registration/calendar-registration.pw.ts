import { expect, test } from '@playwright/test';

test('one explicit click delivers once and does not auto-retry unknown', async ({ page }) => {
  await page.goto('/test/calendar-registration/calendar-registration-harness.html');
  await page.getByRole('button', { name: 'Add activities to a calendar' }).click();
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(1);
  await page.evaluate(() => window.calendarRegistrationHarness.resolve('unknown'));
  await expect(page.getByRole('status')).toContainText('result is unknown');
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(1);
});

test('double click and input changes during delivery do not create a second request', async ({
  page,
}) => {
  let releasePreview!: () => void;
  const previewBlocked = new Promise<void>((resolve) => {
    releasePreview = resolve;
  });
  await page.route('**/calendarPreview.ts*', async (route) => {
    await previewBlocked;
    await route.continue();
  });
  await page.goto('/test/calendar-registration/calendar-registration-harness.html');
  const action = page.getByRole('button', { name: 'Add activities to a calendar' });
  await action.evaluate((button) => {
    button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await page.evaluate(() => window.calendarRegistrationHarness.changeInput());
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(0);
  releasePreview();
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(1);
  await page.evaluate(() => window.calendarRegistrationHarness.resolve('created'));
  const request = await page.evaluate(() => window.calendarRegistrationHarness.requests[0]);
  expect(request).toMatchObject({
    activityIds: ['lesson-1'],
    mode: { kind: 'all-day' },
    learningPlanRevision: 3,
  });
});

test('preview input errors do not call deliver', async ({ page }) => {
  await page.goto('/test/calendar-registration/calendar-registration-harness.html');
  await page.evaluate(() => window.calendarRegistrationHarness.rejectPreview());
  await page.getByRole('button', { name: 'Add activities to a calendar' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(0);
});

test('retryable result does not automatically deliver again', async ({ page }) => {
  await page.goto('/test/calendar-registration/calendar-registration-harness.html');
  await page.getByRole('button', { name: 'Add activities to a calendar' }).click();
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(1);
  await page.evaluate(() => window.calendarRegistrationHarness.resolve('retryable'));
  await expect
    .poll(() => page.evaluate(() => window.calendarRegistrationHarness.requests.length))
    .toBe(1);
});
