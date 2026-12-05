import { type ReactNode, useEffect, useState } from 'react';
import { usePreferences } from '../preferences';
import { CalendarConnectionPrivacy } from './CalendarConnectionPrivacy';
import { CalendarDestinationConfirmation } from './CalendarDestinationConfirmation';
import { calendarConnectionMessage } from './calendarConnectionOutcome';
import {
  type CalendarLoginProvider,
  providerNames,
  readStoredLastCalendarProvider,
  rememberStoredLastCalendarProvider,
  selectCalendarProviders,
} from './calendarProviderSelection';
import type { CalendarDestination } from './connectedCalendarClient';
import type { CalendarConnectionRevision } from './connectedCalendarResponse';
import { useCalendarConnections } from './useCalendarConnections';

export type { CalendarLoginProvider } from './calendarProviderSelection';
export const connectedCalendarsEnabled = import.meta.env.VITE_CALENDAR_PROVIDER_CONNECTIONS === 'true';

export function CalendarProviderConnections({
  accountId,
  disabled,
  loginProvider,
  preferredProvider,
  beforeAuthorize,
  confirmation,
}: {
  accountId: string;
  disabled: boolean;
  loginProvider?: CalendarLoginProvider;
  preferredProvider?: CalendarDestination;
  beforeAuthorize?(provider: CalendarDestination): void;
  confirmation(input: {
    client: NonNullable<ReturnType<typeof useCalendarConnections>['client']>;
    provider: CalendarDestination;
    connection: CalendarConnectionRevision;
    calendar: { id: string; name: string };
    onRegistered(): void;
    onConnectionChanged(calendarId?: string): void;
  }): ReactNode;
}) {
  const { t, locale } = usePreferences();
  const { client, providers, choice, list, connect, updateLink, retryAvailability } =
    useCalendarConnections(accountId, true);
  const [connectionRefresh, setConnectionRefresh] = useState(0),
    [staleDestination, setStaleDestination] = useState<{ provider: string; id: string }>();
  const [lastProvider] = useState(() => readStoredLastCalendarProvider(accountId));
  const available = providers?.filter(
    ({ available, connection, retained }) => available || connection || retained,
  );
  const {
    primary,
    alternatives: secondary,
    manageable: connectedOrRetained,
  } = selectCalendarProviders(available ?? [], loginProvider, lastProvider, preferredProvider);
  useEffect(() => {
    if (primary?.connected && primary.available && choice.status === 'idle') void list(primary.provider);
  }, [choice.status, list, primary]);
  if (!client) return null;
  const startConnection = (provider: CalendarDestination, forceConsent = false) => {
    beforeAuthorize?.(provider);
    void connect(provider, locale, forceConsent);
  };
  const providerButton = (entry: NonNullable<typeof available>[number], primary = false) =>
    !entry.available ? null : (
      <button
        type="button"
        className={primary ? 'primary' : undefined}
        onClick={() => {
          if (entry.connected) {
            void list(entry.provider);
          } else startConnection(entry.provider, entry.reauthorization === true);
        }}
      >
        {t(entry.connected ? 'learningPlanCalendarChooseProvider' : 'learningPlanCalendarConnect', {
          provider: t(providerNames[entry.provider]),
        })}
      </button>
    );
  const working = disabled || choice.status === 'pending';
  return (
    <fieldset className="layout-stack" disabled={working} aria-busy={choice.status === 'pending'}>
      <legend>{t('learningPlanCalendarConnection')}</legend>
      {choice.status === 'pending' && <p role="status">{t('accountLoading')}</p>}
      {choice.status !== 'failed' && !primary && secondary.length === 0 && (
        <p role="status">
          {t(available ? 'learningPlanCalendarConnectionUnavailable' : 'accountLoading')}
        </p>
      )}
      {primary && (
        <div className="plan-calendar-primary">
          {!(choice.status === 'calendars' && choice.provider === primary.provider) &&
            providerButton(primary, true)}
        </div>
      )}
      {secondary.length > 0 &&
        (primary ? (
          <details className="plan-calendar-secondary">
            <summary>{t('learningPlanCalendarOtherProviders')}</summary>
            <div className="layout-stack">
              {secondary.map((entry) => (
                <span key={entry.provider}>{providerButton(entry)}</span>
              ))}
            </div>
          </details>
        ) : (
          <div className="plan-calendar-selection">
            {secondary.map((entry) => (
              <span key={entry.provider}>{providerButton(entry)}</span>
            ))}
          </div>
        ))}
      {connectedOrRetained.length > 0 && (
        <details className="plan-calendar-management">
          <summary>{t('learningPlanCalendarManageConnections')}</summary>
          <div className="layout-stack">
            {connectedOrRetained.map(({ provider, connected, retained }) => (
              <div className="plan-calendar-connection-row" key={provider}>
                <strong>{t(providerNames[provider])}</strong>
                {connected && (
                  <button type="button" onClick={() => void updateLink(provider, 'disconnect')}>
                    {t('learningPlanCalendarDisconnect', { provider: t(providerNames[provider]) })}
                  </button>
                )}
                {retained && (
                  <CalendarConnectionPrivacy
                    provider={provider}
                    onForget={() => void updateLink(provider, 'forget')}
                  />
                )}
              </div>
            ))}
          </div>
        </details>
      )}
      {choice.status === 'failed' && (
        <>
          <p
            role={choice.reason === 'disconnected' || choice.reason === 'forgotten' ? 'status' : 'alert'}
          >
            {t(calendarConnectionMessage(choice.reason))}
          </p>
          {!choice.provider && (
            <button type="button" onClick={retryAvailability}>
              {t('progressRetry')}
            </button>
          )}
          {choice.provider && choice.reason === 'reauthorization-required' && (
            <button
              type="button"
              onClick={() => {
                if (!choice.provider) return;
                beforeAuthorize?.(choice.provider);
                void connect(choice.provider, locale, true);
              }}
            >
              {t('learningPlanCalendarReconnect', { provider: t(providerNames[choice.provider]) })}
            </button>
          )}
        </>
      )}
      {choice.status === 'calendars' && (
        <p>
          {t('learningPlanCalendarConnectedStatus', { provider: t(providerNames[choice.provider]) })}
        </p>
      )}
      {connectionRefresh > 0 && choice.status === 'calendars' && (
        <p role="alert">{t('learningPlanCalendarConnectionChanged')}</p>
      )}
      {choice.status === 'calendars' && (
        <CalendarDestinationConfirmation
          choice={choice}
          disabled={working}
          refresh={connectionRefresh}
          initialDestination={staleDestination}
        >
          {(calendar) =>
            confirmation({
              client,
              provider: choice.provider,
              connection: { connectionId: choice.connectionId, revision: choice.revision },
              onConnectionChanged: (calendarId) => {
                setStaleDestination({ provider: choice.provider, id: calendarId ?? '' });
                setConnectionRefresh((value) => value + 1);
                void list(choice.provider);
              },
              calendar,
              onRegistered: () => {
                setConnectionRefresh(0);
                rememberStoredLastCalendarProvider(accountId, choice.provider);
              },
            })
          }
        </CalendarDestinationConfirmation>
      )}
    </fieldset>
  );
}
