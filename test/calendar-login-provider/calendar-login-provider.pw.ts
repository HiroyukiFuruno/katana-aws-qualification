import { expect, test } from '@playwright/test';

test('renders loading before auth resolution and ignores stale provider responses', async ({ page }) => {
  await page.goto('/test/calendar-login-provider/calendar-login-provider-harness.html');
  const output = page.locator('output');
  await expect(output).toHaveAttribute('data-status', 'loading');
  await page.getByRole('button', { name: 'Switch session' }).click();
  await expect(output).toHaveAttribute('data-status', 'loading');
  await page.evaluate(() => window.calendarLoginHarness.resolve(0, 'google'));
  await expect(output).toHaveAttribute('data-status', 'loading');
  await page.evaluate(() => window.calendarLoginHarness.resolve(1, 'microsoft'));
  await expect(output).toHaveAttribute('data-provider', 'outlook');

  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(output).toHaveAttribute('data-provider', 'unknown');
});
