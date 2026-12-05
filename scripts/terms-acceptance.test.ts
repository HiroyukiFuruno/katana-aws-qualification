import { expect, test } from 'bun:test';
import { guestTermsAcceptance, memberTermsAcceptance } from '../src/terms/acceptance';

test('guest acceptance is isolated by terms version', () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
  };
  const current = guestTermsAcceptance(storage, 'terms-publication');
  const next = guestTermsAcceptance(storage, 'preview-20261204');

  expect(current.load()).toBe(false);
  current.accept();
  expect(current.load()).toBe(true);
  expect(next.load()).toBe(false);
});

test('member acceptance uses the versioned RPC boundary and preserves idempotency', async () => {
  const accepted = new Set<string>();
  const calls: string[] = [];
  const client = {
    async rpc<T>(name: string, args: Record<string, unknown>) {
      const version = String(args.p_terms_version);
      calls.push(`${name}:${version}`);
      if (name === 'accept_terms') accepted.add(version);
      return (accepted.has(version) || false) as T;
    },
  };
  const acceptance = memberTermsAcceptance(client, 'terms-publication');

  expect(await acceptance.load()).toBe(false);
  await acceptance.accept();
  await acceptance.accept();
  expect(await acceptance.load()).toBe(true);
  expect(calls).toEqual([
    'load_terms_acceptance:terms-publication',
    'accept_terms:terms-publication',
    'accept_terms:terms-publication',
    'load_terms_acceptance:terms-publication',
  ]);
});
