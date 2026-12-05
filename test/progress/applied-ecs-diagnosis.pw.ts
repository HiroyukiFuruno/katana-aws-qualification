import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/ecs-task-revision-diagnosis/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/ecs-task-revision-diagnosis';
const slides = localePath('ja', `${article}/slides`);
const steps = ['ecs-runtime-boundaries', 'revision-diagnosis'] as const;

function slideUrl(step: string) {
  return `${slides}?${new URLSearchParams({ step })}`;
}

test.use({ viewport: { width: 320, height: 844 }, colorScheme: 'dark' });

test('ECS diagrams show both availability zones and three comparable conditions on mobile', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: messages.ja.cookieNecessary }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  await guide.getByRole('button', { name: 'Amazon ECS', exact: true }).click();
  await guide.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await acceptTermsIfNeeded(page);
  for (const step of steps) {
    await page.goto(slideUrl(step));
    await acceptTermsIfNeeded(page);
    await page.locator('html').evaluate((html) => {
      html.style.fontSize = '200%';
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const link = page.getByRole('link', { name: '図を別タブで開く' });
    await expect(link).toHaveAttribute('href', new RegExp(`/${step}\\.ja\\.svg$`, 'u'));
    const [diagram] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(diagram.locator('svg foreignObject')).toHaveCount(0);
    await expect(diagram.locator('svg')).toHaveAttribute('style', /color-scheme: light/u);
    await diagram.evaluate(() => document.fonts.ready);
    const outside = await diagram.locator('svg text').evaluateAll((texts) => {
      const frame = document.documentElement.getBoundingClientRect();
      return texts
        .filter((text) => {
          const box = text.getBoundingClientRect();
          return (
            box.width <= 0 ||
            box.height <= 0 ||
            box.left < frame.left - 0.5 ||
            box.top < frame.top - 0.5 ||
            box.right > frame.right + 0.5 ||
            box.bottom > frame.bottom + 0.5
          );
        })
        .map((text) => text.textContent);
    });
    expect(outside).toEqual([]);
    if (step === 'ecs-runtime-boundaries') {
      const separate = await diagram.locator('svg').evaluate((svg) => {
        const rect = (id: string) => {
          const node = svg.querySelector(`[data-cell-id="${id}"] rect`);
          if (!node) throw new Error(`Missing cell ${id}`);
          return node.getBoundingClientRect();
        };
        const between = (inner: DOMRect, outer: DOMRect) =>
          inner.left > outer.left &&
          inner.right < outer.right &&
          inner.top > outer.top &&
          inner.bottom < outer.bottom;
        return (
          rect('az-a').right < rect('az-b').left &&
          between(rect('task-a41'), rect('private-a')) &&
          between(rect('task-b42'), rect('private-b')) &&
          rect('vpc').right < rect('control').left
        );
      });
      expect(separate).toBe(true);
      await expect(
        diagram.locator('[data-cell-id="service-replaces-tasks"] path').first(),
      ).toBeVisible();
      await expect(diagram.locator('[data-cell-id="task-a41-to-db"] path').first()).toBeVisible();
    } else {
      await expect(diagram.locator('[data-cell-id="new-only-action"] text')).toHaveText(
        ':42 の変更内容を確認',
      );
      await expect(diagram.locator('[data-cell-id="shared-db-action"] text')).toHaveText(
        '共通の DB を確認',
      );
      await expect(diagram.locator('[data-cell-id="task-cpu-action"] text')).toHaveText(
        'タスクの増設を試す',
      );
    }
    await diagram.close();
  }
  await page.goto(localePath('en', article));
  for (const step of steps)
    await expect(page.locator(`figure[lang="en"] img[src$="/${step}.svg"]`)).toBeVisible();
});

test('ECS coaches a new rollback decision when an earlier deployment has never succeeded', async ({
  page,
}) => {
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: messages.ja.cookieNecessary }).click();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  const main = page.getByRole('main');
  const missingSkill = 'choose-revision-rollback';
  for (const question of lesson.assessment) {
    await page.goto(slideUrl(`check/${question.id}`));
    await acceptTermsIfNeeded(page);
    if (question.skillId === missingSkill) {
      await expect(main.getByText(/ヘルスチェックは新旧とも正常/u)).toBeVisible();
      await selectAnswer(page, question, { actionId: 'a3', reasonId: 'r1' });
      await expect(main.getByRole('status')).not.toHaveText(messages.ja.correct);
    } else {
      await selectAnswer(page, question);
      await expect(main.getByRole('status')).toHaveText(messages.ja.correct);
    }
  }
  await page.goto(slideUrl('result'));
  await expect(main.getByRole('status')).toHaveText('確認が必要な技能');
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  const retry = lesson.reassessment.find(({ skillId }) => skillId === missingSkill);
  if (!retry) throw new Error('Missing first deployment assessment');
  await expect(main.getByText(/このサービスで完了したデプロイはありません/u)).toBeVisible();
  await selectAnswer(page, retry);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await expect(main.getByRole('status')).toHaveText('学習完了');
  await page.reload();
  await expect(main.getByRole('status')).toHaveText('学習完了');
});
