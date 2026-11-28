import { expect, test } from 'bun:test';
import { certifications } from '../src/certifications';
import { planExamWindow } from '../src/learningPlan/examWindow';
import { buildPlanContents, planCourses, planGuides } from '../src/learningPlan/planData';
import { planSchedule } from '../src/learningPlan/planSchedule';
import { locales } from '../src/locales';
import type { StudyUnit } from '../src/qualificationLearning/types';
import { routeAt } from '../src/routes';

const labels = { review: '復習', mock: '模試' };
async function loadUnits(id: string) {
  const map = new Map<string, StudyUnit>();
  const unitIds = new Set(planGuides[id].domains.flatMap(({ unitIds }) => unitIds));
  for (const unit of unitIds) {
    const source = await Bun.file(`src/qualificationLearning/content/${id}/ja/${unit}.json`).json();
    map.set(unit, source);
  }
  return map;
}

test('every published qualification has a Japanese source and a complete set of official weights', () => {
  expect(planCourses.map(({ id }) => id)).toEqual(certifications.map(({ id }) => id));
  expect(Object.keys(planGuides).sort()).toEqual(certifications.map(({ id }) => id).sort());
  for (const [id, guide] of Object.entries(planGuides)) {
    expect(guide.guideUrl).toMatch(/^https:\/\/docs\.aws\.amazon\.com\/ja_jp\//u);
    expect(guide.verifiedOn).toMatch(/^\d{4}-\d\d-\d\d$/u);
    expect(guide.kaqEstimateCheckedOn).toMatch(/^\d{4}-\d\d-\d\d$/u);
    expect(guide.domains.reduce((sum, { weight }) => sum + weight, 0)).toBe(100);
    expect(new Set(guide.domains.map(({ id }) => id)).size).toBe(guide.domains.length);
    if (id !== 'ans-c01') {
      expect(guide.status).not.toBe('official-date-conflict');
    }
  }
});

for (const { id } of planCourses) {
  test(`planned ${id} activities link to existing entries in ten languages`, async () => {
    const units = await loadUnits(id);
    for (const locale of locales) {
      const content = buildPlanContents(id, locale, units, labels);
      expect(content.activities.some(({ kind }) => kind === 'lesson')).toBe(true);
      expect(content.activities.at(-2)?.kind).toBe('review');
      expect(content.activities.at(-1)?.kind).toBe('mock');
      expect(new Set(content.activities.map(({ id }) => id)).size).toBe(content.activities.length);
      for (const { href, title, minutes } of content.activities) {
        expect(routeAt(new URL(href, 'https://example.test').pathname)?.locale).toBe(locale);
        expect(title).toBeTruthy();
        expect(minutes).toBeGreaterThan(0);
      }
      expect(planSchedule(content.activities, { startOn: '2026-12-01' }).status).toBe('scheduled');
    }
  });
}

test('unavailable units and unverified applied cross-references are reported independently', async () => {
  const units = await loadUnits('aif-c01');
  units.delete('foundation-models');
  const preview = buildPlanContents('aif-c01', 'ja', units, labels);
  expect(preview.domains.find(({ id }) => id === '3')?.coverage).toBe(false);
  expect(preview.hasAppliedLessons).toBe(false);
  const soa = buildPlanContents('soa-c03', 'ja', await loadUnits('soa-c03'), labels);
  expect(soa.hasAppliedLessons).toBe(true);
  expect(
    soa.activities.some(({ kind, id }) => kind === 'applied' && id === 'ecs-task-revision-diagnosis'),
  ).toBe(true);
});

test('conflicting last exam dates limit eligibility separately from study-plan completion', () => {
  const guide = planGuides['ans-c01'];
  expect(planExamWindow(guide, '2026-08-25')).toBe('within-published-dates');
  expect(planExamWindow(guide, '2026-08-26')).toBe('outside-one-published-date');
  expect(planExamWindow(guide, '2026-12-31')).toBe('outside-one-published-date');
  expect(planExamWindow(guide, '2027-01-01')).toBe('after-all-dates');
  expect(planExamWindow(planGuides['aif-c01'], '2027-01-01')).toBe('within-published-dates');
});
