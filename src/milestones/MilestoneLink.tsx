import { certifications } from '../certifications';
import { usePreferences } from '../preferences';
import { milestoneHref } from './milestoneHref';
import type { Milestone } from './types';

export function MilestoneLink({ row }: { row: Milestone }) {
  const { locale, t } = usePreferences();
  const href = milestoneHref(row, locale);
  const course = certifications.find(({ id }) => id === row.certificationId)?.course;
  const practice = course && (row.kind === 'study' || row.kind === 'mock_exam');
  const label = practice ? (row.kind === 'mock_exam' ? 'exam' : 'study') : 'certGuides';
  return <a href={href}>{t(label)}</a>;
}
