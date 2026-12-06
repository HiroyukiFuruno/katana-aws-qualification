import { expect, type Page } from '@playwright/test';
import type { Locale } from '../../src/locales';
import { authOrigin, integrationProvider, testKey } from './settings';

export async function authorizationUrl(page: Page, locale: Locale = 'ja') {
  const url = await page.evaluate(
    async ({ origin, key, provider, locale }) => {
      const clientModule = '/src/auth/client.ts';
      const adapterModule = '/src/auth/SupabaseAuth.ts';
      const { createAuthClient } = await import(clientModule);
      const { SupabaseAuth } = await import(adapterModule);
      const auth = new SupabaseAuth(createAuthClient({ url: origin, key }), [provider], location.origin);
      return auth.signIn(provider.id, locale);
    },
    { origin: authOrigin, key: testKey('anon'), provider: integrationProvider, locale },
  );
  return url;
}

export async function signIn(page: Page, username = 'learner') {
  await page.goto('/ja/login/');
  const url = await authorizationUrl(page);
  try {
    await page.goto(url, { waitUntil: 'commit' });
  } catch (error) {
    // The callback can replace the authorize document before Playwright's
    // commit wait resolves. The following locator waits decide whether the
    // browser reached the IdP form or an already authenticated app page.
    const message = error instanceof Error ? error.message : String(error);
    if (!message.includes('ERR_ABORTED')) throw error;
  }
  const usernameField = page.getByLabel('Username or email');
  const accountMenuBeforeLogin = page.getByRole('button', { name: 'アカウントメニュー' });
  if ((await accountMenuBeforeLogin.count()) === 0) {
    await Promise.race([
      usernameField.waitFor({ state: 'visible', timeout: 10_000 }),
      accountMenuBeforeLogin.waitFor({ state: 'visible', timeout: 10_000 }),
    ]);
    if ((await accountMenuBeforeLogin.count()) === 0) {
      await usernameField.fill(username);
      await page.getByLabel('Password', { exact: true }).fill('integration-only');
      await page.getByRole('button', { name: 'Sign In', exact: true }).click();
    }
  }
  await expect(page).toHaveURL(/\/ja\/dashboard\/$/);
  await expect(page.locator('header a.brand')).toHaveAttribute('href', '/ja/dashboard/');
  const accountMenu = page.getByRole('button', { name: 'アカウントメニュー' });
  await expect(accountMenu).toBeVisible();
  const expectedNames = { learner: 'Test Learner', other: 'Other Learner' } as const;
  const expectedName = expectedNames[username as keyof typeof expectedNames];
  if (expectedName) await expect(accountMenu).toContainText(expectedName);
}

export async function acceptTerms(page: Page) {
  await page.goto('/ja/study/saa-c03/?mode=exam');
  let agree = page.getByRole('button', { name: '規約に同意して開始', exact: true });
  const retry = page.getByRole('button', { name: '再試行', exact: true });
  try {
    await agree.waitFor({ state: 'visible', timeout: 5000 });
  } catch {
    if ((await retry.count()) > 0) {
      await retry.click();
      agree = page.getByRole('button', { name: '規約に同意して開始', exact: true });
      try {
        await agree.waitFor({ state: 'visible', timeout: 5000 });
      } catch {
        return;
      }
    } else {
      return;
    }
  }
  await agree.click();
  await expect(agree).toHaveCount(0);
}

export async function runAdapter<T>(
  page: Page,
  operation: 'refresh' | 'unlinkLast' | 'account',
): Promise<T> {
  return page.evaluate(
    async ({ origin, key, provider, action }) => {
      const clientModule = '/src/auth/client.ts';
      const adapterModule = '/src/auth/SupabaseAuth.ts';
      const { createAuthClient } = await import(clientModule);
      const { SupabaseAuth } = await import(adapterModule);
      const auth = new SupabaseAuth(createAuthClient({ url: origin, key }), [provider], location.origin);
      if (action === 'refresh') return auth.refresh();
      const account = await auth.getAccount();
      if (action === 'account') return account;
      try {
        await auth.unlinkIdentity(account.identities[0].id);
        return false;
      } catch {
        return true;
      }
    },
    { origin: authOrigin, key: testKey('anon'), provider: integrationProvider, action: operation },
  );
}
