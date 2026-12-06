import type { Activity } from './planSchedule';

export type PlanActivityKind = Activity['kind'];

export type AlignmentActivity = {
  id: string;
  kind: PlanActivityKind;
  date: string;
  href: string;
  title: string;
  completionVersion?: string;
  completionVersions?: readonly string[];
};

export type AlignmentPlan = {
  certificationId: string;
  status: 'active' | 'cancelled';
  startOn: string;
  deadline: string | null;
  observedFrom: string | undefined;
  activities: readonly AlignmentActivity[];
};

export type CompletionObservation = {
  certificationId: string;
  activityId: string;
  kind: PlanActivityKind;
  completionVersion: string;
  completedAt: string;
};

type Status = 'completed' | 'overdue' | 'upcoming' | 'outside-records';

export type AlignedActivity = AlignmentActivity & {
  certificationId: string;
  status: Status;
  completedAt?: string;
};

export function alignLearningPlans({
  plans,
  observations,
  now,
  today,
  weekStart,
  nextWeekStart,
  localDate,
}: {
  plans: readonly AlignmentPlan[];
  observations: readonly CompletionObservation[];
  now: string;
  today: string;
  weekStart: string;
  nextWeekStart: string;
  localDate(instant: string): string;
}) {
  const activityKey = (certification: string, kind: PlanActivityKind, id: string, version: string) =>
    JSON.stringify([certification, kind, id, version]);

  const history = new Map<string, string[]>();
  for (const event of observations) {
    const key = activityKey(
      event.certificationId,
      event.kind,
      event.activityId,
      event.completionVersion,
    );
    const dates = history.get(key) ?? [];
    dates.push(event.completedAt);
    history.set(key, dates);
  }
  for (const dates of history.values()) dates.sort();

  const active = plans.filter(({ status }) => status === 'active');
  const activities = active
    .flatMap(({ certificationId, observedFrom, activities }) =>
      activities.map((activity): AlignedActivity => {
        const { id, kind, completionVersion, completionVersions, date } = activity;
        const base = { certificationId, ...activity };
        if (!observedFrom || !completionVersion || !activity.href)
          return { ...base, status: 'outside-records' };

        const versions = completionVersions?.length ? completionVersions : [completionVersion];
        const dates = versions.flatMap(
          (version) => history.get(activityKey(certificationId, kind, id, version)) ?? [],
        );
        dates.sort();
        const completedAt = dates.find((value) => value >= observedFrom && value <= now);
        if (completedAt) return { ...base, status: 'completed', completedAt };
        if (date < localDate(observedFrom)) return { ...base, status: 'outside-records' };
        return { ...base, status: date < today ? 'overdue' : 'upcoming' };
      }),
    )
    .sort(
      (left, right) =>
        left.date.localeCompare(right.date) ||
        left.certificationId.localeCompare(right.certificationId) ||
        left.id.localeCompare(right.id),
    );
  const week = activities.filter(({ date }) => date >= weekStart && date < nextWeekStart);
  const trackedStudy = week.filter(
    ({ status, kind }) => status !== 'outside-records' && kind !== 'mock',
  );
  const withinDashboard = activities.filter(({ kind, href }) => Boolean(href) && kind !== 'mock');
  const recommendation =
    withinDashboard.find(({ status }) => status === 'overdue') ??
    withinDashboard.find(({ status, date }) => status === 'upcoming' && date <= today);
  const deadlines = new Map(active.map(({ certificationId, deadline }) => [certificationId, deadline]));
  const behindDeadline = new Set(
    activities
      .filter(({ certificationId, date, status }) => {
        const deadline = deadlines.get(certificationId);
        return status !== 'completed' && deadline && date > deadline;
      })
      .map(({ certificationId }) => certificationId),
  );
  const scheduleRisks = active.flatMap(({ certificationId, deadline }) =>
    deadline && behindDeadline.has(certificationId) ? [{ certificationId, deadline }] : [],
  );
  return {
    activities,
    week,
    scheduleRisks,
    trackedStudy: trackedStudy.length,
    completedStudy: trackedStudy.filter(({ status }) => status === 'completed').length,
    outsideRecords: week.filter(({ status }) => status === 'outside-records').length,
    recommendation,
  };
}
