import { expect, test } from '@playwright/test';

test('global cookie choice gates analytics, persists and can be revoked', async ({ page }) => {
  await page.goto('/ja/');
  const banner = page.getByRole('region', { name: 'Cookie設定' });
  await expect(banner).toBeVisible();
  await expect(page.locator('#katana-analytics')).toHaveCount(0);
  await banner.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await page.reload();
  await expect(banner).toHaveCount(0);
  await expect(page.locator('#katana-analytics')).toHaveCount(0);
  await page.getByRole('button', { name: 'Cookie設定', exact: true }).click();
  await banner.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  await expect(page.locator('#katana-analytics')).toHaveCount(1);
  await expect(page.locator('#katana-analytics')).toHaveAttribute(
    'src',
    'https://www.googletagmanager.com/gtm.js?id=GTM-NZ5GFJT5',
  );
  await page.goto('/ja/certifications/saa-c03/');
  await expect(banner).toHaveCount(0);
  await page.getByRole('button', { name: 'Cookie設定', exact: true }).click();
  await banner.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await expect(page.locator('#katana-analytics')).toHaveCount(0);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('katana-aws:cookie-consent')))
    .toBe('denied');
});

test('cookie banner fits mobile and stays available on account routes', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/ja/login/');
  await expect(page.getByRole('region', { name: 'Cookie設定' })).toBeVisible();
  await page.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  await expect(page.locator('#katana-analytics')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('revocation in another tab stops tracking', async ({ page, context }) => {
  await page.goto('/ja/');
  await page.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  const other = await context.newPage();
  await other.goto('/ja/');
  await expect(other.locator('#katana-analytics')).toHaveCount(1);
  await expect(other.locator('#katana-analytics')).toHaveAttribute(
    'src',
    'https://www.googletagmanager.com/gtm.js?id=GTM-NZ5GFJT5',
  );
  await page.getByRole('button', { name: 'Cookie設定', exact: true }).click();
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await expect(other.locator('#katana-analytics')).toHaveCount(0);
  await expect
    .poll(() => other.evaluate(() => localStorage.getItem('katana-aws:cookie-consent')))
    .toBe('denied');
});

test('analytics choice opens global consent instead of showing an ineffective check', async ({
  page,
}) => {
  await page.goto('/ja/privacy/');
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  const analytics = page.getByRole('checkbox', {
    name: 'GA4 によるアクセス計測を許可する',
    exact: true,
  });
  await analytics.click();
  await expect(analytics).not.toBeChecked();
  await expect(page.getByRole('region', { name: 'Cookie設定' })).toBeVisible();
  await page.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  await expect(analytics).toBeChecked();
});

test('accept all reapplies analytics after a separate analytics opt-out', async ({ page }) => {
  await page.goto('/ja/privacy/');
  await page.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  const analyticsDisabled = () => page.evaluate(() => window['ga-disable-G-YR4RKMED5K' as keyof Window]);
  await expect.poll(analyticsDisabled).toBe(false);
  const analytics = page.getByRole('checkbox', {
    name: 'GA4 によるアクセス計測を許可する',
    exact: true,
  });
  await expect(analytics).toBeChecked();
  await page
    .context()
    .addCookies([
      { name: '_ga_YR4RKMED5K', value: 'test', url: 'http://127.0.0.1:5273' },
      { name: '_ga_XS97G1267H', value: 'test', url: 'http://127.0.0.1:5273' },
    ]);
  await analytics.uncheck();
  await expect(analytics).not.toBeChecked();
  await expect.poll(analyticsDisabled).toBe(true);
  await expect
    .poll(async () =>
      (await page.context().cookies('http://127.0.0.1:5273')).some(
        ({ name }) => name === '_ga_YR4RKMED5K' || name === '_ga_XS97G1267H',
      ),
    )
    .toBe(false);
  await page.getByRole('button', { name: 'Cookie設定', exact: true }).click();
  await page.getByRole('button', { name: 'アクセス解析・広告を許可', exact: true }).click();
  await expect(analytics).toBeChecked();
  await expect.poll(analyticsDisabled).toBe(false);
});
