import { expect, test } from 'bun:test';
import legacyManifest from '../src/fundamentals/delivery/legacyRecordAssets.json';
import { validateTranslation } from './content-translation-validation';
import { type HistoricalDelivery, LOCALES, loadHistoricalDelivery } from './history-resume-prototype';
import { validateHistoricalVisibleTranslation } from './history-resume-translation-validation';

const unitId = 'fundamentals.cloud-concepts';
const version = 'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b';
test('checks every pinned legacy reference and records locale mismatches safely', () => {
  const manifest = legacyManifest as {
    sourceCommit: string;
    assets: { unit: { id: string }; contentVersion: string; contentHash: string }[];
  };
  expect(manifest.assets).toHaveLength(19);
  const counts = Object.fromEntries(LOCALES.map((locale) => [locale, { ok: 0, rejected: 0 }]));
  for (const asset of manifest.assets) {
    for (const locale of LOCALES) {
      try {
        const delivery = loadHistoricalDelivery(asset.unit.id, asset.contentVersion, locale);
        expect(delivery.contentHash).toBe(asset.contentHash);
        const count = counts[locale];
        if (!count) throw new Error('Missing locale counter.');
        count.ok += 1;
      } catch (error) {
        const count = counts[locale];
        if (!count) throw new Error('Missing locale counter.');
        count.rejected += 1;
        expect(String(error)).toContain('Historical');
      }
    }
  }
  expect(manifest.sourceCommit).toMatch(/^[a-f0-9]{40}$/);
  for (const locale of LOCALES) expect(counts[locale]).toEqual({ ok: 19, rejected: 0 });
});
test.each(LOCALES.slice(1))('validates every obtainable legacy final question in %s', (locale) => {
  let validated = 0;
  const extract = (delivery: HistoricalDelivery) =>
    delivery.finalQuestions.map(
      ({ id, revision, version, prompt, choices, correct, requiredChoices, selectionPolarity }) => ({
        id,
        revision,
        version,
        prompt,
        choices: choices.map(({ id: choiceId, text, explanation }) => ({
          id: choiceId,
          text,
          explanation,
        })),
        correct,
        requiredChoices,
        selectionPolarity,
      }),
    );
  for (const asset of legacyManifest.assets) {
    const source = loadHistoricalDelivery(asset.unit.id, asset.contentVersion, 'ja');
    const translated = loadHistoricalDelivery(asset.unit.id, asset.contentVersion, locale);
    validateHistoricalVisibleTranslation(source, translated, locale);
    const translatedQuestions = extract(translated);
    for (const [index, question] of extract(source).entries()) {
      validateTranslation(
        question as Parameters<typeof validateTranslation>[0],
        translatedQuestions[index] as Parameters<typeof validateTranslation>[1],
        locale as Parameters<typeof validateTranslation>[2],
        `${asset.unit.id}:${locale}:${index}`,
      );
      validated += 1;
    }
  }
  expect(validated).toBe(228);
});
test('rejects changed historical step text with the existing translation validator', () => {
  const source = loadHistoricalDelivery(unitId, version, 'ja');
  const translated = structuredClone(loadHistoricalDelivery(unitId, version, 'en'));
  const block = source.steps[0]?.blocks[0];
  const translatedBlock = translated.steps[0]?.blocks[0];
  if (!block || !translatedBlock) throw new Error('Missing historical step fixture.');
  translatedBlock.text = block.text;
  expect(() => validateHistoricalVisibleTranslation(source, translated, 'en')).toThrow();
});
