import { savedPlanAgendaRows } from '../learningPlan/savedPlanAgenda';
import { listSavedPlans } from '../learningPlan/savedPlanRepository';
import type { Locale } from '../locales';
import { ProgressApiError } from '../progress/api';
import type { ProgressRpcClient } from '../progress/types';
import type { MilestoneApi } from './modelTypes';
import { createMilestonesRepository } from './repository';

export function createMilestoneService(
  client: ProgressRpcClient,
  ready: () => Promise<number>,
  read: <T>(operation: () => Promise<T>) => Promise<T>,
  locale: Locale,
): MilestoneApi {
  const repository = createMilestonesRepository(client);
  return {
    load: () =>
      read(async () => {
        const generation = await ready();
        const [manual, saved] = await Promise.all([
          repository.list(generation),
          listSavedPlans(client, generation).catch((error: unknown) => {
            if (error instanceof ProgressApiError && error.code === 'PT409') throw error;
            return null;
          }),
        ]);
        return {
          generation,
          items: saved ? [...manual, ...savedPlanAgendaRows(saved, locale)] : manual,
          planLoadFailed: saved === null,
        };
      }),
    save: (input, revision, generation) => repository.save(input, revision, generation),
    remove: (id, revision, generation) => repository.remove(id, revision, generation),
  };
}
