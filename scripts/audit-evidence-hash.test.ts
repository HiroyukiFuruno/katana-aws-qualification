import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { checkAuditEvidence } from './audit-evidence';
import { createAuditEvidenceFixture } from './audit-evidence-test-fixture';

test('rejects missing, wrong, and tampered reviewed evidence hashes', () => {
  const fixture = createAuditEvidenceFixture({
    prefix: 'kaq-audit-evidence-hash-',
    content: JSON.stringify([{ id: 'one', revision: 1, correct: ['D'] }]),
    reviewedId: 'one',
    revision: 1,
    answer: 'D',
  });
  try {
    const evidence = readFileSync(fixture.evidencePath, 'utf8');
    const evidenceSha256 = createHash('sha256').update(evidence).digest('hex');
    const base = {
      course: 'example',
      bank: 'mock',
      assets: fixture.assets,
      entries: [{ id: 'one', status: 'reviewed' as const, evidence: 'evidence.md', evidenceSha256 }],
    };
    expect(checkAuditEvidence(fixture.root, base).reviewed).toBe(1);
    expect(() =>
      checkAuditEvidence(fixture.root, {
        ...base,
        entries: [{ id: 'one', status: 'reviewed' as const, evidence: 'evidence.md' }],
      }),
    ).toThrow('missing evidence SHA-256');
    expect(() =>
      checkAuditEvidence(fixture.root, {
        ...base,
        entries: [{ ...base.entries[0], evidenceSha256: '0'.repeat(64) }],
      }),
    ).toThrow('evidence changed');
    writeFileSync(fixture.evidencePath, `${evidence}\n# tampered\n`);
    expect(() => checkAuditEvidence(fixture.root, base)).toThrow('evidence changed');
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});
