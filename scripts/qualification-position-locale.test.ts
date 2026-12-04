import { expect, test } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { reachedProgress } from '../src/qualificationLearning/qualificationConflictResolution';
import {
  canonicalPosition,
  paragraphManifestFor,
  positionKey,
  stepIdForReached,
} from '../src/qualificationLearning/qualificationPosition';
import { qualificationSlides } from '../src/qualificationLearning/slideSteps';
import type { StudyUnit } from '../src/qualificationLearning/types';

const root = path.join(process.cwd(), 'src/qualificationLearning/content');
const locales = ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;

test('reopens a Japanese paragraph on the containing slide in every locale', () => {
  const courseId = 'clf-c02';
  const unitId = 'cloud-concepts';
  const canonical = JSON.parse(
    fs.readFileSync(path.join(root, courseId, 'ja', `${unitId}.json`), 'utf8'),
  ) as StudyUnit;
  const manifest = paragraphManifestFor(courseId, unitId);
  const reachedPosition = canonicalPosition(canonical, 'value-and-elasticity/3', manifest);
  if (!reachedPosition) throw new Error('missing canonical paragraph position');
  const reached = [positionKey(reachedPosition)];
  for (const locale of locales) {
    const localized = JSON.parse(
      fs.readFileSync(path.join(root, courseId, locale, `${unitId}.json`), 'utf8'),
    ) as StudyUnit;
    const slides = qualificationSlides(localized, locale);
    const expected = slides.find(
      (slide) =>
        slide.kind === 'reading' &&
        slide.section.id === 'value-and-elasticity' &&
        slide.paragraphs.includes(localized.sections[0].paragraphs[2]),
    )?.id;
    expect(expected).toBeDefined();
    expect(
      stepIdForReached(
        canonical,
        slides.map((slide) => slide.id),
        reached,
        manifest,
      ),
    ).toBe(expected);
    expect(
      reachedProgress(
        { stepId: 'value-and-elasticity/3', responses: {} },
        reached,
        canonical,
        slides.map((slide) => slide.id),
        manifest,
      ).unresolvedReached,
    ).toBeUndefined();
  }
});

test('recognizes legacy ordinal paragraph keys without warning', () => {
  const courseId = 'clf-c02';
  const unitId = 'cloud-concepts';
  const canonical = JSON.parse(
    fs.readFileSync(path.join(root, courseId, 'ja', `${unitId}.json`), 'utf8'),
  ) as StudyUnit;
  const manifest = paragraphManifestFor(courseId, unitId);
  const slides = qualificationSlides(canonical, 'ja');
  const reached = ['paragraph:value-and-elasticity:legacy-3'];
  expect(
    reachedProgress(
      { stepId: 'value-and-elasticity/3', responses: {} },
      reached,
      canonical,
      slides.map((slide) => slide.id),
      manifest,
    ).unresolvedReached,
  ).toBeUndefined();
  expect(
    stepIdForReached(
      canonical,
      slides.map((slide) => slide.id),
      reached,
      manifest,
    ),
  ).toBe('value-and-elasticity/3');
});
