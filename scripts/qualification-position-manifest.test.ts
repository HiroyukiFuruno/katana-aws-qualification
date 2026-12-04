import { expect, test } from 'bun:test';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  applyParagraphManifest,
  canonicalPosition,
  createParagraphManifest,
  paragraphManifestFor,
  readParagraphManifest,
  serializeParagraphManifest,
} from '../src/qualificationLearning/qualificationPosition';
import type { StudyUnit } from '../src/qualificationLearning/types';

const root = path.join(process.cwd(), 'src/qualificationLearning/content');
const digest = (value: unknown) =>
  crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
test('manifest is persistent JSON and missing or invalid manifests fail closed', () => {
  const unit = JSON.parse(
    fs.readFileSync(path.join(root, 'saa-c03/ja/secure-architecture.json'), 'utf8'),
  ) as StudyUnit;
  const manifest = createParagraphManifest(unit);
  expect(readParagraphManifest(serializeParagraphManifest(manifest))).toEqual(manifest);
  expect(() => readParagraphManifest('{}')).toThrow('manifest');
  expect(() => canonicalPosition(unit, 'least-privilege', undefined as never)).toThrow('manifest');
});
test('manifest keeps IDs across insertion, deletion, and reorder in multiple sections', () => {
  const unit = JSON.parse(
    fs.readFileSync(path.join(root, 'saa-c03/ja/secure-architecture.json'), 'utf8'),
  ) as StudyUnit;
  const manifest = createParagraphManifest(unit);
  const inserted = structuredClone(unit);
  inserted.sections[0].paragraphs.splice(1, 0, 'inserted');
  inserted.sections[1].paragraphs.reverse();
  const next = applyParagraphManifest(inserted, manifest, {
    [unit.sections[0].id]: [
      manifest.sections[0].paragraphs[0].id,
      undefined,
      manifest.sections[0].paragraphs[1].id,
    ],
    [unit.sections[1].id]: [
      manifest.sections[1].paragraphs[1].id,
      manifest.sections[1].paragraphs[0].id,
    ],
  });
  expect(next.sections[0].paragraphs.slice(0, 3).map(({ id }) => id)).toEqual(['p1', 'p3', 'p2']);
  expect(next.sections[1].paragraphs.slice(0, 2).map(({ id }) => id)).toEqual(['p2', 'p1']);
  const deleted = applyParagraphManifest(inserted, next, {
    [inserted.sections[0].id]: [next.sections[0].paragraphs[0].id, next.sections[0].paragraphs[2].id],
    [inserted.sections[1].id]: [next.sections[1].paragraphs[0].id, next.sections[1].paragraphs[1].id],
  });
  expect(deleted.sections[0].paragraphs.find(({ id }) => id === 'p3')?.status).toBe('deleted');
  expect(deleted.sections[1].paragraphs.every(({ status }) => status === 'active')).toBe(true);
});
test('sidecar checksums match every Japanese paragraph in all 65 units', () => {
  const units = fs.readdirSync(root).flatMap((courseId) => {
    const directory = path.join(root, courseId, 'ja');
    return fs.existsSync(directory)
      ? fs
          .readdirSync(directory)
          .filter((file) => file.endsWith('.json'))
          .map((file) => [courseId, file.slice(0, -5)] as const)
      : [];
  });
  expect(units).toHaveLength(65);
  for (const [courseId, unitId] of units) {
    const unit = JSON.parse(
      fs.readFileSync(path.join(root, courseId, 'ja', `${unitId}.json`), 'utf8'),
    ) as StudyUnit;
    const manifest = paragraphManifestFor(courseId, unitId) as typeof paragraphManifestFor extends (
      ...args: never[]
    ) => infer R
      ? R & { sections: Array<{ paragraphs: Array<{ checksum: string }> }> }
      : never;
    unit.sections.forEach((section, sectionIndex) => {
      expect(manifest.sections[sectionIndex].sectionId).toBe(section.id);
      section.paragraphs.forEach((paragraph, paragraphIndex) => {
        expect(manifest.sections[sectionIndex].paragraphs[paragraphIndex].checksum).toBe(
          digest(paragraph),
        );
      });
    });
  }
});
