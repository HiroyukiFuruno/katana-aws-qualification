import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarRegistration } from '../../src/learningPlan/CalendarRegistration';
import type { CalendarMode } from '../../src/learningPlan/calendarPreview';
import type { createConnectedCalendarClient } from '../../src/learningPlan/connectedCalendarClient';
import type { PlannedActivity } from '../../src/learningPlan/planSchedule';

const item: PlannedActivity = {
  id: 'lesson-1',
  kind: 'lesson',
  title: 'Lesson',
  href: '/learn/lesson-1',
  minutes: 30,
  date: '2026-12-04',
};
const invalidItem = { ...item, href: '' };
const requests: unknown[] = [];
const pending: Array<(value: unknown) => void> = [];
const client = {
  deliver(request: unknown) {
    requests.push(request);
    return new Promise((resolve) => pending.push(resolve));
  },
} as unknown as ReturnType<typeof createConnectedCalendarClient>;

declare global {
  interface Window {
    calendarRegistrationHarness: {
      requests: unknown[];
      resolve(status: string): void;
      rejectPreview(): void;
      changeInput(): void;
    };
  }
}

function Harness() {
  const [items, setItems] = useState<readonly PlannedActivity[]>([item]);
  const [mode, setMode] = useState<CalendarMode>({ kind: 'all-day' });
  window.calendarRegistrationHarness = {
    requests,
    resolve: (status) => pending.shift()?.([{ activityId: 'lesson-1', status }]),
    rejectPreview: () => setItems([invalidItem]),
    changeInput: () => {
      setItems([{ ...item, id: 'lesson-2' }]);
      setMode({ kind: 'timed', time: '11:00', timeZone: 'Asia/Tokyo' });
    },
  };
  return (
    <CalendarRegistration
      client={client}
      destination="Primary"
      disabled={false}
      onBusy={() => undefined}
      request={{
        provider: 'google',
        connection: { connectionId: 'connection-1', revision: 1 },
        certificationId: 'clf-c02',
        learningPlanRevision: 3,
        calendarId: 'calendar-1',
        mode: { kind: 'all-day' },
      }}
      input={{ items, selected: new Set(items.map(({ id }) => id)), mode }}
    />
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
createRoot(root).render(<Harness />);
