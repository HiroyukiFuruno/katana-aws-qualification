import { expect, test } from 'bun:test';
import { aggregateDashboard } from '../src/dashboard/aggregate';
import { dashboardDefaults } from '../src/dashboard/preferences';
import { buildDashboardQuery } from '../src/dashboard/query';
import {
  dashboardRecentExam,
  dashboardRecommendation,
  dashboardWeek,
} from '../src/dashboard/recommendation';
import type { DashboardDataState, DashboardLessonData } from '../src/dashboard/viewTypes';
import type { Milestone } from '../src/milestones/types';
import { base, records } from './dashboard-fixture';

const asOf = '2026-11-20T12:00:00.000Z';
const query = buildDashboardQuery(dashboardDefaults('UTC').filters, Date.parse(asOf));
const unit: DashboardLessonData = {
  unitId: 'fundamentals.cloud-concepts',
  title: 'クラウドの考え方',
  href: '/ja/study/fundamentals/cloud-concepts/',
  summary: {
    activeFinalSessionId: null,
    completedCheckpoints: 0,
    completedSlides: 0,
    contentVersion: 'a'.repeat(64),
    latestScore: null,
    passedAt: null,
    requiredScore: null,
    totalCheckpoints: 2,
    totalSlides: 8,
    unitId: 'fundamentals.cloud-concepts',
  },
};
const noHistory: DashboardDataState = {
  status: 'ready',
  summary: aggregateDashboard({ ...records, events: [], exams: [] }, query),
  excludedRecords: 0,
  retry() {},
};
const ready: Parameters<typeof dashboardRecommendation>[0] = {
  locale: 'ja',
  history: noHistory,
  lessons: { status: 'ready', items: [unit] },
  syncing: false,
  pending: false,
};

test('first-time learners can open the fundamentals and learners with saved steps can resume', () => {
  expect(dashboardRecommendation(ready)).toEqual({
    kind: 'fundamentals',
    href: '/ja/study/fundamentals/',
  });
  const unfinished = { ...unit, summary: { ...unit.summary, completedSlides: 2 } };
  const resumed = dashboardRecommendation({
    ...ready,
    lessons: { status: 'ready', items: [unfinished] },
  });
  expect(resumed).toEqual({
    kind: 'resume',
    href: `/ja/study/fundamentals/cloud-concepts/?version=${unit.summary.contentVersion}`,
    title: 'クラウドの考え方',
  });
});

test('a loaded history and unreadable, pending, and loading histories produce distinct actions', () => {
  expect(dashboardRecommendation({ ...ready, syncing: true })).toEqual({ kind: 'loading' });
  for (const history of [
    { status: 'error', retry() {} },
    { ...noHistory, excludedRecords: 2 },
  ] satisfies DashboardDataState[]) {
    expect(dashboardRecommendation({ ...ready, history }).kind).toBe('unavailable');
  }
  expect(dashboardRecommendation({ ...ready, pending: true }).kind).toBe('unavailable');
});

test('the latest answer chooses the unresolved question and repeated attempts are not counted as extra questions', () => {
  const events = [
    { ...base, eventId: 'a', isCorrect: false },
    { ...base, eventId: 'b', isCorrect: false },
    { ...base, eventId: 'c', questionId: 'fixed', isCorrect: false },
    { ...base, eventId: 'd', questionId: 'fixed', answeredAt: '2026-11-19T16:00:00Z' },
  ];
  const summary = aggregateDashboard({ ...records, events, exams: [] }, query);
  expect(summary.total.answered).toBe(4);
  expect(
    dashboardRecommendation({
      ...ready,
      history: { ...noHistory, summary },
    }),
  ).toEqual({
    kind: 'review',
    count: 1,
    followup: {
      href: '/ja/study/saa-c03/?mode=review',
      certificationId: 'saa-c03',
    },
  });
});

test('older, unsubmitted and missing-count mocks do not replace the recent submitted result', () => {
  const summary = aggregateDashboard(records, query);
  const exam = summary.exams[0];
  expect(exam).toBeDefined();
  const recent = { ...exam, submittedAt: '2026-11-19T16:00:00Z', questionCount: 65 };
  const stale = { ...recent, submittedAt: '2026-09-19T16:00:00Z' };
  expect(dashboardRecentExam({ ...summary, exams: [stale, exam] })).toBeUndefined();
  expect(dashboardRecentExam({ ...summary, exams: [stale, exam, recent] })).toEqual(recent);
});

test('this week follows Monday through Sunday in the user’s timezone', () => {
  const plan: Milestone = {
    id: 'weekly',
    title: 'VPC の経路を確認',
    certificationId: 'saa-c03',
    kind: 'study',
    plannedAt: null,
    plannedOn: '2026-11-23',
    completed: false,
    revision: 1,
  };
  const entries = [
    plan,
    { ...plan, id: 'completed', completed: true },
    { ...plan, id: 'previous', plannedOn: '2026-11-22' },
    { ...plan, id: 'future', plannedOn: '2026-11-30' },
    { ...plan, id: 'at', plannedOn: null, plannedAt: '2026-11-22T15:00:00.000Z' },
  ];
  expect(dashboardWeek(entries, '2026-11-22T16:00:00.000Z', 'Asia/Tokyo').map(({ id }) => id)).toEqual([
    'weekly',
    'at',
  ]);
  expect(dashboardWeek(entries, '2026-11-22T16:00:00.000Z', 'UTC').map(({ id }) => id)).toEqual([
    'previous',
    'at',
  ]);
});
