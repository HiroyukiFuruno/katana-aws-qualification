import { expect, test } from 'bun:test';
import { makeAttempt } from '../src/attempts';
import { dashboardGuestAttempts } from '../src/dashboard/guestAttempts';
import { parseCheckpointQuestions } from '../src/fundamentals/checkpointQuestions';
import { legacyQuestionLocation } from '../src/fundamentals/delivery/legacyRecordAsset';
import { legacyFullLesson } from '../src/fundamentals/delivery/legacyFullAsset';
import legacy from '../src/fundamentals/delivery/legacyRecordAssets.json';
import { locales } from '../src/locales';
import {
  createLocalizedQuestionResolver,
  createQuestionResolver,
} from '../src/progress/questionCatalog';
import { parseQuestions, type Question, questionKey } from '../src/questions';

const retainedPaths = [
  'fundamentals/archive/2026-11-27-questions.json',
  'fundamentals/archive/2026-11-20-questions.json',
];
const read = async (path: string) => Bun.file(`public/${path}`).json();
async function historyQuestions(prefix = '') {
  return (
    await Promise.all(retainedPaths.map(async (path) => parseQuestions(await read(prefix + path))))
  ).flat();
}
const fetchAsset = (path: RequestInfo | URL) =>
  Promise.resolve(
    new Response(Bun.file(`public${String(path)}`), { headers: { 'Content-Type': 'application/json' } }),
  );

test('all 200 retained questions still count for guests and resolve for localized review', async () => {
  const historical = await historyQuestions();
  const resolve = createQuestionResolver(fetchAsset);
  expect(historical).toHaveLength(200);
  const attempts = historical.map((question) => {
    const distractor = question.choices.find(({ id }) => !question.correct.includes(id));
    if (!distractor) throw new Error(`Missing distractor in ${question.id}`);
    const selected = [distractor.id, ...question.correct.slice(1)];
    return makeAttempt([], question, selected, 'study', 1000, '2026-11-27T19:00:00Z');
  });
  const result = await dashboardGuestAttempts(attempts, resolve);
  expect(result.excludedRecords).toBe(0);
  expect(result.events).toHaveLength(200);
  expect(result.events.every(({ isCorrect }) => !isCorrect)).toBe(true);

  for (const locale of locales) {
    const localized = createLocalizedQuestionResolver(locale, fetchAsset);
    const expected = locale === 'ja' ? historical : await historyQuestions(`translations/${locale}/`);
    expect(expected.map(questionKey)).toEqual(historical.map(questionKey));
    for (const [index, question] of expected.entries()) {
      const result = await localized(question.id, question.revision);
      expect(result?.certificationId).toBe('fundamentals');
      expect(result?.question.prompt).toBe(question.prompt);
      expect(result?.question.choices).toEqual(question.choices);
      expect(result?.question.correct).toEqual(historical[index].correct);
    }
  }
});
test('new fundamentals answers use separate revisions from the archived grading key', async () => {
  const historical = await historyQuestions();
  const content = (await read('fundamentals/content.json')) as { units: { questions: Question[] }[] };
  const current = content.units.flatMap(({ questions }) => questions);
  const checkpoints = parseCheckpointQuestions(await read('fundamentals/checkpoints.json'));
  const old = new Set(historical.map(questionKey));
  expect([...current, ...checkpoints].filter((question) => old.has(questionKey(question)))).toEqual([]);

  const before = historical.find(({ id }) => id === 'fund-data-107');
  const after = current.find(({ id }) => id === 'fund-data-107');
  if (!before || !after) throw new Error('Missing regression question');
  expect(before.revision).toBe(2);
  expect(after.revision).toBeGreaterThan(before.revision);
  const resolve = createQuestionResolver(fetchAsset);
  expect((await resolve(before.id, before.revision))?.question.correct).toEqual(['A']);
  expect((await resolve(after.id, after.revision))?.question.correct).toEqual(['A', 'B']);
});
test('all 19 prior grading catalogs can resolve their saved question identities', async () => {
  const resolve = createQuestionResolver(fetchAsset);
  expect(legacy.assets).toHaveLength(19);
  for (const asset of legacy.assets) {
    for (const question of [...asset.checkpoints, ...asset.finalQuestions]) {
      const resolved = await resolve(question.id, question.revision);
      expect(resolved?.question.version).toBe(question.version);
      expect(resolved?.question.correct).toEqual(question.correct);
    }
  }
});
test('revision 2 compatibility questions resolve from the retained catalog', async () => {
  const resolve = createQuestionResolver(fetchAsset);
  for (const questionId of ['fund-cloud-106', 'fund-cloud-109', 'fund-cloud-110', 'fund-cloud-112']) {
    expect(legacyQuestionLocation(questionId, 2), questionId).toEqual({
      contentVersion: 'ba3c90a7f0f349f923c74577dae13686a8bbc0a921608244fed0240b5350ab85',
      unitId: 'fundamentals.cloud-concepts',
    });
    expect((await resolve(questionId, 2))?.question.revision, questionId).toBe(2);
  }
  const question = (await resolve('fund-cloud-106', 2))?.question;
  if (!question) throw new Error('Missing retained compatibility question.');
  const result = await dashboardGuestAttempts(
    [makeAttempt([], question, ['A', 'B'], 'study', 1000, '2026-12-07T00:00:00Z')],
    resolve,
  );
  expect(result.excludedRecords).toBe(0);
  expect(result.events).toHaveLength(1);
});
test('revision 2 resolves from the retained full delivery when compatibility records duplicate it', async () => {
  const questionId = 'fund-cloud-103';
  expect(legacyQuestionLocation(questionId, 2)).toEqual({
    contentVersion: 'ba3c90a7f0f349f923c74577dae13686a8bbc0a921608244fed0240b5350ab85',
    unitId: 'fundamentals.cloud-concepts',
  });
  for (const locale of locales) {
    const resolved = await createLocalizedQuestionResolver(locale, fetchAsset)(questionId, 2);
    expect(resolved?.question.id).toBe(questionId);
    expect(resolved?.question.revision).toBe(2);
    expect(resolved?.question.prompt).toBeTruthy();
  }
  const missing = await createQuestionResolver(fetchAsset)(questionId, 99);
  expect(missing).toBeUndefined();
});

test('retained full delivery rejects a payload for another unit', async () => {
  const index = await read('fundamentals/delivery/legacy-full-index.json');
  const reference = index.assets.find(
    (item: { contentVersion: string; locale: string; unitId: string }) =>
      item.contentVersion === '42c78f76617e83c5c87504d02e196e5e4b59a0fa88d7cc22609d3015e15ce817' &&
      item.locale === 'ja',
  );
  if (!reference) throw new Error('Missing cloud historical asset reference.');
  const asset = await read(`fundamentals/delivery/legacy-full/${reference.path}`);
  asset.unit.id = 'fundamentals.identity-access';
  const bytes = new TextEncoder().encode(JSON.stringify(asset));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  reference.bodyHash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
  const fetcher = async (input: RequestInfo | URL) => {
    const path = String(input);
    if (path.endsWith('/legacy-full-index.json')) return new Response(JSON.stringify(index));
    return new Response(JSON.stringify(asset));
  };
  await expect(
    legacyFullLesson('fundamentals.cloud-concepts', reference.contentVersion, 'ja', fetcher),
  ).rejects.toThrow('Historical full delivery identity is invalid.');
});
