import { expect, test } from '@playwright/test';
import legacyFinal from '../../public/fundamentals/delivery/legacy-final.json' with { type: 'json' };
import type { DeliveryUnitAsset } from '../../src/fundamentals/delivery/artifactTypes';
import { readLessonSnapshot } from '../../src/fundamentals/state/snapshotCodec';
import { replayRpc } from './api';
import { finishLessonFinal, lessonAssets } from './fundamentals.helpers';
import { archivedAsset } from './fundamentals-edition.fixture';
import { createSessions, setRealSession } from './sessions';

test('member archived records remain resumable when the current index omits the unit', async ({
  page,
}) => {
  const [member, otherMember] = await createSessions();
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

  const otherAsset = lessonAssets.find((asset) => asset.unit.id === 'fundamentals.core-services');
  if (!otherAsset) throw new Error('Missing other-owner lesson fixture.');
  const otherSessionId = crypto.randomUUID();
  const otherInitialized = await replayRpc(
    '/rpc/initialize_learning_state',
    otherMember.accessToken,
    {},
  );
  expect(await otherInitialized.json()).toBe(0);
  const otherSteps = otherAsset.steps.filter((step) => step.kind !== 'final');
  for (const [revision, step] of otherSteps.entries()) {
    const question = otherAsset.checkpoints.find((item) => item.id === step.assessmentId);
    const response = await replayRpc('/rpc/record_fundamentals_step', otherMember.accessToken, {
      p_unit_id: otherAsset.unit.id,
      p_content_version: otherAsset.contentVersion,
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
  const otherStarted = await replayRpc('/rpc/start_fundamentals_final', otherMember.accessToken, {
    p_session_id: otherSessionId,
    p_unit_id: otherAsset.unit.id,
    p_content_version: otherAsset.contentVersion,
    p_expected_progress_revision: otherSteps.length,
    p_expected_generation: 0,
  });
  expect(otherStarted.ok).toBe(true);

  await page.goto('/ja/study/fundamentals/');
  await page.getByRole('button', { name: '必要なもののみ', exact: true }).click();
  await setRealSession(page, member);
  await page.goto('/ja/study/fundamentals/');
  const archive = page.locator('.lesson-archived-records');
  await expect(archive).toBeVisible();
  await archive.evaluate((element) => element.setAttribute('open', ''));
  await expect(archive.getByRole('link', { name: '学習を続ける', exact: true })).toHaveCount(1);
  await archive.getByRole('link', { name: '学習を続ける', exact: true }).click();
  await page.goto(
    `/ja/study/fundamentals/cloud-concepts/final/1/?version=${archivedAsset.contentVersion}`,
  );
  const legacyQuestions = legacyFinal.assets.find(
    (asset) =>
      asset.unitId === archivedAsset.unit.id && asset.contentVersion === archivedAsset.contentVersion,
  );
  const firstQuestion = legacyQuestions?.finalQuestions.ja[0];
  if (!firstQuestion) throw new Error('Missing archived member question fixture.');
  await expect(page.locator('.lesson-assessment-prompt')).toHaveText(firstQuestion.prompt);
  for (const choice of firstQuestion.choices)
    await expect(page.locator('label').filter({ hasText: choice.text })).toBeVisible();
  await finishLessonFinal(page, archivedAsset as unknown as DeliveryUnitAsset, 12, { start: false });
  await expect(page.locator('.lesson-result-pass')).toBeVisible();
  await page.reload();
  await expect(page.locator('.lesson-result-score')).toContainText('12問中 12問正解');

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

  const arbitraryCurrent = await replayRpc(
    '/rpc/load_fundamentals_history_summaries',
    member.accessToken,
    {
      p_current_units: [{ unitId: 'fundamentals.not-published', contentVersion: 'fixture-v1' }],
      p_expected_generation: 0,
    },
  );
  const arbitraryHistory = await arbitraryCurrent.json();
  expect(arbitraryHistory).toHaveLength(1);
  expect(arbitraryHistory[0]).toMatchObject({
    unitId: archivedAsset.unit.id,
    contentVersion: archivedAsset.contentVersion,
  });

  const otherCurrent = await replayRpc(
    '/rpc/load_fundamentals_history_summaries',
    otherMember.accessToken,
    {
      p_current_units: [{ unitId: 'fundamentals.not-published', contentVersion: 'fixture-v1' }],
      p_expected_generation: 0,
    },
  );
  const otherHistory = await otherCurrent.json();
  expect(otherHistory).toHaveLength(1);
  expect(otherHistory[0]).toMatchObject({
    unitId: otherAsset.unit.id,
    contentVersion: otherAsset.contentVersion,
  });
});
