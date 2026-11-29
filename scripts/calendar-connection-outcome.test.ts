import { expect, test } from 'bun:test';
import { calendarCallbackOutcome } from '../src/learningPlan/calendarConnectionOutcome';

test('only exact provider-specific reauthorization fragments enable reconnect', () => {
  expect(calendarCallbackOutcome('#calendar-reauthorization-required-google')).toEqual({
    status: 'reauthorization-required',
    provider: 'google',
  });
  expect(calendarCallbackOutcome('#calendar-reauthorization-required-outlook')).toEqual({
    status: 'reauthorization-required',
    provider: 'outlook',
  });
  expect(calendarCallbackOutcome('#calendar-reauthorization-required')).toEqual({
    status: 'reauthorization-required',
  });
  expect(calendarCallbackOutcome('#calendar-reauthorization-required-google-extra')).toBeUndefined();
  expect(calendarCallbackOutcome('#calendar-connected-google')).toBeUndefined();
});
