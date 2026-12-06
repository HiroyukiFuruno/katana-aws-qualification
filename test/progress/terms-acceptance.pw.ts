import { expect, test } from '@playwright/test';
import { createSessions, type RealSession, setRealSession } from './sessions';
import { fixtureKey, gatewayOrigin } from './settings';

declare global {
  interface Window {
    __termsWriteAllowed: boolean;
  }
}

const checkpoint = '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1';
const version = 'terms-publication';

async function termsRpc(
  session: RealSession,
  name: 'load_terms_acceptance' | 'accept_terms',
  value = version,
) {
  const response = await fetch(`${gatewayOrigin}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: {
      apikey: fixtureKey('anon'),
      Authorization: `Bearer ${session.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_terms_version: value }),
  });
  if (!response.ok) throw new Error(`Terms RPC failed: ${response.status}`);
  return (await response.json()) as boolean;
}

async function openAsMember(page: Parameters<typeof setRealSession>[0], session: RealSession) {
  await page.goto('/ja/terms/');
  await setRealSession(page, session);
  await page.goto(checkpoint);
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
}

test('member acceptance is owner- and version-scoped across direct learning URLs', async ({
  browser,
}) => {
  const [first, second] = await createSessions();
  expect(await termsRpc(first, 'load_terms_acceptance')).toBe(false);
  await termsRpc(first, 'accept_terms', 'preview-20261202');
  expect(await termsRpc(first, 'load_terms_acceptance', 'preview-20261202')).toBe(true);
  expect(await termsRpc(first, 'load_terms_acceptance')).toBe(false);

  const firstContext = await browser.newContext();
  const secondContext = await browser.newContext();
  try {
    const firstPage = await firstContext.newPage();
    const secondPage = await secondContext.newPage();
    await firstPage.goto('/ja/terms/');
    await setRealSession(firstPage, first);
    for (const path of ['/ja/', '/ja/glossary/']) {
      await firstPage.goto(path);
      await expect(firstPage.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);
    }
    await firstPage.goto('/ja/dashboard/');
    await expect(firstPage.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
    await firstPage.goto('/ja/privacy/');
    await expect(firstPage.getByRole('button', { name: 'アカウントを削除' })).toBeVisible();
    await firstPage.goto('/ja/login/');
    await expect(firstPage.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);
    try {
      await firstPage.goto('/ja/auth/callback/', { waitUntil: 'commit' });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!message.includes('ERR_ABORTED')) throw error;
    }
    await expect(firstPage.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);
    await openAsMember(firstPage, first);
    await firstPage.getByRole('button', { name: '規約に同意して開始' }).click();
    await expect(firstPage.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);
    expect(await termsRpc(first, 'load_terms_acceptance')).toBe(true);

    await firstPage.reload();
    await expect(firstPage.locator('input[value="b"]')).toBeVisible();
    await firstPage.goto('/ja/');
    await expect(firstPage).toHaveURL(/\/ja\/dashboard\/$/);
    await firstPage.goto('/ja/dashboard/');
    await expect(firstPage.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);

    await openAsMember(secondPage, second);
    expect(await termsRpc(second, 'load_terms_acceptance')).toBe(false);
    await secondPage.goto('/ja/');
    await expect(secondPage).toHaveURL(/\/ja\/$/);
    await openAsMember(secondPage, second);
    await secondPage.getByRole('button', { name: '規約に同意して開始' }).click();
    await expect(secondPage.locator('input[value="b"]')).toBeVisible();
    expect(await termsRpc(second, 'load_terms_acceptance')).toBe(true);
    expect(await termsRpc(first, 'load_terms_acceptance')).toBe(true);
  } finally {
    await Promise.all([firstContext.close(), secondContext.close()]);
  }
});

test('guest direct learning URL keeps refusal and retries a failed acceptance without database access', async ({
  browser,
}) => {
  const context = await browser.newContext();
  try {
    await context.addInitScript(() => {
      const originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function setItem(key, value) {
        if (key.includes('terms-accepted') && !window.__termsWriteAllowed) {
          throw new Error('terms storage unavailable');
        }
        originalSetItem.call(this, key, value);
      };
      window.__termsWriteAllowed = false;
    });
    const page = await context.newPage();
    await page.goto(checkpoint);
    const agree = page.getByRole('button', { name: '規約に同意して開始' });
    await expect(agree).toBeVisible();
    await page.getByRole('link', { name: '学習の入口に戻る' }).click();
    await expect(page).toHaveURL(/\/ja\/study\/$/);
    await page.goto(checkpoint);
    await expect(agree).toBeVisible();

    await agree.click();
    await expect(page.getByRole('alert')).toBeVisible();
    await page.evaluate(() => {
      window.__termsWriteAllowed = true;
    });
    await agree.click();
    await expect(agree).toHaveCount(0);
    await expect(page.locator('input[value="b"]')).toBeVisible();
  } finally {
    await context.close();
  }
});
