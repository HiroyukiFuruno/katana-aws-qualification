import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';

test.use({ viewport: { width: 320, height: 820 } });

test('the home and study pages expose four learning destinations with independent mock entry', async ({
  page,
}) => {
  const paths = [
    ['基礎学習', '/ja/study/fundamentals/'],
    ['応用学習', '/ja/study/applied/'],
    ['資格別学習', '/ja/study/questions/'],
    ['模擬試験', '/ja/study/exams/'],
  ] as const;
  await page.goto('/ja/');
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  for (const [name, href] of paths)
    await expect(
      page
        .getByRole('main')
        .getByRole('link', { name, exact: false })
        .and(page.locator(`a[href="${href}"]`))
        .first(),
    ).toBeVisible();

  await page.goto('/ja/study/');
  const cards = page.getByRole('main').locator('.study-paths');
  for (const [name, href] of paths)
    await expect(cards.getByRole('heading', { name, exact: true }).locator('..')).toHaveAttribute(
      'href',
      href,
    );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);

  await cards.getByRole('link', { name: /^資格別学習/u }).click();
  await expect(page).toHaveURL('/ja/study/questions/');
  await acceptTermsIfNeeded(page);
  const qualification = page.getByRole('main').getByRole('link', { name: /SAA-C03/u });
  await expect(qualification).toHaveAttribute('href', '/ja/study/saa-c03/learn/');

  await page.goto('/ja/study/saa-c03/');
  const courseLearning = page.getByRole('main').getByRole('link', { name: '教材を開く', exact: true });
  await expect(courseLearning).toHaveAttribute('href', '/ja/study/saa-c03/learn/?mode=study');
  await courseLearning.click();
  await expect(page).toHaveURL('/ja/study/saa-c03/learn/?mode=study');
  await acceptTermsIfNeeded(page);
  await page.getByRole('link', { name: 'セキュアなアーキテクチャを設計する', exact: true }).click();
  await expect(page).toHaveURL(/\/ja\/study\/saa-c03\/learn\/secure-architecture\/slides\//u);
  await expect(page.locator('.lesson-slide-meta')).toContainText('STEP 1');

  await page.goto('/ja/study/exams/');
  await expect(page.getByRole('heading', { name: '模擬試験', exact: true })).toBeVisible();
  const exam = page.getByRole('main').getByRole('link', { name: /SAA-C03/u });
  await expect(exam).toHaveAttribute('href', '/ja/study/saa-c03/?mode=exam');
  await exam.click();
  await expect(page).toHaveURL('/ja/study/saa-c03/?mode=exam');
  await expect(page.getByRole('heading', { name: '模擬試験の出題設定' })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/ja/study/exams/');
  await expect(
    page.getByRole('main').getByRole('heading', { name: '模擬試験', exact: true }),
  ).toBeVisible();
});

test('learners can get from a published service lesson to the related scenario and back', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await acceptTermsIfNeeded(page);
  const services = page.getByRole('region', { name: 'AWSサービスから探す' });
  const practice = page.getByRole('region', { name: '実務の事例演習' });
  await expect(services.getByRole('link').first()).toBeVisible();
  await expect(practice.getByRole('article')).toHaveCount(3);
  const article = '/ja/study/applied/services/vpc-private-egress/';
  const exercises = page.getByRole('navigation', { name: '関連する事例演習' });

  await services.getByRole('button', { name: 'Amazon VPC', exact: true }).click();
  await expect(practice.getByRole('article')).toHaveCount(1);
  await services.locator(`a[href="${article}"]`).click();
  await expect(page).toHaveURL(article);
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('heading', { name: 'Amazon VPC の役割と接続先' })).toBeVisible();
  await expect(page.getByText(/^Amazon VPC は AWS 上にネットワークを作るサービスです。/u)).toBeVisible();
  await exercises.getByRole('link').click();
  await expect(page).toHaveURL('/ja/study/applied/private-app-s3/');
  const related = page.getByRole('navigation', { name: '先に学べるAWSサービス' });
  await related.locator(`a[href="${article}"]`).click();
  await expect(page).toHaveURL(article);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
