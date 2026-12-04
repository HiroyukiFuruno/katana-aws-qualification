import { createRoot } from 'react-dom/client';
import { useCoursePageNavigation } from '../src/useCoursePageNavigation';
import { useCoursePracticeSessions } from '../src/useCoursePracticeSessions';

function Harness() {
  const { page, navigate } = useCoursePageNavigation();
  const { session, setSession, resetSessions } = useCoursePracticeSessions(page);
  const draft = session !== undefined;
  return (
    <main>
      <output data-testid="page">{page}</output>
      <output data-testid="draft">{draft ? 'active' : 'closed'}</output>
      <button type="button" onClick={() => setSession({ questions: [], index: 0, correct: 0 })}>
        Start draft
      </button>
      <button type="button" onClick={() => navigate('study')}>
        Study
      </button>
      <button type="button" onClick={() => navigate('review')}>
        Review
      </button>
      <button type="button" onClick={() => navigate('exam')}>
        Exam
      </button>
      <button type="button" onClick={() => navigate('settings')}>
        Settings
      </button>
      <button
        type="button"
        onClick={() => {
          resetSessions();
          navigate('study', true);
        }}
      >
        Reset URL
      </button>
    </main>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
else createRoot(root).render(<Harness />);
