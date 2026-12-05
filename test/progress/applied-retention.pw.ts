import { expect, type Page, test } from '@playwright/test';
import type { DecisionAnswer, DecisionQuestion } from '../../src/applied/serviceLessons/assessment';
import {
  type AppliedServiceLessonOwner,
  appliedServiceLessonRecordKey,
} from '../../src/applied/serviceLessons/record';
import { retentionDelay, retentionRetryDelay } from '../../src/applied/serviceLessons/serviceRetention';
import { messages } from '../../src/messages';
import { lesson, questionUrl, selectAnswer, slides } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const t = messages.ja;
const questions = lesson.retention ?? [];
const result = `${slides}?step=result`;

async function complete(page: Page) {
  for (const question of lesson.assessment) {
    await page.goto(questionUrl(question));
    await selectAnswer(page, question);
  }
  await page.goto(result);
  await expect(page.getByRole('heading', { name: t.appliedRetentionTitle, exact: true })).toBeVisible();
}

const section = (page: Page) => page.getByRole('region', { name: t.appliedRetentionTitle });
const start = (page: Page) =>
  section(page).getByRole('button', { name: t.appliedRetentionStart, exact: true });
const keyFor = (owner: AppliedServiceLessonOwner) =>
  `${appliedServiceLessonRecordKey(lesson.id, owner)}.retention`;

async function answerRetention(
  page: Page,
  question: DecisionQuestion,
  pairing: DecisionAnswer = question.accepted[0],
) {
  const active = section(page);
  await active.locator(`input[name="${question.id}-action"][value="${pairing.actionId}"]`).check();
  await active.locator(`input[name="${question.id}-reason"][value="${pairing.reasonId}"]`).check();
  await active.getByRole('button', { name: t.lessonCheckpointSubmit, exact: true }).click();
}

test('the delayed VPC check opens at the due date, resumes the second question and delays retry', async ({
  page,
}) => {
  const observed = Date.now();
  await page.clock.setFixedTime(new Date(observed));
  await page.setViewportSize({ width: 320, height: 752 });
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
  await page.getByRole('checkbox', { name: t.progressStorageAllow }).check();
  await complete(page);
  const [first, second] = questions;
  await expect(section(page).getByRole('status')).toContainText('定着確認は');
  await expect(start(page)).toHaveCount(0);
  const stored = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? '{}'),
    keyFor({ kind: 'guest' }),
  );
  expect(stored.observedCompletionAt).toBe(new Date(observed).toISOString());

  await page.clock.setFixedTime(new Date(observed + retentionDelay - 1));
  await page.reload();
  await expect(section(page).getByRole('status')).toContainText('定着確認は');
  await expect(start(page)).toHaveCount(0);
  await page.clock.setFixedTime(new Date(observed + retentionDelay));
  await page.reload();
  const startButton = start(page);
  const startBox = await startButton.boundingBox();
  const panelBox = await section(page).boundingBox();
  expect(startBox?.height).toBeGreaterThanOrEqual(44);
  expect(startBox?.width).toBe(panelBox?.width);
  await startButton.focus();
  await page.keyboard.press('Enter');
  await expect(section(page).getByText(first.scenario, { exact: true })).toBeVisible();
  await expect(section(page).locator('p[tabindex="-1"]')).toBeFocused();
  const submitBox = await section(page)
    .getByRole('button', { name: t.lessonCheckpointSubmit, exact: true })
    .boundingBox();
  expect(submitBox?.height).toBeGreaterThanOrEqual(44);
  expect(submitBox?.width).toBeGreaterThan(230);
  const wrongAction = first.actions.find(({ id }) => id !== first.accepted[0].actionId);
  if (!wrongAction) throw new Error('Missing alternate action in the retention fixture.');
  await answerRetention(page, first, { actionId: wrongAction.id, reasonId: first.accepted[0].reasonId });
  await expect(section(page).getByText(second.scenario, { exact: true })).toBeVisible();
  await expect(section(page).locator('p[tabindex="-1"]')).toBeFocused();
  await page.reload();
  await expect(section(page).getByText(second.scenario, { exact: true })).toBeVisible();
  await answerRetention(page, second);
  await expect(section(page).getByRole('status')).toContainText('もう一度解いてください');
  await expect(section(page).getByText(first.explanation, { exact: true })).toHaveCount(0);

  await page.clock.setFixedTime(new Date(observed + retentionDelay + retentionRetryDelay));
  await page.reload();
  await start(page).click();
  await answerRetention(page, first);
  await answerRetention(page, second);
  await expect(section(page).getByRole('status')).toContainText('条件が変わっても判断できる');
  await page.reload();
  await expect(section(page).getByRole('status')).toContainText('条件が変わっても判断できる');
  await expect(page.getByRole('status').filter({ hasText: '学習完了' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('signed-in accounts do not share the same browser retention record', async ({ page }) => {
  const [first, second] = await createSessions();
  await page.goto(slides);
  await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
  await setRealSession(page, first);
  await page.reload();
  await acceptTermsIfNeeded(page);
  await complete(page);
  const firstKey = keyFor({ kind: 'member', userId: first.userId });
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), firstKey)).toBeTruthy();
  await setRealSession(page, second);
  await page.reload();
  await expect(section(page)).toHaveCount(0);
  const secondKey = keyFor({ kind: 'member', userId: second.userId });
  expect(await page.evaluate((key) => localStorage.getItem(key), secondKey)).toBeNull();
});

test('revoking storage hides an open retention question immediately', async ({ page }) => {
  const observed = Date.now();
  await page.clock.setFixedTime(new Date(observed));
  await page.goto(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
  const consent = page.getByRole('checkbox', { name: t.progressStorageAllow });
  await consent.check();
  await complete(page);
  await page.clock.setFixedTime(new Date(observed + retentionDelay));
  await page.reload();
  await start(page).click();
  const scenario = section(page).getByText(questions[0].scenario, { exact: true });
  await expect(scenario).toBeVisible();

  await consent.uncheck();
  await expect(scenario).toHaveCount(0);
  await expect(section(page).getByText(t.appliedRetentionAllowStorage, { exact: true })).toBeVisible();

  await consent.check();
  await expect(scenario).toBeVisible();
  await expect(section(page).getByText(t.appliedRetentionAllowStorage, { exact: true })).toHaveCount(0);
});
