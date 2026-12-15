import { expect, test } from 'bun:test';
import type { DeliveryUnitAsset } from '../src/fundamentals/delivery/artifactTypes';
import type { FundamentalsContent } from '../src/fundamentals/types';
import { questionAdditionalSources } from '../src/questionAdditionalSources';
import { parseQuestions } from '../src/questions';
import { localizedDocumentationSource } from '../src/sourceDocumentationUrl';

const content = (await Bun.file('public/fundamentals/content.json').json()) as FundamentalsContent;
const [unit] = content.units;
const [baseQuestion] = unit.questions;
const secondary = unit.sections?.find(({ source }) => source.url !== baseQuestion.source.url)?.source;
if (!secondary) throw new Error('Missing independent lesson reference.');
const question = { ...baseQuestion, references: [{ ...secondary }] };

test('shared question validation preserves the references needed by multi-topic explanations', () => {
  expect(parseQuestions([question])[0].references).toEqual(question.references);
});

test('incomplete or unsafe additional source data is rejected at the shared boundary', () => {
  for (const references of [
    null,
    {},
    [{ url: 'https://docs.example.test', label: '' }],
    [{ url: 'javascript:alert(1)', label: 'invalid' }],
    [{ label: 'missing URL' }],
  ]) {
    expect(() => parseQuestions([{ ...question, references }])).toThrow('invalidQuestionData');
  }
});

test('shows direct official sources for cloud concept questions', () => {
  expect(questionAdditionalSources({ id: 'fund-cloud-102', revision: 3 })).toEqual([
    {
      label: 'Amazon EC2 instance state changes',
      url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html',
    },
  ]);
  expect(questionAdditionalSources({ id: 'fund-cloud-103', revision: 3 }).map(({ url }) => url)).toEqual(
    [
      'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html',
      'https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html',
    ],
  );
  expect(
    questionAdditionalSources({ id: 'fund-observe-105', revision: 2 }).map(({ url }) => url),
  ).toEqual([
    'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html',
    'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html',
    'https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html',
  ]);
  expect(
    questionAdditionalSources({
      id: 'fundamentals.cloud-concepts.checkpoint.on-demand.v1',
      revision: 3,
    }).map(({ url }) => url),
  ).toEqual([
    'https://aws.amazon.com/jp/ec2/pricing/on-demand/',
    'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html',
    'https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html',
  ]);
});

test('shows revision-scoped networking sources without changing older revisions', () => {
  expect(
    questionAdditionalSources({ id: 'fund-network-102', revision: 2 }).map(({ url }) => url),
  ).toEqual(['https://www.rfc-editor.org/rfc/rfc768.html']);
  expect(
    questionAdditionalSources({ id: 'fund-network-103', revision: 3 }).map(({ url }) => url),
  ).toEqual([
    'https://www.rfc-editor.org/rfc/rfc768.html',
    'https://www.rfc-editor.org/rfc/rfc9293.html',
    'https://www.rfc-editor.org/rfc/rfc9846.html',
  ]);
  expect(questionAdditionalSources({ id: 'fund-network-110', revision: 2 })).toEqual([
    {
      label: 'Troubleshooting Amazon Route 53',
      url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html',
    },
  ]);
  expect(questionAdditionalSources({ id: 'fund-network-110', revision: 2 })).not.toContainEqual({
    label: 'Diagnose DNS connectivity issues with Route 53 Global Resolver',
    url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html',
  });
  expect(questionAdditionalSources({ id: 'fund-network-102', revision: 1 })).toEqual([]);
  expect(questionAdditionalSources({ id: 'fund-network-103', revision: 2 })).toEqual([]);
  expect(questionAdditionalSources({ id: 'fund-network-110', revision: 1 })).toEqual([]);
});

test('LessonRelatedReading keeps cloud sources visible for published questions and locales', async () => {
  const [cloudAsset, observabilityAsset] = (await Promise.all(
    ['cloud-concepts', 'observability'].map((unit) =>
      Bun.file(`public/fundamentals/delivery/${unit}.json`).json(),
    ),
  )) as DeliveryUnitAsset[];
  const questions = [
    {
      asset: cloudAsset,
      question: cloudAsset.finalQuestions.find((question) => question.id === 'fund-cloud-103'),
    },
    {
      asset: observabilityAsset,
      question: observabilityAsset.finalQuestions.find((question) => question.id === 'fund-observe-105'),
    },
    {
      asset: cloudAsset,
      question: cloudAsset.checkpoints.find(
        (question) => question.id === 'fundamentals.cloud-concepts.checkpoint.on-demand.v1',
      ),
    },
  ];
  for (const { asset, question } of questions) {
    if (!question) throw new Error('Missing published cloud concept question.');
    const reading = asset.steps.filter(
      (step) =>
        step.kind !== 'checkpoint' && step.kind !== 'final' && step.sectionId === question.sectionId,
    );
    expect(reading.length, question.id).toBeGreaterThan(0);
    const sources = questionAdditionalSources(question).map((source) =>
      localizedDocumentationSource(source, 'ja'),
    );
    expect(sources.length, question.id).toBeGreaterThan(0);
    expect(
      sources.every((source) => source.url.startsWith('https://')),
      question.id,
    ).toBe(true);
    expect(new Set(sources.map((source) => source.url)).size, question.id).toBe(sources.length);
  }
});
