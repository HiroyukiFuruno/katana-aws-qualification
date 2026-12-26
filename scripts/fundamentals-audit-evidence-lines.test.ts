import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validateEvidenceFile } from './fundamentals-audit-evidence';
import type { AuditLedger } from './fundamentals-audit-gate-core';

test('checks every evidence line exactly and binds its hash to the original bytes', () => {
  const ledger = JSON.parse(
    readFileSync('docs/reviews/20261216-fundamentals-audit-ledger.json', 'utf8'),
  ) as AuditLedger;
  const first = Object.entries(ledger.entries)[0];
  if (!first) throw new Error('missing audit fixture');
  const [id, { locales, unitId, revision, correct }] = first;
  const evidence = { ...locales.ja, evidencePath: 'proof.md' };
  const text = readFileSync(locales.ja.evidencePath, 'utf8').replace(/\r?\n/g, '\r\n');
  const temporaryRoot = mkdtempSync(join(tmpdir(), 'kaq-audit-lines-'));
  const file = join(temporaryRoot, evidence.evidencePath);
  function bind(value: string) {
    writeFileSync(file, value);
    evidence.evidenceSha256 = createHash('sha256').update(value).digest('hex');
  }
  const validate = () =>
    validateEvidenceFile(
      realpathSync.native(temporaryRoot),
      evidence,
      { id, unitId, revision, correct },
      'ja',
    );
  try {
    bind(text);
    validate();
    writeFileSync(file, text.replaceAll('\r\n', '\n'));
    expect(validate).toThrow('file SHA-256 mismatch');
    const fields = [
      'locale',
      'revision',
      'correct',
      'asset SHA',
      'question SHA',
      'source URLs',
      'AWS URL',
      'display URL',
      'display sources',
      'support',
      'meaning',
      'prompt',
      'choices',
      'explanation',
      'answer',
      'learning',
    ];
    for (const field of fields) {
      const prefix = `- ${field}: `;
      const line = text.split('\r\n').find((part) => part.startsWith(prefix));
      if (!line) throw new Error(`missing fixture field ${field}`);
      bind(text.replace(line, `${line}x`));
      expect(validate).toThrow('incomplete evidence section');
    }
  } finally {
    rmSync(temporaryRoot, { recursive: true, force: true });
  }
});
