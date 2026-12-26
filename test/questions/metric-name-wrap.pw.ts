import { expect, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { allowGuestStorage } from '../progress/guest-exam.helpers';

test('DVA metric name wraps without scrolling the page on a phone', async ({ page }) => {
  await page.goto('/ja/study/dva-c03/');
  await page.getByRole('button', { name: messages.ja.cookieNecessary, exact: true }).click();
  await allowGuestStorage(page);
  await page.evaluate(() => {
    const key = JSON.stringify(['dva-c03-d4-010', 1]);
    localStorage.setItem(
      'katana.certification-exam.v1.dva-c02',
      JSON.stringify({
        id: crypto.randomUUID(),
        deadline: Date.now() + 3_600_000,
        order: [key],
        position: 0,
        responses: {},
      }),
    );
  });
  await page.goto('/ja/study/dva-c03/?mode=exam');
  await expect(page.locator('.prompt')).toBeVisible();
  await page.getByRole('combobox', { name: messages.ja.language, exact: true }).selectOption('en');
  const label = page.locator('label.choice').filter({
    hasText: 'ProvisionedConcurrencySpilloverInvocations',
  });
  await expect(label).toBeVisible();
  await label.click();
  await expect(label.getByRole('radio')).toBeChecked();
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await label.evaluate((element) => {
      const root = document.documentElement;
      return Math.max(root.scrollWidth - root.clientWidth, element.scrollWidth - element.clientWidth);
    });
    expect(overflow).toBeLessThanOrEqual(1);
  }
});
