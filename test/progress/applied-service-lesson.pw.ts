import { expect, test } from '@playwright/test';
import { appliedServiceLessonRecordKey } from '../../src/applied/serviceLessons/record';
import { termAnchor } from '../../src/glossaryAnchor';
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { directory, lesson, questionUrl, selectAnswer, slides } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

test.use({ viewport: { width: 320, height: 844 } });

test('the VPC service lesson gates explanations and records every required decision before completion', async ({
  page,
}) => {
  await page.goto(directory);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('button', { name: 'Amazon VPC', exact: true }).click();
  await page.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await acceptTermsIfNeeded(page);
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
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('status').filter({ hasText: '確認が必要な技能' })).toBeVisible();
  await expect(page.getByText('学習完了', { exact: true })).toHaveCount(0);
  const retry = lesson.reassessment[0];
  const retryUrl = `${slides}?${new URLSearchParams({ step: `retry/${retry.id}` })}`;
  await page.goto(retryUrl);
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('status').filter({ hasText: '確認が必要な技能' })).toBeVisible();
  await expect(page.getByText(retry.scenario, { exact: true })).toHaveCount(0);
  for (const [index, question] of lesson.assessment.entries()) {
    await page.goto(questionUrl(question));
    await acceptTermsIfNeeded(page);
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
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('status').filter({ hasText: 'Unit completed' })).toBeVisible();
});

test('exhausted VPC attempts can be restarted without losing other skills or past answers', async ({
  page,
}) => {
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const consent = page.getByRole('checkbox', { name: messages.ja.progressStorageAllow });
  await consent.check();
  const [first, ...otherSkills] = lesson.assessment;
  const reassessment = lesson.reassessment[0];
  const wrong = { actionId: first.accepted[0].actionId, reasonId: first.reasons[1].id };
  await page.goto(questionUrl(first));
  await acceptTermsIfNeeded(page);
  await selectAnswer(page, first, wrong);
  for (const question of otherSkills) {
    await page.goto(questionUrl(question));
    await acceptTermsIfNeeded(page);
    await selectAnswer(page, question);
  }
  await page.goto(`${slides}?step=result`);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '別の設問で再確認する' }).click();
  const wrongAgain = {
    actionId: reassessment.actions[1].id,
    reasonId: reassessment.accepted[0].reasonId,
  };
  await selectAnswer(page, reassessment, wrongAgain);
  await page.getByRole('button', { name: messages.ja.lessonNext, exact: true }).click();
  await consent.uncheck();
  await page.getByRole('button', { name: '復習してもう一度試す' }).click();
  await consent.check();
  await page.reload();
  await expect(page.getByText(lesson.objective, { exact: true })).toBeVisible();
  await page.goto(questionUrl(first));
  await acceptTermsIfNeeded(page);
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
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await setRealSession(page, first);
  await acceptTermsIfNeeded(page);
  await page.reload();
  await acceptTermsIfNeeded(page);
  const incorrect = { actionId: question.accepted[0].actionId, reasonId: question.reasons[1].id };
  await selectAnswer(page, question, incorrect);
  await expect(page.getByRole('main').getByRole('status')).toHaveText(messages.ja.incorrect);
  await page.reload();
  await expect(page.getByRole('main').getByRole('status')).toHaveText(messages.ja.incorrect);

  await setRealSession(page, second);
  await acceptTermsIfNeeded(page);
  await page.reload();
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('main').getByText(question.explanation, { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole('main').getByRole('button', { name: messages.ja.lessonCheckpointSubmit }),
  ).toBeDisabled();
});
