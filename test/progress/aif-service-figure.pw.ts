import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';

test.use({ viewport: { width: 390, height: 844 } });

test('AIF の構成図は教材で表示され、模擬試験には表示されない', async ({ page }) => {
  await page.goto('/ja/study/aif-c01/learn/ai-ml-fundamentals/slides/?step=service-architecture');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const figure = page.locator('.qualification-figure[data-figure="aif-service-boundary"]');
  await expect(figure).toBeVisible();
  await expect(figure).toHaveAttribute('lang', 'ja');
  await expect(figure.getByRole('img')).toHaveAttribute('src', /aif-service-boundary\.ja\.svg$/);
  await expect
    .poll(() => figure.getByRole('img').evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  await page.goto('/study/aif-c01/learn/ai-ml-fundamentals/slides/?step=service-architecture');
  const englishFigure = page.locator('.qualification-figure[data-figure="aif-service-boundary"]');
  await expect(englishFigure).toBeVisible();
  await expect(englishFigure).toHaveAttribute('lang', 'en');
  await expect(englishFigure.getByRole('img')).toHaveAttribute('src', /aif-service-boundary\.svg$/);

  const examFigureRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.includes('/qualification-learning/figures/'))
      examFigureRequests.push(request.url());
  });
  await page.goto('/ja/study/aif-c01/?mode=exam');
  await expect(page.getByRole('heading', { name: '模擬試験の出題設定' })).toBeVisible();
  const examPicker = page.locator('.exam-format-picker');
  await examPicker.locator('select').selectOption('custom');
  await examPicker.locator('input[type="number"]').fill('15');
  await examPicker.getByRole('button', { name: '模擬試験を開始' }).click();
  await expect(page.getByRole('heading', { name: /第1問/ })).toBeVisible();
  await expect(page.locator('img[src*="aif-service-boundary"]')).toHaveCount(0);
  expect(examFigureRequests).toEqual([]);
});

test('AIF の追加問題でサービスと指標と推論方式を確認できる', async ({ page }) => {
  const cases = [
    { id: 'ml-q4', answer: 'Amazon Transcribe' },
    { id: 'ml-q5', answer: '再現率' },
    { id: 'ml-q6', answer: '非同期推論' },
  ];
  for (const [index, item] of cases.entries()) {
    await page.goto(`/ja/study/aif-c01/learn/ai-ml-fundamentals/slides/?step=check%2F${item.id}`);
    if (index === 0) {
      await acceptTermsIfNeeded(page);
      await page.getByRole('button', { name: '必要なもののみ' }).click();
    }
    const checkpoint = page.locator('.qualification-checkpoint');
    await checkpoint.getByRole('radio', { name: item.answer, exact: true }).check();
    await checkpoint.getByRole('button', { name: '回答を確認' }).click();
    await expect(checkpoint.getByRole('status')).toHaveText('正解');
  }
});
