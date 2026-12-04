import { expect, test } from 'bun:test';
import { loadHistoricalDelivery, restoreHistoricalFinal } from './history-resume-prototype';
import { validateTranslation } from './history-resume-validation';

const unitId = 'fundamentals.cloud-concepts';
const version = 'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b';

const ref = (question: { id: string; revision: number; version: string }) => ({
  questionRef: { questionId: question.id, revision: question.revision, sourceVersion: question.version },
  selectedAt: '2026-11-20T00:00:00.000Z',
  durationMs: 1000,
});
const alteredFirstFinal = (
  delivery: ReturnType<typeof loadHistoricalDelivery>,
  change: { requiredChoices?: number; selectionPolarity?: 'correct' | 'incorrect' },
) => ({
  ...delivery,
  finalQuestions: [{ ...delivery.finalQuestions[0], ...change }, ...delivery.finalQuestions.slice(1)],
});
const restoreFirstFinal = (delivery: ReturnType<typeof loadHistoricalDelivery>, selected: string[]) => {
  const question = delivery.finalQuestions[0];
  if (!question) throw new Error('Missing historical final question.');
  return restoreHistoricalFinal(delivery, {
    unitId,
    contentVersion: version,
    catalogHash: delivery.catalogHash,
    position: 1,
    state: 'draft',
    responses: { '0': { ...ref(question), selected } },
  });
};

test('keeps empty and partial drafts without changing grading semantics', () => {
  const delivery = loadHistoricalDelivery(unitId, version, 'ja');
  const question = delivery.finalQuestions.find(({ requiredChoices }) => requiredChoices > 1);
  if (!question) throw new Error('Missing multi-selection historical final question.');
  const questionPosition = delivery.finalQuestions.indexOf(question);
  const emptyPosition = questionPosition === 0 ? 1 : 0;
  const emptyQuestion = delivery.finalQuestions[emptyPosition];
  if (!emptyQuestion) throw new Error('Missing empty-selection historical final question.');
  const restored = restoreHistoricalFinal(delivery, {
    unitId,
    contentVersion: version,
    catalogHash: delivery.catalogHash,
    position: 1,
    state: 'draft',
    responses: {
      [String(questionPosition)]: { ...ref(question), selected: question.correct.slice(0, 1) },
      [String(emptyPosition)]: { ...ref(emptyQuestion), selected: [], durationMs: 0 },
    },
  });
  expect(restored.responses.find(({ position }) => position === questionPosition)?.correct).toBe(false);
  expect(restored.responses.find(({ position }) => position === emptyPosition)?.selected).toEqual([]);
});

test('uses correct IDs even when source polarity is incorrect', () => {
  const delivery = loadHistoricalDelivery(unitId, version, 'ja');
  const question = delivery.finalQuestions[0];
  if (!question) throw new Error('Missing historical final question.');
  const altered = alteredFirstFinal(delivery, { selectionPolarity: 'incorrect' });
  const restored = restoreFirstFinal(altered, question.correct);
  expect(restored.responses[0]?.correct).toBe(true);
});

test('does not grade an abnormal required-choice catalog as correct', () => {
  const delivery = loadHistoricalDelivery(unitId, version, 'ja');
  const question = delivery.finalQuestions[0];
  if (!question) throw new Error('Missing historical final question.');
  const altered = alteredFirstFinal(delivery, { requiredChoices: question.requiredChoices + 1 });
  const restored = restoreFirstFinal(altered, question.correct);
  expect(restored.responses[0]?.correct).toBe(false);
});

test('rejects changed identity, invalid position, and catalog identity', () => {
  const delivery = loadHistoricalDelivery(unitId, version, 'ja');
  const question = delivery.finalQuestions[0];
  if (!question) throw new Error('Missing historical final question.');
  const response = {
    ...ref(question),
    questionRef: { ...ref(question).questionRef, revision: question.revision + 1 },
    selected: [],
  };
  const session = {
    unitId,
    contentVersion: version,
    catalogHash: delivery.catalogHash,
    position: 1,
    state: 'draft' as const,
    responses: { '0': response },
  };
  expect(() => restoreHistoricalFinal(delivery, session)).toThrow(
    'Historical response identity is unavailable.',
  );
  expect(() => restoreHistoricalFinal(delivery, { ...session, catalogHash: '0'.repeat(64) })).toThrow(
    'Historical session version is unavailable.',
  );
  const valid = { ...ref(question), selected: [] };
  expect(() => restoreHistoricalFinal(delivery, { ...session, responses: { '12': valid } })).toThrow(
    'Historical response position is unavailable.',
  );
});

test('rejects a translated step whose content reference changed', () => {
  const base = loadHistoricalDelivery(unitId, version, 'ja');
  const altered = {
    ...base,
    steps: base.steps.map((step, index) =>
      index === 0
        ? {
            ...step,
            blocks: step.blocks.map((block) => ({
              ...block,
              contentRef: `${block.contentRef}-changed`,
            })),
          }
        : step,
    ),
  };
  expect(() => validateTranslation(base, altered)).toThrow(
    'Historical translation step identity is unavailable.',
  );
});
