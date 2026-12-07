import { expect, test } from '@playwright/test';
import { lessonPath } from '../../src/fundamentals/delivery/navigation';
import {
  acceptTermsIfNeeded,
  lessonAssets,
  nextButton,
  selectLessonAnswer,
  visibleLessonQuestion,
} from './fundamentals.helpers';
import { acceptNecessaryCookies } from './fundamentals-mobile.helpers';
import { currentCandidateSession } from './pr254-draft-browser.helpers';
import { createSessions, setRealSession } from './sessions';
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
  const { contentVersion: oldVersion, sessionId: seededSessionId } = JSON.parse(seedBody) as {
    contentVersion: string;
    sessionId: string;
  };
  return { member, oldVersion, seededSessionId };
}

test('member resumes an old unfinished draft through the current browser lesson', async ({ page }) => {
  const { member, oldVersion, seededSessionId } = await seedOldDraft();
  const savePayloads: unknown[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/rest/v1/rpc/save_fundamentals_final_response_current_candidate')) {
      try {
        savePayloads.push(request.postDataJSON());
      } catch {
        savePayloads.push(request.postData());
      }
    }
  });

  await page.goto('/ja/study/fundamentals/');
  await setRealSession(page, member);
  const oldFinal = lessonPath({
    locale: 'ja',
    unitId: currentAsset.unit.id,
    stage: 'final',
    position: 12,
    contentVersion: oldVersion,
  });
  await page.goto(oldFinal);
  await acceptTermsIfNeeded(page);
  await acceptNecessaryCookies(page);

  const currentFinal = lessonPath({
    locale: 'ja',
    unitId: currentAsset.unit.id,
    stage: 'final',
    position: 12,
  });
  const currentResume = lessonPath({
    locale: 'ja',
    unitId: currentAsset.unit.id,
    stage: 'resume',
  });
  await expect(page).toHaveURL(oldFinal);
  await page.goto(currentResume);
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
  await expect(page.locator(`fieldset input[name="${question.id}"]`)).toHaveCount(
    question.choices.length,
  );
  const visibleQuestion = await visibleLessonQuestion(page, currentAsset.finalQuestions);
  await selectLessonAnswer(page, visibleQuestion, question.correct);
  const afterSelection = await currentCandidateSession(page, seededSessionId);
  expect(afterSelection).toMatchObject({
    contentVersion: currentAsset.contentVersion,
    revision: currentAsset.finalQuestions[11]?.revision,
  });
  await expect(nextButton(page)).toHaveText('回答を提出');
  await nextButton(page).click();
  await expect.poll(() => savePayloads.length).toBeGreaterThan(0);
  expect(savePayloads).toEqual(
    expect.arrayContaining([expect.objectContaining({ p_session_id: seededSessionId, p_position: 11 })]),
  );
  await expect(page.locator('.lesson-result-pass')).toBeVisible();
  await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');
});
