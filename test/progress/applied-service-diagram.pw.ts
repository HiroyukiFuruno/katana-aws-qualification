import { expect, test } from '@playwright/test';
import { localePath } from '../../src/locales';

const article = 'study/applied/services/vpc-private-egress';

test.use({ viewport: { width: 320, height: 844 } });

test('the VPC diagram can be enlarged in either theme at mobile width', async ({ page }) => {
  await page.goto(localePath('ja', article));
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  for (const theme of ['light', 'dark']) {
    await page.evaluate((theme) => localStorage.setItem('katana-site-theme', theme), theme);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await page.locator('html').evaluate((html) => {
      html.style.fontSize = '125%';
    });
    const link = page.getByRole('link', { name: '図を別タブで開く' });
    await expect(link).toHaveAttribute('href', /vpc-s3-nat-routing\.ja\.svg$/);
    await expect(link).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const [figure] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(figure).toHaveURL(/vpc-s3-nat-routing\.ja\.svg$/);
    await expect(figure.locator('svg text').first()).toBeVisible();
    await expect(figure.locator('svg foreignObject')).toHaveCount(0);
    await figure.evaluate(() => document.fonts.ready);
    const clipped = await figure.locator('svg text').evaluateAll((texts) => {
      const frame = document.documentElement.getBoundingClientRect();
      return texts
        .filter((text) => {
          const label = text.getBoundingClientRect();
          return (
            label.width <= 0 ||
            label.height <= 0 ||
            label.left < frame.left - 0.5 ||
            label.top < frame.top - 0.5 ||
            label.right > frame.right + 0.5 ||
            label.bottom > frame.bottom + 0.5
          );
        })
        .map((text) => text.textContent);
    });
    expect(clipped).toEqual([]);
    await figure.close();
  }
  await page.goto(localePath('en', article));
  await expect(page.getByRole('main').locator('figure')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('main').locator('figure img')).toHaveAttribute(
    'src',
    /vpc-s3-nat-routing\.svg$/,
  );
});
