import { catalogHash, findSourceJson } from './history-resume-source';
import { loadStaticHistoricalDelivery } from './history-resume-static-loader';

export { restoreHistoricalFinal } from './history-resume-restore';

import { validateTranslation } from './history-resume-validation';

export { readCommitJson, SOURCE_COMMIT, SOURCE_REPO } from './history-resume-source';
export const LOCALES = ['ja', 'de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
type Question = {
  id: string;
  revision: number;
  version: string;
  prompt: string;
  choices: { id: string; text: string; explanation?: string }[];
  correct: string[];
  requiredChoices: number;
  selectionPolarity: 'correct' | 'incorrect';
};
type Step = { id: string; kind: string; blocks: { label: string; text: string; contentRef: string }[] };
export type HistoricalDelivery = {
  unit: { id: string; title: string };
  contentVersion: string;
  contentHash: string;
  catalogHash: string;
  finalPolicy: {
    attemptScope: 'current-attempt-only';
    passCorrect: number;
    questionCount: number;
    ratio: number;
  };
  timing: {
    checkpointSeconds: number;
    finalSeconds: number;
    readingSeconds: number;
    totalSeconds: number;
  };
  totalSteps: number;
  steps: Step[];
  checkpoints: Question[];
  finalQuestions: Question[];
};
export type HistoricalFinalSession = {
  unitId: string;
  contentVersion: string;
  catalogHash: string;
  position: number;
  state: 'draft' | 'submitted';
  responses: Record<
    string,
    {
      questionRef: { questionId: string; revision: number; sourceVersion: string };
      selected: string[];
      selectedAt: string;
      durationMs: number;
    }
  >;
};
function loadHistoricalCatalogFromSource(unitId: string, contentVersion: string, contentHash: string) {
  const catalog = findSourceJson('public/fundamentals/delivery/', 'trustedCatalog.json', (value) => {
    const candidate = value as {
      units?: { unitId: string; contentVersion: string; contentHash: string }[];
    };
    return (
      candidate.units?.some(
        (unit) =>
          unit.unitId === unitId &&
          unit.contentVersion === contentVersion &&
          unit.contentHash === contentHash,
      ) === true
    );
  }) as {
    units: {
      unitId: string;
      contentVersion: string;
      contentHash: string;
      finalPolicy: unknown;
      finalQuestions: unknown;
      plan: unknown;
    }[];
  };
  const entry = catalog.units.find(
    (unit) =>
      unit.unitId === unitId &&
      unit.contentVersion === contentVersion &&
      unit.contentHash === contentHash &&
      catalogHash(unit) === contentHash,
  );
  if (
    !entry ||
    entry.contentVersion !== contentVersion ||
    entry.contentHash !== contentHash ||
    !/^[a-f0-9]{64}$/.test(entry.contentHash)
  )
    throw new Error('Historical catalog identity is unavailable.');
  return entry.contentHash;
}
function loadHistoricalDeliveryFromSource(
  unitId: string,
  contentVersion: string,
  locale: (typeof LOCALES)[number],
): HistoricalDelivery {
  const prefix = locale === 'ja' ? 'public' : `public/translations/${locale}`;
  const match = /^fundamentals\.([a-z0-9-]+)$/.exec(unitId);
  if (!match) throw new Error('Historical unit identifier is invalid.');
  const delivery = findSourceJson(`${prefix}/fundamentals/delivery/`, `${match[1]}.json`, (value) => {
    const candidate = value as Partial<HistoricalDelivery>;
    return candidate.unit?.id === unitId && candidate.contentVersion === contentVersion;
  }) as HistoricalDelivery;
  if (
    delivery.unit.id !== unitId ||
    delivery.contentVersion !== contentVersion ||
    !/^[a-f0-9]{64}$/.test(delivery.contentHash)
  )
    throw new Error('Historical delivery version is unavailable.');
  delivery.catalogHash = loadHistoricalCatalogFromSource(unitId, contentVersion, delivery.contentHash);
  validateTranslation(
    locale === 'ja' ? delivery : loadHistoricalDelivery(unitId, contentVersion, 'ja'),
    delivery,
  );
  return delivery;
}

export function loadHistoricalDelivery(
  unitId: string,
  contentVersion: string,
  locale: (typeof LOCALES)[number],
): HistoricalDelivery {
  return loadStaticHistoricalDelivery(unitId, contentVersion, locale);
}

export { loadHistoricalDeliveryFromSource };
