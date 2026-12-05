import { expect, test } from '@playwright/test';

const exam = '/ja/study/saa-c03/?mode=exam';
const implementations = [
  '/ja/study/fundamentals/cloud-concepts/slides/1/',
  '/ja/study/fundamentals/cloud-concepts/final/1/',
  '/ja/study/applied/orders-api-latency/slides/',
  '/ja/study/applied/services/cloudwatch-order-api-observability/slides/',
  '/ja/study/clf-c02/learn/cloud-concepts/slides/',
  '/ja/assessment/',
  '/ja/account/settings/',
  exam,
];

test('terms are available before consent and direct learning links require acceptance', async ({
  page,
}) => {
  await page.goto('/ja/');
  await expect(page.getByRole('link', { name: '利用規約', exact: true })).toBeVisible();
  await page.goto('/ja/terms/');
  await expect(page.getByRole('heading', { level: 1, name: '利用規約' })).toBeVisible();
  await expect(page.locator('article h2')).toHaveCount(6);

  await page.goto('/ja/study/saa-c03/');
  await expect(page.getByRole('heading', { name: /Solutions Architect/ })).toBeVisible();
  await page.getByRole('link', { name: '教材を開く' }).click();
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();

  for (const path of implementations) {
    await page.goto(path);
    await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  }
});

test('accepting terms preserves the requested exam and does not enable analytics', async ({ page }) => {
  await page.goto('/ja/');
  await page
    .getByRole('region', { name: 'Cookie設定' })
    .getByRole('button', { name: '必要なもののみ', exact: true })
    .click();

  await page.goto(exam);
  const agree = page.getByRole('button', { name: '規約に同意して開始' });
  await expect(agree).toBeVisible();
  await page.getByRole('link', { name: '学習の入口に戻る' }).click();
  await expect(page).toHaveURL(/\/ja\/study\/$/);

  await page.goto(exam);
  await agree.click();
  await expect(agree).toHaveCount(0);
  await expect(page).toHaveURL(/\/ja\/study\/saa-c03\/\?mode=exam$/);
  await expect(page.locator('#katana-analytics')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('katana-aws:cookie-consent'))).toBe('denied');

  await page.reload();
  await expect(page.locator('main')).not.toHaveAttribute('aria-busy', 'true');
  await expect(agree).toHaveCount(0);
});

test('direct qualification unit access hides the lesson until terms are accepted', async ({ page }) => {
  const unit = '/ja/study/saa-c03/learn/secure-architecture/';
  await page.goto(unit);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  await expect(page.locator('.qualification-lesson')).toHaveCount(0);
  await expect(page.getByRole('group', { name: /請求書API/u })).toHaveCount(0);

  await page.getByRole('button', { name: '規約に同意して開始' }).click();
  await expect(page.locator('.qualification-lesson')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'セキュアなアーキテクチャを設計する' })).toBeVisible();
  await expect(page.getByRole('group', { name: /請求書API/u })).toBeVisible();
});
