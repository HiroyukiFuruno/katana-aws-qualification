import { expect, type Page, test } from '@playwright/test';
import { messages } from '../../src/messages';
import unit from '../../src/qualificationLearning/content/clf-c02/ja/cloud-concepts.json' with {
  type: 'json',
};
import { qualificationSlideHref } from '../../src/qualificationLearning/routes';
import { acceptTermsIfNeeded } from './course';
import { activeUserId, createSessions, setRealSession } from './sessions';
import { gatewayOrigin } from './settings';

const t = messages.ja;
const dashboard = '/ja/dashboard/';
const lesson = qualificationSlideHref('ja', 'clf-c02', unit.id, `check/${unit.checkpoints[0].id}`);

async function answer(
  page: Page,
  question: (typeof unit.checkpoints)[number],
  correct: boolean,
  beforeSubmit?: () => Promise<void>,
) {
  const form = page.locator('.qualification-checkpoint');
  await expect(form.locator('legend')).toHaveText(question.prompt);
  const selected = [...question.correct];
  if (!correct) {
    const wrong = question.choices.find(({ id }) => !selected.includes(id));
    if (!wrong) throw new Error('Expected a distractor in the qualification checkpoint.');
    selected[0] = wrong.id;
  }
  for (const choice of selected) {
    await form.locator(`input[value="${choice}"]`).check();
  }
  await beforeSubmit?.();
  await form.getByRole('button', { name: t.lessonCheckpointSubmit }).click();
  await expect(form.getByRole('status')).toHaveText(t[correct ? 'correct' : 'incorrect']);
}

test('weekly plan counts only verified lesson answers for the signed-in learner', async ({ page }) => {
  const [member, other] = await createSessions();
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/ja/dashboard/plan/');
  await setRealSession(page, member);
  await page.reload();
  await acceptTermsIfNeeded(page);
  await expect.poll(() => activeUserId(page)).toBe(member.userId);
  const cookie = page.getByRole('button', { name: t.cookieNecessary, exact: true });
  if (await cookie.isVisible()) await cookie.click();
  await page
    .getByRole('combobox', { name: t.learningPlanCertification, exact: true })
    .selectOption('clf-c02');
  await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
  await page.getByRole('button', { name: t.learningPlanSave, exact: true }).click();
  await expect(page.getByText(t.learningPlanSaved, { exact: true })).toBeVisible();

  const week = page.getByRole('region', { name: t.dashboardRecommendationWeek });
  const activity = week.getByRole('listitem').filter({ hasText: unit.title });
  const completion = activity.getByText(t.dashboardPlanCompleted, { exact: true });
  await page.goto(dashboard);
  await acceptTermsIfNeeded(page);
  await expect(activity).toBeVisible();
  await expect(completion).toHaveCount(0);

  const fault = await page.context().newCDPSession(page);
  await fault.send('Network.emulateNetworkConditionsByRule', {
    matchedNetworkConditions: [
      {
        urlPattern: `${gatewayOrigin}/rest/v1/rpc/initialize_learning_state`,
        offline: true,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1,
      },
    ],
  });
  await page.goto(lesson);
  await acceptTermsIfNeeded(page);
  await answer(page, unit.checkpoints[0], false, async () => {
    const submit = page.getByRole('button', { name: t.lessonCheckpointSubmit, exact: true });
    const notice = page.getByRole('alert').filter({ hasText: t.progressCloudLoadFailed });
    await expect(notice).toBeVisible();
    await expect(submit).toBeDisabled();
    await fault.send('Network.emulateNetworkConditionsByRule', {
      matchedNetworkConditions: [
        {
          urlPattern: `${gatewayOrigin}/rest/v1/rpc/learning_plan_completion_scope`,
          offline: true,
          latency: 0,
          downloadThroughput: -1,
          uploadThroughput: -1,
        },
      ],
    });
    const scopeFailed = page.waitForEvent('requestfailed', (request) =>
      request.url().endsWith('/rpc/learning_plan_completion_scope'),
    );
    await notice.locator('..').getByRole('button', { name: t.progressRetry }).click();
    await scopeFailed;
    await expect(notice).toBeVisible();
    await expect(submit).toBeDisabled();
    await fault.send('Network.emulateNetworkConditionsByRule', { matchedNetworkConditions: [] });
    await notice.locator('..').getByRole('button', { name: t.progressRetry }).click();
    await expect(notice).toHaveCount(0);
    await expect(submit).toBeEnabled();
  });
  await fault.detach();
  await page.goto(dashboard);
  await acceptTermsIfNeeded(page);
  await expect(activity).toBeVisible();
  await expect(completion).toHaveCount(0);

  await page.goto(lesson);
  await acceptTermsIfNeeded(page);
  await expect(page.locator('.qualification-checkpoint').getByRole('status')).toHaveText(t.incorrect);
  await page.getByRole('button', { name: t.lessonCheckpointRetry, exact: true }).click();
  for (const [index, question] of unit.checkpoints.entries()) {
    const last = index === unit.checkpoints.length - 1;
    const saved = last
      ? page.waitForResponse(
          (response) => response.url().endsWith('/rpc/record_learning_plan_completion') && response.ok(),
        )
      : undefined;
    await answer(page, question, true);
    if (saved) await saved;
    if (!last) await page.locator('.lesson-slide-actions > button.primary').click();
  }

  await page.goto(dashboard);
  await acceptTermsIfNeeded(page);
  await expect(completion).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await setRealSession(page, other);
  await page.reload();
  await acceptTermsIfNeeded(page);
  await expect.poll(() => activeUserId(page)).toBe(other.userId);
  await expect(week.getByText(t.dashboardRecommendationNoWeek)).toBeVisible();
  await expect(activity).toHaveCount(0);
});
