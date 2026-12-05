import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { AccountAuth, AuthState } from '../../src/auth/types';
import { CalendarProviderConnections } from '../../src/learningPlan/CalendarProviderConnections';
import { setMockAuth } from '../calendar-login-provider/mockAuthContext';
import { StaleRegistration } from './stale-registration';

const service = { getAccessToken: async () => 'test-token' } as unknown as AccountAuth;
const calls: string[] = [];
const scenarios = {
  one: [
    {
      provider: 'google',
      available: true,
      connected: true,
      connection: { connectionId: 'g', revision: 1 },
    },
    { provider: 'outlook', available: true, connected: false },
  ],
  google: [
    {
      provider: 'google',
      available: true,
      connected: true,
      connection: { connectionId: 'g', revision: 1 },
    },
    {
      provider: 'outlook',
      available: true,
      connected: true,
      connection: { connectionId: 'o', revision: 1 },
    },
  ],
  github: [
    { provider: 'google', available: true, connected: false },
    { provider: 'outlook', available: true, connected: false },
  ],
  multiple: [
    {
      provider: 'google',
      available: true,
      connected: true,
      connection: { connectionId: 'g', revision: 1 },
    },
    { provider: 'outlook', available: true, connected: false },
  ],
  retry: [
    {
      provider: 'google',
      available: true,
      connected: true,
      connection: { connectionId: 'g', revision: 1 },
    },
    { provider: 'outlook', available: true, connected: false },
  ],
  reauth: [
    {
      provider: 'google',
      available: true,
      connected: true,
      reauthorization: true,
      connection: { connectionId: 'g', revision: 1 },
    },
    { provider: 'outlook', available: true, connected: false },
  ],
  ownerReauth: [
    {
      provider: 'google',
      available: true,
      connected: false,
      reauthorization: true,
      retained: { connectionId: 'g', revision: 2 },
    },
    { provider: 'outlook', available: false, connected: false },
  ],
  stale: [
    {
      provider: 'google',
      available: true,
      connected: true,
      connection: { connectionId: 'g', revision: 1 },
    },
    { provider: 'outlook', available: true, connected: false },
  ],
} as const;
type Scenario = keyof typeof scenarios | 'stale-missing' | 'stale-multiple';
declare global {
  interface Window {
    providerHarness: { scenario(value: Scenario): void; calls: string[] };
    providerHarnessScenario: {
      providers: (typeof scenarios)[keyof typeof scenarios];
      multiple: boolean;
      failAvailability: boolean;
      reauthorization: boolean;
      staleConnection: boolean;
    };
  }
}
function Harness() {
  const [scenario, setScenario] = useState<Scenario>(() => {
    const value = new URLSearchParams(location.search).get('scenario');
    return value && (value in scenarios || value === 'stale-missing' || value === 'stale-multiple')
      ? (value as Scenario)
      : 'one';
  });
  window.providerHarness = { scenario: setScenario, calls };
  const providers =
    scenarios[scenario === 'stale-multiple' || scenario === 'stale-missing' ? 'stale' : scenario];
  window.providerHarnessScenario = {
    providers,
    multiple: scenario === 'multiple' || scenario === 'stale-multiple' || scenario === 'stale-missing',
    failAvailability: scenario === 'retry',
    reauthorization: scenario === 'reauth',
    staleConnection:
      scenario === 'stale' || scenario === 'stale-multiple' || scenario === 'stale-missing',
  };
  setMockAuth(service, {
    status: 'ready',
    account: { id: 'member-1', email: 'member@example.test', identities: [] },
  } as AuthState);
  return (
    <>
      <output data-testid="selected-plan">lesson-1</output>
      <output data-testid="selected-time">09:00 Asia/Tokyo</output>
      <CalendarProviderConnections
        accountId="member-1"
        disabled={false}
        loginProvider={scenario === 'google' ? 'google' : scenario === 'github' ? 'github' : undefined}
        preferredProvider={
          new URLSearchParams(location.search).get('preferred') === 'outlook' ? 'outlook' : undefined
        }
        beforeAuthorize={(provider) => calls.push(`beforeAuthorize:${provider}`)}
        confirmation={({ client, provider, connection, calendar, onConnectionChanged }) => {
          return scenario.startsWith('stale') ? (
            <StaleRegistration
              client={client}
              provider={provider}
              connection={connection}
              calendar={calendar}
              onConnectionChanged={onConnectionChanged}
            />
          ) : (
            <button type="button" data-provider={provider}>
              {calendar.name} confirm
            </button>
          );
        }}
      />
    </>
  );
}
const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
else createRoot(root).render(<Harness />);
