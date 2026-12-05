import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';
import { evaluateQualificationProgress } from './qualification-snapshot-conflict.helpers';
import { createSessions, setRealSession } from './sessions';
import { fixtureKey, gatewayOrigin } from './settings';

test('real snapshot keeps the later conflicting answer pending after q1 succeeds', async ({
  browser,
}) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    await Promise.all(pages.map((page) => page.goto('/ja/')));
    await Promise.all(pages.map((page) => acceptTermsIfNeeded(page)));
    await Promise.all(pages.map((page) => setRealSession(page, member)));
    const setup = { key: fixtureKey('anon'), origin: gatewayOrigin, userId: member.userId };
    const signatures = await evaluateQualificationProgress(pages[0], setup, 'prepare');
    await evaluateQualificationProgress(pages[1], { ...setup, q2: signatures.q2 }, 'seed-q2');
    const outcome = await evaluateQualificationProgress(
      pages[0],
      { ...setup, q1: signatures.q1, q2: signatures.q2 },
      'snapshot',
    );
    expect(outcome.code).toBe('PT412');
    expect(outcome.pending).toEqual(['saa-secure-2']);
    expect(outcome.conflict).toEqual({ operation: 'answer', questionId: 'saa-secure-2' });
    expect(outcome.savedQ1).toEqual(['b']);
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});
