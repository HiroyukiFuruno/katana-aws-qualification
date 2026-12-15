import { createMemberProgressRepository } from './member';
import type { LegacyAttempt } from './migrationLegacy';
import type { LegacyMigrationInput } from './migrationTypes';
import type { ImportedEvent } from './migrationVerification';
export type Upload = { events: ImportedEvent[]; imported: number; rejected: number };

const maxInFilterLength = 5_000;

function quoteInValue(value: string) {
  return `"${value.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
}

function inFilters(values: readonly string[]) {
  const batches: string[][] = [];
  let batch: string[] = [];
  for (const value of [...new Set(values)]) {
    const quoted = quoteInValue(value);
    const next = `in.(${[...batch, quoted].join(',')})`;
    if (batch.length > 0 && new URLSearchParams({ value: next }).toString().length > maxInFilterLength) {
      batches.push(batch);
      batch = [];
    }
    batch.push(quoted);
  }
  if (batch.length > 0) batches.push(batch);
  return batches.map((batch) => `in.(${batch.join(',')})`);
}

export async function loadAttemptsByIds(
  context: MigrationContext,
  column: 'event_id' | 'question_id',
  ids: readonly string[],
) {
  const eligible =
    column === 'question_id'
      ? ids.filter((id) => Array.from(id).length <= 160 && !id.includes('\0'))
      : ids;
  const filters = inFilters(eligible);
  if (filters.length === 0) return [];
  const rows = [];
  for (const filter of filters) {
    rows.push(...(await context.repository.loadAttempts(undefined, { [column]: filter })));
  }
  return rows;
}

export function createMigrationContext(input: LegacyMigrationInput) {
  const repository = createMemberProgressRepository(input.owner, input.client, {
    isCurrent: input.isCurrent,
  });
  return {
    input,
    repository,
    resolve: (attempt: LegacyAttempt) =>
      input.resolveQuestion(attempt.questionId, attempt.questionRevision),
    async select<T>(table: string, filters?: Record<string, string>) {
      if (!input.isCurrent()) throw new Error('Progress owner changed');
      const rows = await input.client.select<T>(table, filters);
      if (!input.isCurrent()) throw new Error('Progress owner changed');
      return rows;
    },
    async reject(manifestId: string, rowId: string, reason: string) {
      await repository.write<void>('reject_migration_row', {
        p_manifest_id: manifestId,
        p_source_row_id: rowId,
        p_reason_code: reason,
      });
    },
  };
}
export type MigrationContext = ReturnType<typeof createMigrationContext>;
