import type { ProgressRpcClient } from '../../progress/types';
import type { LessonRecordAsset, LessonRecordQuestion } from '../delivery/recordAsset';
import { strings } from './codecPrimitives';
import {
  type LessonSummaryReference,
  readLessonHistorySummaries,
  readLessonSummaries,
} from './memberSummary';
import type { LessonSummary } from './memberTypes';

export function createMemberReads(client: ProgressRpcClient, current: () => void, ready: () => number) {
  return {
    async summaries(units: LessonSummaryReference[]): Promise<LessonSummary[]> {
      current();
      const raw = await client.rpc<unknown>('load_fundamentals_progress_summaries', {
        p_units: units,
        p_expected_generation: ready(),
      });
      current();
      return readLessonSummaries(raw, units);
    },
    async historySummaries(currentUnits: LessonSummaryReference[]): Promise<LessonSummary[]> {
      current();
      const raw = await client.rpc<unknown>('load_fundamentals_history_summaries', {
        p_current_units: currentUnits,
        p_expected_generation: ready(),
      });
      current();
      return readLessonHistorySummaries(raw, currentUnits);
    },
    async checkpointSelection(
      asset: LessonRecordAsset,
      question: LessonRecordQuestion,
    ): Promise<string[] | undefined> {
      current();
      const raw = await client.rpc<unknown>('load_fundamentals_checkpoint_selection', {
        p_unit_id: asset.unit.id,
        p_content_version: asset.contentVersion,
        p_question_id: question.id,
        p_question_revision: question.revision,
        p_source_version: question.version,
        p_expected_generation: ready(),
      });
      current();
      return raw === null ? undefined : strings(raw, 'previous selected choices');
    },
  };
}
