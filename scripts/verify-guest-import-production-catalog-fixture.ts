import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { LessonRecordAsset } from '../src/fundamentals/delivery/recordAsset';
import type { GuestLessonSource, LessonSnapshot } from '../src/fundamentals/state/types';
import { dataMigrations } from './data-migrations.ts';

const productionRepo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.env.KAQ_PRODUCTION_SCHEMA_REPO ??= productionRepo;
process.env.COMPOSE_PROJECT_NAME ??= `kaq-guest-import-${process.pid}`;
process.env.KAQ_DATA_REST_PORT ??= String(54500 + (process.pid % 100));
process.env.KAQ_DATA_AUTH_PORT ??= String(Number(process.env.KAQ_DATA_REST_PORT) - 1);

export const { compose, env, psql, startCandidateDatabase, stopCandidateDatabase } = await import(
  './current-candidate-integration-shared.ts'
);
export const { createSession, requestAsRole } = await import('../test/data/rest-client.ts');
export const { guestProgressConsentKey } = await import('../src/progress/guest.ts');
export const { guestLessonPrefix } = await import('../src/learningStorage.ts');
export const { initialGuestLesson } = await import('../src/fundamentals/state/guestInitial.ts');
export const { recordGuestLessonStep } = await import('../src/fundamentals/state/guestStep.ts');
export const { saveGuestLessonResponse, startGuestLessonFinal } = await import(
  '../src/fundamentals/state/guestFinal.ts'
);
export const { importGuestLesson } = await import('../src/fundamentals/state/importGuestLesson.ts');
export const { lessonQuestionRef } = await import('../src/fundamentals/state/grade.ts');

export const migration = '202612050006_fundamentals_progress_current_candidate.sql';
export const currentCatalogMigrations = dataMigrations.filter(
  (name) => name > migration && /^\d{12}_fundamentals_catalog(?:_[a-z0-9_]+)?\.sql$/.test(name),
);
export const asset = JSON.parse(
  readFileSync(resolve(productionRepo, 'public/fundamentals/delivery/cicd.json'), 'utf8'),
) as LessonRecordAsset;
export const unitId = asset.unit.id;
export const contentVersion = asset.contentVersion;

type JsonObject = Record<string, unknown>;

function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
    removeItem(key: string) {
      values.delete(key);
    },
    key(index: number) {
      return [...values.keys()][index] ?? null;
    },
    get length() {
      return values.size;
    },
  };
}

export function client(userId: string) {
  return {
    async rpc<T>(name: string, args: JsonObject) {
      const response = await requestAsRole(`/rpc/${name}`, 'authenticated', userId, {
        method: 'POST',
        body: args,
      });
      const text = await response.text();
      if (!response.ok) throw new Error(`RPC ${name} failed: ${response.status} ${text}`);
      return (text.length === 0 ? undefined : JSON.parse(text)) as T;
    },
    async select<T>(table: string) {
      const response = await requestAsRole(`/${table}`, 'authenticated', userId);
      const text = await response.text();
      if (!response.ok) throw new Error(`Select ${table} failed: ${response.status} ${text}`);
      return (text.length === 0 ? [] : JSON.parse(text)) as T;
    },
  };
}

export async function snapshot(userId: string) {
  return client(userId).rpc<LessonSnapshot>('load_fundamentals_snapshot', {
    p_unit_id: unitId,
    p_content_version: contentVersion,
    p_expected_generation: 0,
  });
}

export function databaseQuery(sql: string) {
  const result = spawnSync(
    'docker',
    [
      ...compose,
      'exec',
      '-T',
      'database',
      'psql',
      '-At',
      '-U',
      'supabase_auth_admin',
      '-d',
      'kaq_data',
      '-c',
      sql,
    ],
    { cwd: productionRepo, env, encoding: 'utf8' },
  );
  if (result.status !== 0) throw new Error(`database query failed: ${result.stderr}`);
  return result.stdout.trim();
}

export async function importSource(userId: string, source: GuestLessonSource) {
  const storage = memoryStorage();
  const key = `${guestLessonPrefix}${unitId}.${contentVersion}`;
  const raw = JSON.stringify(source);
  storage.setItem(guestProgressConsentKey, 'granted');
  storage.setItem(key, raw);
  const access = {
    client: client(userId),
    owner: { kind: 'member' as const, generation: 0, userId },
    isCurrent: () => true,
    refresh: async () => {},
  };
  const result = await importGuestLesson({ access, asset, storage });
  return { key, raw, result, storage };
}

export function completeGuestLesson(): GuestLessonSource {
  return asset.steps
    .filter((step) => step.kind !== 'final')
    .reduce((source: GuestLessonSource, step, index: number) => {
      const question = asset.checkpoints.find((item) => item.id === step.assessmentId);
      return recordGuestLessonStep(
        source,
        asset,
        step.id,
        question
          ? {
              selected: question.correct,
              receiptId: `c1000000-0000-4000-8000-${String(index + 1).padStart(12, '0')}`,
              answeredAt: '2026-01-03T00:00:00Z',
              durationMs: 10,
            }
          : undefined,
      ).source;
    }, initialGuestLesson(asset));
}
