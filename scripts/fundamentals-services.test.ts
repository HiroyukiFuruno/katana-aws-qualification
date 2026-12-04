import { expect, test } from 'bun:test';
import indexData from '../public/fundamentals/delivery/index.json' with { type: 'json' };
import { parseDeliveryIndex } from '../src/fundamentals/delivery/loadIndex';
import { createLessonServices } from '../src/fundamentals/state/services';
import type { ProgressRpcClient } from '../src/progress/types';
import { emptyLessonSnapshot, lessonAsset, lessonSessionId } from './fundamentals-state-fixture';
import { memoryStorage } from './memory-storage.fixture';

const createServices = (client: ProgressRpcClient) =>
  createLessonServices({
    assets: {
      index: async () => parseDeliveryIndex(indexData),
      unit: async () => lessonAsset,
      record: async () => undefined,
    },
    storage: memoryStorage(),
    isCurrent: () => true,
    member: { client, userId: '10000000-0000-4000-8000-000000000001' },
  });

test('a member read after another tab resets data refreshes server generation before explicit retry', async () => {
  let generation = 0;
  const received: number[] = [];
  const client = {
    rpc: async <T>(name: string, args: Record<string, unknown>) => {
      if (name === 'initialize_learning_state') return generation as T;
      if (name === 'resolve_fundamentals_final_draft') {
        if (args.p_expected_generation !== generation) throw { code: 'PT409' };
        return {
          status: 'none',
          unitId: lessonAsset.unit.id,
          candidates: [],
        } as T;
      }
      if (name !== 'load_fundamentals_snapshot') throw new Error('Unexpected fixture operation.');
      received.push(Number(args.p_expected_generation));
      if (args.p_expected_generation !== generation) throw { code: 'PT409' };
      return emptyLessonSnapshot() as T;
    },
    select: async <T>() => [] as T,
  };
  const services = createServices(client);
  await services.load(lessonAsset);
  generation = 1;
  await expect(services.load(lessonAsset)).rejects.toMatchObject({ code: 'PT409' });
  await expect(services.load(lessonAsset)).resolves.toEqual(emptyLessonSnapshot());
  expect(received).toEqual([0, 1]);
});

test('member service accepts an explicit retained draft resolution before loading it', async () => {
  const snapshot = emptyLessonSnapshot();
  const requiredSteps = lessonAsset.steps.filter((step) => step.kind !== 'final');
  snapshot.progress = {
    ...snapshot.progress,
    completedSlideIds: requiredSteps.filter((step) => step.kind !== 'checkpoint').map((step) => step.id),
    completedCheckpointIds: requiredSteps
      .filter((step) => step.kind === 'checkpoint')
      .map((step) => step.id),
    furthestPlanPosition: requiredSteps.length,
    resumeStage: 'final',
    activeFinalSessionId: lessonSessionId,
  };
  snapshot.sessions = [
    {
      sessionId: lessonSessionId,
      position: 0,
      state: 'draft',
      responses: {},
      score: null,
      requiredScore: lessonAsset.finalPolicy.passCorrect,
      passed: null,
      submittedAt: null,
      revision: 0,
    },
  ];
  const client = {
    rpc: async <T>(name: string) => {
      if (name === 'initialize_learning_state') return 0 as T;
      if (name === 'resolve_fundamentals_final_draft')
        return {
          status: 'ready',
          unitId: lessonAsset.unit.id,
          candidates: [
            {
              sessionId: lessonSessionId,
              unitId: lessonAsset.unit.id,
              contentVersion: lessonAsset.contentVersion,
            },
          ],
        } as T;
      if (name === 'load_fundamentals_snapshot') return snapshot as T;
      throw new Error(`Unexpected fixture operation: ${name}`);
    },
    select: async <T>() => [] as T,
  };
  const services = createServices(client);
  await expect(services.load(lessonAsset)).resolves.toEqual(snapshot);
});
