import { type ReactNode, useState } from 'react';
import type { Message } from '../messages';
import { usePreferences } from '../preferences';
import { calendarConnectionMessage } from './calendarConnectionOutcome';
import type { CalendarDestination } from './connectedCalendarClient';
import { type CalendarDestinationChoice, useCalendarConnections } from './useCalendarConnections';

const providerNames = {
  google: 'learningPlanCalendarGoogle',
  outlook: 'learningPlanCalendarOutlook',
} as const satisfies Record<CalendarDestination, Message>;

type Client = NonNullable<ReturnType<typeof useCalendarConnections>['client']>;

export const connectedCalendarsEnabled = import.meta.env.VITE_CALENDAR_PROVIDER_CONNECTIONS === 'true';

function CalendarDestinationPicker({
  choice,
  disabled,
  children,
}: {
  choice: CalendarDestinationChoice;
  disabled: boolean;
  children(calendar: { id: string; name: string }): ReactNode;
}) {
  const { t } = usePreferences();
  const [destination, setDestination] = useState(() =>
    choice.calendars.length === 1 ? choice.calendars[0].id : '',
  );
  const selected = choice.calendars.find(({ id }) => id === destination);
  if (choice.calendars.length === 0) return <p>{t('learningPlanCalendarNoDestinations')}</p>;

  return (
    <>
      <label className="layout-stack">
        {t('learningPlanCalendarChooseDestination')}
        <select
          value={destination}
          disabled={disabled}
          onChange={({ target }) => setDestination(target.value)}
        >
          <option value="">{t('learningPlanCalendarChooseDestination')}</option>
          {choice.calendars.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {selected && children(selected)}
    </>
  );
}

export function CalendarProviderConnections({
  accountId,
  disabled,
  confirmation,
}: {
  accountId: string;
  disabled: boolean;
  confirmation(input: {
    client: Client;
    provider: CalendarDestination;
    calendar: { id: string; name: string };
  }): ReactNode;
}) {
  const { t, locale } = usePreferences();
  const { client, providers, choice, list, connect, disconnect } = useCalendarConnections(
    accountId,
    true,
  );
  if (!client) return null;
  const available = providers?.filter(({ available }) => available);
  const working = disabled || choice.status === 'pending';
  return (
    <fieldset className="layout-stack" disabled={working} aria-busy={choice.status === 'pending'}>
      <legend>{t('learningPlanCalendarConnection')}</legend>
      {!available?.length && choice.status !== 'failed' && (
        <p role="status">
          {t(available ? 'learningPlanCalendarConnectionUnavailable' : 'accountLoading')}
        </p>
      )}
      {available?.map(({ provider, connected }) => (
        <div className="plan-calendar-selection" key={provider}>
          <button
            type="button"
            onClick={() => {
              if (connected) void list(provider);
              else void connect(provider, locale);
            }}
          >
            {t(connected ? 'learningPlanCalendarChooseProvider' : 'learningPlanCalendarConnect', {
              provider: t(providerNames[provider]),
            })}
          </button>
          {connected && (
            <button type="button" onClick={() => void disconnect(provider)}>
              {t('learningPlanCalendarDisconnect', { provider: t(providerNames[provider]) })}
            </button>
          )}
        </div>
      ))}
      {choice.status === 'failed' && (
        <>
          <p role={choice.reason === 'disconnected' ? 'status' : 'alert'}>
            {t(calendarConnectionMessage(choice.reason))}
          </p>
          {choice.provider && choice.reason === 'reauthorization-required' && (
            <button
              type="button"
              onClick={() => choice.provider && void connect(choice.provider, locale, true)}
            >
              {t('learningPlanCalendarReconnect', { provider: t(providerNames[choice.provider]) })}
            </button>
          )}
        </>
      )}
      {choice.status === 'calendars' && (
        <CalendarDestinationPicker key={choice.connectionId} choice={choice} disabled={working}>
          {(calendar) => confirmation({ client, provider: choice.provider, calendar })}
        </CalendarDestinationPicker>
      )}
    </fieldset>
  );
}
