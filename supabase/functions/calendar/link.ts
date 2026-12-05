import type { CalendarPrincipal, CalendarProvider } from './authorization.ts';
import type { calendarRpc } from './server.ts';

type Revision = { connectionId: string; revision: number };
type Link = Revision & { status: 'active' | 'disconnected' };
type Rpc = ReturnType<typeof calendarRpc>;
type Availability = boolean | { available: boolean; reauthorization?: boolean };
const providers = ['google', 'outlook'] as const;

async function readCalendarLink(
  rpc: Rpc,
  { owner, sessionId }: CalendarPrincipal,
  provider: CalendarProvider,
): Promise<Link | undefined> {
  const rows = await rpc('calendar_read_link', {
    p_user_id: owner,
    p_session_id: sessionId,
    p_provider: provider,
  });
  if (!Array.isArray(rows) || rows.length > 1) throw new Error('Invalid calendar link response.');
  if (rows.length === 0) return undefined;
  const row: unknown = rows[0];
  if (!row || typeof row !== 'object') throw new Error('Invalid calendar link.');
  const { connection_id: connectionId, status, revision } = row as Record<string, unknown>;
  if (
    typeof connectionId !== 'string' ||
    (status !== 'active' && status !== 'disconnected') ||
    typeof revision !== 'number' ||
    !Number.isSafeInteger(revision) ||
    revision < 0
  )
    throw new Error('Invalid calendar link fields.');
  return { connectionId, status, revision };
}

export function calendarAvailability(
  rpc: Rpc,
  principal: CalendarPrincipal,
  available: (provider: CalendarProvider) => Availability,
) {
  return Promise.all(
    providers.map(async (provider) => {
      const link = await readCalendarLink(rpc, principal, provider);
      const fields = link && { connectionId: link.connectionId, revision: link.revision };
      const availability = available(provider);
      const availableValue = typeof availability === 'boolean' ? availability : availability.available;
      return {
        provider,
        available: availableValue,
        ...(typeof availability === 'object' && availability.reauthorization
          ? { reauthorization: true }
          : {}),
        connected: link?.status === 'active',
        connection: link?.status === 'active' ? fields : undefined,
        retained: link?.status === 'disconnected' ? fields : undefined,
      };
    }),
  );
}

export async function forgetCalendarLink(
  rpc: Rpc,
  principal: CalendarPrincipal,
  provider: CalendarProvider,
  expected: Revision,
) {
  const link = await readCalendarLink(rpc, principal, provider);
  if (
    link?.status !== 'disconnected' ||
    link.connectionId !== expected.connectionId ||
    link.revision !== expected.revision
  )
    return { status: 'stale-connection' };
  await rpc('calendar_forget_connection', {
    p_user_id: principal.owner,
    p_session_id: principal.sessionId,
    p_connection_id: link.connectionId,
    p_expected_revision: link.revision,
  });
  return { status: 'forgotten' };
}
