import { certifications } from '../certifications';
import { type Locale, localePath } from '../locales';
import { qualificationExamHref, qualificationLearningPath } from '../qualificationLearning/routes';
import type { Milestone } from './types';

export function milestoneHref(row: Milestone, locale: Locale) {
  const course = certifications.find(({ id }) => id === row.certificationId)?.course;
  const practice = course && (row.kind === 'study' || row.kind === 'mock_exam');
  if (row.kind === 'study') {
    const learningPath = qualificationLearningPath(locale, row.certificationId);
    if (practice && learningPath) return learningPath;
  }
  if (practice && row.kind === 'mock_exam') return qualificationExamHref(locale, row.certificationId);
  return localePath(
    locale,
    practice ? `study/${row.certificationId}` : `certifications/${row.certificationId}`,
  );
}
