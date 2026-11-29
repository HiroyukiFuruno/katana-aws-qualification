import { MicrosoftCalendarClient } from './microsoftCalendarClient.ts';
import { httpsRedirectUri, microsoftAuthority, microsoftScopes } from './microsoftHttp.ts';
import type { MicrosoftAudience } from './microsoftTypes.ts';

export {
  type FetchLike,
  type MicrosoftAudience,
  type MicrosoftEvent,
  type MicrosoftFailureKind,
  MicrosoftGraphError,
  type MicrosoftTokens,
  type WritableCalendar,
} from './microsoftTypes.ts';

type AuthorizationInput = {
  audience: MicrosoftAudience;
  redirectUri: string;
  state: string;
  codeChallenge: string;
  nonce: string;
  prompt?: 'consent';
};

export class MicrosoftOutlookCalendarProvider extends MicrosoftCalendarClient {
  async authorizeUrl(input: AuthorizationInput): Promise<string> {
    const url = new URL(`${microsoftAuthority(input.audience)}/authorize`);
    url.search = new URLSearchParams({
      client_id: this.config.clientId,
      response_type: 'code',
      redirect_uri: httpsRedirectUri(input.redirectUri),
      response_mode: 'query',
      scope: microsoftScopes.join(' '),
      state: input.state,
      nonce: input.nonce,
      code_challenge: input.codeChallenge,
      code_challenge_method: 'S256',
      ...(input.prompt === 'consent' ? { prompt: 'consent' } : {}),
    }).toString();
    return url.toString();
  }
}
