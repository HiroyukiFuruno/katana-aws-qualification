import { expect, test } from 'bun:test';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { withDelivery } from './fundamentals-audit-fixture-io';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import type { AuditLedger } from './fundamentals-audit-gate-core';
import { type Asset, required } from './fundamentals-audit-gate-core';
import { copyDelivery, hash, index, ledger, read, root } from './fundamentals-audit-gate-fixture';
import { runFundamentalsAudit, verifyFundamentalsAwsUrls } from './fundamentals-audit-network';

test('validates the published 12-unit delivery and all 10 locales', async () => {
  const temporaryRoot = mkdtempSync(join(tmpdir(), 'kaq-fundamentals-gate-'));
  try {
    copyDelivery(root, temporaryRoot);
    expect(
      await runFundamentalsAudit(temporaryRoot, ledger(temporaryRoot), async (_url, options) => {
        expect(options?.redirect).toBe('error');
        return new Response(null, { status: 200 });
      }),
    ).toMatchObject({ total: 192, reviewed: 192, sourceUnits: 12 });
  } finally {
    rmSync(temporaryRoot, { recursive: true, force: true });
  }
});
test('rejects an empty published unit even when its ledger SHA is updated', () => {
  const mutated = ledger();
  const first = required(index.units[0], 'missing test unit');
  const firstAsset = required(mutated.assets.ja.units[first.unitId], 'missing test asset');
  firstAsset.sha256 = '0'.repeat(64);
  expect(() => checkFundamentalsAudit(root, mutated)).toThrow('file SHA-256 mismatch');
  withDelivery(root, (temporaryRoot) => {
    const path = join(temporaryRoot, 'public/fundamentals/delivery/cloud-concepts.json');
    const asset = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(path);
    asset.checkpoints = [];
    asset.finalQuestions = [];
    writeFileSync(path, JSON.stringify(asset));
    expect(() => checkFundamentalsAudit(temporaryRoot, ledger(temporaryRoot))).toThrow(
      'invalid question sequence',
    );
    cpSync(join(root, 'public/fundamentals/delivery/cloud-concepts.json'), path);
    const invalidChoice = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(path);
    const choiceQuestion = required(invalidChoice.finalQuestions[0], 'missing final question');
    const secondChoice = required(choiceQuestion.choices?.[1], 'missing second choice');
    secondChoice.id = choiceQuestion.choices?.[0]?.id ?? 'A';
    writeFileSync(path, JSON.stringify(invalidChoice));
    expect(() => checkFundamentalsAudit(temporaryRoot, ledger(temporaryRoot))).toThrow(
      'invalid question sequence',
    );
  });
});
test('rejects checkpoint/final reassignment and duplicate IDs', () => {
  withDelivery(root, (temporaryRoot) => {
    const path = join(temporaryRoot, 'public/fundamentals/delivery/cloud-concepts.json');
    const asset = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(path);
    [asset.checkpoints, asset.finalQuestions] = [asset.finalQuestions, asset.checkpoints];
    writeFileSync(path, JSON.stringify(asset));
    expect(() => checkFundamentalsAudit(temporaryRoot, ledger(temporaryRoot))).toThrow(
      'invalid question sequence',
    );
    cpSync(join(root, 'public/fundamentals/delivery/cloud-concepts.json'), path);
    const duplicate = JSON.parse(readFileSync(path, 'utf8')) as {
      checkpoints: Array<{ id: string }>;
      finalQuestions: Array<{ id: string }>;
    };
    const firstFinal = required(duplicate.finalQuestions[0], 'missing final questions');
    const secondFinal = required(duplicate.finalQuestions[1], 'missing final questions');
    secondFinal.id = firstFinal.id;
    writeFileSync(path, JSON.stringify(duplicate));
    expect(() => checkFundamentalsAudit(temporaryRoot, ledger(temporaryRoot))).toThrow(
      'invalid question sequence',
    );
  });
});
test('rejects incomplete, partial, zero-entry and missing-AWS evidence', async () => {
  const value = ledger();
  const firstId = Object.keys(value.entries)[0];
  if (!firstId) throw new Error('missing test question');
  const reject = (candidate: AuditLedger, message: string) =>
    expect(() => checkFundamentalsAudit(root, candidate)).toThrow(message);
  delete value.entries[firstId];
  reject(value, 'audit incomplete');
  const empty = ledger();
  empty.entries = {};
  reject(empty, 'audit ledger entries must not be empty');
  expect(() => checkFundamentalsAudit(root, empty, false)).toThrow(
    'audit ledger entries must not be empty',
  );
  const partial = ledger();
  const partialEntry = partial.entries[firstId];
  if (!partialEntry) throw new Error('missing partial entry');
  partialEntry.locales.en.status = 'partial';
  reject(partial, 'audit incomplete');
  partialEntry.locales.en.evidencePath = '';
  partialEntry.locales.en.evidenceSha256 = '';
  expect(checkFundamentalsAudit(root, partial, false).reviewed).toBe(0);
  const noAws = ledger();
  const noAwsEntry = noAws.entries[firstId];
  if (!noAwsEntry) throw new Error('missing AWS entry');
  noAwsEntry.locales.ja.awsUrl = 'https://example.invalid/source';
  reject(noAws, 'AWS URL ledger mismatch');
  const reachable = ledger();
  for (const entry of Object.values(reachable.entries))
    for (const evidence of Object.values(entry.locales)) evidence.status = 'reviewed';
  await expect(
    verifyFundamentalsAwsUrls(reachable, async () => new Response(null, { status: 404 })),
  ).rejects.toThrow('unreachable');
});
test('binds reviewed evidence to a non-empty ID-specific file', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const firstId = Object.keys(candidate.entries)[0];
    if (!firstId) throw new Error('missing test question');
    const entry = required(candidate.entries[firstId], 'missing test entry');
    const evidence = entry.locales.ja;
    mkdirSync(join(temporaryRoot, 'audit-evidence'), { recursive: true });
    writeFileSync(join(temporaryRoot, 'audit-evidence/empty.md'), '');
    evidence.evidencePath = 'audit-evidence/empty.md';
    evidence.evidenceSha256 = hash(join(temporaryRoot, evidence.evidencePath));
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow('empty evidence file');
    evidence.evidencePath = '../outside.md';
    evidence.evidenceSha256 = '0'.repeat(64);
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow('invalid evidence path');
  });
});
test('rejects ledger and evidence content mismatches', () => {
  for (const mutation of ['url', 'prompt'])
    withDelivery(root, (temporaryRoot) => {
      const candidate = ledger(temporaryRoot);
      const firstId = Object.keys(candidate.entries)[0];
      if (!firstId) throw new Error('missing test question');
      const evidence = candidate.entries[firstId]?.locales.ja;
      if (!evidence) throw new Error('missing test evidence');
      const path = join(temporaryRoot, evidence.evidencePath);
      let text = readFileSync(path, 'utf8');
      text =
        mutation === 'url'
          ? text.replace(evidence.awsUrl, 'https://docs.aws.amazon.com/different/source.html')
          : text.replace(`- prompt: ${evidence.prompt}\n`, '');
      writeFileSync(path, text);
      evidence.evidenceSha256 = hash(path);
      expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow(
        'incomplete evidence section',
      );
    });
});
