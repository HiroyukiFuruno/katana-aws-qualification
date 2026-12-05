import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';
import { qualificationLearningCases } from './qualification-learning.cases';

test.use({ viewport: { width: 390, height: 844 } });

for (const { courseId, firstTitle, prompt, answer } of qualificationLearningCases) {
  test(`${courseId} teaches in slides before its first checkpoint`, async ({ page }) => {
    await page.goto(`/ja/study/${courseId}/learn/`);
    await acceptTermsIfNeeded(page);
    await page.getByRole('button', { name: '必要なもののみ' }).click();
    await page.getByRole('link', { name: firstTitle, exact: true }).click();
    await expect(page).toHaveURL(/\/slides\/$/);
    const progress = page.getByRole('progressbar');
    const next = page.getByRole('button', { name: '次へ', exact: true });
    const question = page.getByRole('group', { name: prompt });
    const total = Number(await progress.getAttribute('max'));
    expect(total).toBeGreaterThan(1);
    let found = false;
    for (let position = 1; position <= total; position++) {
      if (await question.count()) {
        expect(position).toBeGreaterThan(1);
        found = true;
        break;
      }
      if (position === total) break;
      await next.click();
      await expect(progress).toHaveAttribute('value', String(position + 1));
    }
    expect(found).toBe(true);
    await question.getByRole('radio', { name: answer, exact: true }).check();
    await page.getByRole('button', { name: '回答を確認' }).click();
    await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
  });
}
