import { expect, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { qualificationSlideHref } from '../../src/qualificationLearning/routes';
import { acceptTermsIfNeeded } from './course';

async function openLesson(page: Parameters<typeof acceptTermsIfNeeded>[0], path: string) {
  await page.goto(path);
  await acceptTermsIfNeeded(page);
}

test('a guest who permits storage can resume an answered qualification checkpoint', async ({ page }) => {
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await openLesson(
    page,
    '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1',
  );
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const main = page.getByRole('main');
  await main.locator('input[value="b"]').check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');
  await page.reload();
  await expect(main.getByRole('status')).toHaveText('正解');
  await expect(main.locator('input[value="b"]')).toBeChecked();
  await expect(page.getByRole('button', { name: '次へ', exact: true })).toBeEnabled();
  await main.getByRole('button', { name: 'もう一度回答' }).click();
  await main.locator('input[value="a"]').check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('不正解');
  await page.reload();
  await expect(main.getByRole('status')).toHaveText('不正解');
});

test('without guest storage permission a qualification answer is temporary', async ({ page }) => {
  await openLesson(
    page,
    '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1',
  );
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const main = page.getByRole('main');
  await main.locator('input[value="b"]').check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');
  await page.reload();
  await expect(main.getByRole('button', { name: '回答を確認' })).toBeVisible();
  await expect(main.locator('input[value="b"]')).not.toBeChecked();
});

test('guest slide position resumes on a fresh unit visit', async ({ page }) => {
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await openLesson(page, '/ja/study/saa-c03/learn/secure-architecture/slides/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('button', { name: '次へ', exact: true }).click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '2');
  await openLesson(page, '/ja/study/saa-c03/learn/secure-architecture/slides/');
  await expect(page.getByRole('progressbar')).toHaveAttribute('value', '2');
});

test('switching language keeps a saved answer when the Japanese source is unchanged', async ({
  page,
}) => {
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await openLesson(
    page,
    qualificationSlideHref('ja', 'saa-c03', 'secure-architecture', 'check/saa-secure-1'),
  );
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('main').locator('input[value="b"]').check();
  await page.getByRole('button', { name: '回答を確認' }).click();
  await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
  await openLesson(
    page,
    qualificationSlideHref('en', 'saa-c03', 'secure-architecture', 'check/saa-secure-1'),
  );
  await expect(page.getByRole('main').getByRole('status')).toHaveText(messages.en.correct);
});

test('a guest can resolve a concurrent save using the stored progress', async ({ context, page }) => {
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  const second = await context.newPage();
  const url = qualificationSlideHref('ja', 'saa-c03', 'secure-architecture', 'check/saa-secure-1');
  await openLesson(page, url);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await openLesson(second, url);
  await expect(page.locator('input[value="b"]')).toBeEnabled();
  await expect(second.locator('input[value="a"]')).toBeEnabled();
  await page.locator('input[value="b"]').check();
  await expect(page.getByRole('button', { name: '回答を確認' })).toBeEnabled();
  await second.locator('input[value="a"]').check();
  await expect(second.getByText(messages.ja.progressStorageConflictTitle)).toBeVisible();
  await expect(second.getByText(messages.ja.qualificationUseSavedWarning)).toBeVisible();
  await second.getByRole('button', { name: messages.ja.progressStorageConflictUseStored }).click();
  await expect(second.locator('input[value="b"]')).toBeChecked();
  await expect(second.getByText(messages.ja.progressStorageConflictTitle)).toHaveCount(0);
});

test('a guest position conflict keeps another tab answer after using current progress', async ({
  context,
  page,
}) => {
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  const second = await context.newPage();
  const startUrl = qualificationSlideHref('ja', 'saa-c03', 'secure-architecture');
  const checkpointUrl = qualificationSlideHref(
    'ja',
    'saa-c03',
    'secure-architecture',
    'check/saa-secure-1',
  );
  await openLesson(page, startUrl);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await openLesson(second, checkpointUrl);
  await expect(second.locator('input[value="b"]')).toBeEnabled();

  await second.locator('input[value="b"]').check();
  await second.getByRole('button', { name: '回答を確認' }).click();
  await expect(second.getByRole('main').getByRole('status')).toHaveText('正解');

  await page.getByRole('button', { name: '次へ', exact: true }).click();
  await expect(page.getByText(messages.ja.progressStorageConflictTitle)).toBeVisible();
  await page.getByRole('button', { name: messages.ja.progressStorageConflictUseCurrent }).click();

  await openLesson(page, checkpointUrl);
  await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
  await expect(page.locator('input[value="b"]')).toBeChecked();
  await second.close();
});
