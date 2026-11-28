import type { Locale } from '../locales';
import type { StudyUnit } from './types';

const units = import.meta.glob<StudyUnit>('./content/*/*/*.json', { import: 'default' });

export function studyUnitLoader(courseId: string, locale: Locale, unitId: string) {
  return units[`./content/${courseId}/${locale}/${unitId}.json`];
}
