import { listLearningPlanTracking } from '../learningPlan/planTrackingRepository';
import { savedPlanAgendaRows } from '../learningPlan/savedPlanAgenda';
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
        const [manual, tracking] = await Promise.all([
          repository.list(generation),
          listLearningPlanTracking(client, generation).catch((error: unknown) => {
            if (error instanceof ProgressApiError && error.code === 'PT409') throw error;
            return undefined;
          }),
        ]);
        return {
          generation,
          items: tracking ? [...manual, ...savedPlanAgendaRows(tracking.plans, locale)] : manual,
          planLoadFailed: tracking === undefined,
          tracking,
        };
      }),
    save: (input, revision, generation) => repository.save(input, revision, generation),
    remove: (id, revision, generation) => repository.remove(id, revision, generation),
  };
}
