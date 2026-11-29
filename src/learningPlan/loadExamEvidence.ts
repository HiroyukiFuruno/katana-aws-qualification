import { appliedServiceLessons } from '../applied/serviceLessons/routes';
import type { ServiceLesson } from '../applied/serviceLessons/types';
import type { Locale } from '../locales';
import { qualificationLearningRoute, qualificationSlideHref } from '../qualificationLearning/routes';
import { type CandidateUnit, deriveDomainEvidence, guideDomain } from './examEvidence';
import { planGuides } from './planData';

const lessons = import.meta.glob<ServiceLesson>('../applied/serviceLessons/content/*/*.json', {
  import: 'default',
});

export async function loadExamDomainEvidence(locale: Locale, certificationId: string, domainId: string) {
  if (!Object.hasOwn(planGuides, certificationId)) throw new Error('Unknown AWS Certification.');
  const domain = guideDomain(planGuides[certificationId], domainId);
  const candidates = domain.unitIds.flatMap((unitId): CandidateUnit[] => {
    const unit = qualificationLearningRoute(locale, `study/${certificationId}/learn/${unitId}`)?.course
      .units[unitId];
    return unit
      ? [
          {
            id: unitId,
            title: unit.title,
            href: qualificationSlideHref(locale, certificationId, unitId),
          },
        ]
      : [];
  });
  // 開いた分野と表示言語に該当する教材だけを読む。
  const applicable = await Promise.all(
    appliedServiceLessons(locale)
      .filter(({ examDomains }) => examDomains[certificationId]?.includes(domainId))
      .map(async ({ id, title, href }) => {
        const load = lessons[`../applied/serviceLessons/content/${id}/${locale}.json`];
        if (!load) throw new Error('Published applied service lesson content is missing.');
        return { id, title, href: `${href}slides/`, examAlignment: (await load()).examAlignment };
      }),
  );
  return deriveDomainEvidence(locale, certificationId, domain, candidates, applicable);
}
