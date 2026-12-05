import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import catalog from '../../src/qualificationLearning/catalog.json' with { type: 'json' };
import { qualificationSlideHref } from '../../src/qualificationLearning/routes';
import type { StudyUnit } from '../../src/qualificationLearning/types';
import { acceptTermsIfNeeded } from './course';

for (const [courseId, course] of Object.entries(catalog.ja)) {
  for (const unitId of Object.keys(course.units)) {
    const path = new URL(
      `../../src/qualificationLearning/content/${courseId}/ja/${unitId}.json`,
      import.meta.url,
    );
    const unit = JSON.parse(readFileSync(path, 'utf8')) as StudyUnit;
    const question = unit.checkpoints[0];
    if (!question) throw new Error(`Qualification unit has no checkpoint: ${courseId}/${unitId}`);
    test(`${courseId}/${unitId} restores its first answered checkpoint`, async ({ page }) => {
      await page.goto('/ja/privacy/');
      await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
      await page.goto(qualificationSlideHref('ja', courseId, unitId, `check/${question.id}`));
      await acceptTermsIfNeeded(page);
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      const main = page.getByRole('main');
      for (const id of question.correct) await main.locator(`input[value="${id}"]`).check();
      await main.getByRole('button', { name: '回答を確認' }).click();
      await expect(main.getByRole('status')).toHaveText('正解');
      await page.reload();
      await expect(main.getByRole('status')).toHaveText('正解');
      for (const id of question.correct)
        await expect(main.locator(`input[value="${id}"]`)).toBeChecked();
    });
  }
}
