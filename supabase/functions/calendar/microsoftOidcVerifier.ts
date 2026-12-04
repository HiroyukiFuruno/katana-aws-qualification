import { microsoftIssuer, microsoftSigningKey } from './microsoftOidcKeys.ts';
import {
  constantTimeEquals,
  parseMicrosoftIdToken,
  validMicrosoftClaims,
} from './microsoftOidcToken.ts';
import {
  MicrosoftIdTokenVerificationError,
  type VerifiedMicrosoftIdentity,
} from './microsoftOidcTypes.ts';
import type { FetchLike, MicrosoftAudience } from './microsoftTypes.ts';

export {
  type MicrosoftIdTokenFailure,
  MicrosoftIdTokenVerificationError,
  type VerifiedMicrosoftIdentity,
} from './microsoftOidcTypes.ts';

const consumerTenant = '9188040d-6c67-4c5b-b112-36a304b66dad';
const tenantId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;
const encoder = new TextEncoder();

export class MicrosoftIdTokenVerifier {
  constructor(private readonly config: { clientId: string; now?: () => number }) {
    if (!config.clientId) throw new TypeError('clientId is required');
  }

  async verify(
    input: { audience: MicrosoftAudience; idToken: string; nonce: string },
    fetcher: FetchLike = fetch,
  ): Promise<VerifiedMicrosoftIdentity> {
    if (!input.nonce) throw new MicrosoftIdTokenVerificationError('nonce');
    const token = parseMicrosoftIdToken(input.idToken);
    if (!validMicrosoftClaims(token.claims)) throw new MicrosoftIdTokenVerificationError('format');
    if (!tenantId.test(token.claims.tid)) throw new MicrosoftIdTokenVerificationError('tenant');
    const tenant = token.claims.tid.toLowerCase();
    if (
      (input.audience === 'consumers' && tenant !== consumerTenant) ||
      (input.audience === 'organizations' && tenant === consumerTenant)
    )
      throw new MicrosoftIdTokenVerificationError('tenant');
    const issuer = microsoftIssuer(tenant);
    if (token.claims.iss !== issuer) throw new MicrosoftIdTokenVerificationError('issuer');
    const key = await microsoftSigningKey(
      { audience: input.audience, kid: token.header.kid, issuer },
      fetcher,
    );
    if (
      !(await crypto.subtle.verify(
        { name: 'RSASSA-PKCS1-v1_5' },
        key,
        token.signature,
        encoder.encode(token.signed),
      ))
    )
      throw new MicrosoftIdTokenVerificationError('signature');
    const now = this.config.now?.() ?? Math.floor(Date.now() / 1000);
    if (token.claims.exp <= now) throw new MicrosoftIdTokenVerificationError('expired');
    if (token.claims.nbf > now) throw new MicrosoftIdTokenVerificationError('not_yet_valid');
    if (token.claims.aud !== this.config.clientId)
      throw new MicrosoftIdTokenVerificationError('audience');
    if (!constantTimeEquals(token.claims.nonce, input.nonce))
      throw new MicrosoftIdTokenVerificationError('nonce');
    return { issuer, subject: token.claims.sub };
  }
}
