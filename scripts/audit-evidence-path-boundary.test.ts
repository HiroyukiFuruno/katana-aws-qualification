import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkAuditEvidence } from './audit-evidence';
import { createAuditEvidenceFixture } from './audit-evidence-test-fixture';

test('rejects evidence paths that escape the audit root', () => {
  const fixture = createAuditEvidenceFixture({
    prefix: 'kaq-audit-path-boundary-',
    content: JSON.stringify([{ id: 'one', revision: 1, correct: ['D'] }]),
    reviewedId: 'one',
    revision: 1,
    answer: 'D',
  });
  const evidence = readFileSync(fixture.evidencePath, 'utf8');
  const evidenceSha256 = createHash('sha256').update(evidence).digest('hex');
  const base = {
    course: 'example',
    bank: 'mock',
    assets: fixture.assets,
    entries: [{ id: 'one', status: 'reviewed' as const, evidence: 'evidence.md', evidenceSha256 }],
  };
  const outsidePath = join(fixture.root, '..', 'kaq-audit-path-boundary-outside.md');
  const symlinkPath = join(fixture.root, 'evidence-link.md');
  try {
    writeFileSync(outsidePath, evidence);
    expect(() =>
      checkAuditEvidence(fixture.root, {
        ...base,
        entries: [{ ...base.entries[0], evidence: '../kaq-audit-path-boundary-outside.md' }],
      }),
    ).toThrow('Invalid path');
    expect(() =>
      checkAuditEvidence(fixture.root, {
        ...base,
        entries: [{ ...base.entries[0], evidence: '/etc/hosts' }],
      }),
    ).toThrow('Invalid path');

    symlinkSync(outsidePath, symlinkPath);
    expect(() =>
      checkAuditEvidence(fixture.root, {
        ...base,
        entries: [{ ...base.entries[0], evidence: 'evidence-link.md' }],
      }),
    ).toThrow('Invalid path');
  } finally {
    unlinkSync(outsidePath);
    rmSync(fixture.root, { recursive: true, force: true });
  }
});
