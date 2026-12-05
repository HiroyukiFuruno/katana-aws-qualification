import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const checkpoint = '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1';

async function openCheckpoint(
  page: Parameters<typeof setRealSession>[0],
  session: Awaited<ReturnType<typeof createSessions>>[number],
) {
  await page.goto('/ja/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await setRealSession(page, session);
  await page.goto(checkpoint);
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('main').locator('input[value="a"]')).toBeEnabled();
}

test('member draft with an old canonical signature is not restored', async ({ page }) => {
  const [member] = await createSessions();
  await openCheckpoint(page, member);
  await page.evaluate((userId) => {
    sessionStorage.setItem(
      `${'katana.qualification-draft.v1.member.'}${userId}.saa-c03.secure-architecture`,
      JSON.stringify({
        version: 1,
        generation: 0,
        drafts: {
          'saa-secure-1': { selected: ['b'], submitted: false, signature: 'v1-0000000000000000' },
        },
      }),
    );
  }, member.userId);
  await page.reload();
  await expect(page.getByRole('main').locator('input[value="b"]')).not.toBeChecked();
});

test('member draft from before reset is not restored after the server generation changes', async ({
  page,
}) => {
  const [member] = await createSessions();
  await openCheckpoint(page, member);
  await page.context().setOffline(true);
  await page.getByRole('main').locator('input[value="a"]').check();
  await expect(page.getByRole('alert')).toBeVisible();
  const oldDraft = await page.evaluate((userId) => {
    const key = `${'katana.qualification-draft.v1.member.'}${userId}.saa-c03.secure-architecture`;
    return { key, value: sessionStorage.getItem(key) };
  }, member.userId);
  expect(oldDraft.value).toBeTruthy();
  await page.context().setOffline(false);
  await page.goto('/ja/study/saa-c03/?mode=study');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '設定', exact: true }).click();
  await page.getByRole('button', { name: '学習データをリセット' }).click();
  await page.getByRole('dialog').getByRole('button', { name: '削除する' }).click();
  await expect(page.getByText('学習データをリセットしました。')).toBeVisible();
  await page.evaluate(({ key, value }) => {
    if (value) sessionStorage.setItem(key, value);
  }, oldDraft);
  await page.goto(checkpoint);
  await expect(page.getByRole('main').locator('input[value="a"]')).not.toBeChecked();
});
