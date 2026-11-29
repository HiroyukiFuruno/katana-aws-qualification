import {
  MicrosoftIdTokenVerificationError,
  type TokenClaims,
  type TokenHeader,
} from './microsoftOidcTypes.ts';

const encoder = new TextEncoder();

function decodeBase64Url(value: string) {
  if (!/^[A-Za-z0-9_-]+$/u.test(value) || value.length % 4 === 1)
    throw new MicrosoftIdTokenVerificationError('format');
  const padded = value.replaceAll('-', '+').replaceAll('_', '/') + '==='.slice((value.length + 3) % 4);
  try {
    return Uint8Array.from(atob(padded), (character) => character.codePointAt(0) ?? 0);
  } catch {
    throw new MicrosoftIdTokenVerificationError('format');
  }
}

function object<T>(encoded: string): T {
  try {
    return JSON.parse(new TextDecoder().decode(decodeBase64Url(encoded))) as T;
  } catch (error) {
    if (error instanceof MicrosoftIdTokenVerificationError) throw error;
    throw new MicrosoftIdTokenVerificationError('format');
  }
}

export function parseMicrosoftIdToken(token: string) {
  const parts = token.split('.');
  if (parts.length !== 3 || parts.some((part) => !part))
    throw new MicrosoftIdTokenVerificationError('format');
  const header = object<TokenHeader>(parts[0]);
  const claims = object<TokenClaims>(parts[1]);
  if (
    typeof header !== 'object' ||
    header === null ||
    header.alg !== 'RS256' ||
    typeof header.kid !== 'string' ||
    !header.kid ||
    typeof claims !== 'object' ||
    claims === null
  )
    throw new MicrosoftIdTokenVerificationError('format');
  return {
    header,
    claims,
    signed: `${parts[0]}.${parts[1]}`,
    signature: decodeBase64Url(parts[2]),
  };
}

export function validMicrosoftClaims(claims: TokenClaims) {
  return (
    typeof claims.aud === 'string' &&
    typeof claims.iss === 'string' &&
    typeof claims.tid === 'string' &&
    typeof claims.sub === 'string' &&
    claims.sub.trim().length > 0 &&
    typeof claims.nonce === 'string' &&
    Number.isFinite(claims.exp) &&
    Number.isFinite(claims.nbf)
  );
}

export function constantTimeEquals(first: string, second: string) {
  const left = encoder.encode(first);
  const right = encoder.encode(second);
  let difference = left.length ^ right.length;
  for (let index = 0; index < Math.max(left.length, right.length); index += 1)
    difference |= (left[index] ?? 0) ^ (right[index] ?? 0);
  return difference === 0;
}
