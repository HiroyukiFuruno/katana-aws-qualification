import assert from 'node:assert/strict';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { assessServiceCompletion } from '../src/applied/serviceLessons/assessment.ts';
import type { ServiceLesson } from '../src/applied/serviceLessons/types.ts';
import { locales } from '../src/locales.ts';

const path = 'src/applied/serviceLessons';
const lessonIds = (await readdir(`${path}/content`, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => name)
  .sort();
assert(lessonIds.length, 'No authored service lessons');
const catalog = Object.fromEntries(locales.map((locale) => [locale, {}]));
const idsFor = (lesson: ServiceLesson) => ({
  id: lesson.id,
  serviceId: lesson.serviceId,
  steps: lesson.sections.map(({ id, sources }) => [
    id,
    sources.map(({ url, language }) => [url, language]),
  ]),
  prerequisites: lesson.prerequisites.map(({ slug }) => slug),
  cases: lesson.relatedCases.map(({ id }) => id),
  glossaryTerms: lesson.glossaryTerms,
  skills: lesson.skills.map(({ id }) => id),
  questions: [lesson.practice, lesson.assessment, lesson.reassessment].map((questions) =>
    questions.map((question) => [
      question.id,
      question.skillId,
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
  for (const locale of locales) {
    const lesson = JSON.parse(await readFile(`${base}/${locale}.json`, 'utf8')) as ServiceLesson;
    assert.deepEqual(idsFor(lesson), identity, `${id}/${locale}`);
    assert(
      lesson.title.trim() && lesson.objective.trim() && lesson.skills.length && lesson.sections.length,
      `${id}/${locale}`,
    );
    const questions = [...lesson.practice, ...lesson.assessment, ...lesson.reassessment];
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
      [id]: { title: lesson.title, objective: lesson.objective, serviceId: lesson.serviceId },
    });
  }
}
const serialized = `${JSON.stringify(catalog, null, 2)}\n`;
if (process.argv.includes('--check'))
  assert.equal(await readFile(`${path}/catalog.json`, 'utf8'), serialized);
else await writeFile(`${path}/catalog.json`, serialized);
console.log(`Validated ${lessonIds.length} applied service lessons in ${locales.length} languages`);
