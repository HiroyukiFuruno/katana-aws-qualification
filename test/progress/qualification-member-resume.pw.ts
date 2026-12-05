import { expect, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';
import { gatewayOrigin } from './settings';

const checkpoint = '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1';

async function openCheckpoint(page: Parameters<typeof setRealSession>[0]) {
  await page.goto(checkpoint);
  await acceptTermsIfNeeded(page);
}

test('a member resumes an answered qualification checkpoint on another device without leaking it to another account', async ({
  browser,
}) => {
  const [first, second] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
    }
    await setRealSession(pages[0], first);
    await openCheckpoint(pages[0]);
    const main = pages[0].getByRole('main');
    await main.locator('input[value="b"]').check();
    await main.getByRole('button', { name: '回答を確認' }).click();
    await expect(main.getByRole('status')).toHaveText('正解');
    await expect(pages[0].getByRole('button', { name: '次へ', exact: true })).toBeEnabled();

    await setRealSession(pages[1], first);
    await openCheckpoint(pages[1]);
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('正解');
    await expect(pages[1].locator('input[value="b"]')).toBeChecked();

    await setRealSession(pages[2], second);
    await openCheckpoint(pages[2]);
    await expect(pages[2].getByRole('main').getByRole('status')).toHaveCount(0);
    await expect(pages[2].locator('input[value="b"]')).not.toBeChecked();
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});

test('an offline member can retry a qualification answer without losing it', async ({ browser }) => {
  const [member] = await createSessions();
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto('/ja/');
    await page.getByRole('button', { name: '必要なもののみ' }).click();
    await setRealSession(page, member);
    await openCheckpoint(page);
    const main = page.getByRole('main');
    await expect(main.locator('input[value="b"]')).toBeEnabled();
    await context.setOffline(true);
    await main.locator('input[value="b"]').check();
    await expect(page.getByRole('alert')).toBeVisible();
    await context.setOffline(false);
    await page.getByRole('button', { name: '再試行', exact: true }).click();
    await expect(main.getByRole('button', { name: '回答を確認' })).toBeEnabled();
    await main.getByRole('button', { name: '回答を確認' }).click();
    await expect(main.getByText('正解', { exact: true })).toBeVisible();
    await page.reload();
    await expect(main.getByText('正解', { exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('a member can recover from a second device saving the same unit first', async ({ browser }) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
      await openCheckpoint(page);
      await expect(page.locator('input[value="b"]')).toBeEnabled();
    }
    await pages[0].locator('input[value="b"]').check();
    await expect(pages[0].getByRole('button', { name: '回答を確認' })).toBeEnabled();
    await pages[1].locator('input[value="a"]').check();
    await expect(pages[1].getByText(messages.ja.progressStorageConflictTitle)).toBeVisible();
    await pages[1].getByRole('button', { name: messages.ja.progressStorageConflictUseStored }).click();
    await expect(pages[1].locator('input[value="b"]')).toBeChecked();
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});

for (const choice of ['a', 'b']) {
  test(`an answer ${choice} chosen during a load failure is not silently replaced by a submitted answer`, async ({
    page,
  }) => {
    const [member] = await createSessions();
    await page.goto('/ja/');
    await page.getByRole('button', { name: '必要なもののみ' }).click();
    await setRealSession(page, member);
    await openCheckpoint(page);
    const main = page.getByRole('main');
    await main.locator('input[value="b"]').check();
    await main.getByRole('button', { name: '回答を確認' }).click();
    await expect(main.getByRole('status')).toHaveText('正解');

    const fault = await page.context().newCDPSession(page);
    await fault.send('Network.emulateNetworkConditionsByRule', {
      matchedNetworkConditions: [
        {
          urlPattern: `${gatewayOrigin}/rest/v1/rpc/initialize_learning_state`,
          offline: true,
          latency: 0,
          downloadThroughput: -1,
          uploadThroughput: -1,
        },
      ],
    });
    await openCheckpoint(page);
    await expect(page.getByText(messages.ja.progressCloudLoadFailed)).toBeVisible();
    await main.locator(`input[value="${choice}"]`).check();
    await fault.send('Network.emulateNetworkConditionsByRule', { matchedNetworkConditions: [] });
    await page.getByRole('button', { name: messages.ja.progressRetry, exact: true }).click();
    await expect(page.getByText(messages.ja.progressStorageConflictChoiceDescription)).toBeVisible();
    await expect(main.locator(`input[value="${choice}"]`)).toBeChecked();
    if (choice === 'a') {
      await page.getByRole('button', { name: messages.ja.progressStorageConflictUseCurrent }).click();
      await main.getByRole('button', { name: '回答を確認' }).click();
    } else {
      await page.getByRole('button', { name: messages.ja.progressStorageConflictUseStored }).click();
    }
    const result = choice === 'a' ? '不正解' : '正解';
    await expect(main.getByRole('status')).toHaveText(result);
    await page.reload();
    await expect(main.getByRole('status')).toHaveText(result);
    await fault.detach();
  });
}
