import { expect, test } from '@playwright/test';
import { loadStaticHistoricalDelivery } from '../../scripts/history-resume-static-loader';
import type { DeliveryUnitAsset } from '../../src/fundamentals/delivery/artifactTypes';
import { acceptTermsIfNeeded, finishLessonFinal, lessonPrefix } from './fundamentals.helpers';
import { archivedAsset, archivedGuestFinal } from './fundamentals-edition.fixture';

test('guest archived records remain resumable when the current index omits the old version', async ({
  page,
}) => {
  const key = `${lessonPrefix}${archivedAsset.unit.id}.${archivedAsset.contentVersion}`;
  const raw = JSON.stringify(archivedGuestFinal(false));
  await page.goto('/ja/study/fundamentals/');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), { key, raw });
  await page.reload();
  const archived = page.locator('.lesson-archived-records');
  await archived.locator('summary').click();
  await expect(archived.getByRole('link', { name: '学習を続ける' })).toBeVisible();
  await archived.getByRole('link', { name: '学習を続ける' }).click();
  await page.goto(
    `/ja/study/fundamentals/cloud-concepts/final/1/?version=${archivedAsset.contentVersion}`,
  );
  await acceptTermsIfNeeded(page);
  await expect(page).toHaveURL(/\/ja\/study\/fundamentals\/cloud-concepts\/final\/1\/\?version=/);
  const firstQuestion = loadStaticHistoricalDelivery(
    archivedAsset.unit.id,
    archivedAsset.contentVersion,
    'ja',
  ).finalQuestions[0];
  if (!firstQuestion) throw new Error('Missing archived final question fixture.');
  await expect(page.locator('.lesson-assessment-prompt')).toHaveText(firstQuestion.prompt);
  for (const choice of firstQuestion.choices) {
    await expect(page.locator('label').filter({ hasText: choice.text })).toBeVisible();
    await expect(
      page.locator(`fieldset input[name="${firstQuestion.id}"][value="${choice.id}"]`),
    ).toBeChecked({ checked: firstQuestion.correct.includes(choice.id) });
  }
  await finishLessonFinal(page, archivedAsset as unknown as DeliveryUnitAsset, 12, { start: false });
  await expect(page.locator('.lesson-result-pass')).toBeVisible();
  await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');
  await page.reload();
  await expect(page.locator('.lesson-result-pass')).toBeVisible();
  await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');
});
