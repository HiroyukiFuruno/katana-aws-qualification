import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded, openMemberCourse } from './course';
import { createSessions, setRealSession } from './sessions';

const checkpoint = '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1';
async function openCheckpoint(page: Parameters<typeof setRealSession>[0]) {
  await page.goto(checkpoint);
  await acceptTermsIfNeeded(page);
}

test('member reset clears a qualification answer after returning through settings', async ({ page }) => {
  const [member] = await createSessions();
  await page.goto('/ja/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await setRealSession(page, member);
  await openCheckpoint(page);
  const main = page.getByRole('main');
  await main.locator('input[value="b"]').check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');

  await page.goto('/ja/study/saa-c03/?mode=study');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '設定', exact: true }).click();
  await page.getByRole('button', { name: '学習データをリセット' }).click();
  await page.getByRole('dialog').getByRole('button', { name: '削除する' }).click();
  await expect(page.getByText('学習データをリセットしました。')).toBeVisible();

  await openCheckpoint(page);
  const returned = page.getByRole('main');
  await expect(returned.getByRole('status')).toHaveCount(0);
  await expect(returned.locator('input[value="b"]')).not.toBeChecked();
});

test('member reset clears an unsent qualification choice after a failed save', async ({ page }) => {
  const [member] = await createSessions();
  await page.goto('/ja/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await setRealSession(page, member);
  await openCheckpoint(page);
  const main = page.getByRole('main');
  await expect(main.locator('input[value="a"]')).toBeEnabled();
  await page.context().setOffline(true);
  await main.locator('input[value="a"]').check();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.context().setOffline(false);

  await page.goto('/ja/study/saa-c03/?mode=study');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '設定', exact: true }).click();
  await page.getByRole('button', { name: '学習データをリセット' }).click();
  await page.getByRole('dialog').getByRole('button', { name: '削除する' }).click();
  await expect(page.getByText('学習データをリセットしました。')).toBeVisible();

  await openCheckpoint(page);
  await expect(page.getByRole('main').locator('input[value="a"]')).not.toBeChecked();
});

test('member reset clears an unsent choice in another tab', async ({ browser }) => {
  const [member] = await createSessions();
  const context = await browser.newContext();
  const draftPage = await context.newPage();
  const resetPage = await context.newPage();
  try {
    for (const page of [draftPage, resetPage]) {
      await page.goto('/ja/');
      const consent = page.getByRole('button', { name: '必要なもののみ' });
      if (await consent.count()) await consent.click();
      await setRealSession(page, member);
    }
    await openCheckpoint(draftPage);
    const draftMain = draftPage.getByRole('main');
    await expect(draftMain.locator('input[value="a"]')).toBeEnabled();
    await draftPage.context().setOffline(true);
    await draftMain.locator('input[value="a"]').check();
    await expect(draftPage.getByRole('alert')).toBeVisible();
    await draftPage.context().setOffline(false);

    await resetPage.goto('/ja/study/saa-c03/');
    await openMemberCourse(resetPage, member);
    await resetPage.getByRole('button', { name: '設定', exact: true }).click();
    await resetPage.getByRole('button', { name: '学習データをリセット' }).click();
    await resetPage.getByRole('dialog').getByRole('button', { name: '削除する' }).click();
    await expect(resetPage.getByText('学習データをリセットしました。')).toBeVisible();

    await openCheckpoint(draftPage);
    await expect(draftPage.getByRole('main').locator('input[value="a"]')).not.toBeChecked();
  } finally {
    await context.close();
  }
});

test('guest consent withdrawal clears a draft before another tab re-consents', async ({ browser }) => {
  const context = await browser.newContext();
  const draftPage = await context.newPage();
  const settingsPage = await context.newPage();
  try {
    await draftPage.goto('/ja/');
    await draftPage.getByRole('button', { name: '必要なもののみ' }).click();
    await openCheckpoint(draftPage);
    await draftPage.getByRole('main').locator('input[value="a"]').check();

    await settingsPage.goto('/ja/dashboard/');
    const storage = settingsPage.locator('details.dashboard-storage-control');
    await storage.locator('summary').click();
    await storage.locator('input[type="checkbox"]').uncheck();
    await storage.locator('summary').click();
    await storage.locator('input[type="checkbox"]').check();

    await openCheckpoint(draftPage);
    await expect(draftPage.getByRole('main').locator('input[value="a"]')).not.toBeChecked();
    await draftPage.getByRole('main').locator('input[value="b"]').check();
    await openCheckpoint(draftPage);
    await expect(draftPage.getByRole('main').locator('input[value="b"]')).toBeChecked();
  } finally {
    await context.close();
  }
});
test('initial guest consent prompt does not publish a reset marker', async ({ page }) => {
  await openCheckpoint(page);
  const markers = await page.evaluate(() =>
    Object.keys(localStorage).filter((key) => key.startsWith('katana.qualification-draft.v1.reset.')),
  );
  expect(markers).toEqual([]);
});
test('member draft scope survives reload and clears after the server accepts the answer', async ({
  page,
}) => {
  const [member] = await createSessions();
  await page.goto('/ja/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await setRealSession(page, member);
  await openCheckpoint(page);
  await expect(page.getByRole('main').locator('input[value="a"]')).toBeEnabled();
  await page.context().setOffline(true);
  await page.getByRole('main').locator('input[value="a"]').check();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.context().setOffline(false);

  await page.reload();
  await expect(page.getByRole('main').locator('input[value="a"]')).toBeChecked();
  await page.getByRole('main').getByRole('button', { name: '回答を確認' }).click();
  await expect(page.getByRole('main').getByRole('status')).toBeVisible();

  await page.reload();
  const draftKeys = await page.evaluate(() =>
    Object.keys(sessionStorage).filter((key) => key.startsWith('katana.qualification-draft.v1.member.')),
  );
  expect(draftKeys).toEqual([]);
});
