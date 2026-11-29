import type { ProgressRpcClient } from '../progress/types';
import type { CompletionObservation } from './planActualAlignment';
import { planGuides } from './planData';
import { readSavedPlans, type SavedPlan } from './savedPlanCodec';

export type PlanTracking = {
  plans: SavedPlan[];
  observedFrom: ReadonlyMap<string, string>;
  observations: CompletionObservation[];
};

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid learning plan tracking record.');
  return value as Record<string, unknown>;
}

function instant(value: unknown): string {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value)))
    throw new Error('Invalid learning plan tracking date.');
  return new Date(value).toISOString();
}

export async function listLearningPlanTracking(
  client: ProgressRpcClient,
  generation: number,
): Promise<PlanTracking> {
  const result = record(
    await client.rpc<unknown>('list_learning_plan_tracking', {
      p_expected_generation: generation,
    }),
  );
  const plans = readSavedPlans(result.plans);
  const observedFrom = new Map<string, string>();
  if (!Array.isArray(result.scopes) || !Array.isArray(result.observations))
    throw new Error('Invalid learning plan tracking data.');
  for (const scope of result.scopes) {
    const { certificationId, observedFrom: since } = record(scope);
    if (typeof certificationId !== 'string' || !Object.hasOwn(planGuides, certificationId))
      throw new Error('Invalid learning plan tracking scope.');
    observedFrom.set(certificationId, instant(since));
  }
  const observations = result.observations.map((value): CompletionObservation => {
    const { certificationId, activityId, kind, completionVersion, completedAt } = record(value);
    if (
      typeof certificationId !== 'string' ||
      !observedFrom.has(certificationId) ||
      typeof activityId !== 'string' ||
      (kind !== 'lesson' && kind !== 'applied') ||
      typeof completionVersion !== 'string' ||
      !/^[a-f0-9]{64}$/.test(completionVersion)
    )
      throw new Error('Invalid learning plan completion.');
    return { certificationId, activityId, kind, completionVersion, completedAt: instant(completedAt) };
  });
  return { plans, observedFrom, observations };
}
