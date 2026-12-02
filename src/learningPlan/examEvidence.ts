import type { ServiceLesson } from '../applied/serviceLessons/types';
import { type Locale, localePath } from '../locales';
import { qualificationSlideHref } from '../qualificationLearning/routes';

type ExamAlignment = ServiceLesson['examAlignment'][number];

export type GuideDomain = { id: string; titleJa: string; weight: number; unitIds: string[] };
export type ExamGuide = {
  guideUrl: string;
  verifiedOn: string;
  status: 'current' | 'announced' | 'beta' | 'official-date-conflict';
  domains: GuideDomain[];
};

export type CandidateUnit = { id: string; title: string; href: string };
export type AppliedEvidence = {
  id: string;
  title: string;
  href: string;
  examAlignment: ExamAlignment[];
};
export type DomainEvidence = {
  candidateUnits: CandidateUnit[];
  verifiedSkills: (ExamAlignment & { lessonId: string; lessonTitle: string; lessonHref: string })[];
};

function assertGuideUrl(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'docs.aws.amazon.com' ||
    !url.pathname.startsWith('/ja_jp/aws-certification/latest/')
  )
    throw new Error('Expected an official Japanese AWS Certification exam guide.');
}

function assertDate(value: string) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/u.test(value) ||
    !Number.isFinite(Date.parse(value)) ||
    new Date(value).toISOString().slice(0, 10) !== value
  )
    throw new Error('Expected an actual exam guide verification date.');
}

export function guideDomain(guide: ExamGuide, domainId: string) {
  const domain = guide.domains.find(({ id }) => id === domainId);
  if (!domain) throw new Error('Unknown AWS Certification exam guide domain.');
  return domain;
}

export function validateExamGuideInventory(guides: Record<string, ExamGuide>) {
  for (const [certificationId, guide] of Object.entries(guides)) {
    assertGuideUrl(guide.guideUrl);
    assertDate(guide.verifiedOn);
    const ids = guide.domains.map(({ id }) => id);
    if (!ids.length || ids.includes('') || new Set(ids).size !== ids.length)
      throw new Error(`Invalid exam guide domains for ${certificationId}.`);
  }
}

export function deriveDomainEvidence(
  locale: Locale,
  certificationId: string,
  domain: GuideDomain,
  candidateUnits: CandidateUnit[],
  lessons: AppliedEvidence[],
): DomainEvidence {
  for (const unit of candidateUnits) {
    if (
      !domain.unitIds.includes(unit.id) ||
      !unit.title.trim() ||
      unit.href !== qualificationSlideHref(locale, certificationId, unit.id)
    )
      throw new Error('Invalid qualification unit for the exam domain.');
  }
  const verifiedSkills = lessons.flatMap(({ id, title, href, examAlignment }) =>
    examAlignment.flatMap((skill) => {
      if (skill.certificationId !== certificationId || skill.domainId !== domain.id) return [];
      if (
        href !== localePath(locale, `study/applied/services/${id}/slides`) ||
        !title.trim() ||
        !skill.domain.trim() ||
        !/^\d+(?:\.\d+)+$/u.test(skill.skillId) ||
        !skill.reason.trim()
      )
        throw new Error('Incomplete exam skill evidence.');
      assertGuideUrl(skill.guideUrl);
      assertDate(skill.verifiedOn);
      return [{ ...skill, lessonId: id, lessonTitle: title, lessonHref: href }];
    }),
  );
  const ids = verifiedSkills.map(({ lessonId, skillId }) => `${lessonId}/${skillId}`);
  if (new Set(ids).size !== ids.length) throw new Error('Duplicate exam skill evidence.');
  return { candidateUnits, verifiedSkills };
}
