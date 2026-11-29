import { json, providerFailure, type RequestResult, record } from './google-support.ts';
import type { TokenResult } from './provider.ts';

const tokenEndpoint = 'https://oauth2.googleapis.com/token';
type Request = (input: RequestInfo | URL, init: RequestInit) => Promise<RequestResult>;

export async function exchangeGoogleToken(
  parameters: Record<string, string>,
  request: Request,
): Promise<TokenResult> {
  const result = await request(tokenEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(parameters).toString(),
  });
  if ('failure' in result) return result.failure;
  const body = await json(result.response);
  if (!result.response.ok)
    return record(body) && body.error === 'invalid_grant'
      ? { kind: 'reauthorization-required' }
      : providerFailure(result.response);
  return record(body) &&
    typeof body.access_token === 'string' &&
    typeof body.expires_in === 'number' &&
    Number.isSafeInteger(body.expires_in)
    ? {
        kind: 'ok',
        accessToken: body.access_token,
        refreshToken: typeof body.refresh_token === 'string' ? body.refresh_token : undefined,
        identityToken: typeof body.id_token === 'string' ? body.id_token : undefined,
        expiresIn: body.expires_in,
      }
    : { kind: 'upstream' };
}
