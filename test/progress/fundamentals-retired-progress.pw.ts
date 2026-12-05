import { expect, test } from '@playwright/test';
import { fixtureKey } from './settings';

const userId = process.env.KAQ_RETIREMENT_USER_ID ?? '78787878-7878-4787-8787-787878787878';
const accessToken = process.env.KAQ_RETIREMENT_ACCESS_TOKEN ?? '';
const refreshToken = process.env.KAQ_RETIREMENT_REFRESH_TOKEN ?? 'retirement-fixture-refresh-token';

test('authenticated history remains visible after legacy progress retirement', async ({ page }) => {
  page.on('pageerror', (error) => console.log(`retirement pageerror ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') console.log(`retirement console ${message.text()}`);
  });
  page.on('response', async (response) => {
    if (response.url().includes('load_fundamentals_history_summaries_current_candidate'))
      console.log(`retirement history payload ${await response.text()}`);
    if (response.url().includes('/fundamentals/delivery/legacy-full'))
      console.log(`retirement asset ${response.status()} ${response.url()}`);
  });
  await page.addInitScript(
    ({ token, refresh, user }) => {
      localStorage.setItem(
        'kaq.auth.v1',
        JSON.stringify({
          access_token: token,
          refresh_token: refresh,
          token_type: 'bearer',
          expires_in: 2592000,
          expires_at: 4102444800,
          user: { id: user, aud: 'authenticated', role: 'authenticated' },
        }),
      );
    },
    { token: accessToken, refresh: refreshToken, user: userId },
  );
  await page.goto('/ja/study/fundamentals/');
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await page.evaluate(
    async ({ token, refresh, key, gateway }) => {
      const { createAuthClient } = await import('/src/auth/client.ts');
      const { error } = await createAuthClient({ url: `http://127.0.0.1:${gateway}`, key }).setSession({
        access_token: token,
        refresh_token: refresh,
      });
      if (error) throw error;
    },
    {
      token: accessToken,
      refresh: refreshToken,
      key: fixtureKey('anon'),
      gateway: process.env.KAQ_PROGRESS_GATEWAY_PORT ?? '54432',
    },
  );
  await page.reload();
  console.log(`retirement body: ${(await page.locator('body').textContent()).slice(0, 500)}`);
  console.log(
    'retirement asset check',
    await page.evaluate(async () => {
      try {
        const { createLessonAssets } = await import('/src/fundamentals/delivery/assets.ts');
        const asset = await createLessonAssets().unit(
          'fundamentals.cloud-concepts',
          'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b',
          'ja',
        );
        return { ok: true, steps: asset.steps.length };
      } catch (error) {
        return { ok: false, error: String(error) };
      }
    }),
  );
  await expect(page.locator('.lesson-archived-records')).toBeVisible({ timeout: 30_000 });
  await page.locator('.lesson-archived-records summary').click();
  await expect(page.getByRole('link', { name: '学習を続ける', exact: true })).toBeVisible();
  await page.getByRole('link', { name: '学習を続ける', exact: true }).click();
  await expect(page.locator('.lesson-result-score')).toContainText('0問正解');
  await expect(page.locator('.lesson-result-question')).toHaveCount(12);
});
