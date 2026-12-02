import { expect, type Page, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/s3-protected-attachment-recovery/ja.json' with {
  type: 'json',
};
import appliedCopy from '../../src/applied/serviceLessons/copy.json' with { type: 'json' };
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { createSessions, type RealSession, setRealSession } from './sessions';
import { fixtureKey, gatewayOrigin } from './settings';

const t = messages.ja;
const slides = `/ja/study/applied/services/${lesson.id}/slides/`;
const certification = 'saa-c03';
const recoverySkill = 'object-recovery';

async function rpc(owner: RealSession, method: string, body: object) {
  const response = await fetch(`${gatewayOrigin}/rest/v1/rpc/${method}`, {
    method: 'POST',
    headers: {
      apikey: fixtureKey('anon'),
      Authorization: `Bearer ${owner.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  expect(response.ok).toBe(true);
  return response.json();
}

function plan(certificationId: string, today: string, status: 'active' | 'cancelled' = 'active') {
  return {
    certificationId,
    status,
    startOn: today,
    deadline: null,
    weeklyMinutes: 120,
    freeWeekdays: [0, 1, 2, 3, 4, 5, 6],
    daysOff: [],
    items: [{ id: lesson.id, date: today, kind: 'applied', minutes: 40 }],
  };
}

async function reachIndependentRecovery(page: Page, member: RealSession, captureScope = false) {
  await page.goto(slides);
  const scope = captureScope
    ? page.waitForResponse(
        (response) => response.url().endsWith('/rpc/learning_plan_completion_scope') && response.ok(),
      )
    : undefined;
  await setRealSession(page, member);
  await scope;
  const consent = page.getByRole('button', { name: t.cookieNecessary, exact: true });
  if (await consent.isVisible()) await consent.click();
  for (const question of lesson.assessment) {
    await page.goto(`${slides}?${new URLSearchParams({ step: `check/${question.id}` })}`);
    await selectAnswer(
      page,
      question,
      question.skillId === recoverySkill ? { actionId: 'a1', reasonId: 'r2' } : undefined,
    );
  }
  await page.getByRole('button', { name: t.lessonNext, exact: true }).click();
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  const independent = lesson.reassessment.find((question) => question.skillId === recoverySkill);
  if (!independent) throw new Error('S3 must provide an independent recovery exercise.');
  return independent;
}

test.use({ timezoneId: 'UTC', viewport: { width: 320, height: 720 } });

test('an applied lesson counts for the planned qualification after the independent recovery exercise', async ({
  page,
}) => {
  const [member] = await createSessions();
  const today = new Date().toISOString().slice(0, 10);
  const generation = await rpc(member, 'initialize_learning_state', {});
  await rpc(member, 'save_learning_plan', {
    p_expected_generation: generation,
    p_expected_revision: null,
    p_plan: plan(certification, today),
  });
  const read = () => rpc(member, 'list_learning_plan_tracking', { p_expected_generation: generation });
  const independent = await reachIndependentRecovery(page, member);
  expect((await read()).observations).toEqual([]);
  const network = await page.context().newCDPSession(page);
  await network.send('Network.emulateNetworkConditionsByRule', {
    matchedNetworkConditions: [
      {
        urlPattern: `${gatewayOrigin}/rest/v1/rpc/record_learning_plan_completion`,
        latency: 1200,
        downloadThroughput: -1,
        uploadThroughput: -1,
      },
    ],
  });
  const saved = page.waitForResponse(
    (response) => response.url().endsWith('/rpc/record_learning_plan_completion') && response.ok(),
  );
  await selectAnswer(page, independent);
  const footer = page.locator('.lesson-slide-actions');
  await expect(footer.getByRole('status')).toHaveText(t.lessonSaving);
  await expect(footer.getByRole('button', { name: t.lessonNext })).toBeDisabled();
  await expect(footer.getByRole('button', { name: t.lessonExit })).toBeDisabled();
  const catalog = page.locator('.lesson-slide-catalog');
  await expect(catalog).toHaveAttribute('aria-disabled', 'true');
  const before = page.url();
  await catalog.dispatchEvent('click', { button: 0 });
  await expect(page).toHaveURL(before);
  await saved;
  await expect(footer.getByRole('button', { name: t.lessonNext })).toBeEnabled();
  await network.detach();
  await expect
    .poll(async () => (await read()).observations)
    .toMatchObject([{ certificationId: certification, activityId: lesson.id, kind: 'applied' }]);
  await page.goto('/ja/dashboard/');
  const week = page.getByRole('region', { name: t.dashboardRecommendationWeek });
  const activity = week.getByRole('listitem').filter({ hasText: lesson.title });
  await expect(activity.getByText(t.dashboardPlanCompleted, { exact: true })).toBeVisible();
  const initialScope = page.waitForResponse(
    (response) => response.url().endsWith('/rpc/learning_plan_completion_scope') && response.ok(),
  );
  await page.goto(`${slides}?step=result`);
  expect((await initialScope).request().postDataJSON().p_expected_generation).toBe(generation);
  const documentHandle = await page.evaluateHandle(() => document);
  const newGeneration = await rpc(member, 'reset_my_learning_data', {
    p_expected_generation: generation,
  });
  const readAfterReset = () =>
    rpc(member, 'list_learning_plan_tracking', { p_expected_generation: newGeneration });
  expect((await readAfterReset()).observations).toEqual([]);
  const stale = page.waitForResponse(
    (response) =>
      response.status() === 409 && response.url().endsWith('/rpc/learning_plan_completion_scope'),
  );
  const initialized = page.waitForResponse(
    (response) => response.url().endsWith('/rpc/initialize_learning_state') && response.ok(),
  );
  await page.getByRole('button', { name: appliedCopy.ja.restartAssessment, exact: true }).click();
  for (const [index, question] of lesson.assessment.entries()) {
    await selectAnswer(page, question);
    if (index < lesson.assessment.length - 1)
      await footer.getByRole('button', { name: t.lessonNext, exact: true }).click();
  }
  await stale;
  expect(await (await initialized).json()).toBe(newGeneration);
  expect(await documentHandle.evaluate((value) => value === document)).toBe(true);
  await expect
    .poll(async () => (await readAfterReset()).observations)
    .toMatchObject([{ certificationId: certification, activityId: lesson.id, kind: 'applied' }]);
});
