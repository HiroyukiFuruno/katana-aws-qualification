import { CalendarRegistration } from '../../src/learningPlan/CalendarRegistration';
import type {
  CalendarDestination,
  createConnectedCalendarClient,
} from '../../src/learningPlan/connectedCalendarClient';
import type { CalendarConnectionRevision } from '../../src/learningPlan/connectedCalendarResponse';

export function StaleRegistration({
  client,
  provider,
  connection,
  calendar,
  onConnectionChanged,
}: {
  client: ReturnType<typeof createConnectedCalendarClient>;
  provider: CalendarDestination;
  connection: CalendarConnectionRevision;
  calendar: { id: string; name: string };
  onConnectionChanged(calendarId?: string): void;
}) {
  return (
    <CalendarRegistration
      client={client}
      destination={calendar.name}
      disabled={false}
      onBusy={() => undefined}
      onConnectionChanged={() => {
        window.providerHarness.calls.push('connectionChanged');
        onConnectionChanged(calendar.id);
      }}
      request={{
        provider,
        connection,
        certificationId: 'clf-c02',
        learningPlanRevision: 3,
        calendarId: calendar.id,
        mode: { kind: 'all-day' },
      }}
      input={{
        items: [
          {
            id: 'lesson-1',
            kind: 'lesson',
            title: 'Lesson',
            href: '/learn/lesson-1',
            minutes: 30,
            date: '2026-12-04',
          },
        ],
        selected: new Set(['lesson-1']),
        mode: { kind: 'all-day' },
      }}
    />
  );
}
