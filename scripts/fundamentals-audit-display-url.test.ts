import { expect, test } from 'bun:test';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import { withDelivery } from './fundamentals-audit-fixture-io';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { LOCALES } from './fundamentals-audit-gate-core';
import { hash, ledger, root } from './fundamentals-audit-gate-fixture';

const first = (value: ReturnType<typeof ledger>) => {
  const id = Object.keys(value.entries)[0];
  if (!id) throw new Error('missing fixture entry');
  const entry = value.entries[id];
  if (!entry) throw new Error(`missing entry ${id}`);
  return { entry, id };
};

test('requires a locale-specific display URL in the evidence section', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const { entry } = first(candidate);
    const evidence = entry.locales.ja;
    const path = join(temporaryRoot, evidence.evidencePath);
    const next = readFileSync(path, 'utf8').replace(`- display URL: ${evidence.displayUrl}\n`, '');
    writeFileSync(path, next);
    evidence.evidenceSha256 = hash(path);
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow(
      'incomplete evidence section',
    );
  });
});

test('rejects locale delivery source drift from the evidence source', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const { entry, id } = first(candidate);
    const record = candidate.assets.en.units[entry.unitId];
    const path = join(temporaryRoot, record.path);
    const asset = JSON.parse(readFileSync(path, 'utf8')) as {
      checkpoints: Array<{ id: string; source?: { label: string; url: string } }>;
      finalQuestions: Array<{ id: string; source?: { label: string; url: string } }>;
    };
    const question = [...asset.checkpoints, ...asset.finalQuestions].find((item) => item.id === id);
    if (!question) throw new Error(`missing localized question ${id}`);
    question.source = { label: 'drifted source', url: 'https://docs.aws.amazon.com/drifted.html' };
    writeFileSync(path, JSON.stringify(asset));
    const assetHash = hash(path);
    record.sha256 = assetHash;
    for (const item of Object.values(candidate.entries))
      if (item.unitId === entry.unitId) item.locales.en.assetSha256 = assetHash;
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow(
      'localized delivery source mismatch',
    );
  });
});

test('rejects swapped locale display URLs and preserves aliased source URLs', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const { entry } = first(candidate);
    const evidence = entry.locales.ja;
    const path = join(temporaryRoot, evidence.evidencePath);
    const wrong = `${entry.locales.en.displayUrl}/wrong`;
    const text = readFileSync(path, 'utf8').replace(
      `- display URL: ${evidence.displayUrl}`,
      `- display URL: ${wrong}`,
    );
    writeFileSync(path, text);
    evidence.displayUrl = wrong;
    evidence.evidenceSha256 = hash(path);
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow('display URL mismatch');

    const alias = 'https://docs.aws.amazon.com/waf/latest/developerguide/fms-starting.html';
    const canonical = sourceDocumentationUrl(alias);
    const restored = ledger(temporaryRoot);
    const restoredEntry = first(restored).entry;
    const sourcePath = join(temporaryRoot, restored.assets.ja.units[restoredEntry.unitId].path);
    const sourceAsset = JSON.parse(readFileSync(sourcePath, 'utf8')) as {
      checkpoints: Array<{ id: string; source?: { label: string; url: string } }>;
      finalQuestions: Array<{ id: string; source?: { label: string; url: string } }>;
    };
    const sourceQuestion = [...sourceAsset.checkpoints, ...sourceAsset.finalQuestions].find(
      (question) => question.id === first(restored).id,
    );
    if (!sourceQuestion) throw new Error('missing source question');
    sourceQuestion.source = { label: 'aliased source', url: alias };
    writeFileSync(sourcePath, JSON.stringify(sourceAsset));
    const sourceHash = hash(sourcePath);
    restored.assets.ja.units[restoredEntry.unitId].sha256 = sourceHash;
    for (const item of Object.values(restored.entries))
      if (item.unitId === restoredEntry.unitId) item.locales.ja.assetSha256 = sourceHash;
    restoredEntry.awsUrl = alias;
    for (const locale of LOCALES) {
      const restoredEvidence = restoredEntry.locales[locale];
      const restoredPath = join(temporaryRoot, restoredEvidence.evidencePath);
      const localized = sourceDocumentationUrl(alias);
      let restoredText = readFileSync(restoredPath, 'utf8');
      restoredText = restoredText
        .replace(`- AWS URL: ${restoredEvidence.awsUrl}`, `- AWS URL: ${alias}`)
        .replace(`- source URLs: ${restoredEvidence.sourceUrls.join('|')}`, `- source URLs: ${alias}`)
        .replace(`- display URL: ${restoredEvidence.displayUrl}`, `- display URL: ${localized}`);
      writeFileSync(restoredPath, restoredText);
      const restoredHash = hash(restoredPath);
      for (const item of Object.values(restored.entries))
        item.locales[locale].evidenceSha256 = restoredHash;
      restoredEvidence.awsUrl = alias;
      restoredEvidence.displayUrl = localized;
      restoredEvidence.sourceUrls = [alias];
    }
    expect(sourceQuestion.source?.url).toBe(alias);
    expect(restoredEntry.locales.ja.awsUrl).toBe(alias);
    expect(restoredEntry.locales.ja.displayUrl).toBe(canonical);
  });
});
