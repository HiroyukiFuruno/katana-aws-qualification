import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import type { ServiceLesson } from '../src/applied/serviceLessons/types';
import { planCourses, planGuides } from '../src/learningPlan/planData';
import type { StudyUnit } from '../src/qualificationLearning/types';

const digest = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const read = async <T>(path: string): Promise<T> => JSON.parse(await readFile(path, 'utf8')) as T;

const lessons: Record<string, Record<string, string>> = {};
for (const { id } of planCourses) {
  const units: Record<string, string> = {};
  for (const unitId of new Set(planGuides[id].domains.flatMap(({ unitIds }) => unitIds))) {
    const unit = await read<StudyUnit>(`src/qualificationLearning/content/${id}/ja/${unitId}.json`);
    assert(unit.checkpoints.length > 0, `${id}/${unitId}: completion requires checkpoints`);
    units[unitId] = digest(
      unit.checkpoints.map(({ id, prompt, correct, choices }) => [
        id,
        prompt,
        correct,
        choices.map(({ id, text }) => [id, text]),
      ]),
    );
  }
  lessons[id] = units;
}

const aliases = await read<
  Record<string, Record<string, { current: string; previous: string[] }>> & {
    applied?: Record<string, { current: string; previous: string[] }>;
  }
>('src/learningPlan/completion-version-aliases.json');
const { applied: legacyApplied = {}, ...legacyLessons } = aliases;
for (const [certificationId, units] of Object.entries(legacyLessons)) {
  for (const [unitId, version] of Object.entries(units)) {
    const current = lessons[certificationId]?.[unitId];
    assert(current, `${certificationId}/${unitId}: unknown legacy lesson`);
    assert(version.current === current, `${certificationId}/${unitId}: current version mismatch`);
    assert(
      /^[a-f0-9]{64}$/.test(version.current) &&
        version.previous.every((previous) => /^[a-f0-9]{64}$/.test(previous)),
      `${certificationId}/${unitId}: invalid legacy completion version`,
    );
    assert(
      version.previous.every((previous) => previous !== current),
      `${certificationId}/${unitId}: legacy version is current`,
    );
  }
}

const applied: Record<string, { completionVersion: string; certificationIds: string[] }> = {};
const lessonsPath = 'src/applied/serviceLessons/content';
for (const lessonId of (await readdir(lessonsPath, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => name)
  .sort()) {
  const lesson = await read<ServiceLesson>(`${lessonsPath}/${lessonId}/ja.json`);
  const certificationIds = [
    ...new Set(lesson.examAlignment.map(({ certificationId }) => certificationId)),
  ];
  assert(
    certificationIds.every((id) => planGuides[id]),
    lessonId,
  );
  const completionVersion = digest({
    skills: lesson.skills.map(({ id }) => id),
    questions: [lesson.assessment, lesson.reassessment].map((set) =>
      set.map(({ id, skillId, scenario, actions, reasons, accepted }) => [
        id,
        skillId,
        scenario,
        actions,
        reasons,
        accepted,
      ]),
    ),
  });
  applied[lessonId] = { completionVersion, certificationIds };
}

const path = 'src/learningPlan/completion-sources.json';
const result = { lessons, legacyLessons, legacyApplied, applied };
if (process.argv.includes('--check')) assert.deepEqual(await read<unknown>(path), result);
else await writeFile(path, `${JSON.stringify(result, null, 2)}\n`);
console.log(
  `Checked plan completion sources for ${Object.keys(lessons).length} qualifications and ${Object.keys(applied).length} applied lessons.`,
);
