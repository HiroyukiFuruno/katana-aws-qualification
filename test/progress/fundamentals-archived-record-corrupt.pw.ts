import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded, lessonPrefix } from './fundamentals.helpers';
import { archivedAsset, archivedGuestFinal } from './fundamentals-edition.fixture';

test('a corrupt archived asset stays retained but is not offered as resumable', async ({ page }) => {
  const key = `${lessonPrefix}${archivedAsset.unit.id}.${archivedAsset.contentVersion}`;
  await page.goto('/ja/study/fundamentals/');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), {
    key,
    raw: JSON.stringify(archivedGuestFinal(false)),
  });
  await page.reload();
  await acceptTermsIfNeeded(page);

  const archived = page.locator('.lesson-archived-records');
  await archived.locator('summary').click();
  await expect(archived.getByRole('status')).toContainText('教材原本を確認できない');
  await expect(archived.getByRole('link', { name: '学習を続ける', exact: true })).toHaveCount(0);
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).not.toBeNull();
});
