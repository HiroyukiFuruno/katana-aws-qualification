import { expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CalendarProviderButton } from '../src/learningPlan/CalendarProviderButton';
import { CalendarUnavailableButton } from '../src/learningPlan/CalendarUnavailableButton';

test('renders an unavailable calendar action as disabled with an accessible status', () => {
  const html = renderToStaticMarkup(
    createElement(CalendarUnavailableButton, {
      label: 'Connect Google Calendar',
      message: 'Google Calendar connection is under review.',
      statusId: 'google-calendar-review-status',
    }),
  );
  expect(html).toContain(
    '<button type="button" disabled="" aria-describedby="google-calendar-review-status">',
  );
  expect(html).toContain(
    '<p id="google-calendar-review-status" role="status">Google Calendar connection is under review.</p>',
  );
});

test('renders provider availability without hiding other calendar providers', () => {
  const html = renderToStaticMarkup(
    <>
      <CalendarProviderButton
        entry={{ provider: 'google', available: false }}
        onList={() => {}}
        onConnect={() => {}}
      />
      <CalendarProviderButton
        entry={{ provider: 'google', available: true }}
        onList={() => {}}
        onConnect={() => {}}
      />
      <CalendarProviderButton
        entry={{ provider: 'outlook', available: true }}
        onList={() => {}}
        onConnect={() => {}}
      />
    </>,
  );
  expect(html).toContain('disabled="" aria-describedby="google-calendar-unavailable-status"');
  expect(html.match(/<button/g)?.length).toBe(3);
  expect(html.match(/disabled=""/g)?.length).toBe(1);
});
