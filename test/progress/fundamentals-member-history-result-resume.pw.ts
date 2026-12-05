import { expect, test } from '@playwright/test';
import { loadStaticHistoricalDelivery } from '../../scripts/history-resume-static-loader';
import { lessonPath } from '../../src/fundamentals/delivery/navigation';
import { lessonQuestionRef } from '../../src/fundamentals/state/grade';
import { readLessonSnapshot } from '../../src/fundamentals/state/snapshotCodec';
import { replayRpc } from './api';
import { acceptTermsIfNeeded, lessonAssets } from './fundamentals.helpers';
import { archivedAsset } from './fundamentals-edition.fixture';
import { startCurrentDraft } from './fundamentals-history-resume.helpers';
import { createSessions, setRealSession } from './sessions';

const currentAsset = lessonAssets.find((asset) => asset.unit.id === archivedAsset.unit.id);
if (!currentAsset) throw new Error('Missing current lesson fixture for archived unit.');
const legacyFirstQuestion = loadStaticHistoricalDelivery(
  archivedAsset.unit.id,
  archivedAsset.contentVersion,
  'ja',
).finalQuestions[0];
if (!legacyFirstQuestion) throw new Error('Missing localized historical final fixture.');

test('a member opens a submitted archived result from the history link without changing current progress', async ({
  browser,
}) => {
  const [member] = await createSessions();
  const sessionId = crypto.randomUUID();
  const requiredSteps = archivedAsset.steps.filter((step) => step.kind !== 'final');
  expect((await replayRpc('/rpc/initialize_learning_state', member.accessToken, {})).ok).toBe(true);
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
  for (const [position, question] of archivedAsset.finalQuestions.entries()) {
    const response = await replayRpc('/rpc/save_fundamentals_final_response', member.accessToken, {
      p_session_id: sessionId,
      p_expected_revision: position,
      p_position: position,
      p_question_ref: lessonQuestionRef(question),
      p_selected: question.correct,
      p_expected_generation: 0,
      p_receipt_id: crypto.randomUUID(),
      p_duration_ms: 20,
      p_cursor_position: position,
    });
    expect(response.ok).toBe(true);
  }
  const finalized = await replayRpc('/rpc/finalize_fundamentals_final', member.accessToken, {
    p_session_id: sessionId,
    p_expected_revision: archivedAsset.finalQuestions.length,
    p_expected_generation: 0,
  });
  expect(finalized.ok).toBe(true);

  const currentSessionId = await startCurrentDraft(member, currentAsset);

  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/ja/study/fundamentals/');
    await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
    await setRealSession(page, member);
    await page.goto('/ja/study/fundamentals/');
    const archive = page.locator('.lesson-archived-records');
    await expect(archive).toBeVisible();
    if (!(await archive.getAttribute('open'))) await archive.locator('summary').click();
    const resume = archive.getByRole('link', { name: '学習を続ける', exact: true });
    await expect(resume).toHaveAttribute(
      'href',
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'resume',
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await resume.click();
    await acceptTermsIfNeeded(page);
    await expect(page).toHaveURL(
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'result',
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await expect(page.locator('.lesson-result-pass')).toBeVisible();
    await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');
    await expect(page.locator('.lesson-result-question')).toHaveCount(12);
    await page.reload();
    await expect(page.locator('.lesson-result-pass')).toBeVisible();
    await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');

    await page.goto(
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'result',
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await expect(page).toHaveURL(
      lessonPath({
        locale: 'ja',
        unitId: archivedAsset.unit.id,
        stage: 'result',
        contentVersion: archivedAsset.contentVersion,
      }),
    );
    await expect(page.locator('.lesson-result-pass')).toBeVisible();
    await page.reload();
    await expect(page.locator('.lesson-result-pass')).toBeVisible();

    await page.goto(lessonPath({ locale: 'ja', unitId: currentAsset.unit.id, stage: 'resume' }));
    await expect(page).toHaveURL(
      lessonPath({ locale: 'ja', unitId: currentAsset.unit.id, stage: 'final', position: 1 }),
    );
    await expect(page.locator('fieldset')).toBeVisible();
  } finally {
    await context.close();
  }

  const currentRaw = await (
    await replayRpc('/rpc/load_fundamentals_snapshot', member.accessToken, {
      p_unit_id: currentAsset.unit.id,
      p_content_version: currentAsset.contentVersion,
      p_expected_generation: 0,
    })
  ).json();
  const currentSnapshot = readLessonSnapshot(currentRaw, currentAsset);
  expect(currentSnapshot.sessions).toHaveLength(1);
  expect(currentSnapshot.progress.activeFinalSessionId).toBe(currentSessionId);
});
