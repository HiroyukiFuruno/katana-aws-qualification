import { expect, test } from 'bun:test';
import {
  type AlignmentPlan,
  alignLearningPlans,
  type CompletionObservation,
} from '../src/learningPlan/planActualAlignment';

const plan = {
  certificationId: 'clf-c02',
  status: 'active',
  startOn: '2026-11-16',
  deadline: '2026-12-05',
  observedFrom: '2026-11-16T09:00:00.000Z',
  activities: [
    {
      id: 'lesson-a',
      kind: 'lesson',
      date: '2026-11-23',
      href: '/learn/a',
      title: 'A',
      completionVersion: 'current',
    },
    {
      id: 'lesson-b',
      kind: 'lesson',
      date: '2026-11-27',
      href: '/learn/b',
      title: 'B',
      completionVersion: 'current',
    },
    { id: 'review', kind: 'review', date: '2026-11-28', href: '/learn', title: 'Review' },
    {
      id: 'mock',
      kind: 'mock',
      date: '2026-11-29',
      href: '/exam',
      title: 'Mock',
      completionVersion: 'bank',
    },
  ],
} satisfies AlignmentPlan;

const finished = (changes: Partial<CompletionObservation> = {}) =>
  ({
    certificationId: 'clf-c02',
    activityId: 'lesson-a',
    kind: 'lesson',
    completionVersion: 'current',
    completedAt: '2026-11-24T09:00:00.000Z',
    ...changes,
  }) satisfies CompletionObservation;

const assess = (plans: AlignmentPlan[], observations: CompletionObservation[]) =>
  alignLearningPlans({
    plans,
    observations,
    now: '2026-11-28T12:00:00.000Z',
    today: '2026-11-28',
    weekStart: '2026-11-23',
    nextWeekStart: '2026-11-30',
    localDate: (instant) => instant.slice(0, 10),
  });

test('the weekly view counts each verified lesson at most once and preserves mock as a distinct record', () => {
  const result = assess(
    [plan],
    [
      finished(),
      finished({ completedAt: '2026-11-25T09:00:00.000Z' }),
      finished({ kind: 'mock', activityId: 'mock', completionVersion: 'bank' }),
    ],
  );
  expect(result.week.map(({ status }) => status)).toEqual([
    'completed',
    'overdue',
    'outside-records',
    'completed',
  ]);
  expect([result.trackedStudy, result.completedStudy, result.outsideRecords]).toEqual([2, 1, 1]);
  expect(result.recommendation?.id).toBe('lesson-b');
});

test('the dashboard does not transfer records across a certification or content change', () => {
  const next = { ...plan, certificationId: 'saa-c03', deadline: '2026-12-12' };
  const result = assess(
    [plan, next],
    [finished({ completionVersion: 'removed' }), finished({ certificationId: 'saa-c03' })],
  );
  expect(
    result.week.find(({ id, certificationId }) => id === 'lesson-a' && certificationId === 'clf-c02')
      ?.status,
  ).toBe('overdue');
  expect(
    result.week.find(({ id, certificationId }) => id === 'lesson-a' && certificationId === 'saa-c03')
      ?.status,
  ).toBe('completed');
});

test('changing a deadline does not delete recorded work or enroll historical study', () => {
  const updated = { ...plan, deadline: '2026-12-15' };
  const early = finished({ completedAt: '2026-11-16T08:59:59.000Z' });
  expect(assess([updated], [early]).completedStudy).toBe(0);
  expect(assess([updated], [finished()]).completedStudy).toBe(1);
  expect(assess([{ ...updated, status: 'cancelled' }], [finished()]).week).toEqual([]);
});

test('a plan prior to record linkage shows unknown rather than overdue with no evidence', () => {
  const unknown = assess([{ ...plan, observedFrom: undefined }], []);
  expect(unknown.trackedStudy).toBe(0);
  expect(unknown.week.every(({ status }) => status === 'outside-records')).toBe(true);
  expect(unknown.recommendation).toBeUndefined();
});

test('changing deadlines alters the schedule risk for the affected qualification only', () => {
  const tight = { ...plan, deadline: '2026-11-28' };
  const other: AlignmentPlan = { ...plan, certificationId: 'saa-c03', deadline: '2026-12-01' };
  expect(assess([tight, other], [finished()]).scheduleRisks).toEqual([
    { certificationId: 'clf-c02', deadline: '2026-11-28' },
  ]);
  expect(assess([{ ...tight, deadline: '2026-11-30' }, other], [finished()]).scheduleRisks).toEqual([]);
});
