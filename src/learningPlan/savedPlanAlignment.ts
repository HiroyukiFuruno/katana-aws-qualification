import type { Locale } from '../locales';
import { messages } from '../messages';
import { dateInTimezone } from '../milestones/dates';
import { alignLearningPlans } from './planActualAlignment';
import { planCompletionVersion, planCompletionVersions } from './planCompletionSources';
import type { PlanTracking } from './planTrackingRepository';
import { presentSavedPlanItem } from './presentPlanActivity';

export function savedPlanAlignment(
  tracking: PlanTracking,
  locale: Locale,
  now: string,
  timezone: string,
) {
  const copy = messages[locale];
  const labels = {
    review: copy.learningPlanReviewActivity,
    mock: copy.milestoneKindMockExam,
    unavailable: copy.learningPlanActivityUnavailable,
  };
  const localDate = (instant: string) => dateInTimezone(instant, timezone);
  const today = localDate(now);
  const monday = new Date(`${today}T00:00:00Z`);
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  const nextMonday = new Date(monday);
  nextMonday.setUTCDate(monday.getUTCDate() + 7);
  const plans = tracking.plans.map(({ certificationId, status, startOn, deadline, items }) => ({
    certificationId,
    status,
    startOn,
    deadline,
    observedFrom: tracking.observedFrom.get(certificationId),
    activities: items.map((item) => ({
      ...presentSavedPlanItem(locale, certificationId, item, labels),
      completionVersion: planCompletionVersion(certificationId, item.kind, item.id),
      completionVersions: planCompletionVersions(certificationId, item.kind, item.id),
    })),
  }));
  return alignLearningPlans({
    plans,
    observations: tracking.observations,
    now,
    today,
    localDate,
    weekStart: monday.toISOString().slice(0, 10),
    nextWeekStart: nextMonday.toISOString().slice(0, 10),
  });
}
