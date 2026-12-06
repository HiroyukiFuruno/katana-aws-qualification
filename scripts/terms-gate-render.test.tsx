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

test('member checks never render content before the server result for any account or terms version', () => {
  expect(render('terms-publication:member:account-a', () => Promise.resolve(false))).not.toContain(
    'content',
  );
  expect(render('terms-publication:member:account-a', () => Promise.resolve(false))).not.toContain(
    'Checking',
  );
  expect(render('terms-publication:member:account-b', () => Promise.resolve(false))).toContain(
    'aria-busy="true"',
  );
  expect(render('terms-next:member:account-a', () => Promise.resolve(false))).toContain(
    'aria-busy="true"',
  );
});
