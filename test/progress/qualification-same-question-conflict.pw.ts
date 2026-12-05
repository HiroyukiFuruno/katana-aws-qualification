import { expect, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const checkpoint = '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1';

test('same-question CAS conflict can keep the current answer', async ({ browser }) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
      await page.goto(checkpoint);
      await acceptTermsIfNeeded(page);
      await expect(page.locator('input[value="b"]')).toBeEnabled();
    }
    await pages[0].locator('input[value="b"]').check();
    await pages[0].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await pages[1].locator('input[value="a"]').check();
    await expect(pages[1].getByText(messages.ja.progressStorageConflictTitle)).toBeVisible();
    await pages[1].getByRole('button', { name: messages.ja.progressStorageConflictUseCurrent }).click();
    await pages[1].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('不正解');
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});

test('re-entering after a conflict can discard the persisted answer target', async ({ browser }) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
      await page.goto(checkpoint);
      await acceptTermsIfNeeded(page);
      await expect(page.locator('input[value="b"]')).toBeEnabled();
    }
    await pages[0].locator('input[value="b"]').check();
    await pages[0].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await pages[1].locator('input[value="a"]').check();
    await expect(pages[1].getByText(messages.ja.progressStorageConflictTitle)).toBeVisible();
    await pages[1].reload();
    await expect(pages[1].getByText(messages.ja.progressStorageConflictTitle)).toBeVisible();
    await pages[1].getByRole('button', { name: messages.ja.progressStorageConflictUseStored }).click();
    await expect(pages[1].locator('input[value="b"]')).toBeChecked();
    await pages[1].reload();
    await expect(pages[1].getByText(messages.ja.progressStorageConflictTitle)).toHaveCount(0);
    await expect(pages[1].locator('input[value="b"]')).toBeChecked();
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('正解');
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});
