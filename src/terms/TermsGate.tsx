import { type ReactNode, useEffect, useState } from 'react';
import type { TermsAcceptance } from './acceptance';
import { initialGateState, writeSessionAcceptance } from './termsSessionCache';

type GateState = 'checking' | 'checkFailed' | 'required' | 'saving' | 'saveFailed' | 'accepted';

type TermsPrompt = {
  title: string;
  description: string;
  read: string;
  agree: string;
  decline: string;
  checking: string;
  failure: string;
  retry: string;
};

export function TermsGate({
  acceptance,
  identity,
  labels,
  termsHref,
  exitHref,
  children,
}: {
  acceptance: TermsAcceptance;
  identity: string;
  labels: TermsPrompt;
  termsHref: string;
  exitHref: string;
  children: ReactNode;
}) {
  const [attempt, setAttempt] = useState(0);
  return (
    <TermsDecision
      key={`${identity}:${attempt}`}
      acceptance={acceptance}
      identity={identity}
      labels={labels}
      termsHref={termsHref}
      exitHref={exitHref}
      retry={() => setAttempt((previous) => previous + 1)}
    >
      {children}
    </TermsDecision>
  );
}

function TermsDecision({
  acceptance,
  identity,
  labels,
  termsHref,
  exitHref,
  retry,
  children,
}: {
  acceptance: TermsAcceptance;
  identity: string;
  labels: TermsPrompt;
  termsHref: string;
  exitHref: string;
  retry: () => void;
  children: ReactNode;
}) {
  const [state, setState] = useState<GateState>(() => initialGateState(acceptance, identity));

  useEffect(() => {
    let current = true;
    async function check() {
      try {
        const accepted = await acceptance.load();
        if (current) {
          writeSessionAcceptance(identity, accepted);
          setState(accepted ? 'accepted' : 'required');
        }
      } catch {
        if (current) setState('checkFailed');
      }
    }
    void check();
    return () => {
      current = false;
    };
  }, [acceptance, identity]);

  async function accept() {
    setState('saving');
    try {
      await acceptance.accept();
      writeSessionAcceptance(identity, true);
      setState('accepted');
    } catch {
      setState('saveFailed');
    }
  }

  if (state === 'accepted') return children;
  if (state === 'checking' || state === 'checkFailed') {
    return (
      <main id="main" className="shell" aria-busy={state === 'checking'}>
        <p role={state === 'checking' ? 'status' : 'alert'}>
          {state === 'checking' ? labels.checking : labels.failure}
        </p>
        {state === 'checkFailed' && (
          <button type="button" onClick={retry}>
            {labels.retry}
          </button>
        )}
      </main>
    );
  }

  return (
    <main id="main" className="shell">
      <section className="card" aria-labelledby="terms-required">
        <h1 id="terms-required">{labels.title}</h1>
        <p>{labels.description}</p>
        <p>
          <a href={termsHref} target="_blank" rel="noopener">
            {labels.read}
          </a>
        </p>
        {state === 'saveFailed' && <p role="alert">{labels.failure}</p>}
        <p>
          <button type="button" disabled={state === 'saving'} onClick={() => void accept()}>
            {labels.agree}
          </button>
        </p>
        <p>
          <a href={exitHref}>{labels.decline}</a>
        </p>
      </section>
    </main>
  );
}
