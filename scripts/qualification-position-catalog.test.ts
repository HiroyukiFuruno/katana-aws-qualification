import { expect, test } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import type { Locale } from '../src/locales';
import {
  buildQualificationCatalog,
  resolveCatalog,
} from '../src/qualificationLearning/qualificationCatalog';
import {
  canonicalPosition,
  createParagraphManifest,
  paragraphManifestFor,
  positionKey,
  positionOrder,
  slideForPosition,
} from '../src/qualificationLearning/qualificationPosition';
import type { StudyUnit } from '../src/qualificationLearning/types';

const root = path.join(process.cwd(), 'src/qualificationLearning/content');
const locales: Locale[] = ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'];
const units = fs.readdirSync(root).flatMap((courseId) => {
  const directory = path.join(root, courseId, 'ja');
  return fs.existsSync(directory)
    ? fs
        .readdirSync(directory)
        .filter((file) => file.endsWith('.json'))
        .map((file) => [courseId, file.slice(0, -5)] as const)
    : [];
});
test('all 65 canonical units have matching IDs and paragraph counts in every locale', async () => {
  expect(units).toHaveLength(65);
  for (const [courseId, unitId] of units) {
    const canonical = JSON.parse(
      fs.readFileSync(path.join(root, courseId, 'ja', `${unitId}.json`), 'utf8'),
    ) as StudyUnit;
    const manifest = paragraphManifestFor(courseId, unitId);
    const base = await buildQualificationCatalog(courseId, unitId, canonical, 'ja', manifest, canonical);
    expect(base.positions.length).toBeGreaterThan(0);
    for (const locale of locales) {
      const localized = JSON.parse(
        fs.readFileSync(path.join(root, courseId, locale, `${unitId}.json`), 'utf8'),
      ) as StudyUnit;
      const catalog = await buildQualificationCatalog(
        courseId,
        unitId,
        localized,
        locale,
        manifest,
        canonical,
      );
      expect(catalog.positions.map(({ key }) => key)).toEqual(base.positions.map(({ key }) => key));
      expect(catalog.fingerprint).toBe(base.fingerprint);
    }
  }
});
test('canonical positions map to locale slides despite different paragraph splits', () => {
  const unit = JSON.parse(
    fs.readFileSync(path.join(root, 'saa-c03/ja/secure-architecture.json'), 'utf8'),
  ) as StudyUnit;
  const position = canonicalPosition(
    unit,
    'secure-vpc-path/3',
    paragraphManifestFor('saa-c03', unit.id),
  );
  expect(position && positionKey(position)).toBe('paragraph:secure-vpc-path:p3');
  expect(position && slideForPosition(unit, 'ja', position)).toBe('secure-vpc-path');
  expect(position && positionOrder(unit, position)).toBe(6);
  const english = JSON.parse(
    fs.readFileSync(path.join(root, 'saa-c03/en/secure-architecture.json'), 'utf8'),
  ) as StudyUnit;
  expect(position && slideForPosition(english, 'en', position)).toBe('secure-vpc-path');
  expect(
    canonicalPosition(unit, 'unknown/99', paragraphManifestFor('saa-c03', unit.id)),
  ).toBeUndefined();
  expect(
    slideForPosition(unit, 'en', { kind: 'paragraph', sectionId: 'unknown', paragraph: 1 }),
  ).toBeUndefined();
});
test('catalog fingerprints detect text, insertion, deletion, and reorder changes', async () => {
  const unit = JSON.parse(
    fs.readFileSync(path.join(root, 'saa-c03/ja/secure-architecture.json'), 'utf8'),
  ) as StudyUnit;
  const manifest = createParagraphManifest(unit);
  const base = await buildQualificationCatalog('saa-c03', unit.id, unit, 'ja', manifest, unit);
  expect(resolveCatalog(base, 'unknown')).toBeUndefined();
  const changed = structuredClone(unit);
  changed.sections[0].paragraphs[0] += ' changed';
  expect(
    (
      await buildQualificationCatalog(
        'saa-c03',
        unit.id,
        changed,
        'ja',
        createParagraphManifest(changed),
        changed,
      )
    ).fingerprint,
  ).toBe(base.fingerprint);
  const inserted = structuredClone(unit);
  inserted.sections[0].paragraphs.splice(1, 0, 'inserted');
  expect(
    (
      await buildQualificationCatalog(
        'saa-c03',
        unit.id,
        inserted,
        'ja',
        createParagraphManifest(inserted),
        inserted,
      )
    ).fingerprint,
  ).not.toBe(base.fingerprint);
  const deleted = structuredClone(unit);
  deleted.sections[0].paragraphs.splice(0, 1);
  expect(
    (
      await buildQualificationCatalog(
        'saa-c03',
        unit.id,
        deleted,
        'ja',
        createParagraphManifest(deleted),
        deleted,
      )
    ).fingerprint,
  ).not.toBe(base.fingerprint);
  const reordered = structuredClone(unit);
  reordered.sections.reverse();
  expect(
    (
      await buildQualificationCatalog(
        'saa-c03',
        unit.id,
        reordered,
        'ja',
        createParagraphManifest(reordered),
        reordered,
      )
    ).fingerprint,
  ).not.toBe(base.fingerprint);
});
