import {
  type FetchLike,
  type MicrosoftAudience,
  MicrosoftGraphError,
  type MicrosoftTokens,
} from './microsoftTypes.ts';
import { readRetryAfter } from './provider.ts';

const graphOrigin = 'https://graph.microsoft.com';
const graphBase = `${graphOrigin}/v1.0`;
export const microsoftScopes = ['openid', 'offline_access', 'Calendars.ReadWrite'] as const;

export function microsoftAuthority(audience: MicrosoftAudience) {
  return `https://login.microsoftonline.com/${audience}/oauth2/v2.0`;
}

export function httpsRedirectUri(value: string) {
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new TypeError('redirectUri must use HTTPS');
  return url.toString();
}

export function graphUrl(path: string) {
  return new URL(`${graphBase}${path}`);
}

export function nextGraphPage(value: string) {
  const url = new URL(value);
  if (url.origin !== graphOrigin || !url.pathname.startsWith('/v1.0/'))
    throw new MicrosoftGraphError('protocol', 502);
  return url;
}

export function bearer(accessToken: string) {
  if (!accessToken) throw new TypeError('accessToken is required');
  return { Authorization: `Bearer ${accessToken}` };
}

export async function request(
  fetcher: FetchLike,
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs = 10_000,
) {
  const timeout = AbortSignal.timeout(timeoutMs);
  const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
  try {
    return await fetcher(input, { ...init, signal });
  } catch {
    throw new MicrosoftGraphError(timeout.aborted ? 'timeout' : 'transient', 503);
  }
}

export async function graphError(response: Response): Promise<MicrosoftGraphError> {
  let code = '';
  try {
    const body: unknown = await response.json();
    if (typeof body === 'object' && body !== null && 'error' in body) {
      const error = body.error;
      if (typeof error === 'string') code = error;
      else if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        typeof error.code === 'string'
      )
        code = error.code;
    }
  } catch {}
  const kind =
    response.status === 401 || code === 'InvalidAuthenticationToken'
      ? 'token_expired'
      : response.status === 429
        ? 'throttled'
        : response.status >= 500
          ? 'transient'
          : response.status === 404
            ? 'calendar_unavailable'
            : response.status === 403
              ? 'permission_denied'
              : response.status === 400 && (code === 'invalid_grant' || code === 'interaction_required')
                ? 'consent_required'
                : 'rejected';
  return new MicrosoftGraphError(
    kind,
    response.status,
    response.status === 429 ? readRetryAfter(response.headers.get('Retry-After')) : undefined,
  );
}

export async function exchangeMicrosoftToken(
  audience: MicrosoftAudience,
  clientId: string,
  clientSecret: string,
  body: URLSearchParams,
  fetcher: FetchLike,
  requireIdToken = false,
): Promise<MicrosoftTokens> {
  body.set('client_id', clientId);
  body.set('client_secret', clientSecret);
  body.set('scope', microsoftScopes.join(' '));
  const response = await request(fetcher, `${microsoftAuthority(audience)}/token`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!response.ok) throw await graphError(response);
  const value: unknown = await response.json();
  if (
    typeof value !== 'object' ||
    value === null ||
    !('access_token' in value) ||
    typeof value.access_token !== 'string' ||
    !('refresh_token' in value) ||
    typeof value.refresh_token !== 'string' ||
    !('expires_in' in value) ||
    typeof value.expires_in !== 'number'
  )
    throw new MicrosoftGraphError('protocol', 502);
  const idToken = 'id_token' in value && typeof value.id_token === 'string' ? value.id_token : undefined;
  if (requireIdToken && !idToken) throw new MicrosoftGraphError('protocol', 502);
  return {
    accessToken: value.access_token,
    refreshToken: value.refresh_token,
    ...(idToken ? { idToken } : {}),
    expiresInSeconds: value.expires_in,
  };
}
