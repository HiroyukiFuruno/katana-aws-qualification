import { expect, type Page, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/vpc-private-egress/ja.json' with {
  type: 'json',
};
import { appliedServiceLessonRecordKey } from '../../src/applied/serviceLessons/record';
import { termAnchor } from '../../src/glossaryAnchor';
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { createSessions, setRealSession } from './sessions';

const directory = '/ja/study/applied/';
const article = `${directory}services/${lesson.id}/`;
const slides = `${article}slides/`;
type Question = (typeof lesson.assessment)[number];

function questionUrl(question: Question) {
  return `${slides}?${new URLSearchParams({ step: `check/${question.id}` })}`;
}

async function selectAnswer(page: Page, question: Question, first = question.accepted[0]) {
  const stage = page.getByRole('main');
  const submit = stage.getByRole('button', { name: messages.ja.lessonCheckpointSubmit });
  await expect(stage.getByText(question.explanation, { exact: true })).toHaveCount(0);
  await expect(submit).toBeDisabled();
  await stage.locator(`input[name="${question.id}-action"][value="${first.actionId}"]`).check();
  await expect(submit).toBeDisabled();
  await stage.locator(`input[name="${question.id}-reason"][value="${first.reasonId}"]`).check();
  await submit.click();
  await expect(stage.getByText(question.explanation, { exact: true })).toBeVisible();
}

test.use({ viewport: { width: 320, height: 844 } });

test('the VPC service lesson gates explanations and records every required decision before completion', async ({
  page,
}) => {
  await page.goto(directory);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('button', { name: 'Amazon VPC', exact: true }).click();
  await page.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await expect(page.getByRole('main').getByText(lesson.objective, { exact: true })).toBeVisible();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  const image = page.getByRole('main').locator('img');
  await expect(image).toHaveAttribute('src', /vpc-s3-nat-routing\.ja\.svg$/);
  await expect
    .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
    .toBeGreaterThan(0);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(320);

  await page.goto(`${slides}?step=result`);
  await expect(page.getByRole('status').filter({ hasText: '確認が必要な技能' })).toBeVisible();
  await expect(page.getByText('学習完了', { exact: true })).toHaveCount(0);
  const retry = lesson.reassessment[0];
  const retryUrl = `${slides}?${new URLSearchParams({ step: `retry/${retry.id}` })}`;
  await page.goto(retryUrl);
  await expect(page.getByRole('status').filter({ hasText: '確認が必要な技能' })).toBeVisible();
  await expect(page.getByText(retry.scenario, { exact: true })).toHaveCount(0);
  for (const [index, question] of lesson.assessment.entries()) {
    await page.goto(questionUrl(question));
    if (index === 0) {
      await page.getByText(messages.ja.glossary, { exact: true }).click();
      const term = lesson.glossaryTerms[0];
      const link = page.getByRole('link', { name: term, exact: true });
      await expect(link).toHaveAttribute('href', `/ja/glossary/#${termAnchor(term)}`);
      await expect(link).toHaveAttribute('target', '_blank');
    }
    const answer =
      index === 0
        ? { actionId: question.accepted[0].actionId, reasonId: question.reasons[1].id }
        : question.accepted[0];
    await selectAnswer(page, question, answer);
    await expect(page.getByRole('main').getByRole('status')).toHaveText(
      index === 0 ? messages.ja.incorrect : messages.ja.correct,
    );
  }
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await expect(page.getByText('学習完了', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: '別の設問で再確認する' }).click();
  await expect(page.getByText(retry.scenario, { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText(retry.scenario, { exact: true })).toBeVisible();
  await selectAnswer(page, retry);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: '学習完了' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('status').filter({ hasText: '学習完了' })).toBeVisible();
  await expect(page.getByRole('button', { name: '別の設問で再確認する' })).toHaveCount(0);
  await page.goto(localePath('en', `study/applied/services/${lesson.id}/slides`));
  await expect(page.getByRole('status').filter({ hasText: 'Unit completed' })).toBeVisible();
});

test('exhausted VPC attempts can be restarted without losing other skills or past answers', async ({
  page,
}) => {
  await page.goto(slides);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  const [first, ...otherSkills] = lesson.assessment;
  const reassessment = lesson.reassessment[0];
  const wrong = { actionId: first.accepted[0].actionId, reasonId: first.reasons[1].id };
  await page.goto(questionUrl(first));
  await selectAnswer(page, first, wrong);
  for (const question of otherSkills) {
    await page.goto(questionUrl(question));
    await selectAnswer(page, question);
  }
  await page.goto(`${slides}?step=result`);
  await page.getByRole('button', { name: '別の設問で再確認する' }).click();
  const wrongAgain = {
    actionId: reassessment.actions[1].id,
    reasonId: reassessment.accepted[0].reasonId,
  };
  await selectAnswer(page, reassessment, wrongAgain);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await page.getByRole('button', { name: '復習してもう一度試す' }).click();
  await page.reload();
  await expect(page.getByText(lesson.objective, { exact: true })).toBeVisible();
  await page.goto(questionUrl(first));
  await selectAnswer(page, first);
  await page.goto(`${slides}?step=result`);
  await expect(page.getByRole('status').filter({ hasText: '学習完了' })).toBeVisible();
  const key = appliedServiceLessonRecordKey(lesson.id, { kind: 'guest' });
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}'), key);
  expect(saved.pastAnswers).toEqual([{ [first.id]: wrong, [reassessment.id]: wrongAgain }]);
});

test('VPC records keep a rejected pairing separate between signed-in accounts', async ({ page }) => {
  const [first, second] = await createSessions();
  const question = lesson.assessment[0];
  await page.goto(questionUrl(question));
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await setRealSession(page, first);
  await page.reload();
  const incorrect = { actionId: question.accepted[0].actionId, reasonId: question.reasons[1].id };
  await selectAnswer(page, question, incorrect);
  await expect(page.getByRole('main').getByRole('status')).toHaveText(messages.ja.incorrect);
  await page.reload();
  await expect(page.getByRole('main').getByRole('status')).toHaveText(messages.ja.incorrect);

  await setRealSession(page, second);
  await page.reload();
  await expect(page.getByRole('main').getByText(question.explanation, { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole('main').getByRole('button', { name: messages.ja.lessonCheckpointSubmit }),
  ).toBeDisabled();
});
