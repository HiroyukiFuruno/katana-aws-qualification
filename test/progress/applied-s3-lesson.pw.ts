import { expect, type Page, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/s3-protected-attachment-recovery/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';

const article = 'study/applied/services/s3-protected-attachment-recovery';
const slides = localePath('ja', `${article}/slides`);
const figures = [
  { step: 'private-architecture', file: 'private-s3-architecture' },
  { step: 'versioned-recovery', file: 's3-version-recovery' },
] as const;

function stepUrl(step: string) {
  return `${slides}?${new URLSearchParams({ step })}`;
}

async function verifyFigure(page: Page, file: string, language: 'ja' | 'en') {
  const name = language === 'ja' ? '図を別タブで開く' : 'Open diagram in a new tab';
  const asset = `${file}${language === 'ja' ? '.ja' : ''}.svg`;
  const link = page.locator(`a[href$="/${asset}"]`).and(page.getByRole('link', { name }));
  await expect(link).toBeVisible();
  const [figure] = await Promise.all([page.waitForEvent('popup'), link.click()]);
  await expect(figure.locator('svg foreignObject')).toHaveCount(0);
  await figure.evaluate(() => document.fonts.ready);
  const clippedLabels = await figure.locator('svg text').evaluateAll((texts) => {
    const frame = document.documentElement.getBoundingClientRect();
    return texts
      .filter((text) => {
        const label = text.getBoundingClientRect();
        return (
          label.width <= 0 ||
          label.height <= 0 ||
          label.left < frame.left - 0.5 ||
          label.top < frame.top - 0.5 ||
          label.right > frame.right + 0.5 ||
          label.bottom > frame.bottom + 0.5
        );
      })
      .map((text) => text.textContent);
  });
  expect(clippedLabels).toEqual([]);
  if (file === 'private-s3-architecture') {
    const boundaries = await figure.locator('svg').evaluate((svg) => {
      const box = (id: string) => {
        const rect = svg.querySelector(`[data-cell-id="${id}"] rect`);
        if (!rect) throw new Error(`Missing diagram cell ${id}`);
        return rect.getBoundingClientRect();
      };
      return {
        endpointWithinVpc: box('vpc').right > box('endpoint').right,
        endpointOutsidePrivateSubnet: box('private').right < box('endpoint').left,
        s3OutsideVpc: box('vpc').right < box('s3').left,
        kmsOutsideS3InRegion:
          box('s3').right < box('kms').left && box('region').right > box('kms').right,
      };
    });
    for (const [invariant, holds] of Object.entries(boundaries)) expect(holds, invariant).toBe(true);
  } else {
    await expect(figure.locator('[data-cell-id="marker-current"] text')).toContainText('m1');
    await expect(figure.locator('[data-cell-id="marker-copies"] text')).toContainText(/v3.*v2/u);
    await expect(figure.locator('[data-cell-id="restored-get"] text')).toContainText('v3');
  }
  await figure.close();
}

test.use({ viewport: { width: 320, height: 844 } });

test('S3 diagrams show the access boundary and the retained file versions at mobile width', async ({
  page,
}) => {
  await page.goto(localePath('ja', article));
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  for (const { step, file } of figures) {
    await page.goto(stepUrl(step));
    await page.locator('html').evaluate((html) => {
      html.style.fontSize = '200%';
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await verifyFigure(page, file, 'ja');
  }
  await page.goto(localePath('en', article));
  await expect(page.getByRole('main').locator('figure[lang="en"]')).toHaveCount(2);
  for (const { file } of figures) await verifyFigure(page, file, 'en');
});

test('S3 requires reasoning before explanations and persists completion after independent recovery', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  await guide.getByRole('button', { name: 'Amazon S3', exact: true }).click();
  await guide.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();

  const next = page.getByRole('button', { name: messages.ja.lessonNext, exact: true });
  const result = page.getByRole('main').getByRole('status');
  const recover = 'object-recovery';
  for (const question of lesson.assessment) {
    await page.goto(stepUrl(`check/${question.id}`));
    if (question.skillId === recover) {
      await selectAnswer(page, question, { actionId: 'a1', reasonId: 'r2' });
    } else {
      await selectAnswer(page, question);
      await expect(result).toHaveText(messages.ja.correct);
    }
  }
  await next.click();
  await expect(result.filter({ hasText: '確認が必要な技能' })).toBeVisible();
  const retry = lesson.reassessment.find((question) => question.skillId === recover);
  if (!retry) throw new Error('Missing independent S3 recovery question');
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  await expect(page.getByText(retry.scenario, { exact: true })).toBeVisible();
  await selectAnswer(page, retry);
  await next.click();
  await expect(result.filter({ hasText: '学習完了' })).toBeVisible();
  await page.reload();
  await expect(result.filter({ hasText: '学習完了' })).toBeVisible();
  await page.goto('/ja/study/applied/services/iam-ecs-s3-access/slides/?step=result');
  await expect(result.filter({ hasText: '確認が必要な技能' })).toBeVisible();
});
