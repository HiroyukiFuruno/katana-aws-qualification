import type { DeliveryUnitAsset } from '../../src/fundamentals/delivery/artifactTypes';
import { replayRpc } from './api';
import type { RealSession } from './sessions';

export async function startCurrentDraft(session: RealSession, asset: DeliveryUnitAsset) {
  const steps = asset.steps.filter((step) => step.kind !== 'final');
  for (const [revision, step] of steps.entries()) {
    const question = asset.checkpoints.find((item) => item.id === step.assessmentId);
    const response = await replayRpc('/rpc/record_fundamentals_step', session.accessToken, {
      p_unit_id: asset.unit.id,
      p_content_version: asset.contentVersion,
      p_kind: step.kind === 'checkpoint' ? 'checkpoint' : 'slide',
      p_step_id: step.id,
      p_selected: question?.correct ?? null,
      p_expected_revision: revision,
      p_expected_generation: 0,
      p_receipt_id: crypto.randomUUID(),
      p_duration_ms: 20,
    });
    if (!response.ok) throw new Error(`Current draft step failed: ${response.status}`);
  }
  const sessionId = crypto.randomUUID();
  const response = await replayRpc('/rpc/start_fundamentals_final', session.accessToken, {
    p_session_id: sessionId,
    p_unit_id: asset.unit.id,
    p_content_version: asset.contentVersion,
    p_expected_progress_revision: steps.length,
    p_expected_generation: 0,
  });
  if (!response.ok) throw new Error(`Current draft start failed: ${response.status}`);
  return sessionId;
}
