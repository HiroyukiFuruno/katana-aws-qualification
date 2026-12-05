import { expect, test } from '@playwright/test';

test('legacy fundamentals direct URLs stay behind terms before redirecting', async ({ page }) => {
  await page.goto('/ja/study/fundamentals?unit=fundamentals.cloud-concepts');
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  await expect(page).toHaveURL(/\/ja\/study\/fundamentals\/?\?unit=fundamentals\.cloud-concepts$/);
  await page.getByRole('button', { name: '規約に同意して開始' }).click();
  await expect(page).toHaveURL(/\/ja\/study\/fundamentals\/cloud-concepts\/slides\/1\/?$/);
});

test('retired and unknown-version fundamentals URLs stay behind terms before redirecting', async ({
  page,
}) => {
  for (const path of [
    '/ja/study/fundamentals/cloud-concepts/slides/9/',
    `/ja/study/fundamentals/cloud-concepts/slides/1/?version=${'a'.repeat(64)}`,
  ]) {
    await page.goto(path);
    await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
    await expect(page).toHaveURL((url) => `${url.pathname}${url.search}` === path);
  }
});
