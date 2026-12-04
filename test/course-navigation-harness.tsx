import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CoursePractice } from '../src/CoursePractice';
import { CourseSettings } from '../src/CourseSettings';
import { PreferencesProvider } from '../src/preferences';
import type { Question } from '../src/questions';
import { useCourseProgress } from '../src/useCourseProgress';

const question: Question = {
  id: 'q1',
  revision: 1,
  category: 'core',
  version: 'test',
  title: 'Question one',
  prompt: 'Choose the answer',
  choices: [
    { id: 'a', text: 'Answer A', explanation: 'Explanation A' },
    { id: 'b', text: 'Answer B', explanation: 'Explanation B' },
  ],
  correct: ['a'],
  source: { url: 'https://example.test', label: 'Source' },
};
const second: Question = { ...question, id: 'q2', title: 'Question two' };
const questions = [question, second];
const archivedBank: Question[] = [];

function Harness() {
  const progress = useCourseProgress('test-course', questions, archivedBank);
  const { page, session } = progress;
  const draft = session !== undefined;
  return (
    <main>
      <output data-testid="page">{page}</output>
      <output data-testid="draft">{draft ? 'active' : 'closed'}</output>
      <output data-testid="history-count">{progress.history.length}</output>
      <output data-testid="session-index">{session?.index ?? -1}</output>
      <output data-testid="selected">{session?.selections?.[session.index]?.join(',') ?? ''}</output>
      <output data-testid="answered">{session?.answers?.[session.index] ? 'yes' : 'no'}</output>
      <output data-testid="elapsed">{session?.elapsedMs?.[session.index] ?? 0}</output>
      <button type="button" onClick={() => progress.start(questions)}>
        Start draft
      </button>
      {page === 'settings' ? (
        <CourseSettings
          count={progress.answerCount}
          busy={progress.busy}
          onReset={progress.reset}
          onExport={progress.download}
        />
      ) : session && (page === 'study' || page === 'review') ? (
        <CoursePractice
          mode={page}
          session={session}
          question={progress.question}
          review={[]}
          randomBank={session.questions}
          sets={[]}
          start={() => undefined}
          next={progress.next}
          close={progress.close}
          answer={progress.answer}
          onSelection={progress.onSelection}
          onElapsed={progress.onElapsed}
        />
      ) : null}
      <button type="button" onClick={() => progress.navigate('study')}>
        Study
      </button>
      <button type="button" onClick={() => progress.navigate('review')}>
        Review
      </button>
      <button type="button" onClick={() => progress.navigate('exam')}>
        Exam
      </button>
      <button type="button" onClick={() => progress.navigate('settings')}>
        Settings
      </button>
      <button type="button" onClick={() => void progress.reset()}>
        Reset URL
      </button>
    </main>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
else
  createRoot(root).render(
    <StrictMode>
      <PreferencesProvider>
        <Harness />
      </PreferencesProvider>
    </StrictMode>,
  );
