import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/iam-ecs-s3-access/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/iam-ecs-s3-access';
const slides = localePath('ja', `${article}/slides`);

test.use({ viewport: { width: 320, height: 844 } });

test('IAM teaches role boundaries and assesses each skill independently of the VPC record', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  await guide.getByRole('button', { name: 'AWS IAM', exact: true }).click();
  await expect(guide.locator('a[href*="/vpc-private-egress/"]')).toHaveCount(0);
  await guide.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await acceptTermsIfNeeded(page);
  const storage = page.getByRole('checkbox', { name: messages.ja.progressStorageAllow });
  await expect(storage).toBeVisible();
  await storage.check();
  const next = page.getByRole('button', { name: messages.ja.lessonNext, exact: true });
  await next.click();
  await page.locator('html').evaluate((html) => {
    html.style.fontSize = '200%';
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const diagram = page.getByRole('link', { name: '図を別タブで開く' });
  await expect(diagram).toHaveAttribute('href', /iam-ecs-s3-access\.ja\.svg$/);
  const [figure] = await Promise.all([page.waitForEvent('popup'), diagram.click()]);
  await expect(figure.locator('svg foreignObject')).toHaveCount(0);
  for (const cell of ['account', 'ecs', 'iam', 's3', 'app', 'trust', 'permission', 'bucket-policy']) {
    await expect(figure.locator(`svg [data-cell-id="${cell}"] text`).first()).toBeVisible();
  }
  await figure.close();

  for (const question of lesson.assessment) {
    const query = new URLSearchParams({ step: `check/${question.id}` });
    await page.goto(`${slides}?${query}`);
    await acceptTermsIfNeeded(page);
    await selectAnswer(page, question);
    await expect(page.getByRole('main').getByRole('status')).toHaveText(messages.ja.correct);
  }
  await next.click();
  await expect(page.getByRole('status').filter({ hasText: '学習完了' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('status').filter({ hasText: '学習完了' })).toBeVisible();
  await page.goto('/ja/study/applied/services/vpc-private-egress/slides/?step=result');
  await expect(page.getByRole('status').filter({ hasText: '確認が必要な技能' })).toBeVisible();
  await page.goto(localePath('en', article));
  await expect(page.locator('figure img')).toHaveAttribute('src', /iam-ecs-s3-access\.svg$/);
});
