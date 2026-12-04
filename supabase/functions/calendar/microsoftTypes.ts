export type MicrosoftAudience = 'consumers' | 'organizations';

export type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export type MicrosoftTokens = {
  accessToken: string;
  refreshToken: string;
  idToken?: string;
  expiresInSeconds: number;
};

export type WritableCalendar = { id: string; name: string; isDefault: boolean };

export type MicrosoftEvent = {
  calendarId: string;
  transactionId: string;
  subject: string;
  lessonUrl?: string;
  timeZone: string;
  timing: { kind: 'all-day'; date: string } | { kind: 'timed'; start: string; end: string };
};

export type MicrosoftFailureKind =
  | 'token_expired'
  | 'consent_required'
  | 'permission_denied'
  | 'calendar_unavailable'
  | 'throttled'
  | 'timeout'
  | 'transient'
  | 'rejected'
  | 'protocol';

export class MicrosoftGraphError extends Error {
  constructor(
    readonly kind: MicrosoftFailureKind,
    readonly status: number,
    readonly retryAfterSeconds?: number,
  ) {
    super(`Microsoft Graph request failed: ${kind} (${status})`);
  }
}
