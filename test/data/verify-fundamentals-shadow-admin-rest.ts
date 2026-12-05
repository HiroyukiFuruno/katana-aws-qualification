import assert from 'node:assert/strict';
import { createSession, requestAsRole } from './rest-client.ts';

export async function verifyFundamentalsShadowAdminRest() {
  const member = await createSession('shadow-admin-rest');
  const state = await requestAsRole('/rpc/initialize_learning_state', 'authenticated', member.user.id, {
    method: 'POST',
    body: {},
  });
  assert.equal(state.ok, true, `could not initialize shadow audit fixture: ${state.status}`);

  const serviceAudit = await requestAsRole(
    '/rpc/audit_fundamentals_progress_shadow_all',
    'service_role',
    undefined,
    { method: 'POST', body: { p_user_id: member.user.id, p_expected_generation: 0 } },
  );
  assert.equal(serviceAudit.ok, true, `service_role audit RPC failed: ${serviceAudit.status}`);
  const serviceBody = (await serviceAudit.json()) as { unitCount?: number };
  assert.equal(serviceBody.unitCount, 0, 'empty shadow audit fixture was not empty');

  const memberAudit = await requestAsRole(
    '/rpc/audit_fundamentals_progress_shadow_all',
    'authenticated',
    member.user.id,
    { method: 'POST', body: { p_user_id: member.user.id, p_expected_generation: 0 } },
  );
  assert.equal(memberAudit.ok, false, 'authenticated audit RPC was not rejected');

  const anonymousAudit = await requestAsRole(
    '/rpc/audit_fundamentals_progress_shadow_all',
    'anon',
    undefined,
    { method: 'POST', body: { p_user_id: member.user.id, p_expected_generation: 0 } },
  );
  assert.equal(anonymousAudit.ok, false, 'anonymous audit RPC was not rejected');
  console.log(
    'Fundamentals shadow admin PostgREST: service_role audit succeeded; authenticated and anon rejected.',
  );
}
