import { expect, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { lesson, questionUrl, selectAnswer, slides } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';

test('re-enabling guest progress storage preserves answers completed while storage was off', async ({
  page,
}) => {
  const consent = page.getByRole('checkbox', { name: messages.ja.progressStorageAllow });
  const next = page.getByRole('button', { name: messages.ja.lessonNext, exact: true });
  const previous = page.getByRole('link', { name: messages.ja.lessonPrevious, exact: true });
  const completed = page.getByRole('status').filter({ hasText: '学習完了' });
  const [first, second, last] = lesson.assessment;
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await consent.check();
  await page.goto(questionUrl(first));
  await selectAnswer(page, first);
  await page.goto(`${slides}?step=result`);
  await consent.uncheck();
  await previous.click();
  await selectAnswer(page, last);
  await previous.click();
  await selectAnswer(page, second);
  await next.click();
  await next.click();
  await expect(completed).toBeVisible();
  await consent.check();
  await expect(completed).toBeVisible();
  await page.reload();
  await expect(completed).toBeVisible();
});
