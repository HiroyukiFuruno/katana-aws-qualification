import type { Message } from '../src/messages.ts';

export const indexTitles = {
  '': 'landingSearchTitle',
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
} satisfies Record<string, Message>;
