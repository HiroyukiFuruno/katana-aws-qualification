import { expect, type Page, test } from '@playwright/test';
import { localePath } from '../../src/locales';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/vpc-private-egress';

test.use({ viewport: { width: 320, height: 844 } });

async function expectVpcBoundaries(figure: Page) {
  const boundaries = await figure.locator('svg').evaluate((svg) => {
    const box = (id: string) => {
      const cell = svg.querySelector(`[data-cell-id="${id}"] rect`);
      if (!cell) throw new Error(`Missing diagram cell ${id}`);
      return cell.getBoundingClientRect();
    };
    const contains = (outer: DOMRect, inner: DOMRect) =>
      outer.left < inner.left &&
      outer.top < inner.top &&
      outer.right > inner.right &&
      outer.bottom > inner.bottom;
    const vpc = box('vpc');
    const endpoint = box('endpoint');
    const bucket = box('s3');
    const igw = box('igw');
    return {
      vpcInRegion: contains(box('region'), vpc),
      endpointInVpc: contains(vpc, endpoint),
      endpointOutsideAz: endpoint.left > Math.max(box('aza').right, box('azb').right),
      s3OutsideVpcInRegion: bucket.left > vpc.right && contains(box('region'), bucket),
      gatewayOnVpcBoundary: igw.left < vpc.right && igw.right > vpc.right,
      externalApiOutsideRegion: box('api').left > box('region').right,
    };
  });
  for (const [invariant, holds] of Object.entries(boundaries)) expect(holds, invariant).toBe(true);
}

test('the VPC diagram can be enlarged in either theme at mobile width', async ({ page }) => {
  await page.goto(localePath('ja', article));
  await acceptTermsIfNeeded(page);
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
    await expectVpcBoundaries(figure);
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
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('main').locator('figure')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('main').locator('figure img')).toHaveAttribute(
    'src',
    /vpc-s3-nat-routing\.svg$/,
  );
  const englishLink = page.getByRole('link', { name: 'Open diagram in a new tab' });
  const [englishFigure] = await Promise.all([page.waitForEvent('popup'), englishLink.click()]);
  await expectVpcBoundaries(englishFigure);
  await englishFigure.close();
});

test('the inline diagram dialog preserves keyboard focus at mobile width', async ({ page }) => {
  await page.goto(localePath('ja', article));
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();

  const trigger = page.getByRole('button', { name: '図を拡大表示' });
  await expect(trigger).toBeVisible();
  await expect(trigger).not.toBeFocused();

  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: '図を拡大表示' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveCSS('width', '1200px');
  await expect(page.getByRole('button', { name: '閉じる' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.getByRole('button', { name: '閉じる' }).click();
  await expect(trigger).toBeFocused();
});

test('the diagram dialog reaches its bottom on a short mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(localePath('ja', article));
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();

  const trigger = page.getByRole('button', { name: '図を拡大表示' });
  await expect(trigger).toBeVisible();
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: '図を拡大表示' });
  const image = dialog.locator('img');
  const scroll = await dialog.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
  }));
  expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);
  await dialog.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect
    .poll(() => dialog.evaluate((element) => element.scrollTop + element.clientHeight))
    .toBe(scroll.scrollHeight);
  const imageBottom = await image.evaluate((element) => element.getBoundingClientRect().bottom);
  const dialogBottom = await dialog.evaluate((element) => element.getBoundingClientRect().bottom);
  expect(imageBottom).toBeLessThanOrEqual(dialogBottom);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
