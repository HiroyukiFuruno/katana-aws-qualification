import type { CalendarPrincipal, CalendarProvider } from './authorization.ts';
import type { CalendarConnection, CalendarConnectionSelection } from './deliveryTypes.ts';
import type { CalendarProviderAdapter } from './provider.ts';
import type { createCalendarVault } from './secrets.ts';
import type { calendarRpc } from './server.ts';

type Rpc = ReturnType<typeof calendarRpc>;
type Vault = Awaited<ReturnType<typeof createCalendarVault>>;
type ActiveConnection = CalendarConnection & { sealedRefresh: string };

export async function readActiveConnection(
  rpc: Rpc,
  principal: CalendarPrincipal,
  provider: CalendarProvider,
): Promise<ActiveConnection | undefined> {
  const rows = await rpc('calendar_read_connection', {
    p_user_id: principal.owner,
    p_session_id: principal.sessionId,
    p_provider: provider,
  });
  if (!Array.isArray(rows) || rows.length > 1) throw new Error('Invalid connection response.');
  if (rows.length === 0) return undefined;

  const row: unknown = rows[0];
  if (!row || typeof row !== 'object') throw new Error('Invalid connection record.');
  const {
    connection_id: id,
    provider: storedProvider,
    external_subject_hash: subjectHash,
    refresh_token_sealed: sealedRefresh,
    credential_revision: credentialRevision,
    revision,
  } = row as Record<string, unknown>;
  if (
    typeof id !== 'string' ||
    storedProvider !== provider ||
    typeof subjectHash !== 'string' ||
    !/^[A-Za-z0-9_-]{43}$/u.test(subjectHash) ||
    typeof sealedRefresh !== 'string' ||
    typeof credentialRevision !== 'number' ||
    !Number.isSafeInteger(credentialRevision) ||
    credentialRevision < 1 ||
    typeof revision !== 'number' ||
    !Number.isSafeInteger(revision) ||
    revision < 0
  )
    throw new Error('Invalid connection fields.');
  return { id, sealedRefresh, revision, credentialRevision, subjectHash };
}

export async function disconnectCalendar(
  rpc: Rpc,
  principal: CalendarPrincipal,
  provider: CalendarProvider,
  expected: { connectionId: string; revision: number },
) {
  const connection = await readActiveConnection(rpc, principal, provider);
  if (connection?.id !== expected.connectionId || connection.revision !== expected.revision)
    return { status: 'stale-connection' };
  await rpc('calendar_disconnect', {
    p_user_id: principal.owner,
    p_session_id: principal.sessionId,
    p_connection_id: connection.id,
    p_expected_revision: connection.revision,
  });
  return { status: 'disconnected' };
}

export async function getCalendarAccess(
  { rpc, adapter, vault }: { rpc: Rpc; adapter: CalendarProviderAdapter; vault: Vault },
  principal: CalendarPrincipal,
  provider: CalendarProvider,
  expected?: CalendarConnectionSelection,
) {
  const connection = await readActiveConnection(rpc, principal, provider);
  if (
    expected &&
    (connection?.id !== expected.connectionId || connection.revision !== expected.revision)
  )
    return { kind: 'stale-connection' } as const;
  if (!connection) return { kind: 'not-connected' } as const;
  const scope = { owner: principal.owner, provider, purpose: 'refresh-token' } as const;
  const refreshToken = await vault.open(connection.sealedRefresh, scope);
  const result = await adapter.refresh(refreshToken);
  if (result.kind !== 'ok') return result;

  if (result.refreshToken && refreshToken !== result.refreshToken) {
    const revision = await rpc('calendar_rotate_refresh_token', {
      p_user_id: principal.owner,
      p_session_id: principal.sessionId,
      p_connection_id: connection.id,
      p_expected_credential_revision: connection.credentialRevision,
      p_refresh_token_sealed: await vault.seal(result.refreshToken, scope),
    });
    if (typeof revision !== 'number' || !Number.isSafeInteger(revision))
      throw new Error('Invalid credential revision.');
  }

  // 失効や解除と並行したリクエストでは、古い接続で予定表を読み出さない。
  const current = await readActiveConnection(rpc, principal, provider);
  if (current?.id !== connection.id || current.revision !== connection.revision)
    return { kind: 'stale-connection' } as const;
  if (current.credentialRevision !== connection.credentialRevision) {
    if (!result.refreshToken || result.refreshToken === refreshToken)
      return { kind: 'stale-connection' } as const;
    if ((await vault.open(current.sealedRefresh, scope)) !== result.refreshToken)
      return { kind: 'stale-connection' } as const;
  }
  return { kind: 'ok', accessToken: result.accessToken, connection: current } as const;
}
