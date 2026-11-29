import { beforeAll, expect, test } from 'bun:test';
import { MicrosoftIdTokenVerifier } from '../supabase/functions/calendar/microsoftOidcVerifier';
import type { MicrosoftAudience } from '../supabase/functions/calendar/microsoftTypes';

const tenant = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
const consumerTenant = '9188040d-6c67-4c5b-b112-36a304b66dad';
const issuer = (id: string) => `https://login.microsoftonline.com/${id}/v2.0`;
const kid = 'calendar-signing-key';
const clientId = 'calendar-client';
const nonce = 'calendar-nonce';
const now = 1_700_000_000;
const verifier = new MicrosoftIdTokenVerifier({ clientId, now: () => now });
let keyPair: CryptoKeyPair;
let publicKey: JsonWebKey;

beforeAll(async () => {
  keyPair = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  );
  publicKey = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
});

async function signedToken(tenantId: string, algorithm = 'RS256') {
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const header = encode({ alg: algorithm, kid });
  const claims = encode({
    tid: tenantId,
    iss: issuer(tenantId),
    sub: 'calendar-subject',
    aud: clientId,
    nonce,
    exp: now + 600,
    nbf: now - 60,
  });
  const body = `${header}.${claims}`;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', keyPair.privateKey, Buffer.from(body));
  return `${body}.${Buffer.from(signature).toString('base64url')}`;
}

function keys(audience: MicrosoftAudience, ...metadata: object[]) {
  return async (url: RequestInfo | URL) => {
    expect(String(url)).toBe(`https://login.microsoftonline.com/${audience}/discovery/v2.0/keys`);
    return Response.json({
      keys: metadata.map((fields) => ({
        kid,
        kty: 'RSA',
        use: 'sig',
        n: publicKey.n,
        e: publicKey.e,
        ...fields,
      })),
    });
  };
}

test('accepts the Microsoft discovery format without alg for organization and personal accounts', async () => {
  const cases = [
    { audience: 'organizations', tenantId: tenant, keyIssuer: issuer('{tenantid}') },
    { audience: 'consumers', tenantId: consumerTenant, keyIssuer: issuer(consumerTenant) },
  ] as const;
  for (const { audience, tenantId, keyIssuer } of cases) {
    const result = await verifier.verify(
      { audience, idToken: await signedToken(tenantId), nonce },
      keys(audience, { issuer: keyIssuer }),
    );
    expect(result).toEqual({ issuer: issuer(tenantId), subject: 'calendar-subject' });
  }
});

test('uses the matching issuer scope when Microsoft lists the same key ID more than once', async () => {
  const audience = 'consumers';
  const result = await verifier.verify(
    { audience, idToken: await signedToken(consumerTenant), nonce },
    keys(
      audience,
      { issuer: issuer(tenant), alg: 'RS256', n: 'invalid' },
      { issuer: issuer('{tenantid}'), alg: 'RS256' },
    ),
  );
  expect(result.issuer).toBe(issuer(consumerTenant));
});

test('rejects a signing key from another issuer or with an incompatible algorithm', async () => {
  const audience = 'organizations';
  const request = { audience, idToken: await signedToken(tenant), nonce } as const;
  for (const fields of [
    { issuer: issuer(consumerTenant), alg: 'RS256' },
    { issuer: issuer('{tenantid}'), alg: 'RS512' },
    {},
  ]) {
    await expect(verifier.verify(request, keys(audience, fields))).rejects.toMatchObject({
      kind: 'signature',
    });
  }
  const wrongAlgorithm = await signedToken(tenant, 'RS512');
  await expect(
    verifier.verify({ ...request, idToken: wrongAlgorithm }, keys(audience, { issuer: issuer(tenant) })),
  ).rejects.toMatchObject({ kind: 'format' });
});
