import type { ProgressRpcClient } from '../../progress/types';
import { isLegacyLessonVersion } from '../delivery/legacyRecordAsset';
import type { LessonRecordAsset } from '../delivery/recordAsset';
import {
  readCurrentCandidateCheckpointSelection,
  resolveCurrentCandidateDraft,
} from './currentCandidateMemberReads';
import { readCurrentCandidateSnapshot } from './currentCandidateSnapshot';
import { createMemberLessonRepository } from './memberRepository';
import { readLessonHistorySummaries, readLessonSummaries } from './memberSummary';
import type { LessonLoadOptions } from './memberTypes';
export function createCurrentCandidateMemberLessonRepository(input: {
  client: ProgressRpcClient;
  isCurrent: () => boolean;
}) {
  const legacy = createMemberLessonRepository(input);
  let generation: number | undefined;
  const ready = () => {
    if (generation === undefined) throw new Error('Lesson repository is not initialized');
    return generation;
  };
  return {
    ...legacy,
    async initialize() {
      generation = await legacy.initialize();
      return generation;
    },
    async load(asset: LessonRecordAsset, options?: LessonLoadOptions) {
      // Compatibility recovery reads the archived snapshot from the legacy
      // ledger.  The candidate row only represents the current published
      // lesson and must not be decoded as an archived version.
      if (isLegacyLessonVersion(asset.unit.id, asset.contentVersion)) return legacy.load(asset, options);
      let raw = await input.client.rpc<unknown>('load_fundamentals_progress_current_candidate', {
        p_expected_generation: ready(),
      });
      try {
        const candidate = readCurrentCandidateSnapshot(raw, asset);
        if (candidate) return candidate;
      } catch (error) {
        // A legacy-only member can receive a candidate row before the newly
        // published content version is seeded. Only that known shape may be
        // reconciled; malformed or otherwise inconsistent data must fail
        // immediately instead of being hidden by a recovery attempt.
        const rows = Array.isArray(raw) ? raw : [raw];
        const row = rows.find(
          (value): value is Record<string, unknown> =>
            value !== null &&
            typeof value === 'object' &&
            !Array.isArray(value) &&
            value.unitId === asset.unit.id,
        );
        const snapshot = row?.snapshot;
        const snapshotRecord =
          snapshot !== null && typeof snapshot === 'object' && !Array.isArray(snapshot)
            ? (snapshot as Record<string, unknown>)
            : undefined;
        const legacy = snapshotRecord?.legacy;
        const legacyRecord =
          legacy !== null && typeof legacy === 'object' && !Array.isArray(legacy)
            ? (legacy as Record<string, unknown>)
            : undefined;
        const source = legacyRecord?.sourceSnapshot;
        const sourceRecord =
          source !== null && typeof source === 'object' && !Array.isArray(source)
            ? (source as Record<string, unknown>)
            : undefined;
        const versions = sourceRecord?.byVersion;
        if (
          versions === null ||
          typeof versions !== 'object' ||
          Array.isArray(versions) ||
          Object.hasOwn(versions, asset.contentVersion)
        ) {
          throw error;
        }
      }
      await input.client.rpc<unknown>(
        'ensure_fundamentals_progress_current_candidate_for_current_user',
        {
          p_unit_id: asset.unit.id,
          p_content_version: asset.contentVersion,
          p_generation: ready(),
        },
      );
      raw = await input.client.rpc<unknown>('load_fundamentals_progress_current_candidate', {
        p_expected_generation: ready(),
      });
      const candidate = readCurrentCandidateSnapshot(raw, asset);
      if (!candidate) throw new Error('Current candidate lesson snapshot is unavailable.');
      return candidate;
    },
    async resolveDraft(unitId: string) {
      return resolveCurrentCandidateDraft(input.client, unitId, ready());
    },
    async checkpointSelection(
      asset: LessonRecordAsset,
      question: Parameters<typeof legacy.checkpointSelection>[1],
    ) {
      return readCurrentCandidateCheckpointSelection(input.client, asset, question, ready());
    },
    async recordStep(asset: LessonRecordAsset, value: Parameters<typeof legacy.recordStep>[1]) {
      const raw = await input.client.rpc<unknown>('record_fundamentals_step_current_candidate', {
        p_unit_id: asset.unit.id,
        p_content_version: asset.contentVersion,
        p_kind: value.selected ? 'checkpoint' : 'slide',
        p_step_id: value.stepId,
        p_selected: value.selected ?? null,
        p_expected_revision: value.expectedRevision,
        p_expected_generation: ready(),
        p_receipt_id: value.receiptId,
        p_duration_ms: value.durationMs,
      });
      const candidate = readCurrentCandidateSnapshot(raw, asset);
      if (!candidate) throw new Error('Current candidate step omitted its unit snapshot');
      return candidate;
    },
    async startFinal(asset: LessonRecordAsset, value: Parameters<typeof legacy.startFinal>[1]) {
      const raw = await input.client.rpc<unknown>('start_fundamentals_final_current_candidate', {
        p_session_id: value.sessionId,
        p_unit_id: asset.unit.id,
        p_content_version: asset.contentVersion,
        p_expected_progress_revision: value.expectedRevision,
        p_expected_generation: ready(),
      });
      const candidate = readCurrentCandidateSnapshot(raw, asset);
      if (!candidate) throw new Error('Current candidate final start omitted its unit snapshot');
      return candidate;
    },
    async saveResponse(asset: LessonRecordAsset, value: Parameters<typeof legacy.saveResponse>[1]) {
      const question = asset.finalQuestions[value.position];
      if (!question) throw new Error('Invalid final response position');
      const raw = await input.client.rpc<unknown>('save_fundamentals_final_response_current_candidate', {
        p_session_id: value.sessionId,
        p_expected_revision: value.expectedRevision,
        p_position: value.position,
        p_question_ref: {
          questionId: question.id,
          revision: question.revision,
          sourceVersion: question.version,
        },
        p_selected: value.selected,
        p_expected_generation: ready(),
        p_receipt_id: value.receiptId,
        p_duration_ms: value.durationMs,
        p_cursor_position: value.cursorPosition,
      });
      const candidate = readCurrentCandidateSnapshot(raw, asset);
      if (!candidate) throw new Error('Current candidate response omitted its unit snapshot');
      return candidate;
    },
    async finalize(asset: LessonRecordAsset, value: Parameters<typeof legacy.finalize>[1]) {
      const raw = await input.client.rpc<unknown>('finalize_fundamentals_final_current_candidate', {
        p_session_id: value.sessionId,
        p_expected_revision: value.expectedRevision,
        p_expected_generation: ready(),
      });
      const candidate = readCurrentCandidateSnapshot(raw, asset);
      if (!candidate) throw new Error('Current candidate finalization omitted its unit snapshot');
      return candidate;
    },
    async summaries(units: Parameters<typeof legacy.summaries>[0]) {
      const raw = await input.client.rpc<unknown>(
        'load_fundamentals_progress_current_candidate_summaries',
        {
          p_units: units,
          p_expected_generation: ready(),
        },
      );
      return readLessonSummaries(raw, units);
    },
    async historySummaries(units: Parameters<typeof legacy.historySummaries>[0]) {
      const raw = await input.client.rpc<unknown>(
        'load_fundamentals_history_summaries_current_candidate',
        {
          p_current_units: units,
          p_expected_generation: ready(),
        },
      );
      return readLessonHistorySummaries(raw, units);
    },
  };
}
