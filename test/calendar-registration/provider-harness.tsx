import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { AccountAuth, AuthState } from '../../src/auth/types';
import { CalendarProviderConnections } from '../../src/learningPlan/CalendarProviderConnections';
import { setMockAuth } from '../calendar-login-provider/mockAuthContext';

const account = { id: 'member-1', email: 'member@example.test', identities: [] };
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
      connection: { connectionId: 'g', revision: 1 },
    },
    { provider: 'outlook', available: true, connected: false },
  ],
} as const;

declare global {
  interface Window {
    providerHarness: { scenario(value: keyof typeof scenarios): void; calls: string[] };
    providerHarnessScenario: {
      providers: (typeof scenarios)[keyof typeof scenarios];
      multiple: boolean;
      failAvailability: boolean;
      reauthorization: boolean;
    };
  }
}

function Harness() {
  const [scenario, setScenario] = useState<keyof typeof scenarios>(() => {
    const value = new URLSearchParams(location.search).get('scenario');
    return value && value in scenarios ? (value as keyof typeof scenarios) : 'one';
  });
  window.providerHarness = { scenario: setScenario, calls };
  const providers = scenarios[scenario];
  window.providerHarnessScenario = {
    providers,
    multiple: scenario === 'multiple',
    failAvailability: scenario === 'retry',
    reauthorization: scenario === 'reauth',
  };
  setMockAuth(service, { status: 'ready', account } as AuthState);
  return (
    <>
      <output data-testid="selected-plan">lesson-1</output>
      <output data-testid="selected-time">09:00 Asia/Tokyo</output>
      <CalendarProviderConnections
        accountId="member-1"
        disabled={false}
        loginProvider={scenario === 'google' ? 'google' : scenario === 'github' ? 'github' : undefined}
        beforeAuthorize={(provider) => calls.push(`beforeAuthorize:${provider}`)}
        confirmation={({ provider, calendar }) => (
          <button type="button" data-provider={provider}>
            {calendar.name} confirm
          </button>
        )}
      />
    </>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
createRoot(root).render(<Harness />);
