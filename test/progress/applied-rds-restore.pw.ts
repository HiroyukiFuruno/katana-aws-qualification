import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/rds-postgresql-pitr-cutover/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/rds-postgresql-pitr-cutover';
const slides = localePath('ja', `${article}/slides`);
const figures = ['restore-time-candidates', 'restore-cutover-boundaries'] as const;

function stepUrl(step: string) {
  return `${slides}?${new URLSearchParams({ step })}`;
}

test.use({ viewport: { width: 320, height: 844 } });

test('RDS keeps the write destinations distinct and shows the available restore points on mobile', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  await guide.getByRole('button', { name: 'Amazon RDS for PostgreSQL', exact: true }).click();
  await guide.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  for (const id of figures) {
    await page.goto(stepUrl(id));
    await acceptTermsIfNeeded(page);
    await page.locator('html').evaluate((html) => {
      html.style.fontSize = '200%';
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const link = page.getByRole('link', { name: '図を別タブで開く' });
    await expect(link).toHaveAttribute('href', new RegExp(`/${id}\\.ja\\.svg$`, 'u'));
    const [diagram] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(diagram.locator('svg foreignObject')).toHaveCount(0);
    await diagram.evaluate(() => document.fonts.ready);
    const cropped = await diagram.locator('svg text').evaluateAll((texts) => {
      const canvas = document.documentElement.getBoundingClientRect();
      return texts
        .map((text) => ({ text: text.textContent, bounds: text.getBoundingClientRect() }))
        .filter(
          ({ bounds }) =>
            bounds.width <= 0 ||
            bounds.height <= 0 ||
            bounds.left < canvas.left - 0.5 ||
            bounds.top < canvas.top - 0.5 ||
            bounds.right > canvas.right + 0.5 ||
            bounds.bottom > canvas.bottom + 0.5,
        )
        .map(({ text }) => text);
    });
    expect(cropped).toEqual([]);
    if (id === 'restore-time-candidates') {
      await expect(
        diagram.locator('[data-cell-id="safe"]').getByText('10:11 UTC', { exact: true }),
      ).toBeVisible();
      await expect(
        diagram.locator('[data-cell-id="late"]').getByText('10:18 UTC', { exact: true }),
      ).toBeVisible();
      await expect(
        diagram.locator('[data-cell-id="rpoText"]').getByText('復元時点から停止までは9分', {
          exact: true,
        }),
      ).toBeVisible();
    } else {
      await expect(
        diagram.locator('[data-cell-id="oldL"]').getByText('db-original', { exact: true }),
      ).toBeVisible();
      await expect(
        diagram.locator('[data-cell-id="restoredR"]').getByText('db-restored', { exact: true }),
      ).toBeVisible();
      const separate = await diagram.locator('svg').evaluate((svg) => {
        const rect = (id: string) => {
          const box = svg.querySelector(`[data-cell-id="${id}"] rect`);
          if (!box) throw new Error(`Missing diagram cell ${id}`);
          return box.getBoundingClientRect();
        };
        return ['L', 'R'].every((side) => rect(`old${side}`).right < rect(`restored${side}`).left);
      });
      expect(separate).toBe(true);
    }
    await diagram.close();
  }
  await page.goto(localePath('en', article));
  for (const id of figures)
    await expect(page.locator(`figure[lang="en"] img[src$="/${id}.svg"]`)).toBeVisible();
});

test('RDS requires a different recovery decision with no new writes before the learner finishes', async ({
  page,
}) => {
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  const main = page.getByRole('main');
  const missingSkill = 'recover-after-cutover';
  for (const question of lesson.assessment) {
    await page.goto(stepUrl(`check/${question.id}`));
    await acceptTermsIfNeeded(page);
    if (question.skillId === missingSkill) {
      const { actionId, reasonId } = question.accepted[0];
      const wrong = question.actions.find(({ id }) => id !== actionId);
      if (!wrong) throw new Error('Missing distractor for a write after cutover');
      await selectAnswer(page, question, { actionId: wrong.id, reasonId });
    } else {
      await selectAnswer(page, question);
      await expect(main.getByRole('status')).toHaveText(messages.ja.correct);
    }
  }
  await page.goto(stepUrl('result'));
  await expect(main.getByRole('status')).toHaveText('確認が必要な技能');
  const retry = lesson.reassessment.find(({ skillId }) => skillId === missingSkill);
  if (!retry) throw new Error('Missing independent failed cutover question');
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  await expect(main.getByText(retry.scenario, { exact: true })).toBeVisible();
  await selectAnswer(page, retry);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await expect(main.getByRole('status')).toHaveText('学習完了');
  await page.reload();
  await expect(main.getByRole('status')).toHaveText('学習完了');
});

test('Spanish RDS assessment protects orders accepted after cutover', async ({ page }) => {
  const step = 'check/protect-new-orders-on-failed-cutover';
  const spanishSlides = localePath('es', `${article}/slides`);
  await page.goto(`${spanishSlides}?${new URLSearchParams({ step })}`);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: messages.es.cookieNecessary }).click();
  const main = page.getByRole('main');
  await expect(
    main.getByText(
      /cinco minutos después.+contiene pedidos recibidos después.+base original aún conserva la actualización incorrecta/u,
    ),
  ).toBeVisible();
  const explanation = main.getByText(/Conserva los pedidos nuevos, concilia los datos/u);
  await expect(explanation).toHaveCount(0);
  await main
    .getByRole('radio', { name: /Detener las nuevas escrituras, preservar los pedidos/u })
    .check();
  await main.getByRole('radio', { name: /solo existen en la base restaurada ni corrige/u }).check();
  await main.getByRole('button', { name: messages.es.lessonCheckpointSubmit }).click();
  await expect(main.getByRole('status')).toHaveText(messages.es.correct);
  await expect(explanation).toBeVisible();
});
