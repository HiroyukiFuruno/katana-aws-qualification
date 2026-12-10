import { ProgressApiError } from '../../progress/api';
import type { ProgressRpcClient } from '../../progress/types';
import type { LessonRecordAsset, LessonRecordQuestion } from '../delivery/recordAsset';
import { strings } from './codecPrimitives';
import { readDraftResolution } from './draftResolution';

export function createCurrentCandidateProgressLoader(client: ProgressRpcClient) {
  let supportsUnitScope = true;
  return async (unitId: string, generation: number) => {
    const args = { p_expected_generation: generation };
    if (supportsUnitScope) {
      try {
        return await client.rpc<unknown>('load_fundamentals_progress_current_candidate_for_unit', {
          ...args,
          p_unit_id: unitId,
        });
      } catch (error) {
        if (!(error instanceof ProgressApiError) || error.status !== 404 || error.code !== 'PGRST202')
          throw error;
        // DBとWebを順に公開する間も、旧スキーマの単元再開を維持する。
        supportsUnitScope = false;
      }
    }
    return client.rpc<unknown>('load_fundamentals_progress_current_candidate', args);
  };
}

export async function resolveCurrentCandidateDraft(
  client: ProgressRpcClient,
  unitId: string,
  generation: number,
) {
  const raw = await client.rpc<unknown>('resolve_fundamentals_final_draft_current_candidate', {
    p_unit_id: unitId,
    p_expected_generation: generation,
  });
  return readDraftResolution(raw, unitId);
}

export async function readCurrentCandidateCheckpointSelection(
  client: ProgressRpcClient,
  asset: LessonRecordAsset,
  question: LessonRecordQuestion,
  generation: number,
) {
  const raw = await client.rpc<unknown>('load_fundamentals_checkpoint_selection_current_candidate', {
    p_unit_id: asset.unit.id,
    p_content_version: asset.contentVersion,
    p_question_id: question.id,
    p_question_revision: question.revision,
    p_source_version: question.version,
    p_expected_generation: generation,
  });
  return raw === null ? undefined : strings(raw, 'previous selected choices');
}
