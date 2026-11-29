import { expect, test } from 'bun:test';
import {
  calendarDigest,
  createCalendarVault,
  newCalendarAuthorization,
} from '../supabase/functions/calendar/secrets';

const testKey = btoa('k'.repeat(32)).replace(/=+$/u, '');
const owner = { owner: 'test-owner', provider: 'google', purpose: 'refresh-token' } as const;

test('calendar vault uses distinct encryption and binds credentials to member, provider, and purpose', async () => {
  const vault = await createCalendarVault(testKey);
  const first = await vault.seal('synthetic refresh token', owner);
  const again = await vault.seal('synthetic refresh token', owner);
  expect(first).not.toContain('synthetic');
  expect(first).not.toBe(again);
  await expect(vault.open(first, owner)).resolves.toBe('synthetic refresh token');
  await expect(vault.open(first, { ...owner, owner: 'another-owner' })).rejects.toThrow();
  await expect(vault.open(first, { ...owner, provider: 'outlook' })).rejects.toThrow();
  await expect(vault.open(first, { ...owner, purpose: 'pkce-verifier' })).rejects.toThrow();
  await expect(vault.open(`v2.${first}`, owner)).rejects.toThrow('Invalid encrypted');
});

test('calendar state, PKCE challenge, and nonce use independent cryptographic values', async () => {
  const first = await newCalendarAuthorization();
  const second = await newCalendarAuthorization();
  const values = [first.state, first.verifier, first.nonce, second.state, second.verifier, second.nonce];
  expect(new Set(values).size).toBe(values.length);
  expect(values.every((value) => /^[A-Za-z0-9_-]{43}$/u.test(value))).toBe(true);
  await expect(calendarDigest(first.state)).resolves.toBe(first.stateHash);
  await expect(calendarDigest(first.verifier)).resolves.toBe(first.challenge);
});
