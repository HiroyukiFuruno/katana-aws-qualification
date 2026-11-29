import type { PlanCompletion } from '../learningPlan/planCompletionSources';
import { assertCurrentProgressOwner, type ProgressOperation, type ProgressRpcClient } from './types';

export function preparePlanCompletion(
  client: ProgressRpcClient | undefined,
  operation: ProgressOperation,
  eligibleGeneration: () => number | undefined,
  completions: readonly PlanCompletion[],
) {
  const expected = eligibleGeneration();
  if (!client || expected === undefined || completions.length === 0) return undefined;
  return async () => {
    for (const completion of completions) {
      assertCurrentProgressOwner(operation);
      if (eligibleGeneration() !== expected)
        throw new Error('Learning data changed before completion could be saved.');
      await client.rpc<boolean>('record_learning_plan_completion', {
        p_certification_id: completion.certificationId,
        p_kind: completion.kind,
        p_activity_id: completion.activityId,
        p_completion_version: completion.completionVersion,
        p_expected_generation: expected,
      });
    }
    assertCurrentProgressOwner(operation);
  };
}
