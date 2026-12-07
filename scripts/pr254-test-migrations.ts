import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { psql } from './current-candidate-test-shared';

export const pr254TestMigrations = [
  '202612050004_terms_acceptances.sql',
  '202612050006_fundamentals_progress_current_candidate.sql',
  '202612050007_fundamentals_progress_cutover_guard.sql',
  '202612050008_fundamentals_progress_retirement.sql',
  '202612050009_fundamentals_progress_attempt_watermarks.sql',
  '202612050010_fundamentals_history_version_isolation.sql',
] as const;

const afterRetirement = [
  '202612070003_fundamentals_progress_shadow_audit_cleanup.sql',
  '202612070004_fundamentals_catalog_content_quality.sql',
  '202612070005_fundamentals_draft_current_migration.sql',
  '202612070006_fundamentals_final_question_order_reconciliation.sql',
] as const;

export function applyPr254AfterRetirement() {
  for (const name of afterRetirement) {
    psql(readFileSync(resolve(import.meta.dir, '../supabase/migrations', name), 'utf8'));
  }
}
