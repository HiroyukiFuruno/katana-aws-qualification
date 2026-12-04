import { expect, spyOn, test } from 'bun:test';
import { readFile } from 'node:fs/promises';
import { createLessonAssets } from '../src/fundamentals/delivery/assets';
import { loadLegacyFinalQuestions } from '../src/fundamentals/delivery/legacyFinalAsset';
import legacy from '../src/fundamentals/delivery/legacyRecordAssets.json';

const LOCALES = ['ja', 'de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;

const asset = legacy.assets[0];
if (!asset) throw new Error('Missing historical asset fixture.');

function installPublicFetcher() {
  return spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const path = String(input);
    if (!path.startsWith('/fundamentals/') && !path.startsWith('/translations/'))
      throw new Error(`Unexpected static asset request: ${path}`);
    return new Response(
      await readFile(new URL(path.slice(1), new URL('../public/', import.meta.url)), 'utf8'),
    );
  });
}

test.serial('serves all historical final questions from build-time static delivery', async () => {
  const fetch = installPublicFetcher();
  try {
    for (const reference of legacy.assets) {
      for (const locale of LOCALES) {
        const assessment = await loadLegacyFinalQuestions(
          reference.unit.id,
          reference.contentVersion,
          locale,
        );
        expect(assessment.finalQuestions).toHaveLength(12);
        expect(assessment.checkpoints.length).toBeGreaterThan(0);
        expect(
          assessment.finalQuestions.every((question) => question.prompt && question.choices.length > 1),
        ).toBe(true);
      }
    }
  } finally {
    fetch.mockRestore();
  }
});

test.serial('the existing asset path opens a historical final without runtime git access', async () => {
  const fetch = installPublicFetcher();
  try {
    const assets = createLessonAssets();
    const unit = await assets.unit(asset.unit.id, asset.contentVersion, 'en');
    expect(unit.contentVersion).toBe(asset.contentVersion);
    expect(unit.contentHash).toBe(asset.contentHash);
    expect(unit.finalQuestions.map((question) => question.id)).toEqual(
      asset.finalQuestions.map((question) => question.id),
    );
    expect(unit.finalQuestions[0]?.prompt).toBeTruthy();
  } finally {
    fetch.mockRestore();
  }
});

test.serial(
  'opens a retained historical asset when the current index no longer lists the unit',
  async () => {
    const original = globalThis.fetch;
    globalThis.fetch = async (input) => {
      const path = String(input);
      const raw = await readFile(new URL(path.slice(1), new URL('../public/', import.meta.url)), 'utf8');
      if (path.endsWith('/fundamentals/delivery/index.json')) {
        const index = JSON.parse(raw) as { units: Record<string, unknown>[] };
        const removed = index.units.find(({ unitId }) => unitId === asset.unit.id);
        const units = index.units
          .filter(({ unitId }) => unitId !== asset.unit.id)
          .map((unit) => ({
            ...unit,
            prerequisiteIds: (unit.prerequisiteIds as string[]).filter((id) => id !== asset.unit.id),
            next: unit.next === asset.unit.id ? undefined : unit.next,
          }));
        const replacement = {
          ...units[0],
          unitId: 'fundamentals.synthetic-retained-placeholder',
          slug: 'synthetic-retained-placeholder',
          order: removed?.order,
          prerequisiteIds: [],
          next: undefined,
        };
        units.push(replacement);
        return new Response(
          JSON.stringify({
            ...index,
            units,
          }),
        );
      }
      return new Response(raw);
    };
    try {
      const assets = createLessonAssets();
      const unit = await assets.unit(asset.unit.id, asset.contentVersion, 'ja');
      expect(unit.unit.id).toBe(asset.unit.id);
      expect(unit.contentVersion).toBe(asset.contentVersion);
      expect(unit.finalQuestions[0]?.id).toBe(asset.finalQuestions[0]?.id);
    } finally {
      globalThis.fetch = original;
    }
  },
);

test.serial('rejects a modified historical full asset before parsing', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const path = String(input);
    const bytes = await readFile(new URL(path.slice(1), new URL('../public/', import.meta.url)));
    if (path.includes('/legacy-full/') && path.endsWith('.ja.json')) {
      const changed = new Uint8Array(bytes);
      changed[changed.length - 2] = changed[changed.length - 2] === 0x7d ? 0x20 : 0x7d;
      return new Response(changed);
    }
    return new Response(bytes);
  };
  try {
    const assets = createLessonAssets();
    await expect(assets.unit(asset.unit.id, asset.contentVersion, 'ja')).rejects.toThrow(
      'Historical full delivery hash mismatch',
    );
  } finally {
    globalThis.fetch = original;
  }
});
