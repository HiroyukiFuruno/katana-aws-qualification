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
import { activeUserId, createSessions, setRealSession } from './sessions';
import { gatewayOrigin } from './settings';

const currentAsset = lessonAssets.find((asset) => asset.unit.id === 'fundamentals.cloud-concepts');
if (!currentAsset) throw new Error('Missing current cloud-concepts lesson fixture.');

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
