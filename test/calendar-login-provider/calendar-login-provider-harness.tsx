import { useState } from 'react';
import { createRoot } from 'react-dom/client';
// @ts-expect-error The dedicated Vite harness replaces AuthContext with the test store.
import { setMockAuth } from '../../src/auth/AuthContext';
import type { Account, AccountAuth, AuthState } from '../../src/auth/types';
import { useCalendarLoginProvider } from '../../src/learningPlan/useCalendarLoginProvider';

type Pending = { resolve(value: 'google' | 'microsoft' | 'unknown'): void; reject(): void };
const pending: Pending[] = [];
const account = (id: string): Account => ({ id, email: `${id}@example.test`, identities: [] });
const service = {
  getCurrentProvider: () =>
    new Promise<'google' | 'microsoft' | 'unknown'>((resolve, reject) =>
      pending.push({ resolve, reject }),
    ),
} as unknown as AccountAuth;

declare global {
  interface Window {
    calendarLoginHarness: {
      resolve(index: number, value: 'google' | 'microsoft' | 'unknown'): void;
      reject(index: number): void;
    };
  }
}

window.calendarLoginHarness = {
  resolve: (index, value) => pending[index]?.resolve(value),
  reject: (index) => pending[index]?.reject(),
};

function Harness() {
  const [state, setState] = useState<AuthState>({ status: 'ready', account: account('first') });
  const [, rerender] = useState(0);
  setMockAuth(service, state);
  const result = useCalendarLoginProvider();
  return (
    <main>
      <output
        data-status={result.status}
        data-provider={result.status === 'ready' ? result.provider : ''}
      >
        {result.status === 'loading' ? 'loading' : result.provider}
      </output>
      <button
        type="button"
        onClick={() => {
          setState({ status: 'ready', account: account('second') });
          rerender((value) => value + 1);
        }}
      >
        Switch session
      </button>
      <button
        type="button"
        onClick={() => {
          setState({ status: 'ready', account: null });
          rerender((value) => value + 1);
        }}
      >
        Sign out
      </button>
    </main>
  );
}

const root = document.getElementById('calendar-login-provider-root');
if (!root) throw new Error('Missing harness root');
createRoot(root).render(<Harness />);
