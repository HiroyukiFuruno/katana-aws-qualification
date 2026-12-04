import { expect, test } from '@playwright/test';
import { learningEvents } from './api';
import { answerCurrentQuestion, openMemberCourse, startStudy } from './course';
import { createSessions, setRealSession } from './sessions';

test('a member answer survives reload, is visible in another same-user context, and is hidden from B', async ({
  browser,
}) => {
  const [first, second] = await createSessions();
  const firstContext = await browser.newContext();
  const secondContext = await browser.newContext();
  const sameUserContext = await browser.newContext();
  try {
    const firstPage = await firstContext.newPage();
    await openMemberCourse(firstPage, first);
    await startStudy(firstPage);
    await answerCurrentQuestion(firstPage);
    await expect.poll(() => learningEvents(first).then((events) => events.length)).toBe(1);
    await firstPage.reload();
    await expect(firstPage.locator('.metrics')).toContainText('1');

    const sameUserPage = await sameUserContext.newPage();
    await sameUserPage.goto('/ja/study/saa-c03/');
    await setRealSession(sameUserPage, first);
    await sameUserPage.reload();
    await expect.poll(() => learningEvents(first).then((events) => events.length)).toBe(1);

    const secondPage = await secondContext.newPage();
    await openMemberCourse(secondPage, second);
    await expect.poll(() => learningEvents(second)).toEqual([]);
  } finally {
    await Promise.all([firstContext.close(), secondContext.close(), sameUserContext.close()]);
  }
});

test('a member keeps an unsubmitted choice across course tabs and grades it once', async ({ page }) => {
  const [session] = await createSessions();
  await openMemberCourse(page, session);
  await startStudy(page);
  const choice = page.locator('input[name="answer"]').first();
  await choice.check();

  await page.locator('.course-nav').getByRole('button', { name: '誤回答', exact: true }).click();
  await page.locator('.course-nav').getByRole('button', { name: '学ぶ', exact: true }).click();
  await expect(page.locator('input[name="answer"]').first()).toBeChecked();
  await expect.poll(() => learningEvents(session).then((events) => events.length)).toBe(0);

  const grade = page.getByRole('button', { name: '採点する', exact: true });
  const choices = page.locator('input[name="answer"]');
  for (let index = 0; index < (await choices.count()); index += 1) {
    if (await grade.isEnabled()) break;
    await choices.nth(index).check();
  }
  await expect(grade).toBeEnabled();
  await grade.click();
  await expect(
    page.locator('section[aria-labelledby="question-title"]').getByRole('status'),
  ).toBeVisible();
  await expect.poll(() => learningEvents(session).then((events) => events.length)).toBe(1);

  await page.locator('.course-nav').getByRole('button', { name: '誤回答', exact: true }).click();
  await page.locator('.course-nav').getByRole('button', { name: '学ぶ', exact: true }).click();
  await expect(
    page.locator('section[aria-labelledby="question-title"]').getByRole('status'),
  ).toBeVisible();
  await expect.poll(() => learningEvents(session).then((events) => events.length)).toBe(1);
});
