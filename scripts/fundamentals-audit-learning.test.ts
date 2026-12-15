import { expect, test } from 'bun:test';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { withDelivery } from './fundamentals-audit-fixture-io';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { hash, ledger, root } from './fundamentals-audit-gate-fixture';

test('requires learning review for final questions but permits checkpoint not_applicable', () => {
  withDelivery(root, (temporaryRoot) => {
    const candidate = ledger(temporaryRoot);
    const finalEntry = Object.entries(candidate.entries).find(
      ([, entry]) => entry.locales.ja.learning === '確認済み',
    );
    if (!finalEntry) throw new Error('missing final evidence');
    const [id, entry] = finalEntry;
    const evidence = entry.locales.ja;
    const path = join(temporaryRoot, evidence.evidencePath);
    const text = readFileSync(path, 'utf8').replace(
      `- learning: ${evidence.learning}`,
      '- learning: not_applicable',
    );
    writeFileSync(path, text);
    evidence.learning = 'not_applicable';
    for (const other of Object.values(candidate.entries)) {
      if (other.locales.ja.evidencePath === evidence.evidencePath)
        other.locales.ja.evidenceSha256 = hash(path);
    }
    expect(() => checkFundamentalsAudit(temporaryRoot, candidate)).toThrow(
      `${id}/ja: incomplete reviewed evidence`,
    );
  });
});
