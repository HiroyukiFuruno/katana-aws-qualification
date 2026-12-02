import assert from 'node:assert/strict';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import {
  appliedServiceGroups,
  appliedServiceId,
  appliedServiceProducts,
} from '../src/applied/serviceCatalog.ts';
import { assessServiceCompletion } from '../src/applied/serviceLessons/assessment.ts';
import type { ServiceLesson } from '../src/applied/serviceLessons/types.ts';
import { studyEstimateMinutes } from '../src/learningPlan/estimates';
import { locales } from '../src/locales.ts';

const path = 'src/applied/serviceLessons';
const lessonIds = (await readdir(`${path}/content`, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => name)
  .sort();
assert(lessonIds.length, 'No authored service lessons');
const serviceIds = new Set(appliedServiceProducts.map(appliedServiceId));
assert.equal(serviceIds.size, appliedServiceProducts.length, 'Duplicate AWS service IDs');
for (const { products, caseId } of appliedServiceGroups)
  for (const product of products)
    assert(appliedServiceProducts.includes(product), `${caseId}: unknown AWS service ${product}`);
const catalog = Object.fromEntries(locales.map((locale) => [locale, {}]));
const clockTimes = (text: string) =>
  (text.match(/(?<![0-9])(?:[01][0-9]|2[0-3]):[0-5][0-9](?![0-9])/gu) ?? []).sort();
const idsFor = (lesson: ServiceLesson) => ({
  id: lesson.id,
  serviceId: lesson.serviceId,
  relatedServiceIds: lesson.relatedServiceIds ?? [],
  steps: lesson.sections.map(({ id, paragraphs, sources }) => [
    id,
    paragraphs.flatMap(clockTimes).sort(),
    sources.map(({ url, language }) => [url, language]),
  ]),
  prerequisites: lesson.prerequisites.map(({ slug }) => slug),
  cases: lesson.relatedCases.map(({ id }) => id),
  glossaryTerms: lesson.glossaryTerms,
  skills: lesson.skills.map(({ id }) => id),
  questions: [lesson.practice, lesson.assessment, lesson.reassessment, lesson.retention ?? []].map(
    (questions) =>
      questions.map((question) => [
        question.id,
        question.skillId,
        clockTimes(question.scenario),
        question.actions.map(({ id }) => id),
        question.reasons.map(({ id }) => id),
        question.accepted,
      ]),
  ),
  alignment: lesson.examAlignment.map(({ certificationId, domainId, skillId, guideUrl, verifiedOn }) => [
    certificationId,
    domainId,
    skillId,
    guideUrl,
    verifiedOn,
  ]),
});
for (const id of lessonIds) {
  const base = `${path}/content/${id}`;
  const canonical = JSON.parse(await readFile(`${base}/ja.json`, 'utf8')) as ServiceLesson;
  assert.equal(canonical.id, id, base);
  const identity = idsFor(canonical);
  const examDomains: Record<string, string[]> = {};
  for (const { certificationId, domainId } of canonical.examAlignment) {
    examDomains[certificationId] ??= [];
    const domains = examDomains[certificationId];
    if (!domains.includes(domainId)) domains.push(domainId);
  }
  const studyMinutes =
    canonical.sections.length * studyEstimateMinutes.appliedSection +
    (canonical.practice.length + canonical.assessment.length) * studyEstimateMinutes.appliedQuestion;
  const lessonServices = [identity.serviceId, ...identity.relatedServiceIds];
  assert.equal(new Set(lessonServices).size, lessonServices.length, `${id}: duplicate AWS services`);
  for (const serviceId of lessonServices) assert(serviceIds.has(serviceId), `${id}: ${serviceId}`);
  for (const locale of locales) {
    const lesson = JSON.parse(await readFile(`${base}/${locale}.json`, 'utf8')) as ServiceLesson;
    assert.deepEqual(idsFor(lesson), identity, `${id}/${locale}`);
    assert(
      lesson.title.trim() && lesson.objective.trim() && lesson.skills.length && lesson.sections.length,
      `${id}/${locale}`,
    );
    const retention = lesson.retention ?? [];
    const questions = [...lesson.practice, ...lesson.assessment, ...lesson.reassessment, ...retention];
    assert.equal(
      new Set(questions.map(({ id }) => id)).size,
      questions.length,
      `${id}/${locale}: question IDs`,
    );
    assert.equal(
      new Set(questions.map(({ scenario }) => scenario.trim())).size,
      questions.length,
      `${id}/${locale}: each question must have a distinct scenario`,
    );
    const skills = lesson.skills.map(({ id: skill }) => skill);
    if (retention.length) {
      const selected = [...new Set(retention.map((question) => question.skillId))];
      assert(
        selected.every((skill) => skills.includes(skill)),
        `${id}/${locale}: unknown retention skill`,
      );
      const examples = Object.fromEntries(
        retention.map((question) => [question.id, question.accepted[0]]),
      );
      assert(
        assessServiceCompletion(selected, retention, examples).complete,
        `${id}/${locale}: invalid retention assessment`,
      );
    }
    for (const assessment of [lesson.assessment, lesson.reassessment]) {
      const examples = Object.fromEntries(
        assessment.map((question) => [question.id, question.accepted[0]]),
      );
      assert(
        assessServiceCompletion(skills, assessment, examples).complete,
        `${id}/${locale}: each assessment must cover every required skill`,
      );
    }
    Object.assign(catalog[locale], {
      [id]: {
        title: lesson.title,
        objective: lesson.objective,
        serviceId: lesson.serviceId,
        relatedServiceIds: lesson.relatedServiceIds,
        examDomains,
        studyMinutes,
      },
    });
  }
}
const catalogPath = `${path}/catalog.json`;
const formatted = Bun.spawnSync(
  [process.execPath, 'run', 'biome', 'format', '--stdin-file-path', catalogPath],
  { stdin: Buffer.from(JSON.stringify(catalog, null, 2)), stderr: 'inherit' },
);
assert.equal(formatted.exitCode, 0, catalogPath);
const serialized = formatted.stdout.toString();
if (process.argv.includes('--check')) assert.equal(await readFile(catalogPath, 'utf8'), serialized);
else await writeFile(catalogPath, serialized);
console.log(`Validated ${lessonIds.length} applied service lessons in ${locales.length} languages`);
