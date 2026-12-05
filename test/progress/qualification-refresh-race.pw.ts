import { expect, test } from '@playwright/test';
import { qualificationSlideHref } from '../../src/qualificationLearning/routes';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

test('an answer changed during focus refresh is saved after the refresh completes', async ({ page }) => {
  const [member] = await createSessions();
  const checkpoint = qualificationSlideHref(
    'ja',
    'saa-c03',
    'secure-architecture',
    'check/saa-secure-1',
  );
  let hold = false;
  let heldLoad = false;
  let releaseLoad = () => {};
  let markLoadStarted = () => {};
  const loadReleased = new Promise<void>((resolve) => {
    releaseLoad = resolve;
  });
  const loadStarted = new Promise<void>((resolve) => {
    markLoadStarted = resolve;
  });
  await page.route('**/rest/v1/rpc/load_qualification_progress', async (route) => {
    if (!hold || heldLoad) {
      await route.continue();
      return;
    }
    heldLoad = true;
    markLoadStarted();
    const response = await route.fetch();
    await loadReleased;
    await route.fulfill({ response });
  });
  try {
    await page.goto('/ja/');
    await page.getByRole('button', { name: '必要なもののみ' }).click();
    await setRealSession(page, member);
    await page.goto(checkpoint);
    await acceptTermsIfNeeded(page);
    await expect(page.locator('input[value="b"]')).toBeEnabled();
    hold = true;
    await page.evaluate(() => window.dispatchEvent(new Event('focus')));
    await loadStarted;
    await page.locator('input[value="b"]').check();
    const submit = page.getByRole('button', { name: '回答を確認' }).click();
    await expect(page.locator('.lesson-slide-shell')).toHaveAttribute('aria-busy', 'true');
    releaseLoad();
    hold = false;
    await submit;
    await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
    await page.reload();
    await setRealSession(page, member);
    await page.goto(checkpoint);
    await acceptTermsIfNeeded(page);
    await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
  } finally {
    releaseLoad();
    await page.unroute('**/rest/v1/rpc/load_qualification_progress');
  }
});
