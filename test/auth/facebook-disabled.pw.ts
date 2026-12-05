import { expect, test } from '@playwright/test';

test('Facebook is absent from the login UI when its feature flag is disabled', async ({ page }) => {
  await page.goto('/ja/login/');
  await expect(page.getByRole('button', { name: 'GitHubでログイン' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Facebookでログイン' })).toHaveCount(0);
  await expect(page.locator('[data-provider="facebook"]')).toHaveCount(0);
});
