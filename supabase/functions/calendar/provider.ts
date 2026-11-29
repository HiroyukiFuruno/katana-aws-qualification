export type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export type ProviderFailure =
  | { kind: 'network' | 'timeout' | 'unauthorized' | 'forbidden' | 'not-found' | 'upstream' }
  | { kind: 'throttled'; retryAfterSeconds?: number };

export type TokenResult =
  | { kind: 'ok'; accessToken: string; refreshToken?: string; identityToken?: string; expiresIn: number }
  | { kind: 'reauthorization-required' }
  | ProviderFailure;

export type CalendarListResult =
  | { kind: 'ok'; calendars: { id: string; name: string }[] }
  | ProviderFailure;

export type CalendarEvent = {
  calendarId: string;
  eventId: string;
  sourceKey: string;
  summary: string;
  url: string;
  timeZone?: string;
  start: { date: string } | { dateTime: string; timeZone: string };
  end: { date: string } | { dateTime: string; timeZone: string };
};

export type CalendarEventResult =
  | { kind: 'created' | 'existing'; eventId: string }
  | { kind: 'id-collision' | 'invalid-input' }
  | ProviderFailure;

export type IdentityResult =
  | { kind: 'ok'; issuer: string; subject: string }
  | { kind: 'invalid-id-token' }
  | ProviderFailure;

export type CalendarProviderAdapter = {
  authorizationUrl(input: {
    state: string;
    codeChallenge: string;
    nonce: string;
    forceConsent: boolean;
  }): string | Promise<string>;
  exchangeCode(input: { code: string; codeVerifier: string }): Promise<TokenResult>;
  refresh(refreshToken: string): Promise<TokenResult>;
  verifyIdentity(identityToken: string, nonce: string): Promise<IdentityResult>;
  listCalendars(accessToken: string): Promise<CalendarListResult>;
  registerEvent(accessToken: string, event: CalendarEvent): Promise<CalendarEventResult>;
};

export function readRetryAfter(header: string | null, now = Date.now()) {
  const value = header?.trim();
  if (!value) return undefined;
  const seconds = /^\d+$/u.test(value) ? Number(value) : Math.ceil((Date.parse(value) - now) / 1000);
  return Number.isNaN(seconds) ? undefined : Math.min(2_147_483_647, Math.max(1, seconds));
}
