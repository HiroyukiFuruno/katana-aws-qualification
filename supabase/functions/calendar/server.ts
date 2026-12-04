import type { CalendarPrincipal } from './authorization.ts';
import type { Fetcher } from './provider.ts';

type Environment = { apiUrl: string; publicKey: string; serviceRoleKey: string };
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu;

function object(value: unknown) {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function sessionClaims(token: string) {
  const segment = token.split('.')[1];
  const base64 = segment.replaceAll('-', '+').replaceAll('_', '/');
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
  const decoded = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
  return object(JSON.parse(new TextDecoder().decode(decoded)));
}

export class CalendarStorageError extends Error {
  constructor(readonly code: string | undefined) {
    super('Calendar storage request failed.');
  }
}

export async function authorizeCalendarPrincipal(
  request: Request,
  env: Environment,
  fetcher: Fetcher = fetch,
): Promise<CalendarPrincipal | undefined> {
  const authorization = request.headers.get('Authorization') ?? '';
  const token = authorization.match(/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/iu)?.[1];
  if (!token || token.length > 8192) return undefined;
  const result = await fetcher(new URL('/auth/v1/user', env.apiUrl), {
    headers: { apikey: env.publicKey, Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10000),
  });
  if (result.status === 401 || result.status === 403) return undefined;
  if (!result.ok) throw new Error('Calendar identity service is unavailable.');
  const account = object(await result.json());
  const claims = sessionClaims(token);
  const owner = account?.id;
  const sessionId = claims?.session_id;
  if (
    typeof owner !== 'string' ||
    !uuid.test(owner) ||
    claims?.sub !== owner ||
    typeof sessionId !== 'string' ||
    !uuid.test(sessionId)
  )
    return undefined;
  return { owner, sessionId };
}

export function calendarRpc(env: Environment, fetcher: Fetcher = fetch) {
  return async (name: string, args: Record<string, unknown>) => {
    if (!/^calendar_[a-z_]+$/u.test(name)) throw new Error('Invalid calendar RPC.');
    const response = await fetcher(new URL(`/rest/v1/rpc/${name}`, env.apiUrl), {
      method: 'POST',
      headers: {
        apikey: env.serviceRoleKey,
        Authorization: `Bearer ${env.serviceRoleKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(10000),
    });
    const value: unknown = response.status === 204 ? null : await response.json();
    if (!response.ok) {
      const code = object(value)?.code;
      throw new CalendarStorageError(typeof code === 'string' ? code : undefined);
    }
    return value;
  };
}
