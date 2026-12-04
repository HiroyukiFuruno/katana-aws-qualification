import { expect, test } from 'bun:test';
import { createMemberLessonRepository } from '../src/fundamentals/state/memberRepository';
import { emptyLessonSnapshot, lessonAsset, lessonSessionId } from './fundamentals-state-fixture';

function client(values: unknown[]) {
  const calls: { args: Record<string, unknown>; name: string }[] = [];
  return {
    calls,
    rpc: async <T>(name: string, args: Record<string, unknown>) => {
      calls.push({ name, args });
      return values.shift() as T;
    },
    select: async <T>() => [] as T,
  };
}

test('resolves the retained draft before loading the same member session', async () => {
  const requiredCount = lessonAsset.steps.filter((step) => step.kind !== 'final').length;
  const snapshot = emptyLessonSnapshot();
  snapshot.progress = {
    ...snapshot.progress,
    completedSlideIds: lessonAsset.steps
      .filter((step) => step.kind !== 'checkpoint' && step.kind !== 'final')
      .map((step) => step.id),
    completedCheckpointIds: lessonAsset.steps
      .filter((step) => step.kind === 'checkpoint')
      .map((step) => step.id),
    furthestPlanPosition: requiredCount,
    resumeStage: 'final',
    activeFinalSessionId: lessonSessionId,
    revision: requiredCount,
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
  const transport = client([
    0,
    {
      status: 'ready',
      unitId: lessonAsset.unit.id,
      candidates: [
        {
          sessionId: lessonSessionId,
          unitId: lessonAsset.unit.id,
          contentVersion: lessonAsset.contentVersion,
        },
      ],
    },
    snapshot,
  ]);
  const repository = createMemberLessonRepository({ client: transport, isCurrent: () => true });
  await repository.initialize();
  await expect(repository.load(lessonAsset)).resolves.toEqual(snapshot);
  expect(transport.calls).toEqual([
    { name: 'initialize_learning_state', args: {} },
    {
      name: 'resolve_fundamentals_final_draft',
      args: { p_unit_id: lessonAsset.unit.id, p_expected_generation: 0 },
    },
    {
      name: 'load_fundamentals_snapshot',
      args: {
        p_unit_id: lessonAsset.unit.id,
        p_content_version: lessonAsset.contentVersion,
        p_expected_generation: 0,
      },
    },
  ]);
});
