import { expect, test } from 'bun:test';
import { type Activity, planSchedule } from '../src/learningPlan/planSchedule';

const activities: Activity[] = [
  { id: 'one', kind: 'lesson', title: 'AWS の基礎', href: '/learn/', minutes: 70 },
  { id: 'two', kind: 'applied', title: '実務の構成', href: '/applied/', minutes: 100 },
  { id: 'three', kind: 'review', title: '復習', href: '/review/', minutes: 30 },
  { id: 'four', kind: 'mock', title: '模試', href: '/mock/', minutes: 130 },
];

test('a start date alone produces a weekly plan that keeps each activity within its week’s pace', () => {
  const result = planSchedule(activities, { startOn: '2026-11-30' });
  expect(result.status).toBe('scheduled');
  if (result.status !== 'scheduled') throw new Error('Missing plan.');
  expect(result.weeks.map(({ from, minutes }) => [from, minutes])).toEqual([
    ['2026-11-30', 200],
    ['2026-12-07', 130],
  ]);
  expect(result.totalMinutes).toBe(330);
  expect(result.finishOn).toBe('2026-12-07');
  expect(result.weeks.flatMap(({ activities }) => activities.map(({ id }) => id))).toEqual([
    'one',
    'two',
    'three',
    'four',
  ]);
});

test('weekly availability, a day off and a short deadline change a plan without losing a study activity', () => {
  const result = planSchedule(activities, {
    startOn: '2026-11-30',
    freeWeekdays: [1, 3],
    daysOff: ['2026-11-30'],
    weeklyMinutes: 180,
    deadline: '2026-12-09',
  });
  expect(result.status).toBe('scheduled');
  if (result.status !== 'scheduled') throw new Error('Missing plan.');
  expect(result.weeks.flatMap(({ activities }) => activities.map(({ date }) => date))).toEqual([
    '2026-12-02',
    '2026-12-07',
    '2026-12-09',
    '2026-12-14',
  ]);
  expect(result.withinDeadline).toBe(false);
  expect(result.totalMinutes).toBe(330);
});

test('invalid dates and a weekly budget shorter than an indivisible mock are explicit', () => {
  expect(planSchedule(activities, { startOn: '2026-02-29' })).toEqual({ status: 'invalid-date' });
  expect(planSchedule(activities, { startOn: '2026-12-31', deadline: '2026-12-30' })).toEqual({
    status: 'invalid-date',
  });
  expect(planSchedule(activities, { startOn: '2026-12-31', freeWeekdays: [] })).toEqual({
    status: 'no-study-days',
  });
  expect(planSchedule(activities, { startOn: '2026-12-31', weeklyMinutes: 0 })).toEqual({
    status: 'invalid-pace',
  });
  expect(planSchedule(activities, { startOn: '2026-12-31', weeklyMinutes: 100 })).toEqual({
    status: 'long-session',
    requiredMinutes: 130,
    activityId: 'four',
  });
});
