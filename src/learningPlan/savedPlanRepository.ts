import type { ProgressRpcClient } from '../progress/types';
import {
  type PlanToSave,
  readPlanToSave,
  readSavedPlan,
  readSavedPlans,
  type SavedPlan,
} from './savedPlanCodec';

export type SavedPlanSnapshot = { generation: number; plans: SavedPlan[] };

export type SavedPlanRepository = {
  load(): Promise<SavedPlanSnapshot>;
  save(plan: PlanToSave, revision: number | null, generation: number): Promise<SavedPlan>;
};

function counter(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0)
    throw new Error('Invalid saved plan version.');
  return value;
}

export function createSavedPlanRepository(client: ProgressRpcClient): SavedPlanRepository {
  return {
    async load() {
      const generation = counter(await client.rpc('initialize_learning_state', {}));
      return { generation, plans: await listSavedPlans(client, generation) };
    },
    async save(plan, revision, generation) {
      const values = readPlanToSave(plan);
      const result = await client.rpc<unknown>('save_learning_plan', {
        p_plan: values,
        p_expected_revision: revision === null ? null : counter(revision),
        p_expected_generation: counter(generation),
      });
      const saved = readSavedPlan(result);
      if (
        JSON.stringify(readPlanToSave(saved)) !== JSON.stringify(values) ||
        (revision !== null && saved.revision < revision)
      )
        throw new Error('Saved learning plan acknowledgement differs.');
      return saved;
    },
  };
}

export async function listSavedPlans(
  client: ProgressRpcClient,
  generation: number,
): Promise<SavedPlan[]> {
  const result = await client.rpc<unknown>('list_learning_plans', {
    p_expected_generation: counter(generation),
  });
  return readSavedPlans(result);
}
