import { useEffect, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { authConfiguration } from '../auth/config';
import { dashboardPath } from '../auth/navigation';
import type { Locale } from '../locales';
import { createProgressApi } from '../progress/api';
import { useSitePreferences } from '../sitePreferences/context';

const version = 'terms-publication';

function useMemberTermsAccepted() {
  const { state, service, authStore } = useAccount();
  const accountId = state.account?.id;
  const [status, setStatus] = useState<{ accountId: string | undefined; accepted: boolean | null }>({
    accountId: undefined,
    accepted: null,
  });
  useEffect(() => {
    if (state.status !== 'ready') {
      setStatus({ accountId, accepted: null });
      return;
    }
    if (!accountId || !service) {
      setStatus({ accountId, accepted: false });
      return;
    }
    const configuration = authConfiguration({
      url: import.meta.env.VITE_SUPABASE_URL,
      key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    });
    if (!configuration) {
      setStatus({ accountId, accepted: null });
      return;
    }
    let active = true;
    setStatus({ accountId, accepted: null });
    const client = createProgressApi(
      configuration,
      () => service.getAccessToken(accountId),
      () => {
        const current = authStore.getSnapshot();
        return current.status === 'ready' && current.account?.id === accountId;
      },
    );
    client
      .rpc<unknown>('load_terms_acceptance', { p_terms_version: version })
      .then((value) => {
        if (active) setStatus({ accountId, accepted: value === true });
      })
      .catch(() => {
        if (active) setStatus({ accountId, accepted: null });
      });
    return () => {
      active = false;
    };
  }, [accountId, authStore, service, state.status]);
  return status.accountId === accountId ? status.accepted : null;
}

export function useAcceptedMemberHomeRedirect(routePage: string, locale: Locale) {
  const { state } = useAccount();
  const site = useSitePreferences();
  const accepted = useMemberTermsAccepted();
  useEffect(() => {
    if (
      routePage === '' &&
      state.status === 'ready' &&
      state.account &&
      accepted === true &&
      !site.loading
    ) {
      location.replace(dashboardPath(site.values.locale ?? locale));
    }
  }, [accepted, locale, routePage, site.loading, site.values.locale, state]);
}
