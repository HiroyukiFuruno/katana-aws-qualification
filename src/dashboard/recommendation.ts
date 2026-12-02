import type { Locale } from '../locales';
import { localePath } from '../locales';
import { dateInTimezone } from '../milestones/dates';
import { agendaRows } from '../milestones/presentationTypes';
import type { MilestoneRow } from '../milestones/types';
import { dashboardCourseLink, dashboardLessonLink } from './learningLinks';
import type { DashboardReview, DashboardSummary } from './summaryTypes';
import type { DashboardViewProps } from './viewTypes';

type Followup = {
  href: string;
  certificationId?: string;
  title?: string;
};

export type DashboardRecommendation =
  | { kind: 'loading' }
  | { kind: 'unavailable'; href: string }
  | { kind: 'review'; followup: Followup; count: number }
  | { kind: 'resume'; href: string; title: string }
  | { kind: 'fundamentals' | 'applied'; href: string };

function reviewFollowup(
  row: DashboardReview,
  lessons: DashboardViewProps['lessons']['items'],
  locale: Locale,
): Followup[] {
  if (!row.unitId) {
    const href = dashboardCourseLink(row.certificationId, locale, 'review');
    return href ? [{ href, certificationId: row.certificationId }] : [];
  }
  const unit = lessons.find(
    (lesson) => lesson.unitId === row.unitId && lesson.summary.contentVersion === row.contentVersion,
  );
  if (!unit) return [];
  const href = dashboardLessonLink(unit.unitId, row.contentVersion, lessons, locale);
  return href ? [{ href, title: unit.title }] : [];
}

export function dashboardRecommendation({
  locale,
  history,
  lessons,
  syncing,
  pending,
}: Pick<DashboardViewProps, 'lessons'> & {
  locale: Locale;
  history: DashboardViewProps['recommendation'];
  syncing: boolean;
  pending: boolean;
}): DashboardRecommendation {
  const fundamentals = localePath(locale, 'study/fundamentals');
  if (
    pending ||
    history.status === 'error' ||
    lessons.status === 'error' ||
    (history.status === 'ready' && history.excludedRecords > 0)
  ) {
    return { kind: 'unavailable', href: fundamentals };
  }
  if (syncing || history.status === 'loading' || lessons.status === 'loading')
    return { kind: 'loading' };

  const followups = history.summary.review.flatMap((row) => reviewFollowup(row, lessons.items, locale));
  if (followups.length > 0) {
    return { kind: 'review', followup: followups[0], count: followups.length };
  }
  const started = lessons.items.find(
    ({ summary }) =>
      summary.passedAt === null &&
      (summary.completedSlides > 0 ||
        summary.completedCheckpoints > 0 ||
        summary.activeFinalSessionId !== null),
  );
  if (started) {
    const href = dashboardLessonLink(
      started.unitId,
      started.summary.contentVersion,
      lessons.items,
      locale,
    );
    if (href) return { kind: 'resume', href, title: started.title };
  }
  const completed = lessons.items.filter(({ summary }) => summary.passedAt !== null).length;
  if (completed > 0 && completed === lessons.items.length)
    return { kind: 'applied', href: localePath(locale, 'study/applied') };
  return { kind: 'fundamentals', href: fundamentals };
}

export function dashboardRecentExam(summary: DashboardSummary) {
  const after = summary.query.range.from
    ? Date.parse(summary.query.range.from)
    : Number.NEGATIVE_INFINITY;
  const before = Date.parse(summary.query.range.to);
  return summary.exams
    .filter(({ submittedAt, questionCount }) => {
      if (!submittedAt || !questionCount) return false;
      const submitted = Date.parse(submittedAt);
      return submitted >= after && submitted < before;
    })
    .sort((a, b) => Date.parse(b.submittedAt ?? '') - Date.parse(a.submittedAt ?? ''))[0];
}

export function dashboardWeek(items: readonly MilestoneRow[], asOf: string, timezone: string) {
  const today = new Date(`${dateInTimezone(asOf, timezone)}T00:00:00Z`);
  const daysSinceMonday = (today.getUTCDay() + 6) % 7;
  const monday = new Date(today);
  monday.setUTCDate(today.getUTCDate() - daysSinceMonday);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  const from = monday.toISOString().slice(0, 10);
  const to = sunday.toISOString().slice(0, 10);
  return agendaRows(items, timezone).filter(
    ({ completed, date }) => !completed && date >= from && date <= to,
  );
}
