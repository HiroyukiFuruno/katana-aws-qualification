import { expect, test } from 'bun:test';
import {
  type AlignmentPlan,
  alignLearningPlans,
  type CompletionObservation,
} from '../src/learningPlan/planActualAlignment';
import {
  compatibleCompletionVersions,
  planCompletionVersions,
} from '../src/learningPlan/planCompletionSources';

const plan = {
  certificationId: 'soa-c03',
  status: 'active',
  startOn: '2026-11-16',
  deadline: '2026-12-05',
  observedFrom: '2026-11-16T09:00:00.000Z',
  activities: [
    {
      id: 'cloudwatch-order-api-observability',
      kind: 'applied',
      date: '2026-11-23',
      href: '/learn/applied/cloudwatch-order-api-observability',
      title: 'CloudWatch',
      completionVersion: 'new',
      completionVersions: ['new', 'old'],
    },
  ],
} satisfies AlignmentPlan;

test('an applied lesson keeps a prior completion version after a text-only correction', () => {
  const observation = {
    certificationId: 'soa-c03',
    activityId: 'cloudwatch-order-api-observability',
    kind: 'applied',
    completionVersion: 'old',
    completedAt: '2026-11-24T09:00:00.000Z',
  } satisfies CompletionObservation;
  const result = alignLearningPlans({
    plans: [plan],
    observations: [observation],
    now: '2026-11-28T12:00:00.000Z',
    today: '2026-11-28',
    weekStart: '2026-11-23',
    nextWeekStart: '2026-11-30',
    localDate: (instant) => instant.slice(0, 10),
  });
  expect(result.completedStudy).toBe(1);
});

test('applied completion aliases are limited to the declared current version and certification', () => {
  expect(planCompletionVersions('soa-c03', 'applied', 'cloudwatch-order-api-observability')).toEqual([
    'bc01e75fe6f4c8faf33b94aeb49da59a490a1e4f1dd1c7922e9384923fbda03d',
    '06b306311cd6f0d7791dc88075ce756f0e69ee77112824d43bdde5ea11d815a8',
  ]);
  expect(planCompletionVersions('saa-c03', 'applied', 'cloudwatch-order-api-observability')).toEqual([]);
  expect(
    compatibleCompletionVersions('future', {
      current: 'bc01e75fe6f4c8faf33b94aeb49da59a490a1e4f1dd1c7922e9384923fbda03d',
      previous: ['06b306311cd6f0d7791dc88075ce756f0e69ee77112824d43bdde5ea11d815a8'],
    }),
  ).toEqual(['future']);
});
