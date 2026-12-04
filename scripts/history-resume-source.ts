import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

export const SOURCE_COMMIT = '9d2569a08a084b8b0362b2a54ac77a3cdb2121ec';
export const FALLBACK_COMMIT = 'dfc539260ab39567bd8d8e8e0f74015cf93f2d96';
export const SOURCE_COMMITS = [SOURCE_COMMIT, FALLBACK_COMMIT] as const;
function sourceRepo() {
  const configured = process.env.KAQ_HISTORY_SOURCE_REPO;
  if (configured) return configured;
  return execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
}

export const SOURCE_REPO = process.env.KAQ_HISTORY_SOURCE_REPO ?? '';
let resolvedSourceRepo = SOURCE_REPO;

function getSourceRepo() {
  if (!resolvedSourceRepo) resolvedSourceRepo = sourceRepo();
  return resolvedSourceRepo;
}

function git(args: string[]) {
  const key = args.join('\0');
  const cached = gitCache.get(key);
  if (cached !== undefined) return cached;
  const output = execFileSync('git', ['-C', getSourceRepo(), ...args], { encoding: 'utf8' });
  gitCache.set(key, output);
  return output;
}
const gitCache = new Map<string, string>();
type SourceObject = { commit: string; path: string };

function readJsonBatch(objects: readonly SourceObject[]) {
  const unique = [
    ...new Map(objects.map((object) => [`${object.commit}:${object.path}`, object])).values(),
  ];
  const missing = unique.filter((object) => !jsonCache.has(`${object.commit}:${object.path}`));
  if (missing.length === 0) return;
  const input = Buffer.from(missing.map(({ commit, path }) => `${commit}:${path}\n`).join(''), 'utf8');
  const result = spawnSync('git', ['-C', getSourceRepo(), 'cat-file', '--batch'], { input });
  if (result.status !== 0 || !Buffer.isBuffer(result.stdout))
    throw new Error('Historical source batch read failed.');
  let offset = 0;
  for (const object of missing) {
    const lineEnd = result.stdout.indexOf(0x0a, offset);
    if (lineEnd < 0)
      throw new Error(`Historical source response is truncated: ${object.commit}:${object.path}`);
    const header = result.stdout.subarray(offset, lineEnd).toString('utf8').split(' ');
    offset = lineEnd + 1;
    if (header[1] === 'missing')
      throw new Error(`Historical source object is missing: ${object.commit}:${object.path}`);
    if (header[1] !== 'blob')
      throw new Error(`Historical source object is not JSON: ${object.commit}:${object.path}`);
    const size = Number(header[2]);
    if (!Number.isSafeInteger(size) || size < 0 || offset + size >= result.stdout.length)
      throw new Error(
        `Historical source response has an invalid byte length: ${object.commit}:${object.path}`,
      );
    const body = result.stdout.subarray(offset, offset + size);
    if (result.stdout[offset + size] !== 0x0a)
      throw new Error(
        `Historical source response is missing its terminator: ${object.commit}:${object.path}`,
      );
    offset += size + 1;
    jsonCache.set(`${object.commit}:${object.path}`, JSON.parse(body.toString('utf8')));
  }
}
function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  const row = value as Record<string, unknown>;
  return `{${Object.keys(row)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${canonicalJson(row[key])}`)
    .join(',')}}`;
}
export function catalogHash(value: {
  contentVersion: string;
  finalPolicy: unknown;
  finalQuestions: unknown;
  plan: unknown;
  unitId: string;
}) {
  return createHash('sha256')
    .update(
      canonicalJson({
        contentVersion: value.contentVersion,
        finalPolicy: value.finalPolicy,
        finalQuestions: value.finalQuestions,
        plan: value.plan,
        unitId: value.unitId,
      }),
    )
    .digest('hex');
}

export function readSourceJson(path: string) {
  return readCommitJson(SOURCE_COMMIT, path);
}
const jsonCache = new Map<string, unknown>();
export function readCommitJson(commit: string, path: string) {
  readJsonBatch([{ commit, path }]);
  return jsonCache.get(`${commit}:${path}`);
}

export function gradeHistorical(requiredChoices: number, correct: string[], selected: string[]) {
  return (
    selected.length === requiredChoices &&
    correct.length === requiredChoices &&
    correct.every((id) => selected.includes(id))
  );
}

export function findSourceJson(prefix: string, filename: string, matches: (value: unknown) => boolean) {
  const paths = SOURCE_COMMITS.flatMap((commit) =>
    git(['ls-tree', '-r', '--name-only', commit])
      .trim()
      .split('\n')
      .filter((path) => path.startsWith(prefix) && path.endsWith(`/${filename}`))
      .map((path) => ({ commit, path })),
  );
  readJsonBatch(paths);
  const candidates = paths.flatMap(({ commit, path }) => {
    const value = jsonCache.get(`${commit}:${path}`);
    return value !== undefined && matches(value) ? [{ commit, path, value }] : [];
  });
  if (candidates.length === 0) throw new Error('Historical delivery candidate is unavailable.');
  const preferredCandidates = candidates.some(({ path }) => path.includes('/history/'))
    ? candidates.filter(({ path }) => path.includes('/history/'))
    : candidates;
  const values = preferredCandidates.map(({ value }) => canonicalJson(value));
  if (new Set(values).size !== 1) throw new Error('Historical delivery candidate is ambiguous.');
  return preferredCandidates[0]?.value;
}
