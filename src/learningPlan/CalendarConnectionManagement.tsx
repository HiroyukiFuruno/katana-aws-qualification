import { usePreferences } from '../preferences';
import { CalendarConnectionPrivacy } from './CalendarConnectionPrivacy';
import { providerNames } from './calendarProviderSelection';
import type { CalendarDestination } from './connectedCalendarClient';
import type { CalendarConnectionRevision } from './connectedCalendarResponse';

export function CalendarConnectionManagement({
  connections,
  onUpdate,
}: {
  connections: readonly {
    provider: CalendarDestination;
    connected?: boolean;
    retained?: CalendarConnectionRevision;
  }[];
  onUpdate(provider: CalendarDestination, action: 'disconnect' | 'forget'): void;
}) {
  const { t } = usePreferences();
  if (connections.length === 0) return null;
  return (
    <details className="plan-calendar-management">
      <summary>{t('learningPlanCalendarManageConnections')}</summary>
      <div className="layout-stack">
        {connections.map(({ provider, connected, retained }) => (
          <div className="plan-calendar-connection-row" key={provider}>
            <strong>{t(providerNames[provider])}</strong>
            {connected && (
              <button type="button" onClick={() => onUpdate(provider, 'disconnect')}>
                {t('learningPlanCalendarDisconnect', { provider: t(providerNames[provider]) })}
              </button>
            )}
            {retained && (
              <CalendarConnectionPrivacy
                provider={provider}
                onForget={() => onUpdate(provider, 'forget')}
              />
            )}
          </div>
        ))}
      </div>
    </details>
  );
}
