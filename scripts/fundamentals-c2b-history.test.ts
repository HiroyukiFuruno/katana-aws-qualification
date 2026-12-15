import { expect, test } from 'bun:test';
import { readFile } from 'node:fs/promises';
import { legacyFullLesson } from '../src/fundamentals/delivery/legacyFullAsset';
import { legacyLessonRecord } from '../src/fundamentals/delivery/legacyRecordAsset';
import { locales } from '../src/locales';

const unitId = 'fundamentals.networking-basics';
const contentVersion = 'c2b77b5ec15d0c0e72d5ef30358399901c74cc5f315d8a528d28bd67ed9f4769';

test('resolves the networking-basics c2b history in every locale', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) =>
    new Response(
      await readFile(new URL(String(input).slice(1), new URL('../public/', import.meta.url))),
      { headers: { 'Content-Type': 'application/json' } },
    );
  try {
    const fetcher = async (input: RequestInfo | URL, init?: RequestInit) =>
      globalThis.fetch(input, init);
    const reference = await legacyFullLesson(unitId, contentVersion, 'ja', fetcher);
    if (!reference) throw new Error('Missing networking-basics c2b Japanese asset.');
    const record = await legacyLessonRecord(unitId, contentVersion);
    expect(record?.unit).toEqual({ id: unitId, title: reference.unit.title });
    expect(record?.contentVersion).toBe(contentVersion);
    expect(record?.contentHash).toBe(reference.contentHash);
    expect(record?.finalQuestions).toHaveLength(reference.finalQuestions.length);
    const expectedQuestions = reference.checkpoints.concat(reference.finalQuestions);
    expect(expectedQuestions).toHaveLength(16);

    for (const locale of locales) {
      const localized = await legacyFullLesson(unitId, contentVersion, locale, fetcher);
      if (!localized) throw new Error(`Missing networking-basics c2b ${locale} asset.`);
      expect(localized.contentVersion, locale).toBe(contentVersion);
      expect(localized.contentHash, locale).toBe(reference.contentHash);
      expect(localized.checkpoints.length, locale).toBe(reference.checkpoints.length);
      expect(localized.finalQuestions.length, locale).toBe(reference.finalQuestions.length);

      for (const [index, expected] of expectedQuestions.entries()) {
        const localizedQuestion = localized.checkpoints.concat(localized.finalQuestions)[index];
        expect(localizedQuestion?.id, `${locale}/${expected.id}`).toBe(expected.id);
        expect(localizedQuestion?.revision, `${locale}/${expected.id}`).toBe(expected.revision);
        expect(localizedQuestion?.correct, `${locale}/${expected.id}`).toEqual(expected.correct);
        expect(localizedQuestion?.prompt, `${locale}/${expected.id}`).toBeTruthy();
        expect(localizedQuestion?.choices, `${locale}/${expected.id}`).toHaveLength(
          expected.choices.length,
        );
        if (expected.id === 'fund-network-101') {
          expect(localizedQuestion?.revision, `${locale}/fund-network-101`).toBe(3);
          expect(localizedQuestion?.correct, `${locale}/fund-network-101`).toEqual(['B']);
          expect(localizedQuestion?.source.url, `${locale}/fund-network-101`).toBe(
            'https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html',
          );
        }
      }
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});
