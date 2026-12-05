import { expect, test } from '@playwright/test';
import secureArchitecture from '../../src/qualificationLearning/content/saa-c03/ja/secure-architecture.json' with {
  type: 'json',
};
import { acceptTermsIfNeeded } from './course';

const course = '/ja/study/saa-c03/learn/';
const unit = `${course}secure-architecture/`;
const firstQuestion = secureArchitecture.checkpoints[0];

test.use({ viewport: { width: 320, height: 720 } });

test('qualification slides keep their place and checkpoint response across navigation', async ({
  page,
}) => {
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await page.goto('/ja/study/saa-c03/');
  await page.goto(course);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await acceptTermsIfNeeded(page);
  await page.getByRole('link', { name: secureArchitecture.title, exact: true }).click();
  await expect(page).toHaveURL(`${unit}slides/`);
  const stage = page.getByRole('main');
  const progress = page.getByRole('progressbar');
  const next = page.getByRole('button', { name: '次へ', exact: true });
  await expect(stage.getByRole('heading', { level: 1 })).toHaveText(
    secureArchitecture.sections[0].title,
  );
  await expect(stage.getByText(secureArchitecture.objective, { exact: true })).toBeVisible();
  await expect(progress).toHaveAttribute('value', '1');
  await expect(stage.getByRole('group', { name: firstQuestion.prompt })).toHaveCount(0);

  for (const section of secureArchitecture.sections.slice(1)) {
    await next.click();
    await expect(stage.getByRole('heading', { level: 1 })).toHaveText(section.title);
  }
  const image = stage.locator('.qualification-figure img');
  await expect(image).toHaveAttribute('src', /\/qualification-learning\/figures\//);
  await expect
    .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator('.qualification-figure')).toHaveAttribute('lang', 'ja');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(320);

  const savedSlide = page.url();
  await page.reload();
  await expect(page).toHaveURL(savedSlide);
  await expect(stage.getByRole('heading', { level: 1 })).toHaveText('通信経路と制御点を対応付ける');
  await next.click();
  const group = stage.getByRole('group', { name: firstQuestion.prompt });
  const submit = stage.getByRole('button', { name: '回答を確認' });
  await expect(group).toBeVisible();
  await expect(group.locator('.choice-wrap > p')).toHaveCount(0);
  await expect(submit).toBeDisabled();
  await expect(next).toBeDisabled();
  const correct = group.locator(`input[value="${firstQuestion.correct[0]}"]`);
  await correct.check();
  await page.reload();
  await expect(page).toHaveURL(/step=check%2Fsaa-secure-1/);
  await expect(
    page
      .getByRole('group', { name: firstQuestion.prompt })
      .locator(`input[value="${firstQuestion.correct[0]}"]`),
  ).toBeChecked();
  await page.getByRole('link', { name: '前へ', exact: true }).click();
  await expect(stage.getByRole('heading', { level: 1 })).toHaveText('通信経路と制御点を対応付ける');
  await next.click();
  await expect(correct).toBeChecked();
  await submit.click();
  await expect(stage.getByRole('status')).toHaveText('正解');
  await expect(group.locator('.choice-wrap > p')).toHaveCount(firstQuestion.choices.length);
  await next.click();
  await expect(
    stage.getByRole('group', { name: secureArchitecture.checkpoints[1].prompt }),
  ).toBeVisible();
  await page.goBack();
  await expect(stage.getByRole('status')).toHaveText('正解');
  await page.getByRole('link', { name: '単元一覧へ', exact: true }).click();
  await expect(page).toHaveURL(course);
});

test('non-Japanese qualification slides use the shared English diagram', async ({ page }) => {
  await page.goto('/zh-TW/study/saa-c03/learn/secure-architecture/slides/?step=secure-vpc-path');
  await acceptTermsIfNeeded(page);
  const figure = page.locator('.qualification-figure');
  await expect(figure).toHaveAttribute('lang', 'en');
  const image = figure.getByRole('img');
  await expect
    .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
    .toBeGreaterThan(0);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(320);
});

for (const [unitId, questionId, figureId] of [
  ['ml-model-development', 'mla-model-001', 'threshold-decision-cost'],
  ['ml-monitoring-maintenance-and-security', 'mla-monitor-001', 'ground-truth-monitoring-boundaries'],
]) {
  test(`${questionId} shows its reference diagram with the explanation`, async ({ page }) => {
    const url = `/ja/study/mla-c01/learn/${unitId}/slides/?${new URLSearchParams({ step: `check/${questionId}` })}`;
    await page.goto(url);
    await acceptTermsIfNeeded(page);
    await page.getByRole('button', { name: '必要なもののみ' }).click();
    const stage = page.getByRole('main');
    const picture = stage.locator(`[data-figure="${figureId}"]`);
    await expect(picture).toHaveCount(0);
    await stage.locator('input[value="b"]').check();
    await stage.getByRole('button', { name: '回答を確認' }).click();
    await expect(stage.getByRole('status')).toHaveText('正解');
    await expect(picture).toHaveAttribute('lang', 'ja');
    await expect
      .poll(() => picture.getByRole('img').evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
  });
}
