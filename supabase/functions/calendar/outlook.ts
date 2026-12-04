import { validIanaTimeZone } from './deliveryTiming.ts';
import { MicrosoftEventInputError } from './microsoftEvent.ts';
import { MicrosoftIdTokenVerificationError, MicrosoftIdTokenVerifier } from './microsoftOidcVerifier.ts';
import {
  type MicrosoftAudience,
  MicrosoftGraphError,
  MicrosoftOutlookCalendarProvider,
  type MicrosoftTokens,
} from './microsoftOutlookProvider.ts';
import type {
  CalendarEvent,
  CalendarProviderAdapter,
  Fetcher,
  ProviderFailure,
  TokenResult,
} from './provider.ts';

type Config = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  audience: MicrosoftAudience;
};

function failure(error: unknown): ProviderFailure {
  if (!(error instanceof MicrosoftGraphError)) return { kind: 'upstream' };
  switch (error.kind) {
    case 'token_expired':
      return { kind: 'unauthorized' };
    case 'permission_denied':
    case 'consent_required':
      return { kind: 'forbidden' };
    case 'calendar_unavailable':
      return { kind: 'not-found' };
    case 'throttled':
      return { kind: 'throttled', retryAfterSeconds: error.retryAfterSeconds };
    case 'timeout':
      return { kind: 'timeout' };
    case 'transient':
      return { kind: error.status === 0 ? 'network' : 'upstream' };
    default:
      return { kind: 'upstream' };
  }
}

async function tokens(request: Promise<MicrosoftTokens>): Promise<TokenResult> {
  try {
    const value = await request;
    return {
      kind: 'ok',
      accessToken: value.accessToken,
      refreshToken: value.refreshToken,
      identityToken: value.idToken,
      expiresIn: value.expiresInSeconds,
    };
  } catch (error) {
    if (
      error instanceof MicrosoftGraphError &&
      ['consent_required', 'token_expired'].includes(error.kind)
    )
      return { kind: 'reauthorization-required' };
    return failure(error);
  }
}

function timing(event: CalendarEvent) {
  const { start, end } = event;
  if ('date' in start && 'date' in end) {
    if (!event.timeZone || !validIanaTimeZone(event.timeZone)) return undefined;
    const exclusiveEnd = new Date(`${start.date}T00:00:00Z`);
    exclusiveEnd.setUTCDate(exclusiveEnd.getUTCDate() + 1);
    if (!Number.isFinite(exclusiveEnd.getTime()) || exclusiveEnd.toISOString().slice(0, 10) !== end.date)
      return undefined;
    return {
      timeZone: event.timeZone,
      timing: { kind: 'all-day' as const, date: start.date },
    };
  }
  if ('date' in start || 'date' in end) return undefined;
  const utc = (value: string) => {
    if (!/(?:Z|[+-]\d{2}:\d{2})$/u.test(value) || !Number.isFinite(Date.parse(value))) return undefined;
    return new Date(value).toISOString().slice(0, 19);
  };
  const from = utc(start.dateTime);
  const to = utc(end.dateTime);
  if (!from || !to || from >= to) return undefined;
  return { timeZone: 'UTC', timing: { kind: 'timed' as const, start: from, end: to } };
}
export function createOutlookAdapter(config: Config, fetcher: Fetcher = fetch): CalendarProviderAdapter {
  const provider = new MicrosoftOutlookCalendarProvider(config);
  const verifier = new MicrosoftIdTokenVerifier(config);
  return {
    authorizationUrl: (request) =>
      provider.authorizeUrl({
        ...request,
        audience: config.audience,
        redirectUri: config.redirectUri,
        prompt: request.forceConsent ? 'consent' : undefined,
      }),
    exchangeCode: (request) =>
      tokens(
        provider.exchangeCode(
          {
            ...request,
            audience: config.audience,
            redirectUri: config.redirectUri,
          },
          fetcher,
        ),
      ),
    refresh: (token) => tokens(provider.refreshToken(config.audience, token, fetcher)),
    async verifyIdentity(idToken, nonce) {
      try {
        const identity = await verifier.verify({ idToken, nonce, audience: config.audience }, fetcher);
        return { kind: 'ok', ...identity };
      } catch (error) {
        return error instanceof MicrosoftIdTokenVerificationError && error.kind !== 'key_unavailable'
          ? { kind: 'invalid-id-token' }
          : { kind: 'upstream' };
      }
    },
    async listCalendars(accessToken) {
      try {
        return { kind: 'ok', calendars: await provider.listWritableCalendars(accessToken, fetcher) };
      } catch (error) {
        return failure(error);
      }
    },
    async registerEvent(accessToken, event) {
      const slot = timing(event);
      if (!slot) return { kind: 'invalid-input' };
      try {
        const result = await provider.createEvent(
          accessToken,
          {
            ...slot,
            calendarId: event.calendarId,
            transactionId: event.eventId,
            subject: event.summary,
            lessonUrl: event.url,
          },
          fetcher,
        );
        return { kind: 'created', ...result };
      } catch (error) {
        return error instanceof MicrosoftEventInputError ? { kind: 'invalid-input' } : failure(error);
      }
    },
  };
}
