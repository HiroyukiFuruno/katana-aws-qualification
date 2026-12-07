import { expect, type Page, test } from '@playwright/test';
import { acceptTerms, runAdapter, signIn } from './helpers';

async function openAccountSettings(page: Page) {
  await page.goto('/ja/account/settings/');
  const settings = page.getByRole('heading', { name: 'アカウント設定', exact: true });
  const agree = page.getByRole('button', { name: '規約に同意して開始', exact: true });
  await expect(settings.or(agree)).toBeVisible();
  if (await agree.isVisible()) await agree.click();
  await expect(settings).toBeVisible();
}

test('real OIDC sign-in, verified session, reload, refresh, home and sign-out', async ({ page }) => {
  await signIn(page);
  await acceptTerms(page);
  await page.goto('/ja/account/settings/');
  await expect(page.getByText('learner@example.test', { exact: true })).toBeVisible();
  const account = await runAdapter<{ id: string }>(page, 'account');
  const refreshed = await runAdapter<{ id: string }>(page, 'refresh');
  expect(refreshed.id).toBe(account.id);
  await page.reload();
  await expect(page.getByText('learner@example.test', { exact: true })).toBeVisible();
  await page.locator('header a.brand').click();
  await expect(page).toHaveURL(/\/ja\/dashboard\/$/);
  await page.getByRole('button', { name: 'アカウントメニュー' }).click();
  await page
    .locator('#account-menu-links')
    .getByRole('button', { name: 'ログアウト', exact: true })
    .click();
  await expect(page).toHaveURL(/\/ja\/$/);
  await page.goto('/ja/dashboard/');
  await expect(page.getByText('learner@example.test', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: '規約に同意して開始', exact: true })).toBeVisible();
  await page.goto('/ja/login/');
  await expect(page).toHaveURL(/\/ja\/login\/$/);
  await expect(page.getByRole('button', { name: 'GitHubでログイン' })).toBeVisible();
});

test('the last identity cannot be removed and its mobile control stays inside the account row', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await signIn(page);
  await openAccountSettings(page);
  expect(await runAdapter<boolean>(page, 'unlinkLast')).toBe(true);
  const unlink = page.getByRole('button', { name: '連携解除', exact: true });
  await expect(unlink).toBeDisabled();
  const identityRow = page.locator('.action-list > li');
  await expect(identityRow).toHaveCount(1);
  const layout = await identityRow.evaluate((row) => {
    const name = row.querySelector('span')?.getBoundingClientRect();
    const button = row.querySelector('button')?.getBoundingClientRect();
    if (!name || !button) throw new Error('連携行に名前または解除ボタンがありません');
    const bounds = row.getBoundingClientRect();
    return {
      separated: button.left - name.right >= 8,
      inside: button.right <= bounds.right && name.left >= bounds.left,
      touchTarget: button.height >= 44,
    };
  });
  expect(layout).toEqual({ separated: true, inside: true, touchTarget: true });
});

test('a different user never inherits the previous session', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await test.step('sign in and confirm the first account', async () => {
    await signIn(page);
    await openAccountSettings(page);
    await expect(page.getByText('learner@example.test', { exact: true })).toBeVisible();
  });
  await test.step('sign out of the first account', async () => {
    await page.getByRole('button', { name: 'ログアウト', exact: true }).click();
    await expect(page).toHaveURL(/\/ja\/$/);
    await page.context().clearCookies();
  });
  await test.step('sign in as the second account and check session isolation', async () => {
    await signIn(page, 'other');
    await openAccountSettings(page);
    await expect(page.getByText('other@example.test', { exact: true })).toBeVisible();
    await expect(page.getByText('learner@example.test', { exact: true })).toHaveCount(0);
  });
});

test('callback rejection cleans code and never loads analytics even with prior consent', async ({
  page,
}) => {
  await page.goto('/ja/login/');
  await page.evaluate(() => localStorage.setItem('katana-aws:analytics-consent', 'granted'));
  await page.goto('/ja/auth/callback/?code=invalid&next=https://example.org');
  await expect(page.locator('[data-auth-failure="browser"]')).toBeVisible();
  await expect(page).toHaveURL(/\/ja\/auth\/callback\/$/);
  await expect(page.locator('#katana-analytics')).toHaveCount(0);
  await page.goto('/ja/auth/callback/?error=access_denied');
  await expect(page.getByRole('alert')).toContainText('もう一度ログイン');
});

test('untrusted cached account data is not rendered when the server rejects its token', async ({
  page,
}) => {
  await page.goto('/ja/login/');
  await page.evaluate(() =>
    localStorage.setItem(
      'kaq.auth.v1',
      JSON.stringify({
        access_token: 'invalid',
        refresh_token: 'invalid',
        expires_at: Math.floor(Date.now() / 1000) + 3600,
        user: { id: 'forged', email: 'forged@example.test' },
        token_type: 'bearer',
      }),
    ),
  );
  await page.goto('/ja/account/settings/');
  await expect(page.getByText('forged@example.test', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'アカウントを削除' })).toHaveCount(0);
});
