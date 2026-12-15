import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { contentPayloadHash } from './content-translation-provenance';
import { narrativeHash } from './fundamentals-translation-data';
import { planLimitedMaterialization } from './limited-fundamentals-materializer';

const locale = 'en';
const paths = [
  'fundamentals/content.json',
  'fundamentals/delivery/networking-basics.json',
  'fundamentals/delivery/index.json',
];

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'kaq-limited-materializer-'));
  const evidence: Record<string, unknown>[] = [];
  const existingNatural: Record<string, unknown> = {};
  const existingPayload: Record<string, string> = {};
  for (const path of paths) {
    const source = {
      id: 'fund-network-101',
      revision: 4,
      prompt: 'TCP question',
      choices: [
        { id: 'A', text: 'A' },
        { id: 'B', text: 'B' },
        { id: 'C', text: 'C' },
      ],
      correct: ['B'],
      source: { url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
      learning: { concept: 'TCP', reason: 'Confirm application processing.' },
    };
    const translated = structuredClone(source);
    const target = join(root, 'public', 'fundamentals', path.replace('fundamentals/', ''));
    const localized = join(root, 'public', 'translations', locale, path);
    await mkdir(join(target, '..'), { recursive: true });
    await mkdir(join(localized, '..'), { recursive: true });
    await writeFile(target, JSON.stringify(source));
    await writeFile(localized, JSON.stringify(translated));
    const bytes = await readFile(localized);
    const sourceHash = narrativeHash(source);
    const payloadHash = contentPayloadHash(translated);
    const unitHash = createHash('sha256').update(`${path}:fresh`).digest('hex');
    existingNatural[path] = {
      sourceHash: 'old',
      payloadHash: 'old',
      units: [
        { id: 'other', hash: 'keep' },
        { id: 'fund-network-101', hash: 'old', model: 'old-model', thread: 'old-thread' },
      ],
    };
    existingPayload[path] = 'old';
    evidence.push({
      locale,
      path,
      sourceHash,
      payloadHash,
      assetSha256: createHash('sha256').update(bytes).digest('hex'),
      unitHash,
      review: { status: 'pass', model: 'fresh:model', thread: 'fresh:thread' },
      natural: {
        sourceHash,
        payloadHash,
        units: [
          { id: 'other', hash: 'keep' },
          { id: 'fund-network-101', hash: unitHash, model: 'fresh:model', thread: 'fresh:thread' },
        ],
      },
    });
  }
  const naturalPath = join(root, 'public', 'translations', locale, 'natural-manifest.json');
  const payloadPath = join(root, 'public', 'translations', locale, 'payload-manifest.json');
  await writeFile(naturalPath, JSON.stringify(existingNatural));
  await writeFile(payloadPath, JSON.stringify(existingPayload));
  const evidencePath = join(root, 'fresh-evidence.json');
  await writeFile(evidencePath, JSON.stringify({ entries: evidence }));
  return { root, evidencePath };
}

test('plans only the two manifests for the explicitly scoped locale and paths', async () => {
  const { root, evidencePath } = await fixture();
  const outputs = await planLimitedMaterialization({
    root,
    staging: join(root, 'staging'),
    evidencePath,
    locales: [locale],
    requireAllLocales: false,
  });
  expect([...outputs.keys()].sort()).toEqual(['en/natural-manifest.json', 'en/payload-manifest.json']);
  const natural = JSON.parse(outputs.get('en/natural-manifest.json') as string) as Record<
    string,
    {
      sourceHash: string;
      payloadHash: string;
      units: Record<string, unknown>[];
    }
  >;
  const payload = JSON.parse(outputs.get('en/payload-manifest.json') as string) as Record<
    string,
    string
  >;
  for (const path of paths) {
    const record = natural[path];
    if (!record) throw new Error(`Missing output ${path}`);
    expect(record.sourceHash).toBeTruthy();
    expect(record.payloadHash).toBe(payload[path]);
    expect(record.units.find((unit) => unit.id === 'other')).toEqual({ id: 'other', hash: 'keep' });
  }
});

test('rejects old provenance copied into a new hash', async () => {
  const { root, evidencePath } = await fixture();
  const evidence = JSON.parse(await readFile(evidencePath, 'utf8')) as {
    entries: Record<string, unknown>[];
  };
  const first = evidence.entries[0];
  if (!first) throw new Error('Missing fixture evidence.');
  first.review = { status: 'pass', model: 'old-model', thread: 'old-thread' };
  await writeFile(evidencePath, JSON.stringify(evidence));
  await expect(
    planLimitedMaterialization({
      root,
      staging: join(root, 'staging'),
      evidencePath,
      locales: [locale],
      requireAllLocales: false,
    }),
  ).rejects.toThrow('old provenance was reused');
});

test('rejects an incomplete locale and unsupported path', async () => {
  const { root, evidencePath } = await fixture();
  await expect(
    planLimitedMaterialization({
      root,
      staging: join(root, 'staging'),
      evidencePath,
      paths: ['fundamentals/other.json'],
      locales: [locale],
      requireAllLocales: false,
    }),
  ).rejects.toThrow('Unsupported');
});
