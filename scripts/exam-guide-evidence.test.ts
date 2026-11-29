import { expect, test } from 'bun:test';
import { appliedServiceLessons } from '../src/applied/serviceLessons/routes';
import type { ServiceLesson } from '../src/applied/serviceLessons/types';
import {
  deriveDomainEvidence,
  guideDomain,
  validateExamGuideInventory,
} from '../src/learningPlan/examEvidence';
import { planGuides } from '../src/learningPlan/planData';
import { locales } from '../src/locales';
import { qualificationLearningRoute, qualificationSlideHref } from '../src/qualificationLearning/routes';

test('the catalog retains 13 Japanese AWS guides and 60 unique domains with current evidence dates', () => {
  expect(Object.keys(planGuides)).toHaveLength(13);
  expect(Object.values(planGuides).flatMap(({ domains }) => domains)).toHaveLength(60);
  expect(() => validateExamGuideInventory(planGuides)).not.toThrow();
  expect(() => guideDomain(planGuides['saa-c03'], 'unknown')).toThrow();
  expect(() =>
    validateExamGuideInventory({ test: { ...planGuides['saa-c03'], verifiedOn: '2026-02-31' } }),
  ).toThrow();
});

test('verified skills and candidate slides resolve independently in all ten display languages', async () => {
  for (const locale of locales) {
    const lessons = await Promise.all(
      appliedServiceLessons(locale).map(async ({ id, title, href }) => {
        const source = (await Bun.file(
          `src/applied/serviceLessons/content/${id}/${locale}.json`,
        ).json()) as ServiceLesson;
        return { id, title, href: `${href}slides/`, examAlignment: source.examAlignment };
      }),
    );
    let skills = 0;
    let candidates = 0;
    for (const [certificationId, guide] of Object.entries(planGuides)) {
      for (const domain of guide.domains) {
        const routes = domain.unitIds.flatMap((id) => {
          const unit = qualificationLearningRoute(locale, `study/${certificationId}/learn/${id}`)?.course
            .units[id];
          return unit
            ? [{ id, title: unit.title, href: qualificationSlideHref(locale, certificationId, id) }]
            : [];
        });
        const covered = deriveDomainEvidence(locale, certificationId, domain, routes, lessons);
        skills += covered.verifiedSkills.length;
        candidates += covered.candidateUnits.length;
        expect(
          covered.verifiedSkills.every(
            ({ reason, guideUrl, lessonHref }) =>
              reason.length > 0 &&
              guideUrl.includes('/ja_jp/aws-certification/') &&
              lessonHref.endsWith('/slides/'),
          ),
        ).toBe(true);
      }
    }
    expect(skills, locale).toBe(22);
    expect(candidates, locale).toBeGreaterThan(40);
  }
});

test('a route candidate does not assert skill coverage and incomplete evidence is rejected', () => {
  const cert = 'clf-c02';
  const domain = planGuides[cert].domains[0];
  const candidate = {
    id: 'cloud-concepts',
    title: 'クラウドの価値',
    href: qualificationSlideHref('ja', cert, 'cloud-concepts'),
  };
  expect(deriveDomainEvidence('ja', cert, domain, [candidate], [])).toEqual({
    candidateUnits: [candidate],
    verifiedSkills: [],
  });
  expect(deriveDomainEvidence('ja', cert, domain, [], [])).toEqual({
    candidateUnits: [],
    verifiedSkills: [],
  });
  expect(() =>
    deriveDomainEvidence(
      'ja',
      cert,
      domain,
      [{ ...candidate, href: '/ja/study/clf-c02/?mode=exam' }],
      [],
    ),
  ).toThrow();
});
