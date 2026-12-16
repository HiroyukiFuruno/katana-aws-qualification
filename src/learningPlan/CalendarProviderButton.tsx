import { usePreferences } from '../preferences';
import { CalendarUnavailableButton } from './CalendarUnavailableButton';
import { providerNames } from './calendarProviderSelection';
import type { CalendarDestination } from './connectedCalendarClient';

type ProviderEntry = {
  provider: CalendarDestination;
  available: boolean;
  connected?: boolean;
  reauthorization?: boolean;
};

export function CalendarProviderButton({
  entry,
  primary = false,
  onList,
  onConnect,
}: {
  entry: ProviderEntry;
  primary?: boolean;
  onList(provider: CalendarDestination): void;
  onConnect(provider: CalendarDestination, forceConsent?: boolean): void;
}) {
  const { t } = usePreferences();
  if (!entry.available) {
    return (
      <CalendarUnavailableButton
        label={t('learningPlanCalendarConnect', { provider: t(providerNames[entry.provider]) })}
        message={t('learningPlanCalendarConnectionUnavailable')}
        statusId={`${entry.provider}-calendar-unavailable-status`}
      />
    );
  }
  return (
    <button
      type="button"
      className={primary ? 'primary' : undefined}
      onClick={() =>
        entry.connected
          ? onList(entry.provider)
          : onConnect(entry.provider, entry.reauthorization === true)
      }
    >
      {t(entry.connected ? 'learningPlanCalendarChooseProvider' : 'learningPlanCalendarConnect', {
        provider: t(providerNames[entry.provider]),
      })}
    </button>
  );
}
