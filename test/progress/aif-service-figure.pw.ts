import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';

test.use({ viewport: { width: 390, height: 844 } });

test('言語別の見逃しを比較し、自動化の範囲を判断できる', async ({ page }) => {
  const slides = '/ja/study/aif-c01/learn/responsible-ai/slides/';
  await page.goto(`${slides}?step=controls`);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const figure = page.locator('.qualification-figure[data-figure="aif-responsible-ai-controls"]');
  await expect(figure.getByRole('img')).toHaveAttribute('src', /aif-responsible-ai-controls\.ja\.svg$/);
  await expect
    .poll(() => figure.getByRole('img').evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  const main = page.getByRole('main');
  await page.getByRole('button', { name: '次へ', exact: true }).click();
  await expect(main).toContainText('緊急の問い合わせ');
  await page.goto(`${slides}?step=check%2Frai-q4`);
  await main.getByRole('radio', { name: /担当者が緊急度を確認する運用を残し/ }).check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');
});

test('文書の閲覧権限とアプリの呼び出し権限を区別できる', async ({ page }) => {
  const slides = '/ja/study/aif-c01/learn/security-and-governance/slides/';
  await page.goto(`${slides}?step=governance`);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const figure = page.locator('.qualification-figure[data-figure="aif-security-governance"]');
  await expect(figure.getByRole('img')).toHaveAttribute('src', /aif-security-governance\.ja\.svg$/);
  await expect
    .poll(() => figure.getByRole('img').evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  const main = page.getByRole('main');
  await page.getByRole('button', { name: '次へ', exact: true }).click();
  await expect(main).toContainText('拒否の判断を監査');
  await page.goto(`${slides}?step=check%2Fsec-q6`);
  await main.getByRole('radio', { name: /現在の所属に基づいて閲覧範囲を絞り/ }).check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');
});

test('規程の版を選ぶRAG教材から確認問題へ進み採点できる', async ({ page }) => {
  const slides = '/ja/study/aif-c01/learn/generative-ai-fundamentals/slides/';
  await page.goto(`${slides}?step=rag`);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const main = page.getByRole('main');
  await expect(main).toContainText('単発生成では');
  const next = page.getByRole('button', { name: '次へ', exact: true });
  await next.click();
  await expect(main).toContainText('規程の版と条文');
  await next.click();
  await expect(main).toContainText('下書きの作成と申請の確定');
  await page.goto(`${slides}?step=check%2Fgen-q5`);
  await main.getByRole('radio', { name: /規程の適用開始日を検索で使えるように/ }).check();
  await main.getByRole('button', { name: '回答を確認' }).click();
  await expect(main.getByRole('status')).toHaveText('正解');
});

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
