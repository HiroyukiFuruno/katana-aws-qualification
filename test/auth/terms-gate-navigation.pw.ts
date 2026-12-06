import { spawnSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { acceptTerms, runAdapter, signIn } from './helpers';

function revokeTermsAcceptance(userId: string) {
  if (!/^[0-9a-f-]{36}$/.test(userId)) throw new Error('Unexpected integration user id.');
  const container = process.env.KAQ_AUTH_DB_CONTAINER ?? 'kaq-auth-integration-database-1';
  const result = spawnSync(
    'docker',
    [
      'exec',
      container,
      'psql',
      '-U',
      'supabase_auth_admin',
      '-d',
      'kaq_auth',
      '-v',
      'ON_ERROR_STOP=1',
      '-c',
      `delete from public.terms_acceptances where user_id = '${userId}' and terms_version = 'terms-publication';`,
    ],
    { encoding: 'utf8' },
  );
  if (result.status !== 0) throw new Error(`${result.stdout ?? ''}${result.stderr ?? ''}`);
}

test('member terms gate survives full navigation without crossing accounts', async ({ page }) => {
  await page.addInitScript(() => {
    const observations: string[] = [];
    const record = () => {
      const text = document.body?.textContent ?? '';
      if (text.includes('利用規約への同意を確認しています。') || text.includes('規約に同意して開始'))
        observations.push(text);
    };
    new MutationObserver(record).observe(document, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    record();
    Object.defineProperty(window, '__termsGateObservations', { value: observations, writable: false });
  });
  await signIn(page, 'learner');
  await acceptTerms(page);
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);

  await page.evaluate(() => {
    const observations = (window as Window & { __termsGateObservations?: string[] })
      .__termsGateObservations;
    if (observations) observations.length = 0;
  });

  const learningPath = '/ja/study/saa-c03/learn/secure-architecture/';
  await page.goto(learningPath);
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);
  await expect(page.locator('.qualification-lesson')).toBeVisible();
  const navigationObservations = await page.evaluate(
    () => (window as Window & { __termsGateObservations?: string[] }).__termsGateObservations ?? [],
  );
  expect(navigationObservations).toEqual([]);

  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
  await signIn(page, 'other');

  const otherAccount = await runAdapter<{ id: string }>(page, 'account');
  revokeTermsAcceptance(otherAccount.id);
  await page.goto(learningPath);
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  const otherAccountObservations = await page.evaluate(
    () => (window as Window & { __termsGateObservations?: string[] }).__termsGateObservations ?? [],
  );
  expect(otherAccountObservations.some((text) => text.includes('規約に同意して開始'))).toBe(true);
});
