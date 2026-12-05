import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const lesson = '/ja/study/saa-c03/learn/secure-architecture/slides/';

async function openLesson(page: Parameters<typeof setRealSession>[0], path = lesson) {
  await page.goto(path);
  await acceptTermsIfNeeded(page);
}

test('the same member resumes the furthest position after changing devices', async ({ browser }) => {
  const [member] = await createSessions();
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const computer = await browser.newContext();
  try {
    const phonePage = await phone.newPage();
    const computerPage = await computer.newPage();
    for (const page of [phonePage, computerPage]) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
    }
    await openLesson(phonePage);
    await phonePage.getByRole('button', { name: '次へ', exact: true }).click();
    await expect(phonePage.getByRole('progressbar')).toHaveAttribute('value', '2');

    await openLesson(computerPage);
    await expect(computerPage.getByRole('progressbar')).toHaveAttribute('value', '2');
    await computerPage.getByRole('button', { name: '次へ', exact: true }).click();
    await expect(computerPage.getByRole('progressbar')).toHaveAttribute('value', '3');
    await computerPage.getByRole('button', { name: '次へ', exact: true }).click();
    await expect(computerPage.getByRole('progressbar')).toHaveAttribute('value', '4');

    await phonePage.evaluate(() => window.dispatchEvent(new Event('focus')));
    await expect(phonePage.getByRole('progressbar')).toHaveAttribute('value', '4');
    await phonePage.getByRole('link', { name: '前へ', exact: true }).click();
    await expect(phonePage.getByRole('progressbar')).toHaveAttribute('value', '3');
    await openLesson(phonePage);
    await expect(phonePage.getByRole('progressbar')).toHaveAttribute('value', '4');
  } finally {
    await Promise.all([phone.close(), computer.close()]);
  }
});

test('answering different questions on two devices keeps both answers', async ({ browser }) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
    }
    await openLesson(pages[0], `${lesson}?step=check%2Fsaa-secure-1`);
    await openLesson(pages[1], `${lesson}?step=check%2Fsaa-secure-2`);
    await expect(pages[0].locator('input[value="b"]')).toBeEnabled();
    await expect(pages[1].locator('input[value="c"]')).toBeEnabled();
    await pages[0].locator('input[value="b"]').check();
    await pages[1].locator('input[value="c"]').check();
    await pages[1].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('正解');
    await pages[0].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await openLesson(pages[0], `${lesson}?step=check%2Fsaa-secure-2`);
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await expect(pages[0].locator('input[value="c"]')).toBeChecked();
    await openLesson(pages[0], `${lesson}?step=check%2Fsaa-secure-1`);
    await pages[0].getByRole('button', { name: 'もう一度回答' }).click();
    await pages[0].locator('input[value="a"]').check();
    await pages[0].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('不正解');
    await openLesson(pages[1], `${lesson}?step=check%2Fsaa-secure-1`);
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('不正解');
    await expect(pages[1].locator('input[value="a"]')).toBeChecked();
    await openLesson(pages[1], `${lesson}?step=check%2Fsaa-secure-2`);
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('正解');
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});

test('delayed real answer acknowledgement does not lose a concurrent answer', async ({ browser }) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  let releaseSave = () => {};
  let markSaveHeld = () => {};
  let delayed = true;
  const saveReleased = new Promise<void>((resolve) => {
    releaseSave = resolve;
  });
  const saveHeld = new Promise<void>((resolve) => {
    markSaveHeld = resolve;
  });
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
    }
    await pages[0].route('**/rest/v1/rpc/save_qualification_progress', async (route) => {
      if (!delayed) {
        await route.continue();
        return;
      }
      const response = await route.fetch();
      markSaveHeld();
      await saveReleased;
      delayed = false;
      await route.fulfill({ response });
    });
    await openLesson(pages[0], `${lesson}?step=check%2Fsaa-secure-1`);
    await openLesson(pages[1], `${lesson}?step=check%2Fsaa-secure-2`);
    await pages[0].locator('input[value="b"]').check();
    const firstSubmit = pages[0].getByRole('button', { name: '回答を確認' }).click();
    await saveHeld;
    await pages[1].locator('input[value="c"]').check();
    await pages[1].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('正解');
    releaseSave();
    await firstSubmit;
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await openLesson(pages[0], `${lesson}?step=check%2Fsaa-secure-2`);
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await openLesson(pages[0], `${lesson}?step=check%2Fsaa-secure-1`);
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
  } finally {
    releaseSave();
    await Promise.all(contexts.map((context) => context.close()));
  }
});
