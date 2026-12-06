import { expect, test } from 'bun:test';
import cidrSubnets from '../public/fundamentals/delivery/cidr-subnets.json';
import cloudConcepts from '../public/fundamentals/delivery/cloud-concepts.json';
import coreServices from '../public/fundamentals/delivery/core-services.json';
import domainDns from '../public/fundamentals/delivery/domain-dns.json';
import active from '../public/fundamentals/delivery/index.json';
import networkingBasics from '../public/fundamentals/delivery/networking-basics.json';
import observability from '../public/fundamentals/delivery/observability.json';
import routingConnectivity from '../public/fundamentals/delivery/routing-connectivity.json';
import compatibility from '../src/fundamentals/delivery/compatibleAnswers.json';
import { legacyLessonRecord } from '../src/fundamentals/delivery/legacyRecordAsset';
import legacy from '../src/fundamentals/delivery/legacyRecordAssets.json';
import { readLessonRecordAsset } from '../src/fundamentals/delivery/recordAsset';
import { copyCompatibleSelection } from '../src/fundamentals/state/draftAnswerCompatibility';

const questionId = 'fundamentals.testing-quality.checkpoint.quality-gates.v1';
const review = compatibility.units.find(({ questions }) => questions.includes(questionId));
if (!review) throw new Error('Missing reviewed quality gate question');
const original = legacy.assets.find(
  (asset) => asset.unit.id === review.unitId && review.previous.includes(asset.contentVersion),
);
if (!original) throw new Error('Missing previous quality gate');
const asset = readLessonRecordAsset(original, original.unit.id, original.contentVersion);
const previous = asset.checkpoints.find(({ id }) => id === questionId);
if (!previous) throw new Error('Missing previous quality gate question');
const updated = { ...previous, correct: ['A', 'C'] };
const reviewedAliases: Readonly<Record<string, Readonly<Record<string, string>>>> = review.choiceAliases;
const aliases = reviewedAliases[questionId];

test('the quality gate restores the selected meanings after A and B exchange labels', () => {
  expect(copyCompatibleSelection(previous, updated, ['B', 'C'], aliases)).toEqual(['A', 'C']);
  expect(copyCompatibleSelection(previous, updated, ['A', 'C'], aliases)).toEqual(['B', 'C']);
  expect(copyCompatibleSelection(previous, updated, ['B', 'C'])).toBeUndefined();
  expect(previous.correct).toEqual(['B', 'C']);
});

test('compatibility never applies a changed grading rule or an invalid saved selection', () => {
  expect(copyCompatibleSelection(previous, updated, ['B', 'C'], { A: 'A', B: 'A' })).toBeUndefined();
  expect(
    copyCompatibleSelection(
      previous,
      { ...updated, selectionPolarity: 'incorrect' },
      ['B', 'C'],
      aliases,
    ),
  ).toBeUndefined();
  expect(copyCompatibleSelection(previous, updated, ['B', 'B'], aliases)).toBeUndefined();
  expect(copyCompatibleSelection(previous, updated, ['B', 'unknown'], aliases)).toBeUndefined();
});

test('reviewed compatibility applies only to the generated current versions', () => {
  const knownVersions = new Map(
    active.units.map(({ unitId, contentVersion }) => [unitId, contentVersion]),
  );
  for (const unit of compatibility.units) {
    if (unit.contentVersion !== knownVersions.get(unit.unitId)) continue;
    expect(unit.contentVersion, unit.unitId).toBe(knownVersions.get(unit.unitId));
    expect(unit.previous, unit.unitId).not.toContain(unit.contentVersion);
  }
});

test('the latest production versions preserve compatible answers after republishing', async () => {
  const currentAssets = {
    'fundamentals.cloud-concepts': cloudConcepts,
    'fundamentals.core-services': coreServices,
    'fundamentals.networking-basics': networkingBasics,
    'fundamentals.domain-dns': domainDns,
    'fundamentals.cidr-subnets': cidrSubnets,
    'fundamentals.routing-connectivity': routingConnectivity,
    'fundamentals.observability': observability,
  };
  const productionVersions = {
    'fundamentals.cloud-concepts': 'ba3c90a7f0f349f923c74577dae13686a8bbc0a921608244fed0240b5350ab85',
    'fundamentals.core-services': '50a7a86a9818170315779d4d033558ace91da6e2d231068169eafc68086d57c5',
    'fundamentals.networking-basics': '7f72f6fb78aa39fdcb18c4950f7219c3bb12edc393f5550d4ddc0b302485fbb9',
    'fundamentals.domain-dns': 'b272edef91c8d799cbb68b54e49065f774fd782b298a952d9a1a32aac8c1a5d8',
    'fundamentals.cidr-subnets': 'c6713bf51e2f7acef94bfed1f911ccd995cc6112f10e41f30fb717eb00b862e8',
    'fundamentals.routing-connectivity':
      '92ad755a33634da8e7be53d892345bc0260fdfdb4f15e87e90e3a1ea2ed56a7b',
    'fundamentals.observability': '4de078eb5535b2d5305513031d2d7d17ba6700d97223e969cd4125d8f0c5efbd',
  } as const;
  const productionHashes = {
    'fundamentals.cloud-concepts': 'd1417560c69c8e46d543ea9082c14989b640180aa407dd21635326f8c5027a32',
    'fundamentals.core-services': '8afe31866fd7aaa0c91d0fe68cd09068c5a8dc65e9832f3710fed8a237916667',
    'fundamentals.networking-basics': 'adf179584f9652eddbca72965a65bb0197fab1decb7fafc06becc36c9e67e574',
    'fundamentals.domain-dns': '7d40fd2bb3137463bcfdc6b79e2b02ac3af8e2281ffa1362e25ecdf2f70035fc',
    'fundamentals.cidr-subnets': '3fb56bb0fdef56ebe548631f377f22dd27075a9e20b931bc9174211012ef39ca',
    'fundamentals.routing-connectivity':
      '3ecef9bdaa863eb7887d4f2402a608d6c82a816a2c500e163f91ed81cb9937b8',
    'fundamentals.observability': 'f6e1bcdaccbacbd8f37a8863a1595606e9993d618a7ad48c8024c1ed049f7936',
  } as const;
  for (const [unitId, current] of Object.entries(currentAssets)) {
    const mapping = compatibility.units.find(({ unitId: mappedUnitId }) => mappedUnitId === unitId);
    if (!mapping) throw new Error(`Missing compatibility mapping: ${unitId}`);
    const previousVersion = productionVersions[unitId as keyof typeof productionVersions];
    expect(mapping.previous).toContain(previousVersion);
    const previous = await legacyLessonRecord(unitId, previousVersion);
    if (!previous) throw new Error(`Missing production record: ${unitId}`);
    expect(previous.contentHash).toBe(productionHashes[unitId as keyof typeof productionHashes]);
    const currentQuestions = [...current.checkpoints, ...current.finalQuestions].map((question) => ({
      ...question,
      choices: question.choices.map(({ id }) => ({ id })),
    }));
    for (const questionId of mapping.questions) {
      const before = [...previous.checkpoints, ...previous.finalQuestions].find(
        ({ id }) => id === questionId,
      );
      const now = currentQuestions.find(({ id }) => id === questionId);
      if (!before || !now) throw new Error(`Missing compatible question: ${unitId}/${questionId}`);
      expect(copyCompatibleSelection(before, now, before.correct)).toEqual(now.correct);
    }
  }
});
