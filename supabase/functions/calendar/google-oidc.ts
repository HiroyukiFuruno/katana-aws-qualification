import { record } from './google-support.ts';
import type { Fetcher, IdentityResult } from './provider.ts';

const issuer = 'https://accounts.google.com';
const googleIssuers = new Set([issuer, 'accounts.google.com']);
const jwksEndpoint = 'https://www.googleapis.com/oauth2/v3/certs';
const decoder = new TextDecoder();

type Clock = () => number;

function bytes(value: string) {
  if (!/^[A-Za-z0-9_-]+$/u.test(value)) return null;
  try {
    const base64 = value
      .replace(/-/gu, '+')
      .replace(/_/gu, '/')
      .padEnd(Math.ceil(value.length / 4) * 4, '=');
    return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
  } catch {
    return null;
  }
}

function claim(value: string) {
  const decoded = bytes(value);
  if (!decoded) return null;
  try {
    const parsed: unknown = JSON.parse(decoder.decode(decoded));
    return record(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function validClaims(value: Record<string, unknown>, audience: string, nonce: string, now: number) {
  return (
    typeof value.iss === 'string' &&
    googleIssuers.has(value.iss) &&
    value.aud === audience &&
    value.nonce === nonce &&
    typeof value.exp === 'number' &&
    Number.isSafeInteger(value.exp) &&
    value.exp > Math.floor(now / 1000) &&
    typeof value.sub === 'string' &&
    value.sub.length > 0 &&
    value.sub.length <= 255
  );
}

function jwk(value: unknown, kid: string): JsonWebKey | null {
  if (!record(value) || !Array.isArray(value.keys)) return null;
  const selected = value.keys.find(
    (key) =>
      record(key) &&
      key.kid === kid &&
      key.kty === 'RSA' &&
      key.alg === 'RS256' &&
      key.use === 'sig' &&
      typeof key.n === 'string' &&
      typeof key.e === 'string',
  );
  return selected ? (selected as JsonWebKey) : null;
}

export class GoogleIdTokenVerifier {
  constructor(
    private readonly audience: string,
    private readonly fetcher: Fetcher = fetch,
    private readonly clock: Clock = Date.now,
    private readonly timeoutMs = 10_000,
  ) {}

  async verify(token: string, nonce: string): Promise<IdentityResult> {
    const parts = token.split('.');
    const header = parts.length === 3 ? claim(parts[0]) : null;
    const claims = parts.length === 3 ? claim(parts[1]) : null;
    const signature = parts.length === 3 ? bytes(parts[2]) : null;
    if (!header || !claims || !signature || header.alg !== 'RS256' || typeof header.kid !== 'string')
      return { kind: 'invalid-id-token' };
    if (!validClaims(claims, this.audience, nonce, this.clock())) return { kind: 'invalid-id-token' };
    const response = await this.jwks();
    if (response instanceof Response === false) return response;
    if (!response.ok) return { kind: 'upstream' };
    const key = jwk(await response.json().catch(() => null), header.kid);
    if (!key) return { kind: 'invalid-id-token' };
    try {
      const imported = await crypto.subtle.importKey(
        'jwk',
        key,
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
        false,
        ['verify'],
      );
      const signed = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
      if (!(await crypto.subtle.verify('RSASSA-PKCS1-v1_5', imported, signature, signed)))
        return { kind: 'invalid-id-token' };
    } catch {
      return { kind: 'invalid-id-token' };
    }
    return { kind: 'ok', issuer, subject: claims.sub as string };
  }

  private async jwks(): Promise<Response | IdentityResult> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      return await this.fetcher(jwksEndpoint, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
    } catch {
      return { kind: controller.signal.aborted ? 'timeout' : 'network' };
    } finally {
      clearTimeout(timer);
    }
  }
}
