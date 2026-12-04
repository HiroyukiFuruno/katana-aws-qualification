import type { CalendarConnectionStore } from './authorization.ts';
import { CalendarStorageError, type calendarRpc } from './server.ts';

const ttlMs = 9 * 60 * 1000;

export function createCalendarAuthorizationStore(
  rpc: ReturnType<typeof calendarRpc>,
): CalendarConnectionStore {
  return {
    async begin(input) {
      await rpc('calendar_begin_authorization', {
        p_user_id: input.owner,
        p_provider: input.provider,
        p_locale: input.locale,
        p_initiating_session_id: input.sessionId,
        p_state_hash: input.stateHash,
        p_pkce_verifier_sealed: input.sealedVerifier,
        p_nonce_sealed: input.sealedNonce,
        p_expires_at: new Date(Date.now() + ttlMs).toISOString(),
      });
    },
    async take(principal, provider, stateHash) {
      try {
        const rows = await rpc('calendar_consume_authorization', {
          p_provider: provider,
          p_state_hash: stateHash,
          p_user_id: principal.owner,
          p_initiating_session_id: principal.sessionId,
        });
        const row: unknown = Array.isArray(rows) && rows.length === 1 ? rows[0] : undefined;
        if (!row || typeof row !== 'object') throw new Error('Invalid authorization storage response.');
        const fields = row as Record<string, unknown>;
        const {
          authorization_id: authorizationId,
          user_id,
          locale,
          pkce_verifier_sealed: sealedVerifier,
          nonce_sealed: sealedNonce,
        } = fields;
        if (
          typeof authorizationId !== 'string' ||
          user_id !== principal.owner ||
          typeof locale !== 'string' ||
          typeof sealedVerifier !== 'string' ||
          typeof sealedNonce !== 'string'
        )
          throw new Error('Invalid authorization storage fields.');
        return { ...principal, provider, authorizationId, locale, sealedVerifier, sealedNonce };
      } catch (error) {
        if (error instanceof CalendarStorageError && error.code === '42501') return undefined;
        throw error;
      }
    },
    async fail(attempt, failure) {
      await rpc('calendar_fail_authorization', {
        p_authorization_id: attempt.authorizationId,
        p_user_id: attempt.owner,
        p_session_id: attempt.sessionId,
        p_failure_code: failure,
      });
    },
    async connect(attempt, identityHash, sealedRefresh) {
      try {
        await rpc('calendar_complete_authorization', {
          p_authorization_id: attempt.authorizationId,
          p_user_id: attempt.owner,
          p_initiating_session_id: attempt.sessionId,
          p_external_subject_hash: identityHash,
          p_refresh_token_sealed: sealedRefresh,
        });
        return 'connected';
      } catch (error) {
        if (error instanceof CalendarStorageError) {
          if (error.code === 'PT409') return 'different-account';
          if (error.code === 'PT412') return 'stale-attempt';
        }
        throw error;
      }
    },
  };
}
