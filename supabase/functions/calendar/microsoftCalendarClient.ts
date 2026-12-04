import { MicrosoftEventInputError, microsoftEventBody } from './microsoftEvent.ts';
import {
  bearer,
  exchangeMicrosoftToken,
  graphError,
  graphUrl,
  httpsRedirectUri,
  nextGraphPage,
  request,
} from './microsoftHttp.ts';
import type {
  FetchLike,
  MicrosoftAudience,
  MicrosoftEvent,
  MicrosoftTokens,
  WritableCalendar,
} from './microsoftTypes.ts';
import { MicrosoftGraphError } from './microsoftTypes.ts';

type CodeExchangeInput = {
  audience: MicrosoftAudience;
  redirectUri: string;
  code: string;
  codeVerifier: string;
};

export class MicrosoftCalendarClient {
  constructor(protected readonly config: { clientId: string; clientSecret: string }) {
    if (!config.clientId || !config.clientSecret)
      throw new TypeError('clientId and clientSecret are required');
  }

  async exchangeCode(input: CodeExchangeInput, fetcher: FetchLike = fetch): Promise<MicrosoftTokens> {
    return exchangeMicrosoftToken(
      input.audience,
      this.config.clientId,
      this.config.clientSecret,
      new URLSearchParams({
        grant_type: 'authorization_code',
        code: input.code,
        redirect_uri: httpsRedirectUri(input.redirectUri),
        code_verifier: input.codeVerifier,
      }),
      fetcher,
      true,
    );
  }

  async refreshToken(audience: MicrosoftAudience, refreshToken: string, fetcher: FetchLike = fetch) {
    return exchangeMicrosoftToken(
      audience,
      this.config.clientId,
      this.config.clientSecret,
      new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }),
      fetcher,
    );
  }

  async listWritableCalendars(
    accessToken: string,
    fetcher: FetchLike = fetch,
  ): Promise<WritableCalendar[]> {
    const calendars: WritableCalendar[] = [];
    let page: URL | undefined = graphUrl('/me/calendars?$select=id,name,canEdit,isDefaultCalendar');
    while (page) {
      const response = await request(fetcher, page, {
        headers: bearer(accessToken),
      });
      if (!response.ok) throw await graphError(response);
      const payload: unknown = await response.json();
      if (
        typeof payload !== 'object' ||
        payload === null ||
        !('value' in payload) ||
        !Array.isArray(payload.value)
      )
        throw new MicrosoftGraphError('protocol', 502);
      for (const calendar of payload.value) {
        if (
          typeof calendar === 'object' &&
          calendar !== null &&
          'id' in calendar &&
          typeof calendar.id === 'string' &&
          'name' in calendar &&
          typeof calendar.name === 'string' &&
          'canEdit' in calendar &&
          calendar.canEdit === true
        )
          calendars.push({
            id: calendar.id,
            name: calendar.name,
            isDefault: 'isDefaultCalendar' in calendar && calendar.isDefaultCalendar === true,
          });
      }
      page =
        '@odata.nextLink' in payload && typeof payload['@odata.nextLink'] === 'string'
          ? nextGraphPage(payload['@odata.nextLink'])
          : undefined;
    }
    return calendars;
  }

  async createEvent(
    accessToken: string,
    event: MicrosoftEvent,
    fetcher: FetchLike = fetch,
  ): Promise<{ eventId: string }> {
    if (!event.calendarId) throw new MicrosoftEventInputError('calendarId is required');
    const response = await request(
      fetcher,
      graphUrl(`/me/calendars/${encodeURIComponent(event.calendarId)}/events`),
      {
        method: 'POST',
        headers: {
          ...bearer(accessToken),
          'content-type': 'application/json',
          Prefer: `outlook.timezone="${event.timeZone}"`,
        },
        body: JSON.stringify(microsoftEventBody(event)),
      },
    );
    if (!response.ok) throw await graphError(response);
    const payload: unknown = await response.json();
    if (
      typeof payload !== 'object' ||
      payload === null ||
      !('id' in payload) ||
      typeof payload.id !== 'string'
    )
      throw new MicrosoftGraphError('protocol', 502);
    return { eventId: payload.id };
  }
}
