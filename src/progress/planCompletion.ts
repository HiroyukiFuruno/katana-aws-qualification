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

export async function preparePlanCompletion(
  client: ProgressRpcClient | undefined,
  operation: ProgressOperation,
  eligibleGeneration: () => number | undefined,
  completions: readonly PlanCompletion[],
  refreshGeneration: () => Promise<boolean>,
) {
  const activity = completions[0];
  if (!client || !activity) return undefined;
  const capture = async () => {
    const expected = eligibleGeneration();
    if (expected === undefined || !operation.isCurrent()) return undefined;
    const scope = completionScopes(
      await client.rpc<unknown>('learning_plan_completion_scope', {
        p_kind: activity.kind,
        p_activity_id: activity.activityId,
        p_expected_generation: expected,
      }),
    );
    return { expected, scope };
  };
  const captured = await capture().catch(async (error: unknown) => {
    if (!(error instanceof ProgressApiError) || error.code !== 'PT409' || !(await refreshGeneration()))
      throw error;
    return capture();
  });
  if (!captured) return undefined;
  const { expected, scope } = captured;
  const pending = completions.flatMap((completion) => {
    const boundary = scope.get(completion.certificationId);
    return boundary ? [{ completion, boundary }] : [];
  });
  let scopeChanged = false;
  return async () => {
    assertCurrentProgressOwner(operation);
    if (eligibleGeneration() !== expected) throw new PlanCompletionScopeUnavailable();
    let retry: { cause: unknown } | undefined;
    for (const entry of [...pending]) {
      assertCurrentProgressOwner(operation);
      if (eligibleGeneration() !== expected) throw new PlanCompletionScopeUnavailable();
      const { completion, boundary } = entry;
      try {
        const saved = await client.rpc<boolean>('record_learning_plan_completion', {
          p_certification_id: completion.certificationId,
          p_kind: completion.kind,
          p_activity_id: completion.activityId,
          p_completion_version: completion.completionVersion,
          p_expected_tracking_since: boundary,
          p_expected_generation: expected,
        });
        if (!saved) scopeChanged = true;
        pending.splice(pending.indexOf(entry), 1);
      } catch (error) {
        if (error instanceof ProgressApiError && error.code === 'PT409')
          throw new PlanCompletionScopeUnavailable();
        retry ??= { cause: error };
      }
    }
    assertCurrentProgressOwner(operation);
    if (retry) throw retry.cause;
    if (scopeChanged) throw new PlanCompletionScopeUnavailable();
  };
}
