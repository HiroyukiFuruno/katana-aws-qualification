import type { Ledger } from './audit-evidence';

type Question = { id: string; revision: number; correct: string };
type AuditHold = { id: string; revision: number; reason: string; sourceUrls: string[] };
type AuditHoldFile = { course: string; bank: string; holds: AuditHold[] };

const auditHoldPath = 'docs/reviews/scs-c03-audit-holds.json';

export function assertNoHeldReviewedQuestions(
  ledger: Ledger,
  expected: Map<string, Question>,
  holds: readonly AuditHold[],
) {
  for (const hold of holds) {
    const question = expected.get(hold.id);
    if (!question) throw new Error(`Unknown SCS audit hold question: ${hold.id}`);
    if (question.revision !== hold.revision) continue;
    const entry = ledger.entries.find((candidate) => candidate.id === hold.id);
    if (entry?.status === 'reviewed') {
      throw new Error(`${hold.id}@${hold.revision}: held question cannot be reviewed (${hold.reason})`);
    }
  }
}

export function loadAuditHolds(
  root: string,
  ledger: Ledger,
  readInside: (root: string, path: string) => string,
) {
  if (ledger.course !== 'scs-c03' || ledger.bank !== 'full-mock-2026-11') return [];
  const holds = JSON.parse(readInside(root, auditHoldPath)) as AuditHoldFile;
  if (holds.course !== ledger.course || holds.bank !== ledger.bank || !Array.isArray(holds.holds)) {
    throw new Error('Invalid SCS audit hold registry');
  }
  const seen = new Set<string>();
  for (const hold of holds.holds) {
    if (
      !hold ||
      typeof hold.id !== 'string' ||
      hold.id.trim().length === 0 ||
      !Number.isInteger(hold.revision) ||
      hold.revision < 1 ||
      typeof hold.reason !== 'string' ||
      hold.reason.trim().length === 0 ||
      !Array.isArray(hold.sourceUrls) ||
      hold.sourceUrls.length === 0 ||
      hold.sourceUrls.some((url) => typeof url !== 'string' || !/^https:\/\//.test(url))
    ) {
      throw new Error('Invalid SCS audit hold entry');
    }
    const key = `${hold.id}@${hold.revision}`;
    if (seen.has(key)) throw new Error(`Duplicate SCS audit hold: ${key}`);
    seen.add(key);
  }
  return holds.holds;
}
