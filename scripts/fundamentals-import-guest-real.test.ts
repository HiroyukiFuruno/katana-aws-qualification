import { expect, test } from 'bun:test';
import { importGuestLesson } from '../src/fundamentals/state/importGuestLesson';
import { guestLessonImportWire } from '../src/fundamentals/state/importWire';
import { readLessonSnapshot } from '../src/fundamentals/state/snapshotCodec';
import { guestLessonPrefix } from '../src/learningStorage';
import { guestProgressConsentKey } from '../src/progress/guest';
import { createSession, requestAsRole } from '../test/data/rest-client';
import { activeSource } from './fundamentals-import-guest-real-fixture';
import { lessonAsset } from './fundamentals-state-fixture';

function client(userId: string) {
  return {
    async rpc<T>(name: string, args: Record<string, unknown>) {
      const response = await requestAsRole(`/rpc/${name}`, 'authenticated', userId, {
        method: 'POST',
        body: args,
      });
      if (!response.ok)
        throw new Error(`RPC ${name} failed: ${response.status} ${await response.text()}`);
      if (response.status === 204) return undefined as T;
      return (await response.json()) as T;
    },
    async select<T>(table: string) {
      const response = await requestAsRole(`/${table}`, 'authenticated', userId);
      if (!response.ok) throw new Error(`Select ${table} failed: ${response.status}`);
      return (await response.json()) as T;
    },
  };
}

test('importGuestLesson preserves active final receipts against the production catalog', async () => {
  const source = activeSource();
  const session = await createSession('guest-real-import');
  const values = new Map<string, string>([
    [guestProgressConsentKey, 'granted'],
    [`${guestLessonPrefix}${source.unitId}.${source.contentVersion}`, JSON.stringify(source)],
  ]);
  const access = {
    client: client(session.user.id),
    owner: { kind: 'member' as const, generation: 0, userId: session.user.id },
    isCurrent: () => true,
    refresh: async () => {},
  };
  const result = await importGuestLesson({
    access,
    asset: lessonAsset,
    storage: {
      getItem: (key: string) => values.get(key) ?? null,
      removeItem: (key: string) => void values.delete(key),
      setItem: (key: string, value: string) => void values.set(key, value),
    },
  });
  const active = source.activeFinal;
  if (!active) throw new Error('active final fixture is missing');
  const imported = result.snapshot.sessions.find((item) => item.sessionId === active.sessionId);
  expect(imported?.state).toBe('draft');
  expect(imported?.position).toBe(active.position);
  expect(imported?.responses).toEqual(active.responses);
  expect(result.snapshot.progress.activeFinalSessionId).toBe(active.sessionId);
  expect(values.has(`${guestLessonPrefix}${source.unitId}.${source.contentVersion}`)).toBe(false);

  const resent = await access.client.rpc<unknown>('import_fundamentals_unit_current_candidate', {
    p_expected_generation: 0,
    p_manifest_id: result.manifestId,
    p_payload: guestLessonImportWire(source),
    p_source_row_id: `${source.unitId}:${source.contentVersion}`,
  });
  const resentSnapshot = readLessonSnapshot(resent, lessonAsset);
  expect(resentSnapshot.progress.activeFinalSessionId).toBe(active.sessionId);
  expect(resentSnapshot.sessions.find((item) => item.sessionId === active.sessionId)?.responses).toEqual(
    active.responses,
  );
});
