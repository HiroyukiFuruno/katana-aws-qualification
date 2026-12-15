import { expect, test } from 'bun:test';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateReviewedMetadata } from './fundamentals-audit-evidence';
import { withDelivery } from './fundamentals-audit-fixture-io';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { type Asset, required } from './fundamentals-audit-gate-core';
import { hash, ledger, read, root } from './fundamentals-audit-gate-fixture';

test('rejects a changed localized prompt through the question digest', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const firstId = required(Object.keys(candidate.entries)[0], 'missing test question');
    const entry = required(candidate.entries[firstId], 'missing test entry');
    const path = join(temporaryRoot, entry.locales.en.assetPath);
    const asset = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(path);
    const question = required(
      [...asset.checkpoints, ...asset.finalQuestions].find(({ id }) => id === firstId),
      'missing localized question',
    );
    question.prompt = `${question.prompt ?? ''} changed`;
    writeFileSync(path, JSON.stringify(asset));
    const oldAssetSha = entry.locales.en.assetSha256;
    const assetSha256 = hash(path);
    entry.locales.en.assetSha256 = assetSha256;
    candidate.assets.en.units[entry.unitId].sha256 = assetSha256;
    const evidencePath = join(temporaryRoot, entry.locales.en.evidencePath);
    const evidenceText = readFileSync(evidencePath, 'utf8').replace(
      `- asset SHA: ${oldAssetSha}`,
      `- asset SHA: ${assetSha256}`,
    );
    writeFileSync(evidencePath, evidenceText);
    entry.locales.en.evidenceSha256 = hash(evidencePath);
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow('question digest mismatch');
  });
});

test('rejects duplicate evidence headings', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const firstId = required(Object.keys(candidate.entries)[0], 'missing test question');
    const evidence = required(candidate.entries[firstId], 'missing test entry').locales.ja;
    const path = join(temporaryRoot, evidence.evidencePath);
    const text = readFileSync(path, 'utf8');
    writeFileSync(path, `${text}\n${text.split('\n').slice(0, 13).join('\n')}\n`);
    evidence.evidenceSha256 = hash(path);
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow('duplicate evidence section');
  });
});

test('rejects a question ID duplicated across units', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const firstPath = join(temporaryRoot, 'public/fundamentals/delivery/cloud-concepts.json');
    const secondPath = join(temporaryRoot, 'public/fundamentals/delivery/core-services.json');
    const first = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(firstPath);
    const second = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(secondPath);
    const duplicate = required(first.finalQuestions[0], 'missing first question');
    const target = required(second.finalQuestions[0], 'missing second question');
    duplicate.id = target.id;
    writeFileSync(firstPath, JSON.stringify(first));
    candidate.assets.ja.units['fundamentals.cloud-concepts'].sha256 = hash(firstPath);
    const indexPath = join(temporaryRoot, 'public/fundamentals/delivery/index.json');
    const deliveryIndex = read<{ units: Array<{ unitId: string; finalQuestionIds: string[] }> }>(
      indexPath,
    );
    const cloud = required(
      deliveryIndex.units.find(({ unitId }) => unitId === 'fundamentals.cloud-concepts'),
      'missing cloud unit',
    );
    cloud.finalQuestionIds[0] = target.id;
    writeFileSync(indexPath, JSON.stringify(deliveryIndex));
    candidate.assets.ja.indexSha256 = hash(indexPath);
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow(
      'duplicate question ID across units',
    );
  });
});

test('requires at least one structured source URL', () => {
  const candidate = ledger();
  const firstId = required(Object.keys(candidate.entries)[0], 'missing test question');
  const evidence = required(candidate.entries[firstId], 'missing source entry').locales.ja;
  evidence.sourceUrls = [];
  expect(() => validateReviewedMetadata(firstId, 'ja', evidence)).toThrow(
    'missing structured source URLs',
  );
});

test('allows an RFC primary source while rejecting unrelated primary domains', () => {
  const candidate = ledger();
  const firstId = required(Object.keys(candidate.entries)[0], 'missing test question');
  const evidence = required(candidate.entries[firstId], 'missing source entry').locales.ja;
  evidence.awsUrl = 'https://www.rfc-editor.org/rfc/rfc768';
  evidence.sourceUrls = ['https://www.rfc-editor.org/rfc/rfc768'];
  expect(() => validateReviewedMetadata(firstId, 'ja', evidence)).not.toThrow();
  evidence.awsUrl = 'https://example.com/source';
  expect(() => validateReviewedMetadata(firstId, 'ja', evidence)).toThrow('missing AWS URL');
});

test('rejects whitespace-only AWS support evidence', () => {
  const candidate = ledger();
  const firstId = required(Object.keys(candidate.entries)[0], 'missing test question');
  const evidence = required(candidate.entries[firstId], 'missing source entry').locales.ja;
  evidence.support = ' \t\n ';
  expect(() => validateReviewedMetadata(firstId, 'ja', evidence)).toThrow(
    'missing meaning or support evidence',
  );
});

test('binds locale AWS evidence to the entry ledger URL', () => {
  const candidate = ledger();
  const firstId = required(Object.keys(candidate.entries)[0], 'missing test question');
  const entry = required(candidate.entries[firstId], 'missing test entry');
  entry.awsUrl = 'https://docs.aws.amazon.com/different/source.html';
  expect(() => checkFundamentalsAudit(root, candidate)).toThrow(
    'ledger AWS URL does not match delivery source',
  );
});
