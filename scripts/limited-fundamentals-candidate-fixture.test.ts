import { expect, test } from 'bun:test';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createFixture, dispose, paths } from '../test/fixtures/limited-fundamentals/candidate-fixture';
import { contentPayloadHash } from './content-translation-provenance';
import { narrativeHash } from './fundamentals-translation-data';
import { buildCandidateManifestOutputs } from './limited-fundamentals-candidate';
import { narrativeLocales } from './natural-narrative-translation';

type NaturalRecord = {
  sourceHash: string;
  payloadHash: string;
  units: Record<string, unknown>[];
};
const candidateTargets = (
  jobs: readonly {
    path: string;
    units: readonly { source: { hash: string }; unit: { path: readonly string[] } }[];
  }[],
) =>
  jobs.flatMap((job) =>
    job.units.map((plan) => ({ hash: plan.source.hash, path: job.path, unitPath: plan.unit.path })),
  );

test('builds 45 scoped outputs with hashes, changed text, and untouched records', async () => {
  const fixture = await createFixture();
  try {
    const output = await buildCandidateManifestOutputs(fixture.root, fixture.historyRoot, fixture.jobs, {
      targets: candidateTargets(fixture.jobs),
    });
    expect(output.size).toBe(45);
    for (const locale of narrativeLocales) {
      const natural = JSON.parse(output.get(`${locale}/natural-manifest.json`) as string) as Record<
        string,
        NaturalRecord
      >;
      const payload = JSON.parse(output.get(`${locale}/payload-manifest.json`) as string) as Record<
        string,
        string
      >;
      for (const path of paths) {
        const data = JSON.parse(output.get(`${locale}/${path}`) as string) as unknown;
        const record = natural[path];
        expect(record.sourceHash).toBe(
          narrativeHash(fixture.jobs.find((job) => job.path === path)?.data),
        );
        expect(record.payloadHash).toBe(contentPayloadHash(data));
        expect(record.payloadHash).toBe(payload[path]);
        const targetIndex = path.endsWith('index.json') ? 4 : 0;
        expect(record.units[targetIndex]?.model).toContain('fresh');
        for (const [index, untouched] of record.units.entries()) {
          if (index === targetIndex) continue;
          expect(untouched).toEqual({
            id: `untouched-${index}`,
            hash: `keep-${locale}-${index}`,
            model: 'keep-model',
            thread: 'keep-thread',
          });
        }
      }
    }
    expect(output.get('ko/fundamentals/content.json')).toContain('TCP 후보 필드');
  } finally {
    await dispose(fixture);
  }
});

test('rejects a missing locale fixture', async () => {
  const fixture = await createFixture({ missingLocale: 'zh-CN' });
  try {
    await expect(
      buildCandidateManifestOutputs(fixture.root, fixture.historyRoot, fixture.jobs, {
        targets: candidateTargets(fixture.jobs),
      }),
    ).rejects.toThrow();
  } finally {
    await dispose(fixture);
  }
});

test('rejects a missing target rather than updating source provenance alone', async () => {
  const fixture = await createFixture();
  try {
    const jobs = fixture.jobs.map((job) =>
      job.path.endsWith('index.json') ? { ...job, units: [] } : job,
    );
    await expect(buildCandidateManifestOutputs(fixture.root, fixture.historyRoot, jobs)).rejects.toThrow(
      'Candidate scope must contain exactly one target per path',
    );
  } finally {
    await dispose(fixture);
  }
});

test('rejects reused old provenance', async () => {
  const fixture = await createFixture({ oldProvenance: true });
  try {
    await expect(
      buildCandidateManifestOutputs(fixture.root, fixture.historyRoot, fixture.jobs, {
        targets: candidateTargets(fixture.jobs),
      }),
    ).rejects.toThrow('old provenance was reused');
  } finally {
    await dispose(fixture);
  }
});

test('rejects reused old review provenance', async () => {
  const fixture = await createFixture();
  try {
    const manifestPath = join(fixture.root, 'public/translations/en/natural-manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8')) as {
      [path: string]: { units: Record<string, unknown>[] };
    };
    manifest['fundamentals/content.json'].units[0].review = { thread: 'fresh-review-thread' };
    await writeFile(manifestPath, JSON.stringify(manifest));
    await expect(
      buildCandidateManifestOutputs(fixture.root, fixture.historyRoot, fixture.jobs, {
        targets: candidateTargets(fixture.jobs),
      }),
    ).rejects.toThrow('old review provenance was reused');
  } finally {
    await dispose(fixture);
  }
});

test('rejects a candidate review without a thread', async () => {
  const fixture = await createFixture();
  try {
    const reviewPath = join(
      fixture.historyRoot,
      'cache/review-7710fc897bc66e7e103d7952d33f698072f5a2339e08a29602ac4a91337e5d2e.json',
    );
    const review = JSON.parse(await readFile(reviewPath, 'utf8')) as Record<string, unknown>;
    delete review.thread;
    await writeFile(reviewPath, JSON.stringify(review));
    await expect(
      buildCandidateManifestOutputs(fixture.root, fixture.historyRoot, fixture.jobs, {
        targets: candidateTargets(fixture.jobs),
      }),
    ).rejects.toThrow('Candidate review provenance is missing');
  } finally {
    await dispose(fixture);
  }
});
