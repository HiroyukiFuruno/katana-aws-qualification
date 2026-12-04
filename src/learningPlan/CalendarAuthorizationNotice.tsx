import { useEffect, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { usePreferences } from '../preferences';
import {
  markCalendarAuthorizationCallback,
  sessionStorageOrUndefined,
} from './calendarAuthorizationStorage';
import { calendarConnectionMessage, readCalendarCallbackOutcome } from './calendarConnectionOutcome';
import { useCalendarConnections } from './useCalendarConnections';

function CalendarReconnect({
  accountId,
  provider,
}: {
  accountId: string;
  provider: 'google' | 'outlook';
}) {
  const { locale, t } = usePreferences();
  const { client, choice, connect } = useCalendarConnections(accountId, true);
  if (!client) return null;
  const pending = choice.status === 'pending';
  return (
    <button type="button" disabled={pending} onClick={() => void connect(provider, locale, true)}>
      {t('learningPlanCalendarReconnect', {
        provider: t(
          provider === 'google' ? 'learningPlanCalendarGoogle' : 'learningPlanCalendarOutlook',
        ),
      })}
    </button>
  );
}

export function CalendarAuthorizationNotice() {
  const { t } = usePreferences();
  const { state } = useAccount();
  const [outcome, setOutcome] = useState<ReturnType<typeof readCalendarCallbackOutcome>>();

  useEffect(() => {
    const status = readCalendarCallbackOutcome();
    if (!status) return;
    const storage = sessionStorageOrUndefined();
    if (storage) markCalendarAuthorizationCallback(storage);
    setOutcome(status);
    history.replaceState(history.state, '', location.pathname + location.search);
  }, []);

  return outcome ? (
    <div className="layout-stack">
      <p role={outcome.status === 'connected' ? 'status' : 'alert'}>
        {t(calendarConnectionMessage(outcome.status))}
      </p>
      {outcome.provider && state.status === 'ready' && state.account && (
        <CalendarReconnect
          key={state.account.id}
          accountId={state.account.id}
          provider={outcome.provider}
        />
      )}
    </div>
  ) : null;
}
