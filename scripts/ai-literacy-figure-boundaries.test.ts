import { expect, test } from 'bun:test';
import path from 'node:path';
import { chromium } from 'playwright';

const figurePaths = [
  'public/qualification-learning/figures/ai-business-strategist/ai-literacy-approach-selection.ja.svg',
  'public/qualification-learning/figures/ai-business-strategist/ai-literacy-approach-selection.svg',
] as const;

test('AI literacy figures keep every label inside the mobile canvas', async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 760 } });
    for (const figurePath of figurePaths) {
      await page.goto(`file://${path.resolve(figurePath)}`);
      const result = await page.locator('svg').evaluate((svg) => {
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

      expect(result.labelCount).toBeGreaterThan(0);
      expect(result.allInside).toBe(true);
      expect(result.minFontSize).toBeGreaterThanOrEqual(14);
    }
  } finally {
    await browser.close();
  }
});
