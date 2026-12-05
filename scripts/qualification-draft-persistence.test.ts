import { expect, test } from 'bun:test';
import {
  clearGuestQualificationDraftStorage,
  draftScope,
  isQualificationDraftCompatible,
  removeQualificationDraftStorage,
  shouldPersistQualificationDraft,
} from '../src/qualificationLearning/qualificationDraftPersistence';
import { parseQualificationDrafts } from '../src/qualificationLearning/useQualificationDraft';

function withSessionStorage(values: Map<string, string>, run: () => void) {
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      get length() {
        return values.size;
      },
      key: (index: number) => [...values.keys()][index] ?? null,
      removeItem: (key: string) => values.delete(key),
    },
  });
  try {
    run();
  } finally {
    Reflect.deleteProperty(globalThis, 'sessionStorage');
  }
}

test('invalid or legacy draft JSON is ignored without throwing', () => {
  expect(parseQualificationDrafts('{broken')).toEqual({});
  expect(
    parseQualificationDrafts(
      JSON.stringify({ q1: { selected: ['a'], submitted: false, extra: 'ignored' }, q2: null }),
    ),
  ).toEqual({
    q1: { selected: ['a'], submitted: false },
  });
});

test('draft scope keeps units isolated and guest persistence follows consent', () => {
  const guest = { kind: 'guest' as const, generation: 1 };
  expect(draftScope(guest, 'saa-c03', 'secure-architecture')).not.toBe(
    draftScope(guest, 'saa-c03', 'resilient-architecture'),
  );
  expect(draftScope(guest, 'saa-c03', 'secure-architecture')).not.toBe(
    draftScope({ ...guest, generation: 2 }, 'saa-c03', 'secure-architecture'),
  );
  expect(shouldPersistQualificationDraft(guest)).toBe(false);
  expect(
    draftScope({ kind: 'member', userId: 'member-a', generation: 1 }, 'saa-c03', 'secure-architecture'),
  ).toContain('member.1.member-a');
});

test('draft answers are restored only for canonical choices', () => {
  const question = {
    id: 'q1',
    prompt: 'prompt',
    choices: [
      { id: 'a', text: 'A', explanation: '' },
      { id: 'b', text: 'B', explanation: '' },
    ],
    correct: ['a'],
  };
  expect(isQualificationDraftCompatible({ selected: ['a'], submitted: false }, question)).toBe(true);
  expect(isQualificationDraftCompatible({ selected: ['x'], submitted: false }, question)).toBe(false);
  expect(isQualificationDraftCompatible({ selected: ['a', 'a'], submitted: false }, question)).toBe(
    false,
  );
  expect(isQualificationDraftCompatible({ selected: ['b'], submitted: true }, question)).toBe(true);
  expect(isQualificationDraftCompatible({ selected: [], submitted: true }, question)).toBe(false);
});

test('consent withdrawal removes the existing session draft', () => {
  const values = new Map<string, string>([
    ['katana.qualification-draft.v1.guest.current.saa-c03.unit-a', '{}'],
    ['katana.qualification-draft.v1.guest.current.saa-c03.unit-b', '{}'],
    ['katana.qualification-draft.v1.guest.current.clf-c02.unit-a', '{}'],
    ['katana.qualification-draft.v1.member.member-a.saa-c03.unit-a', '{}'],
  ]);
  withSessionStorage(values, () => {
    clearGuestQualificationDraftStorage();
    expect([...values.keys()]).toEqual(['katana.qualification-draft.v1.member.member-a.saa-c03.unit-a']);
  });
});

test('saving one empty unit draft does not remove another guest unit', () => {
  const values = new Map<string, string>([
    ['katana.qualification-draft.v1.guest.current.saa-c03.unit-a', '{}'],
    ['katana.qualification-draft.v1.guest.current.saa-c03.unit-b', '{}'],
  ]);
  withSessionStorage(values, () => {
    removeQualificationDraftStorage('guest.current.saa-c03.unit-a');
    expect([...values.keys()]).toEqual(['katana.qualification-draft.v1.guest.current.saa-c03.unit-b']);
  });
});
