import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { checkAuditEvidence } from './audit-evidence';
import { reviewedSourceUrls } from './audit-evidence-sources';
import { createAuditEvidenceFixture, writeAuditEvidenceLedger } from './audit-evidence-test-fixture';

const supplement = 'https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/';

function createKubernetesFixture(prefix: string, revision = 1, id = 'scs-c03-d2-022') {
  return createAuditEvidenceFixture({
    prefix,
    content: JSON.stringify([{ id, revision, correct: ['C'] }]),
    reviewedId: id,
    revision,
    answer: 'C',
    course: 'scs-c03',
    bank: 'full-mock-2026-11',
    sourceUrl: 'https://docs.aws.amazon.com/eks/latest/userguide/pod-configuration.html',
  });
}

function reviewedLedger(fixture: ReturnType<typeof createKubernetesFixture>, id: string) {
  const entry = { id, status: 'reviewed' as const, evidence: 'evidence.md' } as {
    id: string;
    status: 'reviewed';
    evidence: string;
    evidenceSha256?: string;
  };
  Object.defineProperty(entry, 'evidenceSha256', {
    enumerable: true,
    get: () => createHash('sha256').update(readFileSync(fixture.evidencePath, 'utf8')).digest('hex'),
  });
  return {
    course: 'scs-c03',
    bank: 'full-mock-2026-11',
    assets: fixture.assets,
    entries: [entry],
  };
}

function d2022Evidence(path: string): string {
  return readFileSync(path, 'utf8').replace(
    '\n|ja|',
    `\n- Kubernetes補助一次根拠: ${supplement} — bound Pod token validity\n|ja|`,
  );
}

test('d2-022 accepts only the pinned Kubernetes supplement with AWS EKS context', () => {
  const fixture = createKubernetesFixture('kaq-kubernetes-source-');
  try {
    writeFileSync(fixture.evidencePath, d2022Evidence(fixture.evidencePath));
    const ledger = reviewedLedger(fixture, 'scs-c03-d2-022');
    expect(checkAuditEvidence(fixture.root, ledger)).toEqual({ total: 1, reviewed: 1, pending: 0 });
    const ledgerPath = writeAuditEvidenceLedger(fixture, ledger.entries);
    expect(reviewedSourceUrls(fixture.root, JSON.parse(readFileSync(ledgerPath, 'utf8')))).toEqual([
      'https://docs.aws.amazon.com/eks/latest/userguide/pod-configuration.html',
      supplement,
    ]);
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});

test('d2-022 rejects a forged Kubernetes domain and a future revision', () => {
  const fixture = createKubernetesFixture('kaq-kubernetes-source-negative-');
  try {
    const ledger = reviewedLedger(fixture, 'scs-c03-d2-022');
    writeFileSync(
      fixture.evidencePath,
      d2022Evidence(fixture.evidencePath).replace(
        supplement,
        supplement.replace('kubernetes.io/', 'kubernetes.io.evil/'),
      ),
    );
    expect(() => checkAuditEvidence(fixture.root, ledger)).toThrow('missing AWS source');
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});

test('d2-022 rejects empty source descriptions', () => {
  const fixture = createKubernetesFixture('kaq-kubernetes-source-empty-');
  try {
    const ledger = reviewedLedger(fixture, 'scs-c03-d2-022');
    writeFileSync(
      fixture.evidencePath,
      d2022Evidence(fixture.evidencePath).replace('bound Pod token validity', '   '),
    );
    expect(() => checkAuditEvidence(fixture.root, ledger)).toThrow('missing AWS source');
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});

test('non-current revisions and other IDs reject Kubernetes supplement impersonation', () => {
  const revisionTwo = createKubernetesFixture('kaq-kubernetes-source-revision-two-', 2);
  const otherId = createKubernetesFixture('kaq-kubernetes-source-other-id-', 1, 'one');
  try {
    const revisionTwoLedger = reviewedLedger(revisionTwo, 'scs-c03-d2-022');
    expect(checkAuditEvidence(revisionTwo.root, revisionTwoLedger)).toEqual({
      total: 1,
      reviewed: 1,
      pending: 0,
    });
    writeFileSync(revisionTwo.evidencePath, d2022Evidence(revisionTwo.evidencePath));
    expect(() => checkAuditEvidence(revisionTwo.root, revisionTwoLedger)).toThrow('missing AWS source');

    const otherLedger = reviewedLedger(otherId, 'one');
    writeFileSync(
      otherId.evidencePath,
      d2022Evidence(otherId.evidencePath).replace(
        '- Kubernetes補助一次根拠:',
        '* Kubernetes補助一次根拠:',
      ),
    );
    expect(() => checkAuditEvidence(otherId.root, otherLedger)).toThrow('missing AWS source');
  } finally {
    rmSync(revisionTwo.root, { recursive: true, force: true });
    rmSync(otherId.root, { recursive: true, force: true });
  }
});

test('rejects wildcard Kubernetes bullets and unpinned supplements', () => {
  const fixture = createKubernetesFixture('kaq-kubernetes-source-extra-');
  try {
    const ledger = reviewedLedger(fixture, 'scs-c03-d2-022');
    const wildcard = d2022Evidence(fixture.evidencePath).replace(
      '- Kubernetes補助一次根拠:',
      '* Kubernetes補助一次根拠:',
    );
    writeFileSync(fixture.evidencePath, wildcard);
    expect(() => checkAuditEvidence(fixture.root, ledger)).toThrow('missing AWS source');
    writeFileSync(
      fixture.evidencePath,
      `${d2022Evidence(fixture.evidencePath)}\n- Kubernetes補助一次根拠: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/ — alternate`,
    );
    expect(() => checkAuditEvidence(fixture.root, ledger)).toThrow('missing AWS source');
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});
