import { strict as assert } from 'node:assert';
import {
  asset,
  client,
  databaseQuery,
  importGuestLesson,
} from './verify-guest-import-production-catalog-fixture.ts';

type ImportedDraft = {
  key: string;
  raw: string;
  storage: { setItem(key: string, value: string): void };
};

export async function retryGuestImport(userId: string, sessionId: string, importedDraft: ImportedDraft) {
  const sessionCountBeforeRetry = Number(
    databaseQuery(
      `select count(*) from public.fundamentals_final_sessions where user_id = '${userId}' and session_id = '${sessionId}'`,
    ),
  );
  importedDraft.storage.setItem(importedDraft.key, importedDraft.raw);
  const retried = await importGuestLesson({
    access: {
      client: client(userId),
      owner: { kind: 'member' as const, generation: 0, userId },
      isCurrent: () => true,
      refresh: async () => {},
    },
    asset,
    storage: importedDraft.storage,
  });
  assert.equal(retried.removed, true);
  assert.equal(
    Number(
      databaseQuery(
        `select count(*) from public.fundamentals_final_sessions where user_id = '${userId}' and session_id = '${sessionId}'`,
      ),
    ),
    sessionCountBeforeRetry,
  );
}
