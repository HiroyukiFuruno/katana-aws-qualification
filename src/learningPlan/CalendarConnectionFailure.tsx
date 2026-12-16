import { usePreferences } from '../preferences';
import { calendarConnectionMessage } from './calendarConnectionOutcome';
import { providerNames } from './calendarProviderSelection';
import type { CalendarDestination } from './connectedCalendarClient';

export function CalendarConnectionFailure({
  reason,
  provider,
  onRetry,
  onReconnect,
}: {
  reason: string;
  provider?: CalendarDestination;
  onRetry(): void;
  onReconnect(provider: CalendarDestination): void;
}) {
  const { t } = usePreferences();
  return (
    <>
      <p role={reason === 'disconnected' || reason === 'forgotten' ? 'status' : 'alert'}>
        {t(calendarConnectionMessage(reason))}
      </p>
      {!provider && (
        <button type="button" onClick={onRetry}>
          {t('progressRetry')}
        </button>
      )}
      {provider && reason === 'reauthorization-required' && (
        <button type="button" onClick={() => onReconnect(provider)}>
          {t('learningPlanCalendarReconnect', { provider: t(providerNames[provider]) })}
        </button>
      )}
    </>
  );
}
