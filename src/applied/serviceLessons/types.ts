import type { Locale } from '../../locales.ts';
import type { AppliedSource } from '../types.ts';
import type { DecisionQuestion } from './assessment.ts';

export type ServiceLessonSection = {
  id: string;
  title: string;
  paragraphs: string[];
  sources: AppliedSource[];
};

export type ServiceLessonSkill = {
  id: string;
  outcome: string;
};

export type ServiceExamAlignment = {
  certificationId: string;
  domainId: string;
  domain: string;
  skillId: string;
  reason: string;
  guideUrl: string;
  verifiedOn: string;
};

export type ServiceLesson = {
  id: string;
  serviceId: string;
  relatedServiceIds?: string[];
  title: string;
  objective: string;
  prerequisites: { slug: string; title: string }[];
  relatedCases: { id: string; title: string }[];
  glossaryTerms: string[];
  sections: ServiceLessonSection[];
  skills: ServiceLessonSkill[];
  practice: DecisionQuestion[];
  assessment: DecisionQuestion[];
  reassessment: DecisionQuestion[];
  retention?: DecisionQuestion[];
  examAlignment: ServiceExamAlignment[];
};

export type ServiceLessonSlideProps = {
  lesson: ServiceLesson;
  locale: Locale;
  articleHref: string;
  requestedStep?: string;
};
