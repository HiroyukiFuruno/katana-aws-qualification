import { type Locale, localePath } from '../../locales.ts';
import catalog from './catalog.json' with { type: 'json' };
import type { ServiceLesson } from './types.ts';

const directory = 'study/applied/services';

type ServiceIdentity = Pick<ServiceLesson, 'serviceId' | 'relatedServiceIds'>;
type ServiceEntry = Pick<ServiceLesson, 'title' | 'objective'> &
  ServiceIdentity & {
    examDomains: Record<string, string[]>;
    studyMinutes: number;
  };
const localized: Record<Locale, Record<string, ServiceEntry>> = catalog;

export function serviceLessonCovers(lesson: ServiceIdentity, serviceId: string) {
  return lesson.serviceId === serviceId || lesson.relatedServiceIds?.includes(serviceId) === true;
}

export const serviceLessonPages = Object.keys(localized.ja).map((id) => `${directory}/${id}`);
export const serviceLessonSlidePages = serviceLessonPages.map((page) => `${page}/slides`);

export function appliedServiceLesson(locale: Locale, page: string) {
  const article = page.endsWith('/slides') ? page.slice(0, -'/slides'.length) : page;
  if (!article.startsWith(`${directory}/`)) return undefined;
  const id = article.slice(directory.length + 1);
  if (!Object.hasOwn(localized[locale], id)) return undefined;
  const meta = localized[locale][id];
  return { ...meta, id, page: article, href: localePath(locale, article), slides: page !== article };
}

export function appliedServiceLessons(locale: Locale) {
  return Object.entries(localized[locale]).map(([id, meta]) => ({
    ...meta,
    id,
    href: localePath(locale, `${directory}/${id}`),
  }));
}
