import { request } from './microsoftHttp.ts';
import { MicrosoftIdTokenVerificationError } from './microsoftOidcTypes.ts';
import type { FetchLike, MicrosoftAudience } from './microsoftTypes.ts';

const host = 'https://login.microsoftonline.com';

export function microsoftIssuer(tenant: string) {
  return `${host}/${tenant}/v2.0`;
}

export async function microsoftSigningKey(
  { audience, kid, issuer }: { audience: MicrosoftAudience; kid: string; issuer: string },
  fetcher: FetchLike,
) {
  let response: Response;
  try {
    response = await request(fetcher, `${host}/${audience}/discovery/v2.0/keys`);
  } catch {
    throw new MicrosoftIdTokenVerificationError('key_unavailable');
  }
  if (!response.ok) throw new MicrosoftIdTokenVerificationError('key_unavailable');
  let document: unknown;
  try {
    document = await response.json();
  } catch {
    throw new MicrosoftIdTokenVerificationError('key_unavailable');
  }
  if (
    typeof document !== 'object' ||
    document === null ||
    !('keys' in document) ||
    !Array.isArray(document.keys)
  )
    throw new MicrosoftIdTokenVerificationError('key_unavailable');
  const jwk = document.keys.find(
    (key): key is JsonWebKey =>
      typeof key === 'object' &&
      key !== null &&
      'kid' in key &&
      key.kid === kid &&
      'kty' in key &&
      key.kty === 'RSA' &&
      'use' in key &&
      key.use === 'sig' &&
      (!('alg' in key) || key.alg === 'RS256') &&
      'issuer' in key &&
      (key.issuer === microsoftIssuer('{tenantid}') || key.issuer === issuer),
  );
  if (!jwk) throw new MicrosoftIdTokenVerificationError('signature');
  try {
    return await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify'],
    );
  } catch {
    throw new MicrosoftIdTokenVerificationError('signature');
  }
}
