import { expect, test } from 'bun:test';
import { lessonQuestionRef } from '../src/fundamentals/state/grade';
import {
  saveGuestLessonResponse,
  startGuestLessonFinal,
  submitGuestLessonFinal,
} from '../src/fundamentals/state/guestFinal';
import { readLessonSnapshot } from '../src/fundamentals/state/snapshotCodec';
import type { GuestLessonSource } from '../src/fundamentals/state/types';
import { fingerprint, stableId } from '../src/progress/migrationCodec';
import type { ProgressRpcClient } from '../src/progress/types';
import { createSession, requestAsRole } from '../test/data/rest-client';
import { sourceWithReceipts } from './fundamentals-import-fixture';
import { lessonAsset } from './fundamentals-state-fixture';

function client(userId: string): ProgressRpcClient {
  return {
    async rpc<T>(name, args) {
      const response = await requestAsRole(`/rpc/${name}`, 'authenticated', userId, {
        method: 'POST',
        body: args,
      });
      if (!response.ok)
        throw new Error(`RPC ${name} failed: ${response.status} ${await response.text()}`);
      return (await response.json()) as T;
    },
    async select<T>(table) {
      const response = await requestAsRole(`/${table}`, 'authenticated', userId);
      if (!response.ok) throw new Error(`Select ${table} failed: ${response.status}`);
      return (await response.json()) as T;
    },
  };
}

function submittedSource() {
  const id = '70000000-0000-4000-8000-000000000001';
  let source = startGuestLessonFinal(sourceWithReceipts(), lessonAsset, id, '2026-11-20T11:00:00Z');
  for (const [position, question] of lessonAsset.finalQuestions.entries()) {
    source = saveGuestLessonResponse(
      source,
      lessonAsset,
      id,
      position,
      {
        questionRef: lessonQuestionRef(question),
        selected: question.correct,
        selectedAt: '2026-11-20T11:00:01Z',
        durationMs: 10,
      },
      position,
    );
  }
  return submitGuestLessonFinal(
    source,
    lessonAsset,
    id,
    '2026-11-20T11:01:00Z',
    Array.from(
      { length: 12 },
      (_, index) => `71000000-0000-4000-8000-${String(index + 1).padStart(12, '0')}`,
    ),
  );
}

function activeSource() {
  return startGuestLessonFinal(
    sourceWithReceipts(),
    lessonAsset,
    '72000000-0000-4000-8000-000000000001',
    '2026-11-20T11:00:00Z',
  );
}

async function runImport(source: GuestLessonSource) {
  const session = await createSession('guest-import-decode');
  const access = {
    client: client(session.user.id),
    owner: { kind: 'member' as const, generation: 0, userId: session.user.id },
    isCurrent: () => true,
    refresh: async () => {},
  };
  const sourceHash = await fingerprint(JSON.stringify(source));
  const generation = await access.client.rpc<number>('initialize_learning_state', {});
  if (source.resumeStage === 'final') {
    await access.client.rpc('record_fundamentals_step_current_candidate', {
      p_unit_id: source.unitId,
      p_content_version: source.contentVersion,
      p_kind: 'slide',
      p_step_id: lessonAsset.steps.find((step) => step.kind !== 'checkpoint' && step.kind !== 'final')
        ?.id,
      p_selected: null,
      p_expected_revision: 0,
      p_expected_generation: generation,
      p_receipt_id: '73000000-0000-4000-8000-000000000001',
      p_duration_ms: 1,
    });
  }
  const manifestId = await stableId(
    `${session.user.id}:fundamentals-progress-local-storage:${sourceHash}`,
  );
  await access.client.rpc('begin_migration', {
    p_declared_rows: 1,
    p_expected_generation: generation,
    p_fingerprint: sourceHash,
    p_manifest_id: manifestId,
    p_schema_version: 1,
    p_source_name: 'fundamentals-progress-local-storage',
  });
  const raw = await access.client.rpc<unknown>('import_fundamentals_unit_current_candidate', {
    p_expected_generation: generation,
    p_manifest_id: manifestId,
    p_payload: source,
    p_source_row_id: `${source.unitId}:${source.contentVersion}`,
  });
  const snapshot = readLessonSnapshot(raw, lessonAsset);
  expect(snapshot.progress.resumeStage).toBe(source.resumeStage);
  return { access, result: { manifestId, snapshot } };
}

test('retired-table guest import decodes, reloads, and safely resends the same receipt', async () => {
  for (const source of [sourceWithReceipts(), activeSource(), submittedSource()]) {
    const { access, result } = await runImport(source);
    if (source.resumeStage === 'final') {
      expect(result.snapshot.progress.completedSlideIds).toContain(
        lessonAsset.steps.find((step) => step.kind !== 'checkpoint' && step.kind !== 'final')?.id,
      );
    }
    const raw = await access.client.rpc<unknown>('import_fundamentals_unit_current_candidate', {
      p_expected_generation: 0,
      p_manifest_id: result.manifestId,
      p_payload: {
        unitId: source.unitId,
        contentVersion: source.contentVersion,
        completedSlideIds: source.completedSlideIds,
        completedCheckpointIds: source.completedCheckpointIds,
        furthestPlanPosition: source.furthestPlanPosition,
        resumeStage: source.resumeStage,
        resumeStepId: source.resumeStepId,
        checkpointReceipts: source.checkpointReceipts,
        activeFinal: source.activeFinal,
        submittedFinals: source.submittedFinals,
      },
      p_source_row_id: `${source.unitId}:${source.contentVersion}`,
    });
    expect(readLessonSnapshot(raw, lessonAsset).progress.resumeStage).toBe(source.resumeStage);
  }
});
