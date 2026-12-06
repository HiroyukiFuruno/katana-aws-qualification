import { psql } from './current-candidate-test-shared';
import { startCandidateDatabase, stopCandidateDatabase } from './current-candidate-integration-shared';
import { asset, client } from './verify-pr225-historical-legacy-load-fixture';
import { setup } from './verify-pr225-historical-legacy-load-setup';
import { runDraftResolutionRegression } from './verify-pr225-historical-legacy-load-assertions';
import { verifyHistoricalClientContract } from './verify-pr225-historical-legacy-load-client-contract';

try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  psql(setup);
  await client.rpc('initialize_learning_state', {});
  await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: asset.unit.id,
    p_content_version: asset.contentVersion,
    p_generation: 0,
  });
  psql('drop table public.fundamentals_unit_progress;');
  psql('select public.install_fundamentals_current_candidate_retired_rpc_wrappers();');
  await runDraftResolutionRegression();
  await verifyHistoricalClientContract();
  console.log('PR225 historical legacy load, draft resume, and checkpoint compatibility passed');
} finally {
  stopCandidateDatabase();
}
