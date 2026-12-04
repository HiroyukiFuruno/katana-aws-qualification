import { qualificationProgressPrefix } from '../learningStorage';
import type { Locale } from '../locales';
import { type BrowserStorage, canPersistGuestProgress } from '../progress/guest';
import catalog from './catalog.json' with { type: 'json' };
import type { StudyMetadata } from './types';

export type QualificationTransferItem = {
  courseId: string;
  unitId: string;
  title: string;
  course: string;
};

export function qualificationTransferItems(storage: BrowserStorage, locale: Locale) {
  if (!canPersistGuestProgress(storage)) return { items: [], invalid: false };
  if (storage.length === undefined || !storage.key)
    throw new Error('Cannot list guest learning records.');
  const courses: StudyMetadata = catalog;
  const items: QualificationTransferItem[] = [];
  let invalid = false;
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(qualificationProgressPrefix)) continue;
    const parts = key.slice(qualificationProgressPrefix.length).split('.');
    const [courseId, unitId] = parts;
    const course = courses[locale][courseId];
    const unit = course?.units[unitId];
    if (parts.length !== 2 || !course || !unit) {
      invalid = true;
      continue;
    }
    items.push({ courseId, unitId, title: unit.title, course: course.title });
  }
  return { items, invalid };
}
