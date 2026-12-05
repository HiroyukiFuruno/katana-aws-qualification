import { expect, test } from '@playwright/test';
import catalog from '../../src/qualificationLearning/catalog.json' with { type: 'json' };
import {
  qualificationLearningPath,
  qualificationSlideHref,
} from '../../src/qualificationLearning/routes';
import { acceptTermsIfNeeded } from './course';

test.use({ viewport: { width: 390, height: 844 } });

for (const [courseId, course] of Object.entries(catalog.ja)) {
  for (const [unitId, unit] of Object.entries(course.units)) {
    test(`${courseId}/${unitId} enters, advances, and resumes its slides`, async ({ page }) => {
      const learningIndex = qualificationLearningPath('ja', courseId);
      if (!learningIndex) throw new Error(`Missing qualification course: ${courseId}`);
      const slides = qualificationSlideHref('ja', courseId, unitId);

      await page.goto('/ja/privacy/');
      await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
      await page.goto(learningIndex);
      await acceptTermsIfNeeded(page);
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await page.getByRole('link', { name: unit.title, exact: true }).click();
      await expect(page).toHaveURL(slides);

      const progress = page.getByRole('progressbar');
      const next = page.getByRole('button', { name: '次へ', exact: true });
      await expect(progress).toHaveAttribute('value', '1');
      await next.click();
      await expect(progress).toHaveAttribute('value', '2');

      const advancedUrl = page.url();
      expect(new URL(advancedUrl).searchParams.get('step')).toBeTruthy();
      await page.reload();
      await expect(page).toHaveURL(advancedUrl);
      await expect(progress).toHaveAttribute('value', '2');

      await page.goto(learningIndex);
      await acceptTermsIfNeeded(page);
      await page.getByRole('link', { name: unit.title, exact: true }).click();
      await expect(page).toHaveURL(slides);
      await expect(progress).toHaveAttribute('value', '2');
    });
  }
}
