import { expect, test } from 'bun:test';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { ledger, root } from './fundamentals-audit-gate-fixture';

test('rejects an unknown evidence status at runtime', () => {
  const candidate = ledger();
  const firstId = Object.keys(candidate.entries)[0];
  if (!firstId) throw new Error('missing test question');
  const entry = candidate.entries[firstId];
  if (!entry) throw new Error('missing test entry');
  entry.locales.ja.status = 'done' as never;
  expect(() => checkFundamentalsAudit(root, candidate, false)).toThrow('unknown evidence status');
});

test('evaluates the fixed ten locales even when the asset map has an extra key', () => {
  const candidate = ledger();
  Object.assign(candidate.assets, { extra: candidate.assets.ja });
  expect(checkFundamentalsAudit(root, candidate, false)).toMatchObject({ total: 192 });
});
