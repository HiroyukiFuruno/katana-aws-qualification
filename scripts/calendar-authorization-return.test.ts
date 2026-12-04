import { describe, expect, test } from 'bun:test';
import {
  peekCalendarAuthorizationReturn,
  readCalendarAuthorizationReturn,
  rememberCalendarAuthorizationReturn,
  restoreCalendarAuthorizationReturn,
} from '../src/learningPlan/calendarAuthorizationReturn';
import { markCalendarAuthorizationCallback } from '../src/learningPlan/calendarAuthorizationStorage';

function storage() {
  const values = new Map<string, string>();
  return {
    setItem(key: string, value: string) {
      values.set(key, value);
    },
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    removeItem(key: string) {
      values.delete(key);
    },
  };
}

const payload = {
  accountId: 'member-1',
  certificationId: 'clf-c02',
  revision: 7,
  selected: ['a'],
  mode: { kind: 'timed' as const, time: '09:30', timeZone: 'Asia/Tokyo' },
  locale: 'ja' as const,
  provider: 'google' as const,
};

describe('calendar authorization return', () => {
  test('peeks for plan restoration and consumes only when the plan mounts', () => {
    const store = storage();
    rememberCalendarAuthorizationReturn(store, payload);
    markCalendarAuthorizationCallback(store);

    expect(peekCalendarAuthorizationReturn(store)).toMatchObject(payload);
    expect(
      restoreCalendarAuthorizationReturn(
        store,
        { accountId: 'member-1', certificationId: 'clf-c02', revision: 7 },
        new Set(['a']),
      ),
    ).toMatchObject({ ...payload, selected: ['a'] });
    expect(readCalendarAuthorizationReturn(store)).toBeUndefined();
  });

  test('does not apply a return to another account, plan, or revision', () => {
    const store = storage();
    rememberCalendarAuthorizationReturn(store, payload);
    markCalendarAuthorizationCallback(store);
    expect(
      restoreCalendarAuthorizationReturn(
        store,
        { accountId: 'member-2', certificationId: 'clf-c02', revision: 7 },
        new Set(['a']),
      ),
    ).toBeUndefined();

    rememberCalendarAuthorizationReturn(store, payload);
    markCalendarAuthorizationCallback(store);
    expect(
      restoreCalendarAuthorizationReturn(
        store,
        { accountId: 'member-1', certificationId: 'clf-c02', revision: 8 },
        new Set(['a']),
      ),
    ).toBeUndefined();
  });

  test('rejects malformed and expired envelopes without throwing', () => {
    const store = storage();
    store.setItem('kaq.calendar.authorization.return.v1', JSON.stringify({ ...payload, savedAt: 0 }));
    expect(readCalendarAuthorizationReturn(store, 15 * 60 * 1000 + 1)).toBeUndefined();

    store.setItem(
      'kaq.calendar.authorization.return.v1',
      JSON.stringify({ ...payload, mode: { kind: 'timed', time: 123 }, savedAt: Date.now() }),
    );
    expect(readCalendarAuthorizationReturn(store)).toBeUndefined();
  });

  test('storage refusal and an ordinary revisit never restore a pending selection', () => {
    const ordinary = storage();
    rememberCalendarAuthorizationReturn(ordinary, payload);
    expect(
      restoreCalendarAuthorizationReturn(
        ordinary,
        { accountId: 'member-1', certificationId: 'clf-c02', revision: 7 },
        new Set(['a']),
      ),
    ).toBeUndefined();
    expect(readCalendarAuthorizationReturn(ordinary)).toMatchObject(payload);

    const denied = {
      getItem() {
        throw new Error('storage denied');
      },
      removeItem() {
        throw new Error('storage denied');
      },
    };
    expect(readCalendarAuthorizationReturn(denied)).toBeUndefined();
    expect(peekCalendarAuthorizationReturn(denied)).toBeUndefined();
    expect(
      restoreCalendarAuthorizationReturn(
        denied,
        { accountId: 'member-1', certificationId: 'clf-c02', revision: 7 },
        new Set(['a']),
      ),
    ).toBeUndefined();
  });

  test('does not partially restore when a saved activity disappeared', () => {
    const store = storage();
    rememberCalendarAuthorizationReturn(store, { ...payload, selected: ['a', 'removed'] });
    markCalendarAuthorizationCallback(store);
    expect(
      restoreCalendarAuthorizationReturn(
        store,
        { accountId: 'member-1', certificationId: 'clf-c02', revision: 7 },
        new Set(['a']),
      ),
    ).toBeUndefined();
    expect(readCalendarAuthorizationReturn(store)).toBeUndefined();
  });
});
