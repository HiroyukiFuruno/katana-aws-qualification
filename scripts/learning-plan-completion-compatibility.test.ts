import { expect, test } from 'bun:test';
import { alignLearningPlans } from '../src/learningPlan/planActualAlignment';
import {
  compatibleCompletionVersions,
  planCompletionVersions,
} from '../src/learningPlan/planCompletionSources';

const current = planCompletionVersions('saa-c03', 'lesson', 'cost-optimized-architecture');

test('lesson completion accepts the previous source version after a non-semantic prompt edit', () => {
  expect(current).toHaveLength(2);
  const [currentVersion, previousVersion] = current;
  const result = alignLearningPlans({
    plans: [
      {
        certificationId: 'saa-c03',
        status: 'active',
        startOn: '2026-12-01',
        deadline: null,
        observedFrom: '2026-12-01T00:00:00Z',
        activities: [
          {
            id: 'cost-optimized-architecture',
            kind: 'lesson',
            date: '2026-12-01',
            href: '/ja/qualification/saa-c03/cost-optimized-architecture',
            title: 'コスト最適化',
            completionVersion: currentVersion,
            completionVersions: current,
          },
        ],
      },
    ],
    observations: [
      {
        certificationId: 'saa-c03',
        activityId: 'cost-optimized-architecture',
        kind: 'lesson',
        completionVersion: previousVersion,
        completedAt: '2026-12-01T12:00:00Z',
      },
    ],
    now: '2026-12-02T00:00:00Z',
    today: '2026-12-02',
    weekStart: '2026-12-01',
    nextWeekStart: '2026-12-08',
    localDate: (instant) => instant.slice(0, 10),
  });
  expect(result.activities[0]?.status).toBe('completed');
});

test('applied lessons keep a single current completion version', () => {
  expect(planCompletionVersions('soa-c03', 'applied', 'ecs-task-revision-diagnosis')).toHaveLength(1);
});

test('a future source version does not inherit an alias for an older current version', () => {
  expect(
    compatibleCompletionVersions('f'.repeat(64), {
      current: 'a'.repeat(64),
      previous: ['b'.repeat(64)],
    }),
  ).toEqual(['f'.repeat(64)]);
});
