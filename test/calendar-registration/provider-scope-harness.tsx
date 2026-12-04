import { createRoot } from 'react-dom/client';
import { CalendarDestinationConfirmation } from '../../src/learningPlan/CalendarDestinationConfirmation';

const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
else
  createRoot(root).render(
    <CalendarDestinationConfirmation
      choice={{
        provider: 'outlook',
        status: 'calendars',
        connectionId: 'o',
        revision: 1,
        calendars: [{ id: 'c2', name: 'Two' }],
      }}
      disabled={false}
      refresh={1}
      initialDestination={{ provider: 'google', id: 'c2' }}
    >
      {(calendar) => <output data-testid="provider-scope-selection">{calendar.id}</output>}
    </CalendarDestinationConfirmation>,
  );
