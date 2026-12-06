import { expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { TermsGate } from '../src/terms/TermsGate';

const labels = {
  title: 'Terms',
  description: 'Read and agree.',
  read: 'Read',
  agree: 'Agree',
  decline: 'Decline',
  checking: 'Checking',
  failure: 'Failed',
  retry: 'Retry',
};

function render(identity: string, load: () => boolean | Promise<boolean>, loadSync?: () => boolean) {
  return renderToStaticMarkup(
    <TermsGate
      acceptance={{ load, loadSync, accept: () => undefined }}
      identity={identity}
      labels={labels}
      termsHref="/terms/"
      exitHref="/study/"
    >
      <p data-testid="content">Content</p>
    </TermsGate>,
  );
}

test('synchronous guest acceptance renders content without a checking flash', () => {
  const html = render(
    'terms-publication:guest:accepted',
    () => true,
    () => true,
  );
  expect(html).toContain('data-testid="content"');
  expect(html).not.toContain('Checking');
});

test('unaccepted and asynchronous checks remain gated', () => {
  expect(
    render(
      'terms-publication:guest:required',
      () => false,
      () => false,
    ),
  ).toContain('Terms');
  expect(render('terms-publication:guest:async', () => Promise.resolve(true))).toContain('Checking');
});

test('member cache is scoped to the authenticated account and terms version', () => {
  const values = new Map<string, string>();
  Object.assign(globalThis, {
    window: {
      sessionStorage: {
        getItem: values.get.bind(values),
        setItem: values.set.bind(values),
        removeItem: values.delete.bind(values),
      },
    },
  });
  values.set('katana-aws:terms-accepted-session:terms-publication:member:account-a', 'accepted');
  expect(render('terms-publication:member:account-a', () => Promise.resolve(false))).toContain(
    'content',
  );
  expect(render('terms-publication:member:account-b', () => Promise.resolve(false))).toContain(
    'Checking',
  );
  expect(render('terms-next:member:account-a', () => Promise.resolve(false))).toContain('Checking');
});
