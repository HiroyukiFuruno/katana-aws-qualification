import type { ReactNode } from 'react';
import { CalendarDestinationPicker } from './CalendarDestinationPicker';
import type { CalendarDestinationChoice } from './useCalendarConnections';

export function CalendarDestinationConfirmation({
  choice,
  disabled,
  refresh,
  initialDestination,
  children,
}: {
  choice: CalendarDestinationChoice;
  disabled: boolean;
  refresh: number;
  initialDestination?: { provider: string; id: string };
  children(calendar: { id: string; name: string }): ReactNode;
}) {
  return (
    <CalendarDestinationPicker
      key={`${choice.provider}:${choice.connectionId}:${choice.revision}:${refresh}`}
      choice={choice}
      disabled={disabled}
      initialDestinationId={
        initialDestination?.provider === choice.provider ? initialDestination.id : undefined
      }
      requireExplicitSelection={refresh > 0}
    >
      {children}
    </CalendarDestinationPicker>
  );
}
