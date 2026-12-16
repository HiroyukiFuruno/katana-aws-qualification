import { listGoogleOwnerCalendars } from './google-calendars.ts';
import { GoogleIdTokenVerifier } from './google-oidc.ts';
import {
  googleRequest,
  googleSourceMatches,
  json,
  providerFailure,
  type RequestResult,
  record,
  validEvent,
} from './google-support.ts';
import { exchangeGoogleToken } from './google-token.ts';
import type {
  CalendarEvent,
  CalendarEventResult,
  CalendarListResult,
  CalendarProviderAdapter,
  Fetcher,
  IdentityResult,
} from './provider.ts';

const authorizationEndpoint = 'https://accounts.google.com/o/oauth2/v2/auth';
const calendarEndpoint = 'https://www.googleapis.com/calendar/v3';
const events = (calendarId: string) =>
  `${calendarEndpoint}/calendars/${encodeURIComponent(calendarId)}/events`;
const scopes = [
  'openid',
  'https://www.googleapis.com/auth/calendar.calendarlist.readonly',
  'https://www.googleapis.com/auth/calendar.events.owned',
];

export type GoogleProviderConfig = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  timeoutMs?: number;
};

export class GoogleCalendarProvider implements CalendarProviderAdapter {
  constructor(
    private readonly config: GoogleProviderConfig,
    private readonly fetcher: Fetcher = fetch,
  ) {}

  authorizationUrl(input: {
    state: string;
    codeChallenge: string;
    nonce: string;
    forceConsent: boolean;
  }) {
    const parameters = new URLSearchParams({
      client_id: this.config.clientId,
      redirect_uri: this.config.redirectUri,
      response_type: 'code',
      scope: scopes.join(' '),
      state: input.state,
      code_challenge: input.codeChallenge,
      code_challenge_method: 'S256',
      access_type: 'offline',
      nonce: input.nonce,
      // オフライン更新に必要なrefresh_tokenを既存許可済みアカウントでも再発行させる。
      prompt: 'consent',
    });
    return `${authorizationEndpoint}?${parameters}`;
  }

  async exchangeCode(input: { code: string; codeVerifier: string }) {
    return exchangeGoogleToken(
      {
        client_id: this.config.clientId,
        client_secret: this.config.clientSecret,
        code: input.code,
        code_verifier: input.codeVerifier,
        grant_type: 'authorization_code',
        redirect_uri: this.config.redirectUri,
      },
      (request, init) => this.request(request, init),
    );
  }

  async refresh(refreshToken: string) {
    return exchangeGoogleToken(
      {
        client_id: this.config.clientId,
        client_secret: this.config.clientSecret,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      },
      (request, init) => this.request(request, init),
    );
  }

  async verifyIdentity(identityToken: string, nonce: string): Promise<IdentityResult> {
    return new GoogleIdTokenVerifier(
      this.config.clientId,
      this.fetcher,
      Date.now,
      this.config.timeoutMs,
    ).verify(identityToken, nonce);
  }

  async listCalendars(accessToken: string): Promise<CalendarListResult> {
    return listGoogleOwnerCalendars(accessToken, (input, init) => this.request(input, init));
  }

  async registerEvent(accessToken: string, event: CalendarEvent): Promise<CalendarEventResult> {
    if (!validEvent(event)) return { kind: 'invalid-input' };
    const result = await this.request(events(event.calendarId), {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: event.eventId,
        summary: event.summary,
        description: event.url,
        start: event.start,
        end: event.end,
        extendedProperties: { private: { kaqSourceKey: event.sourceKey } },
      }),
    });
    if ('failure' in result) return result.failure;
    if (result.response.status === 409) return this.lookupEvent(accessToken, event);
    if (!result.response.ok) return providerFailure(result.response);
    const body = await json(result.response);
    return record(body) && body.id === event.eventId
      ? { kind: 'created', eventId: event.eventId }
      : { kind: 'upstream' };
  }

  async lookupEvent(accessToken: string, event: CalendarEvent) {
    const result = await this.request(
      `${events(event.calendarId)}/${encodeURIComponent(event.eventId)}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    if ('failure' in result) return result.failure;
    if (!result.response.ok) return providerFailure(result.response);
    const body = await json(result.response);
    if (!record(body)) return { kind: 'upstream' as const };
    return googleSourceMatches(body, event)
      ? { kind: 'existing' as const, eventId: event.eventId }
      : { kind: 'id-collision' as const };
  }

  private request(input: RequestInfo | URL, init: RequestInit): Promise<RequestResult> {
    return googleRequest(this.fetcher, this.config.timeoutMs ?? 10_000, input, init);
  }
}
