import { expect, test } from 'bun:test';
import { GoogleIdTokenVerifier } from '../supabase/functions/calendar/google-oidc';

const encoder = new TextEncoder();
const audience = 'calendar-client.apps.googleusercontent.com';
const nonce = 'nonce-from-common-state';
const base64url = (value: ArrayBuffer | string) =>
  Buffer.from(value instanceof ArrayBuffer ? new Uint8Array(value) : value).toString('base64url');

async function signedToken(
  privateKey: CryptoKey,
  claims: Record<string, unknown>,
  header: Record<string, unknown> = { alg: 'RS256', kid: 'google-key', typ: 'JWT' },
) {
  const payload = {
    iss: 'https://accounts.google.com',
    aud: audience,
    nonce,
    exp: 2_000_000_000,
    sub: 'google-subject',
    ...claims,
  };
  const body = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, encoder.encode(body));
  return `${body}.${base64url(signature)}`;
}

async function verifier() {
  const keys = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  );
  const publicJwk = await crypto.subtle.exportKey('jwk', keys.publicKey);
  const calls: string[] = [];
  const identity = new GoogleIdTokenVerifier(
    audience,
    async (input) => {
      calls.push(String(input));
      return Response.json({ keys: [{ ...publicJwk, kid: 'google-key', alg: 'RS256', use: 'sig' }] });
    },
    () => 1_700_000_000_000,
  );
  return { calls, identity, privateKey: keys.privateKey };
}

test('verifies a Google RS256 token from the fixed JWKS endpoint and returns only issuer and subject', async () => {
  const { calls, identity, privateKey } = await verifier();
  expect(await identity.verify(await signedToken(privateKey, {}), nonce)).toEqual({
    kind: 'ok',
    issuer: 'https://accounts.google.com',
    subject: 'google-subject',
  });
  expect(calls).toEqual(['https://www.googleapis.com/oauth2/v3/certs']);
});

test('accepts Google’s alternate issuer form but returns the canonical provider issuer', async () => {
  const { identity, privateKey } = await verifier();
  expect(
    await identity.verify(await signedToken(privateKey, { iss: 'accounts.google.com' }), nonce),
  ).toEqual({
    kind: 'ok',
    issuer: 'https://accounts.google.com',
    subject: 'google-subject',
  });
});

test('rejects wrong signature, algorithm, issuer, audience, nonce, expiry, and subject', async () => {
  const { identity, privateKey } = await verifier();
  const invalid = [
    (token: string) => `${token}x`,
    () => signedToken(privateKey, {}, { alg: 'HS256', kid: 'google-key', typ: 'JWT' }),
    () => signedToken(privateKey, { iss: 'https://evil.example' }),
    () => signedToken(privateKey, { aud: 'other-client' }),
    () => signedToken(privateKey, { nonce: 'other-nonce' }),
    () => signedToken(privateKey, { exp: 1 }),
    () => signedToken(privateKey, { sub: '' }),
  ];
  expect((await identity.verify(invalid[0](await signedToken(privateKey, {})), nonce)).kind).toBe(
    'invalid-id-token',
  );
  for (const create of invalid.slice(1)) {
    expect((await identity.verify(await create(), nonce)).kind).toBe('invalid-id-token');
  }
});

test('does not trust an unrecognized key or unavailable JWKS endpoint', async () => {
  const { privateKey } = await verifier();
  const unknown = new GoogleIdTokenVerifier(audience, async () => Response.json({ keys: [] }));
  expect((await unknown.verify(await signedToken(privateKey, {}), nonce)).kind).toBe('invalid-id-token');
  const unavailable = new GoogleIdTokenVerifier(
    audience,
    async () => new Response(null, { status: 503 }),
  );
  expect(await unavailable.verify(await signedToken(privateKey, {}), nonce)).toEqual({
    kind: 'upstream',
  });
});

test('a stalled JWKS body cannot indefinitely block identity verification', async () => {
  const { privateKey } = await verifier();
  const server = Bun.serve({
    port: 0,
    fetch: () =>
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode('{"keys":'));
          },
        }),
      ),
  });
  try {
    const identity = new GoogleIdTokenVerifier(
      audience,
      (_input, init) => fetch(server.url, init),
      () => 1_700_000_000_000,
      100,
    );
    expect(await identity.verify(await signedToken(privateKey, {}), nonce)).toEqual({
      kind: 'upstream',
    });
  } finally {
    server.stop(true);
  }
}, 3_000);
