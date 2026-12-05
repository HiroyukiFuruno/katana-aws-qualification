import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';

test('a learner can retry a wrong qualification checkpoint without reloading', async ({ page }) => {
  await page.goto('/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const main = page.getByRole('main');
  await main.locator('input[value="a"]').check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('不正解');
  await main.getByRole('button', { name: 'もう一度回答' }).click();
  await main.locator('input[value="b"]').check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');
});
