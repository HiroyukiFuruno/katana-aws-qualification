import { expect, test } from '@playwright/test';
import costOptimizedArchitecture from '../../src/qualificationLearning/content/saa-c03/ja/cost-optimized-architecture.json' with {
  type: 'json',
};
import { acceptTermsIfNeeded } from './course';

test('SAA cost learning presents each explanation paragraph before its checkpoints', async ({
  page,
}) => {
  await page.goto('/ja/study/saa-c03/learn/cost-optimized-architecture/slides/');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const stage = page.getByRole('main');
  const progress = page.getByRole('progressbar');
  const next = page.getByRole('button', { name: '次へ', exact: true });

  await expect(stage.getByRole('heading', { level: 1 })).toHaveText(
    costOptimizedArchitecture.sections[0].title,
  );
  await expect(progress).toHaveAttribute('max', '11');
  await expect(stage.locator('[data-figure="saa-cost-comparison"]')).toHaveCount(1);

  for (const paragraph of costOptimizedArchitecture.sections[0].paragraphs.slice(1)) {
    await next.click();
    await expect(stage.getByText(paragraph, { exact: true })).toBeVisible();
  }
  for (const section of costOptimizedArchitecture.sections.slice(1)) {
    await next.click();
    await expect(stage.getByRole('heading', { level: 1 })).toHaveText(section.title);
    for (const paragraph of section.paragraphs.slice(1)) {
      await next.click();
      await expect(stage.getByText(paragraph, { exact: true })).toBeVisible();
    }
  }
  await next.click();
  await expect(
    stage.getByRole('group', { name: costOptimizedArchitecture.checkpoints[0].prompt }),
  ).toBeVisible();
});
