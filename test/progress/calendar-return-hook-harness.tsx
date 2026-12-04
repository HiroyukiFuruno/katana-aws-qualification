import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { useRestoreSavedPlanCalendarReturn } from '../../src/learningPlan/useRestoreSavedPlanCalendarReturn';

const plan = {
  certificationId: 'clf-c02',
  status: 'active' as const,
  startOn: '2026-12-01',
  deadline: null,
  weeklyMinutes: 300,
  freeWeekdays: [1, 2, 3, 4, 5],
  daysOff: [],
  items: [{ id: 'lesson-1', kind: 'lesson' as const, date: '2026-12-01', minutes: 30 }],
  revision: 7,
};

function Harness() {
  const [busy, setBusy] = useState(true);
  const [calls, setCalls] = useState(0);
  const planChanged = useRestoreSavedPlanCalendarReturn({
    accountId: 'member-1',
    busy,
    notice: 'ready',
    plans: [plan],
    prepare: () => setCalls((current) => current + 1),
  });
  return (
    <main>
      <output data-testid="calls">{calls}</output>
      <output data-testid="plan-changed">{String(planChanged)}</output>
      <button type="button" onClick={() => setBusy(false)}>
        release
      </button>
    </main>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing harness root');
createRoot(root).render(<Harness />);
