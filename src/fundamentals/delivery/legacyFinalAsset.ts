import type { Locale } from '../../locales';
import type { DeliveryQuestion } from './artifactTypes';
import { type Fetcher, fetchDeliveryJson } from './loadIndex';

const locales = ['ja', 'de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
type LegacyFinalData = {
  schemaVersion: 1;
  assets: {
    contentHash: string;
    contentVersion: string;
    checkpoints: Record<(typeof locales)[number], DeliveryQuestion[]>;
    finalQuestions: Record<(typeof locales)[number], DeliveryQuestion[]>;
    unitId: string;
  }[];
};

function isQuestion(value: unknown): value is DeliveryQuestion {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const question = value as Partial<DeliveryQuestion>;
  return (
    typeof question.id === 'string' &&
    question.id.length > 0 &&
    typeof question.prompt === 'string' &&
    question.prompt.length > 0 &&
    Array.isArray(question.choices) &&
    question.choices.length > 1 &&
    question.choices.every(
      (choice) =>
        Boolean(choice) &&
        typeof choice === 'object' &&
        typeof choice.id === 'string' &&
        typeof choice.text === 'string' &&
        typeof choice.explanation === 'string',
    ) &&
    Array.isArray(question.correct) &&
    typeof question.requiredChoices === 'number' &&
    typeof question.revision === 'number' &&
    typeof question.version === 'string'
  );
}

function parse(value: unknown): LegacyFinalData {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid historical final delivery.');
  const row = value as Partial<LegacyFinalData>;
  if (row.schemaVersion !== 1 || !Array.isArray(row.assets))
    throw new Error('Invalid historical final delivery.');
  const seen = new Set<string>();
  const assets = row.assets.map((asset) => {
    if (
      !asset ||
      typeof asset !== 'object' ||
      typeof asset.unitId !== 'string' ||
      typeof asset.contentVersion !== 'string' ||
      !/^[a-f0-9]{64}$/.test(asset.contentVersion) ||
      typeof asset.contentHash !== 'string' ||
      !/^[a-f0-9]{64}$/.test(asset.contentHash) ||
      seen.has(`${asset.unitId}:${asset.contentVersion}`) ||
      !asset.finalQuestions ||
      !asset.checkpoints ||
      locales.some(
        (locale) =>
          !Array.isArray(asset.checkpoints?.[locale]) ||
          !asset.checkpoints[locale].every(isQuestion) ||
          !Array.isArray(asset.finalQuestions?.[locale]) ||
          !asset.finalQuestions[locale].every(isQuestion),
      )
    )
      throw new Error('Invalid historical final delivery asset.');
    seen.add(`${asset.unitId}:${asset.contentVersion}`);
    return asset as LegacyFinalData['assets'][number];
  });
  return { schemaVersion: 1, assets };
}

let cached: Promise<LegacyFinalData> | undefined;

function loadData(options: { fetcher?: Fetcher; signal?: AbortSignal }) {
  if (!cached) {
    cached = fetchDeliveryJson(
      '/fundamentals/delivery/legacy-final.json',
      options.signal,
      options.fetcher,
    )
      .then(parse)
      .catch((cause: unknown) => {
        cached = undefined;
        throw cause;
      });
  }
  return cached;
}

export async function loadLegacyFinalQuestions(
  unitId: string,
  contentVersion: string,
  locale: Locale,
  options: { fetcher?: Fetcher; signal?: AbortSignal } = {},
) {
  const data = await loadData(options);
  const asset = data.assets.find(
    (item) => item.unitId === unitId && item.contentVersion === contentVersion,
  );
  if (!asset) throw new Error('Historical final delivery is unavailable.');
  const finalQuestions = asset.finalQuestions[locale];
  const checkpoints = asset.checkpoints[locale];
  if (!finalQuestions || !checkpoints)
    throw new Error('Historical assessment translation is unavailable.');
  return { checkpoints, finalQuestions, contentHash: asset.contentHash };
}
