import { expect, test } from '@playwright/test';
import { loadStaticHistoricalDelivery } from '../../scripts/history-resume-static-loader';
import { lessonPath } from '../../src/fundamentals/delivery/navigation';
import { lessonQuestionRef } from '../../src/fundamentals/state/grade';
import { readLessonSnapshot } from '../../src/fundamentals/state/snapshotCodec';
import { learningEvents, replayRpc } from './api';
import { acceptTermsIfNeeded, finishLessonFinal, lessonAssets } from './fundamentals.helpers';
import { archivedAsset } from './fundamentals-edition.fixture';
import { createSessions, setRealSession } from './sessions';

const currentAsset = lessonAssets.find((asset) => asset.unit.id === archivedAsset.unit.id);
if (!currentAsset) throw new Error('Missing current lesson fixture for archived unit.');
const legacyFirstQuestion = loadStaticHistoricalDelivery(
  archivedAsset.unit.id,
  archivedAsset.contentVersion,
  'ja',
).finalQuestions[0];
if (!legacyFirstQuestion) throw new Error('Missing localized historical final fixture.');

test('a member reopens an old final draft, saves answers, and is graded by the old catalog', async ({
  browser,
}) => {
  const [member] = await createSessions();
  const sessionId = crypto.randomUUID();
  const requiredSteps = archivedAsset.steps.filter((step) => step.kind !== 'final');
  const initialized = await replayRpc('/rpc/initialize_learning_state', member.accessToken, {});
  expect(await initialized.json()).toBe(0);
  for (const [revision, step] of requiredSteps.entries()) {
    const question = archivedAsset.checkpoints.find((item) => item.id === step.assessmentId);
    const response = await replayRpc('/rpc/record_fundamentals_step', member.accessToken, {
      p_unit_id: archivedAsset.unit.id,
      p_content_version: archivedAsset.contentVersion,
      p_kind: step.kind === 'checkpoint' ? 'checkpoint' : 'slide',
      p_step_id: step.id,
      p_selected: question?.correct ?? null,
      p_expected_revision: revision,
      p_expected_generation: 0,
      p_receipt_id: crypto.randomUUID(),
      p_duration_ms: 20,
    });
    expect(response.ok).toBe(true);
  }
  const started = await replayRpc('/rpc/start_fundamentals_final', member.accessToken, {
    p_session_id: sessionId,
    p_unit_id: archivedAsset.unit.id,
    p_content_version: archivedAsset.contentVersion,
    p_expected_progress_revision: requiredSteps.length,
    p_expected_generation: 0,
  });
  expect(started.ok).toBe(true);

  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/fundamentals/');
    await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
    await setRealSession(page, member);
    await page.goto(`/ja/study/fundamentals/cloud-concepts/`);
    await acceptTermsIfNeeded(page);
    await expect(page).toHaveURL(
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'final',
        position: 1,
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await page.reload();
    await expect(page).toHaveURL(
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'final',
        position: 1,
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await page.goto('/ja/study/fundamentals/');
    const archive = page.locator('.lesson-archived-records');
    await expect(archive).toBeVisible();
    if (!(await archive.getAttribute('open'))) await archive.locator('summary').click();
    await expect(archive.getByRole('link', { name: '学習を続ける', exact: true })).toHaveCount(1);
    await page.goto(lessonPath({ locale: 'ja', unitId: currentAsset.unit.id, stage: 'resume' }));
    await acceptTermsIfNeeded(page);
    await expect(page).toHaveURL(
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'final',
        position: 1,
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await expect(page.locator('fieldset')).toBeVisible();
    await expect(page.locator('.lesson-assessment-prompt')).toHaveText(legacyFirstQuestion.prompt);
    for (const choice of legacyFirstQuestion.choices) {
      await expect(page.locator('label').filter({ hasText: choice.text })).toBeVisible();
    }
    await finishLessonFinal(page, archivedAsset as unknown as typeof currentAsset, 12, { start: false });
    await expect(page.locator('.lesson-result-pass')).toBeVisible();
  } finally {
    await context.close();
  }

  const raw = await (
    await replayRpc('/rpc/load_fundamentals_snapshot', member.accessToken, {
      p_unit_id: archivedAsset.unit.id,
      p_content_version: archivedAsset.contentVersion,
      p_expected_generation: 0,
    })
  ).json();
  const snapshot = readLessonSnapshot(raw, archivedAsset);
  expect(snapshot.sessions).toHaveLength(1);
  expect(snapshot.sessions[0]).toMatchObject({
    sessionId,
    score: 12,
    passed: true,
    state: 'submitted',
  });
  expect(await learningEvents(member)).toEqual(expect.any(Array));
  expect(snapshot.sessions[0]?.responses).toHaveProperty('0');
  const firstQuestion = archivedAsset.finalQuestions[0];
  if (!firstQuestion) throw new Error('Missing archived final question.');
  expect(lessonQuestionRef(firstQuestion)).toEqual(snapshot.sessions[0]?.responses['0']?.questionRef);
});
