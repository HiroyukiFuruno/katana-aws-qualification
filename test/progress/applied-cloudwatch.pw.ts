import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/cloudwatch-order-api-observability/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/cloudwatch-order-api-observability';
const slides = localePath('ja', `${article}/slides`);
const figures = ['observability-boundaries', 'alarm-evaluation'] as const;

function stepUrl(step: string) {
  return `${slides}?${new URLSearchParams({ step })}`;
}

test.use({ viewport: { width: 320, height: 844 } });

test('CloudWatch shows the observation boundaries and compares missing and measured data at mobile width', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  await guide.getByRole('button', { name: 'Amazon CloudWatch', exact: true }).click();
  await guide.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await acceptTermsIfNeeded(page);
  for (const id of figures) {
    await page.goto(stepUrl(id));
    await acceptTermsIfNeeded(page);
    await page.locator('html').evaluate((html) => {
      html.style.fontSize = '200%';
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const openDiagram = page.getByRole('link', { name: '図を別タブで開く' });
    await expect(openDiagram).toHaveAttribute('href', new RegExp(`/${id}\\.ja\\.svg$`, 'u'));
    const [figure] = await Promise.all([page.waitForEvent('popup'), openDiagram.click()]);
    await expect(figure.locator('svg foreignObject')).toHaveCount(0);
    await figure.evaluate(() => document.fonts.ready);
    const clipped = await figure.locator('svg text').evaluateAll((texts) => {
      const canvas = document.documentElement.getBoundingClientRect();
      return texts.filter((text) => {
        const box = text.getBoundingClientRect();
        return (
          box.width <= 0 ||
          box.height <= 0 ||
          box.left < canvas.left - 0.5 ||
          box.top < canvas.top - 0.5 ||
          box.right > canvas.right + 0.5 ||
          box.bottom > canvas.bottom + 0.5
        );
      }).length;
    });
    expect(clipped).toBe(0);
    if (id === 'observability-boundaries') {
      const boundaries = await figure.locator('svg').evaluate((svg) => {
        const rectangle = (cell: string) => {
          const element = svg.querySelector(`[data-cell-id="${cell}"] rect`);
          if (!element) throw new Error(`Missing diagram cell ${cell}`);
          return element.getBoundingClientRect();
        };
        return {
          browserOutsideAWS: rectangle('browser').right < rectangle('aws').left,
          taskWithinVpc: rectangle('task').bottom < rectangle('vpc').bottom,
          poolInsideTask: rectangle('pool').right < rectangle('task').right,
          rdsOutsideEcs: rectangle('rds').left > rectangle('task').right,
          monitoringOutsideVpc: rectangle('monitor').top > rectangle('vpc').bottom,
        };
      });
      for (const [name, holds] of Object.entries(boundaries)) expect(holds, name).toBe(true);
    } else {
      await expect(
        figure.locator('[data-cell-id="t2"]').getByText('550 ms', { exact: true }),
      ).toBeVisible();
      await expect(
        figure.locator('[data-cell-id="missing"]').getByText('INSUFFICIENT_DATA', { exact: true }),
      ).toBeVisible();
    }
    await figure.close();
  }
  await page.goto(localePath('en', article));
  for (const id of figures)
    await expect(page.locator(`figure[lang="en"] img[src$="/${id}.svg"]`)).toBeVisible();
});

test('a CloudWatch learner must choose a missing-data policy under a different reporting condition to finish', async ({
  page,
}) => {
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  const main = page.getByRole('main');
  const missingSkill = 'missing-policy';
  for (const question of lesson.assessment) {
    await page.goto(stepUrl(`check/${question.id}`));
    await acceptTermsIfNeeded(page);
    if (question.skillId === missingSkill) {
      const { actionId, reasonId } = question.accepted[0];
      const wrong = question.reasons.find(({ id }) => id !== reasonId);
      if (!wrong) throw new Error('Missing distractor for the reporting policy');
      await selectAnswer(page, question, { actionId, reasonId: wrong.id });
    } else {
      await selectAnswer(page, question);
      await expect(main.getByRole('status')).toHaveText(messages.ja.correct);
    }
  }
  await page.goto(stepUrl('result'));
  await expect(main.getByRole('status')).toHaveText('確認が必要な技能');
  const retry = lesson.reassessment.find(({ skillId }) => skillId === missingSkill);
  if (!retry) throw new Error('Missing independent reporting policy question');
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  await expect(main.getByText(retry.scenario, { exact: true })).toBeVisible();
  await selectAnswer(page, retry);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await expect(main.getByRole('status').filter({ hasText: /^学習完了$/u })).toBeVisible();
  await page.reload();
  await expect(main.getByRole('status').filter({ hasText: /^学習完了$/u })).toBeVisible();
});
