import { appliedPageMetadata } from './applied/routes.ts';
import type { Locale } from './locales';
import { type Message, messages } from './messages.ts';
import { qualificationLearningRoute } from './qualificationLearning/routes.ts';
import { accountTitle } from './routes.ts';

const titles: Record<string, Message> = {
  '': 'landingTitle',
  study: 'study',
  'study/fundamentals': 'learnFundamentals',
  'study/questions': 'qualificationStudy',
  'study/exams': 'exam',
  assessment: 'skillsAssessment',
  certifications: 'certGuides',
  'certifications/overview': 'certOverviewSearchTitle',
  glossary: 'glossary',
  announcements: 'announcements',
  privacy: 'privacy',
  terms: 'termsOfUse',
  ...accountTitle,
};

export function pageTitle(page: string | undefined, locale: Locale, certificationName?: string) {
  const dictionary = messages[locale];
  const key = page === undefined ? undefined : titles[page];
  const applied = page === undefined ? undefined : appliedPageMetadata(locale, page);
  const qualification = page === undefined ? undefined : qualificationLearningRoute(locale, page);
  const title = key
    ? dictionary[key]
    : (applied?.title ?? qualification?.title ?? certificationName ?? dictionary.notFound);
  return `${title} | ${dictionary.siteName}`;
}
