import { expect, spyOn, test } from 'bun:test';
import { readFile } from 'node:fs/promises';
import { createLessonAssets } from '../src/fundamentals/delivery/assets';
import { locales } from '../src/locales';

const unitId = 'fundamentals.networking-basics';
const currentVersion = '10fa992837b97de879c2348e398c29490b75ed293ea1bb55a8e8cd7fe9e89dcf';
const historicalVersion = 'c2b77b5ec15d0c0e72d5ef30358399901c74cc5f315d8a528d28bd67ed9f4769';

test('resolves the current revision before the retained c2b revision in every locale', async () => {
  const fetch = spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const path = String(input);
    if (!path.startsWith('/fundamentals/') && !path.startsWith('/translations/'))
      throw new Error(`Unexpected asset request: ${path}`);
    return new Response(await readFile(new URL(path.slice(1), new URL('../public/', import.meta.url))));
  });
  try {
    const assets = createLessonAssets();
    for (const locale of locales) {
      const current = await assets.unit(unitId, currentVersion, locale);
      expect(current.contentVersion, `${locale}/current`).toBe(currentVersion);
      const currentQuestion = current.finalQuestions.find(
        (question) => question.id === 'fund-network-101',
      );
      expect(currentQuestion?.revision, `${locale}/current/revision`).toBe(4);
      expect(currentQuestion?.source.url, `${locale}/current/source`).toBe(
        'https://www.rfc-editor.org/rfc/rfc9293.html',
      );
      expect(currentQuestion?.correct, `${locale}/current/correct`).toEqual(['B']);
      expect(
        currentQuestion?.choices.map(({ id }) => id),
        `${locale}/current/choices`,
      ).toEqual(['A', 'B', 'C']);
      const historical = await assets.unit(unitId, historicalVersion, locale);
      expect(historical.contentVersion, `${locale}/history`).toBe(historicalVersion);
      const historicalQuestion = historical.finalQuestions.find(
        (question) => question.id === 'fund-network-101',
      );
      expect(historicalQuestion?.revision, `${locale}/history/revision`).toBe(3);
      expect(historicalQuestion?.source.url, `${locale}/history/source`).toBe(
        'https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html',
      );
      expect(historicalQuestion?.correct, `${locale}/history/correct`).toEqual(['B']);
      expect(
        historicalQuestion?.choices.map(({ id }) => id),
        `${locale}/history/choices`,
      ).toEqual(['A', 'B', 'C']);
    }
  } finally {
    fetch.mockRestore();
  }
});
