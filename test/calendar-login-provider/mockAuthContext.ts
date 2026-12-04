import type { AccountAuth, AuthState } from '../../src/auth/types';

let current: { service: AccountAuth | null; state: AuthState } = {
  service: null,
  state: { status: 'ready', account: null },
};

const shared = () =>
  globalThis as typeof globalThis & {
    __calendarMockAuth?: { service: AccountAuth | null; state: AuthState };
  };

export function setMockAuth(service: AccountAuth | null, state: AuthState) {
  current = { service, state };
  shared().__calendarMockAuth = current;
}

export function useAccount() {
  return shared().__calendarMockAuth ?? current;
}
