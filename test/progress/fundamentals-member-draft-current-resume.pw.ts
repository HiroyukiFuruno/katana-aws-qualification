import { expect, test } from '@playwright/test';
import { lessonPath } from '../../src/fundamentals/delivery/navigation';
import { replayRpc } from './api';
import {
  acceptTermsIfNeeded,
  lessonAssets,
  nextButton,
  selectLessonAnswer,
  visibleLessonQuestion,
} from './fundamentals.helpers';
import { acceptNecessaryCookies } from './fundamentals-mobile.helpers';
import { currentCandidateSession } from './pr254-draft-browser.helpers';
import { activeUserId, createSessions, setRealSession } from './sessions';
import { gatewayOrigin } from './settings';

const currentAsset = lessonAssets.find((asset) => asset.unit.id === 'fundamentals.cloud-concepts');
if (!currentAsset) throw new Error('Missing current cloud-concepts lesson fixture.');

test.afterEach(async () => {
  const response = await fetch(`${gatewayOrigin}/test/pr254-draft-cleanup`, { method: 'POST' });
  if (!response.ok) throw new Error(`P1 browser fixture cleanup failed: ${await response.text()}`);
});

async function seedOldDraft() {
  const [member] = await createSessions();
  const seed = await fetch(`${gatewayOrigin}/test/pr254-draft-seed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: member.userId }),
  });
  const seedBody = await seed.text();
  if (!seed.ok) throw new Error(`P1 browser fixture seed failed: ${seedBody}`);
  const { sessionId: seededSessionId } = JSON.parse(seedBody) as { sessionId: string };
  return { member, seededSessionId };
}

for (const draftStatus of ['ready', 'inconsistent'] as const) {
  test(`an unknown version preserves a ${draftStatus} saved draft`, async ({ page }) => {
    const { member, seededSessionId } = await seedOldDraft();
    if (draftStatus === 'inconsistent') {
      const response = await fetch(`${gatewayOrigin}/test/pr254-draft-inconsistent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: member.userId, sessionId: seededSessionId }),
      });
      expect(response.ok).toBe(true);
    }
    await page.goto('/ja/study/fundamentals/');
    await setRealSession(page, member);
    await acceptTermsIfNeeded(page);
    const resolution = await replayRpc(
      '/rpc/resolve_fundamentals_final_draft_current_candidate',
      member.accessToken,
      { p_unit_id: currentAsset.unit.id, p_expected_generation: 0 },
    );
    expect(resolution.ok).toBe(true);
    expect((await resolution.json()).status).toBe(draftStatus);
    const before = await replayRpc(
      '/rpc/load_fundamentals_progress_current_candidate',
      member.accessToken,
      {
        p_expected_generation: 0,
      },
    );
    expect(before.ok).toBe(true);
    const saved = await before.json();
    await page.goto(
      lessonPath({
        locale: 'ja',
        unitId: currentAsset.unit.id,
        stage: 'resume',
        contentVersion: '0'.repeat(64),
      }),
    );
    await acceptTermsIfNeeded(page);
    await acceptNecessaryCookies(page);
    await expect(page.getByRole('alert')).toContainText('基礎教材を読み込めませんでした');
    const after = await replayRpc(
      '/rpc/load_fundamentals_progress_current_candidate',
      member.accessToken,
      {
        p_expected_generation: 0,
      },
    );
    expect(after.ok).toBe(true);
    expect(await after.json()).toEqual(saved);
  });
}

test('member resumes an old draft from the normal resume URL without a versioned visit', async ({
  page,
}) => {
  const { member, seededSessionId } = await seedOldDraft();
  await page.goto('/ja/study/fundamentals/');
  await setRealSession(page, member);
  await page.reload();
  await expect.poll(() => activeUserId(page)).toBe(member.userId);

  const currentResume = lessonPath({
    locale: 'ja',
    unitId: currentAsset.unit.id,
    stage: 'resume',
  });
  const currentFinal = lessonPath({
    locale: 'ja',
    unitId: currentAsset.unit.id,
    stage: 'final',
    position: 12,
  });
  await page.goto(currentResume);
  await acceptTermsIfNeeded(page);
  await acceptNecessaryCookies(page);
  await expect(page).toHaveURL(currentFinal);
  const currentRouteSnapshot = await currentCandidateSession(page, seededSessionId);
  expect(currentRouteSnapshot).toMatchObject({
    contentVersion: currentAsset.contentVersion,
    revision: currentAsset.finalQuestions[11]?.revision,
  });

  const firstQuestion = currentAsset.finalQuestions[0];
  if (!firstQuestion) throw new Error('Missing first final question fixture.');
  await page.goto(
    lessonPath({
      locale: 'ja',
      unitId: currentAsset.unit.id,
      stage: 'final',
      position: 1,
    }),
  );
  await expect(page.locator(`fieldset input[name="${firstQuestion.id}"][value="A"]`)).toBeChecked();
  await page.goto(currentResume);
  await expect(page).toHaveURL(currentFinal);

  const question = currentAsset.finalQuestions[11];
  if (!question) throw new Error('Missing final question fixture.');
  const visibleQuestion = await visibleLessonQuestion(page, currentAsset.finalQuestions);
  await selectLessonAnswer(page, visibleQuestion, question.correct);
  await expect(nextButton(page)).toHaveText('回答を提出');
  await nextButton(page).click();
  await expect(page.locator('.lesson-result-pass')).toBeVisible();
  await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');
});
