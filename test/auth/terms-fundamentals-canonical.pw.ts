import { expect, test } from '@playwright/test';

const directLessonPaths = [
  '/ja/study/fundamentals/cloud-concepts/',
  '/ja/study/fundamentals/cloud-concepts/checkpoints/9/',
  '/ja/study/fundamentals/cloud-concepts/result/',
];

test('canonical fundamentals entry, checkpoint, and result stay behind terms', async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  for (const path of directLessonPaths) {
    await page.goto(path);
    await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
    await expect(page.locator('.lesson-reading, .fundamentals-question')).toHaveCount(0);
  }
});
