export type VerifiedMicrosoftIdentity = { issuer: string; subject: string };

export type MicrosoftIdTokenFailure =
  | 'format'
  | 'signature'
  | 'issuer'
  | 'audience'
  | 'tenant'
  | 'nonce'
  | 'expired'
  | 'not_yet_valid'
  | 'key_unavailable';

export class MicrosoftIdTokenVerificationError extends Error {
  constructor(readonly kind: MicrosoftIdTokenFailure) {
    super(`Microsoft ID token verification failed: ${kind}`);
  }
}

export type TokenHeader = { alg: string; kid: string; typ?: string };
export type TokenClaims = {
  aud: string;
  iss: string;
  tid: string;
  sub: string;
  nonce: string;
  exp: number;
  nbf: number;
};
