import type { PlanCompletion } from '../learningPlan/planCompletionSources';
import { ProgressApiError } from './api';
import { assertCurrentProgressOwner, type ProgressOperation, type ProgressRpcClient } from './types';

export class PlanCompletionScopeUnavailable extends Error {
  constructor() {
    super('The original learning plan scope is unavailable.');
  }
}

function completionScopes(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid learning plan completion scope.');
  const scopes = new Map<string, string>();
  for (const [certification, boundary] of Object.entries(value)) {
    if (typeof boundary !== 'string' || !Number.isFinite(Date.parse(boundary)))
      throw new Error('Invalid learning plan completion boundary.');
    scopes.set(certification, boundary);
  }
  return scopes;
}

export function preparePlanCompletion(
  client: ProgressRpcClient | undefined,
  operation: ProgressOperation,
  eligibleGeneration: () => number | undefined,
  completions: readonly PlanCompletion[],
) {
  const expected = eligibleGeneration();
  const activity = completions[0];
  if (!client || expected === undefined || !activity || !operation.isCurrent()) return undefined;
  const captured = client
    .rpc<unknown>('learning_plan_completion_scope', {
      p_kind: activity.kind,
      p_activity_id: activity.activityId,
      p_expected_generation: expected,
    })
    .then((value) => ({ scopes: completionScopes(value) }))
    .catch(() => undefined);
  return async () => {
    const scope = await captured;
    if (!scope) throw new PlanCompletionScopeUnavailable();
    for (const completion of completions) {
      assertCurrentProgressOwner(operation);
      if (eligibleGeneration() !== expected) throw new PlanCompletionScopeUnavailable();
      const boundary = scope.scopes.get(completion.certificationId);
      if (!boundary) continue;
      const saved = await client
        .rpc<boolean>('record_learning_plan_completion', {
          p_certification_id: completion.certificationId,
          p_kind: completion.kind,
          p_activity_id: completion.activityId,
          p_completion_version: completion.completionVersion,
          p_expected_tracking_since: boundary,
          p_expected_generation: expected,
        })
        .catch((error: unknown) => {
          if (error instanceof ProgressApiError && error.code === 'PT409')
            throw new PlanCompletionScopeUnavailable();
          throw error;
        });
      if (!saved) throw new PlanCompletionScopeUnavailable();
    }
    assertCurrentProgressOwner(operation);
  };
}
