import { expect, test } from '@playwright/test';

const figures = [
  {
    figurePath:
      '/qualification-learning/figures/ai-business-strategist/ai-literacy-approach-selection.ja.svg',
    locale: 'ja',
    necessary: '必要なもののみ',
    terms: '規約に同意して開始',
    unitPath: '/ja/study/ai-business-strategist/learn/ai-literacy/slides/',
  },
  {
    figurePath:
      '/qualification-learning/figures/ai-business-strategist/ai-literacy-approach-selection.svg',
    locale: 'en',
    necessary: 'Necessary only',
    terms: 'Agree and start',
    unitPath: '/study/ai-business-strategist/learn/ai-literacy/slides/',
  },
] as const;

for (const figure of figures) {
  test(`${figure.locale} AI literacy figure keeps labels inside the mobile canvas`, async ({ page }) => {
    await page.goto(figure.unitPath);
    await page.getByRole('button', { name: figure.terms }).click();
    await page.getByRole('button', { name: figure.necessary }).click();
    const image = page.locator(`img[src="${figure.figurePath}"]`);
    await expect(image).toHaveCount(1);
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
    await page.goto(new URL(figure.figurePath, page.url()).toString());
    const metrics = await page.locator('svg').evaluate((svg) => {
      const viewBox = svg.viewBox.baseVal;
      const labels = [...svg.querySelectorAll('text')].map((text) => {
        const box = text.getBBox();
        return {
          bottom: box.y + box.height,
          fontSize: Number.parseFloat(getComputedStyle(text).fontSize),
          left: box.x,
          right: box.x + box.width,
          top: box.y,
        };
      });
      return {
        allInside: labels.every(
          (label) =>
            label.left >= 0 &&
            label.top >= 0 &&
            label.right <= viewBox.width &&
            label.bottom <= viewBox.height,
        ),
        labelCount: labels.length,
        minFontSize: Math.min(...labels.map((label) => label.fontSize)),
      };
    });
    expect(metrics.labelCount).toBeGreaterThan(0);
    expect(metrics.allInside).toBe(true);
    expect(metrics.minFontSize).toBeGreaterThanOrEqual(14);
  });
}

test('AI literacy figures are not exposed by the mock exam', async ({ page }) => {
  await page.goto('/ja/study/ai-business-strategist/?mode=exam');
  await page.getByRole('button', { name: '規約に同意して開始' }).click();
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('button', { name: '模擬試験を開始' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('模擬試験');
  await expect(page.locator('img[src*="ai-literacy-approach-selection"]')).toHaveCount(0);
  await expect(page.locator('[data-figure-id], [data-figure], [aria-label*="図"]')).toHaveCount(0);
});
