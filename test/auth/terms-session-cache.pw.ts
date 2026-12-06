import { expect, test } from '@playwright/test';
import { acceptTerms, signIn } from './helpers';

test('member terms cache survives full navigation without crossing accounts', async ({ page }) => {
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

  const cachedKeys = await page.evaluate(() =>
    Object.keys(sessionStorage).filter((key) => key.startsWith('katana-aws:terms-accepted-session:')),
  );
  expect(cachedKeys).toHaveLength(1);
  await page.goto('/ja/study/saa-c03/?mode=exam');
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toHaveCount(0);
  const navigationObservations = await page.evaluate(
    () => (window as Window & { __termsGateObservations?: string[] }).__termsGateObservations ?? [],
  );
  expect(navigationObservations).toEqual([]);

  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
  await signIn(page, 'other');
  await page.goto('/ja/study/saa-c03/?mode=exam');
  await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  const otherAccountObservations = await page.evaluate(
    () => (window as Window & { __termsGateObservations?: string[] }).__termsGateObservations ?? [],
  );
  expect(otherAccountObservations.some((text) => text.includes('規約に同意して開始'))).toBe(true);
});
