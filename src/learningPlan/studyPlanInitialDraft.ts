import { dateInTimezone } from '../milestones/dates';
import type { StudyPlanDraft } from './StudyPlanForm';
import { defaultOptions } from './StudyPlanOptions';

export function initialStudyPlanDraft(): StudyPlanDraft {
  return {
    certificationId: '',
    startOn: dateInTimezone(new Date().toISOString(), Intl.DateTimeFormat().resolvedOptions().timeZone),
    options: defaultOptions,
  };
}
