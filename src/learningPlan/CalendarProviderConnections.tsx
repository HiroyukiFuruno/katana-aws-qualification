import { type ReactNode, useEffect, useState } from 'react';
import { usePreferences } from '../preferences';
import { CalendarConnectionFailure } from './CalendarConnectionFailure';
import { CalendarConnectionManagement } from './CalendarConnectionManagement';
import { CalendarDestinationConfirmation } from './CalendarDestinationConfirmation';
import { CalendarProviderButton } from './CalendarProviderButton';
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
  const unavailableGoogle = providers?.find(
    ({ provider, available }) => provider === 'google' && !available,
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
  return (
    <fieldset
      className="layout-stack"
      disabled={disabled || choice.status === 'pending'}
      aria-busy={choice.status === 'pending'}
    >
      <legend>{t('learningPlanCalendarConnection')}</legend>
      {choice.status === 'pending' && <p role="status">{t('accountLoading')}</p>}
      {choice.status !== 'failed' && !primary && secondary.length === 0 && (
        <p role="status">
          {t(available ? 'learningPlanCalendarConnectionUnavailable' : 'accountLoading')}
        </p>
      )}
      {primary && (
        <div className="plan-calendar-primary">
          {!(choice.status === 'calendars' && choice.provider === primary.provider) && (
            <CalendarProviderButton
              entry={primary}
              primary
              onList={(provider) => void list(provider)}
              onConnect={startConnection}
            />
          )}
        </div>
      )}
      {secondary.length > 0 &&
        (primary ? (
          <details className="plan-calendar-secondary">
            <summary>{t('learningPlanCalendarOtherProviders')}</summary>
            <div className="layout-stack">
              {secondary.map((entry) => (
                <span key={entry.provider}>
                  <CalendarProviderButton
                    entry={entry}
                    onList={(provider) => void list(provider)}
                    onConnect={startConnection}
                  />
                </span>
              ))}
            </div>
          </details>
        ) : (
          <div className="plan-calendar-selection">
            {secondary.map((entry) => (
              <span key={entry.provider}>
                <CalendarProviderButton
                  entry={entry}
                  onList={(provider) => void list(provider)}
                  onConnect={startConnection}
                />
              </span>
            ))}
          </div>
        ))}
      {unavailableGoogle && (
        <div className="plan-calendar-primary">
          <CalendarProviderButton
            entry={unavailableGoogle}
            onList={(provider) => void list(provider)}
            onConnect={startConnection}
          />
        </div>
      )}
      <CalendarConnectionManagement
        connections={connectedOrRetained}
        onUpdate={(provider, action) => void updateLink(provider, action)}
      />
      {choice.status === 'failed' && (
        <CalendarConnectionFailure
          reason={choice.reason}
          provider={choice.provider}
          onRetry={() => void retryAvailability()}
          onReconnect={(provider) => {
            beforeAuthorize?.(provider);
            void connect(provider, locale, true);
          }}
        />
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
          disabled={disabled}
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
