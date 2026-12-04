import { presentSavedPlanItem } from '../../../src/learningPlan/presentPlanActivity.ts';
import { type Locale, locales } from '../../../src/locales.ts';
import { messages } from '../../../src/messages.ts';
import type { CalendarPrincipal } from './authorization.ts';
import { validCalendarDate } from './deliveryTiming.ts';
import type { CanonicalCalendarActivity } from './deliveryTypes.ts';
import type { calendarRpc } from './server.ts';

export function calendarLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.some((locale) => value === locale);
}

export async function readCanonicalActivities(
  rpc: ReturnType<typeof calendarRpc>,
  principal: CalendarPrincipal,
  input: {
    locale: Locale;
    certificationId: string;
    learningPlanRevision: number;
    activityIds: string[];
  },
): Promise<CanonicalCalendarActivity[] | undefined> {
  const rows = await rpc('calendar_read_plan_items', {
    p_user_id: principal.owner,
    p_session_id: principal.sessionId,
    p_certification_id: input.certificationId,
    p_expected_revision: input.learningPlanRevision,
  });
  if (!Array.isArray(rows)) throw new Error('Invalid calendar plan response.');
  if (!rows.length) return undefined;

  const { locale, certificationId } = input;
  const selected = new Set(input.activityIds);
  const result: CanonicalCalendarActivity[] = [];
  for (const row of rows as unknown[]) {
    if (!row || typeof row !== 'object') throw new Error('Invalid calendar activity.');
    const { activity_id: id, kind, planned_on: date, minutes } = row as Record<string, unknown>;
    if (
      typeof id !== 'string' ||
      typeof date !== 'string' ||
      !validCalendarDate(date) ||
      typeof minutes !== 'number' ||
      !Number.isSafeInteger(minutes) ||
      !['lesson', 'applied', 'review', 'mock'].some((item) => item === kind)
    )
      throw new Error('Invalid calendar activity fields.');
    if (!selected.delete(id)) continue;
    const item = presentSavedPlanItem(
      locale,
      certificationId,
      { id, kind: kind as CanonicalCalendarActivity['kind'], date, minutes },
      {
        mock: messages[locale].milestoneKindMockExam,
        review: messages[locale].learningPlanReviewActivity,
        unavailable: messages[locale].learningPlanActivityUnavailable,
      },
    );
    if (!item.href) return undefined;
    result.push(item);
  }
  return selected.size
    ? undefined
    : result.toSorted((first, second) => first.date.localeCompare(second.date));
}
