import { type ReactNode, useState } from 'react';
import { usePreferences } from '../preferences';
import type { CalendarDestinationChoice } from './useCalendarConnections';

export function CalendarDestinationPicker({
  choice,
  disabled,
  initialDestinationId,
  requireExplicitSelection,
  children,
}: {
  choice: CalendarDestinationChoice;
  disabled: boolean;
  initialDestinationId?: string;
  requireExplicitSelection: boolean;
  children(calendar: { id: string; name: string }): ReactNode;
}) {
  const { t } = usePreferences();
  const [destination, setDestination] = useState(
    () =>
      choice.calendars.find(({ id }) => id === initialDestinationId)?.id ??
      (!requireExplicitSelection && choice.calendars.length === 1 ? choice.calendars[0].id : ''),
  );
  const selected = choice.calendars.find(({ id }) => id === destination);
  if (choice.calendars.length === 0) return <p>{t('learningPlanCalendarNoDestinations')}</p>;
  return (
    <>
      {(choice.calendars.length > 1 || requireExplicitSelection) && (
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
      )}
      {selected && children(selected)}
    </>
  );
}
