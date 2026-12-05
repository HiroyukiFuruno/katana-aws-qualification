import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/ec2-alb-multi-az/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/ec2-alb-multi-az';
const slides = localePath('ja', `${article}/slides`);

function stepUrl(step: string) {
  return `${slides}?${new URLSearchParams({ step })}`;
}

const figures = [
  { step: 'public-private-path', file: 'alb-ec2-network' },
  { step: 'all-targets-unhealthy', file: 'alb-target-health' },
] as const;
test.use({ viewport: { width: 320, height: 844 } });

test('a single service lesson is discoverable from both EC2 and ALB and shows its diagrams on mobile', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  const entry = guide.getByRole('link', { name: lesson.title, exact: true });
  for (const service of ['Amazon EC2', 'Application Load Balancer']) {
    await guide.getByRole('button', { name: service, exact: true }).click();
    await expect(entry).toHaveCount(1);
    await expect(entry).toHaveAttribute('href', slides);
  }
  for (const { step, file } of figures) {
    await page.goto(stepUrl(step));
    await acceptTermsIfNeeded(page);
    await page.locator('html').evaluate((html) => {
      html.style.fontSize = '200%';
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const link = page.getByRole('link', { name: '図を別タブで開く' });
    await expect(link).toHaveAttribute('href', new RegExp(`/${file}\\.ja\\.svg$`, 'u'));
    const [figure] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(figure.locator('svg foreignObject')).toHaveCount(0);
    await figure.evaluate(() => document.fonts.ready);
    const clipped = await figure.locator('svg text').evaluateAll((texts) => {
      const bounds = document.documentElement.getBoundingClientRect();
      return texts.filter((text) => {
        const label = text.getBoundingClientRect();
        return (
          label.width <= 0 ||
          label.height <= 0 ||
          label.left < bounds.left - 0.5 ||
          label.top < bounds.top - 0.5 ||
          label.right > bounds.right + 0.5 ||
          label.bottom > bounds.bottom + 0.5
        );
      }).length;
    });
    expect(clipped).toBe(0);
    if (file === 'alb-ec2-network') {
      const inside = await figure.locator('svg').evaluate((svg) => {
        const rectangle = (id: string) => {
          const shape = svg.querySelector(`[data-cell-id="${id}"] rect`);
          if (!shape) throw new Error(`Missing diagram cell ${id}`);
          return shape.getBoundingClientRect();
        };
        const contains = (outer: string, inner: string) => {
          const a = rectangle(outer);
          const b = rectangle(inner);
          return b.left >= a.left && b.top >= a.top && b.right <= a.right && b.bottom <= a.bottom;
        };
        return ['A', 'B'].every(
          (zone) => contains(`pub${zone}`, `alb${zone}`) && contains(`priv${zone}`, `ec2${zone}`),
        );
      });
      expect(inside).toBe(true);
    } else {
      await expect(
        figure.locator('[data-cell-id="a2"]').getByText('Target.Timeout', { exact: true }),
      ).toBeVisible();
      await expect(figure.locator('[data-cell-id="c3"] text').first()).toContainText('フェイルオープン');
    }
    await figure.close();
  }
  await page.goto(localePath('en', article));
  for (const { file } of figures)
    await expect(page.locator(`figure[lang="en"] img[src$="/${file}.svg"]`)).toBeVisible();
});

test('EC2 and ALB decisions require evidence for each failure condition and resume after reassessment', async ({
  page,
}) => {
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  const main = page.getByRole('main');
  const missingSkill = 'all-targets-availability';
  for (const item of lesson.assessment.filter(({ skillId }) => skillId !== missingSkill)) {
    await page.goto(stepUrl(`check/${item.id}`));
    await acceptTermsIfNeeded(page);
    await selectAnswer(page, item);
    await expect(main.getByRole('status')).toHaveText(messages.ja.correct);
  }
  await page.goto(stepUrl('result'));
  const skill = lesson.skills.find(({ id }) => id === missingSkill);
  const initial = lesson.assessment.find(({ skillId }) => skillId === missingSkill);
  const retry = lesson.reassessment.find(({ skillId }) => skillId === missingSkill);
  if (!skill || !initial || !retry) throw new Error('Missing independent all-targets failure decision');
  await expect(main.getByRole('listitem').filter({ hasText: skill.outcome })).toBeVisible();
  await page.goto(stepUrl(`check/${initial.id}`));
  await acceptTermsIfNeeded(page);
  const { actionId, reasonId } = initial.accepted[0];
  const wrongAction = initial.actions.find(({ id }) => id !== actionId);
  if (!wrongAction) throw new Error('Missing incorrect action for the all-targets failure decision');
  await selectAnswer(page, initial, { actionId: wrongAction.id, reasonId });
  await page.goto(stepUrl('result'));
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  await expect(main.getByText(retry.scenario, { exact: true })).toBeVisible();
  await selectAnswer(page, retry);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await expect(main.getByRole('status').filter({ hasText: /^学習完了$/u })).toBeVisible();
  await page.reload();
  await expect(main.getByRole('status').filter({ hasText: /^学習完了$/u })).toBeVisible();
});
