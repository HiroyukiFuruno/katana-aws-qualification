import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { contentPayloadHash } from './content-translation-provenance';
import { fundamentalsNarrativeJobs } from './fundamentals-narrative-jobs';
import {
  applyNarrativeUnit,
  type NarrativeJson,
  narrativeHash,
  narrativeUnits,
} from './fundamentals-translation-data';
import {
  type NaturalNarrativeRecord,
  narrativeLocales,
  validateNarrative,
} from './natural-narrative-translation';
import { validateNaturalReview } from './natural-question-review';

const paths = new Set([
  'fundamentals/content.json',
  'fundamentals/delivery/networking-basics.json',
  'fundamentals/delivery/index.json',
]);
const hashes = new Set([
  '7710fc897bc66e7e103d7952d33f698072f5a2339e08a29602ac4a91337e5d2e',
  'cfa3bc24c0a317931a3dd5f7f02012c93c1a02c9b803b2e3e71cb56b94b49bc5',
]);
const read = async (path: string) => JSON.parse(await readFile(path, 'utf8')) as Record<string, unknown>;
type CandidateTarget = { hash: string; path: string; unitPath: readonly string[] };
type CandidateOptions = { targets?: readonly CandidateTarget[] };
const targetKey = (target: CandidateTarget) =>
  `${target.path}\u0000${target.hash}\u0000${target.unitPath.join('.')}`;
function resolveTargets(
  selected: Awaited<ReturnType<typeof fundamentalsNarrativeJobs>>,
  requested?: readonly CandidateTarget[],
) {
  const candidates = selected.flatMap((job) =>
    job.units
      .filter((plan) => hashes.has(plan.source.hash))
      .map((plan) => ({
        hash: plan.source.hash,
        path: job.path,
        unitPath: plan.unit.path,
      })),
  );
  if (candidates.length !== 3 || new Set(candidates.map(({ path }) => path)).size !== 3)
    throw new Error('Candidate scope must contain exactly one target per path.');
  const targets = requested ?? candidates;
  const seen = new Set<string>();
  for (const target of targets) {
    if (!paths.has(target.path) || !hashes.has(target.hash))
      throw new Error(`Unsupported candidate target: ${target.path}/${target.hash}`);
    const key = targetKey(target);
    if (seen.has(key)) throw new Error(`Duplicate candidate target: ${key}`);
    seen.add(key);
    const matches = candidates.filter((candidate) => targetKey(candidate) === key);
    if (matches.length !== 1) throw new Error(`Candidate target must resolve exactly once: ${key}`);
  }
  if (seen.size !== candidates.length)
    throw new Error('Candidate targets were not consumed exactly once.');
  return new Map([...seen].map((key) => [key, true]));
}
export async function buildCandidateManifestOutputs(
  root: string,
  historyRoot: string,
  jobsInput?: Awaited<ReturnType<typeof fundamentalsNarrativeJobs>>,
  options?: CandidateOptions,
) {
  const jobs = jobsInput ?? (await fundamentalsNarrativeJobs());
  const selected = jobs.filter((job) => paths.has(job.path));
  if (selected.length !== 3) throw new Error('Candidate scope must contain exactly three paths.');
  const targets = resolveTargets(selected, options?.targets);
  const output = new Map<string, string>();
  for (const locale of narrativeLocales) {
    const naturalPath = join(root, 'public/translations', locale, 'natural-manifest.json');
    const payloadPath = join(root, 'public/translations', locale, 'payload-manifest.json');
    const natural = await read(naturalPath);
    const payload = await read(payloadPath);
    for (const job of selected) {
      const existing = natural[job.path];
      if (!existing || typeof existing !== 'object') throw new Error(`Missing ${locale}/${job.path}`);
      const translated = (await read(
        join(root, 'public/translations', locale, job.path),
      )) as NarrativeJson;
      const next = structuredClone(translated);
      const records = (existing as Record<string, unknown>).units;
      if (!Array.isArray(records)) throw new Error(`Missing unit records ${locale}/${job.path}`);
      const units = narrativeUnits(job.data);
      for (const plan of job.units) {
        const key = targetKey({ hash: plan.source.hash, path: job.path, unitPath: plan.unit.path });
        if (!targets.has(key)) continue;
        const candidate = await read(join(historyRoot, 'cache', `narrative-${plan.source.hash}.json`));
        validateNarrative(plan.source, candidate as unknown as NaturalNarrativeRecord);
        const texts = (candidate.locales as Record<string, string[]>)[locale];
        if (!texts) throw new Error(`Missing candidate locale ${locale}/${job.path}`);
        const selectedTexts = plan.fields ? plan.fields.map((index) => texts[index] as string) : texts;
        const index = units.findIndex((unit) => unit.hash === plan.unit.hash);
        if (index < 0) throw new Error(`Missing unit position ${locale}/${job.path}`);
        const record = records[index] as Record<string, unknown>;
        if (record.thread === candidate.thread)
          throw new Error(`old provenance was reused: ${plan.source.hash}`);
        applyNarrativeUnit(next, plan.unit, selectedTexts);
        const fresh = {
          ...record,
          hash: plan.unit.hash,
          payloadHash: contentPayloadHash(selectedTexts),
          model: candidate.model,
          thread: candidate.thread,
        };
        if (
          plan.source.context &&
          typeof plan.source.context === 'object' &&
          'prompt' in plan.source.context
        ) {
          const review = await read(join(historyRoot, 'cache', `review-${plan.source.hash}.json`));
          if (review.review?.status !== 'pass')
            throw new Error(`Review is not pass for ${plan.source.hash}`);
          const question = plan.source.context as { id: string };
          validateNaturalReview(question, review.review);
          if (typeof review.thread !== 'string' || review.thread.length === 0)
            throw new Error(`Candidate review provenance is missing: ${plan.source.hash}`);
          const previousReview = record.review;
          if (
            previousReview &&
            typeof previousReview === 'object' &&
            'thread' in previousReview &&
            previousReview.thread === review.thread
          )
            throw new Error(`old review provenance was reused: ${plan.source.hash}`);
          fresh.review = review;
        }
        records[index] = fresh;
      }
      const sourceHash = narrativeHash(job.data);
      const payloadHash = contentPayloadHash(next);
      natural[job.path] = {
        ...(existing as Record<string, unknown>),
        sourceHash,
        payloadHash,
        units: records,
      };
      payload[job.path] = payloadHash;
      output.set(`${locale}/${job.path}`, `${JSON.stringify(next, null, 2)}\n`);
    }
    output.set(`${locale}/natural-manifest.json`, `${JSON.stringify(natural, null, 2)}\n`);
    output.set(`${locale}/payload-manifest.json`, `${JSON.stringify(payload, null, 2)}\n`);
  }
  return output;
}
