import { type ComponentProps, useMemo } from 'react';
import { useAccount } from '../auth/AuthContext';
import { authConfiguration } from '../auth/config';
import { createProgressApi } from '../progress/api';
import { guestTermsAcceptance, memberTermsAcceptance } from './acceptance';
import { TermsGate } from './TermsGate';

type Props = Omit<ComponentProps<typeof TermsGate>, 'acceptance' | 'identity'> & {
  version: string;
};

const browserStorage = {
  getItem: (key: string) => localStorage.getItem(key),
  setItem: (key: string, value: string) => localStorage.setItem(key, value),
};

export function LearningTermsGate({ version, ...props }: Props) {
  const { state, service, authStore } = useAccount();
  const accountId = state.account?.id;
  const acceptance = useMemo(() => {
    if (!accountId) return guestTermsAcceptance(browserStorage, version);
    const configuration = authConfiguration({
      url: import.meta.env.VITE_SUPABASE_URL,
      key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    });
    if (!service || !configuration) return null;

    return memberTermsAcceptance(
      createProgressApi(
        configuration,
        () => service.getAccessToken(accountId),
        () => {
          const current = authStore.getSnapshot();
          return current.status === 'ready' && current.account?.id === accountId;
        },
      ),
      version,
    );
  }, [accountId, authStore, service, version]);

  if (state.status === 'loading') {
    return (
      <main id="main" className="shell" aria-busy="true">
        <p role="status">{props.labels.checking}</p>
      </main>
    );
  }
  if (state.status === 'error' || !acceptance) {
    return (
      <main id="main" className="shell">
        <p role="alert">{props.labels.failure}</p>
        <button type="button" onClick={() => location.reload()}>
          {props.labels.retry}
        </button>
      </main>
    );
  }

  return (
    <TermsGate
      {...props}
      identity={`${version}:${accountId ? `member:${accountId}` : 'guest'}`}
      acceptance={acceptance}
    />
  );
}
