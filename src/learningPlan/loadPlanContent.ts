import type { Locale } from '../locales';
import { studyUnitLoader } from '../qualificationLearning/loadStudyUnit';
import { buildPlanContents, planGuides } from './planData';

export async function loadPlanContent(
  courseId: string,
  locale: Locale,
  labels: { review: string; mock: string },
) {
  const guide = planGuides[courseId];
  if (!guide) throw new Error('Qualification has no published planning entry.');
  const unitIds = new Set(guide.domains.flatMap(({ unitIds }) => unitIds));
  const entries = await Promise.all(
    [...unitIds].map(async (id) => {
      const load = studyUnitLoader(courseId, 'ja', id);
      return load ? ([id, await load()] as const) : undefined;
    }),
  );
  return buildPlanContents(
    courseId,
    locale,
    new Map(entries.filter((entry) => entry !== undefined)),
    labels,
  );
}
