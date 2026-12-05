import { expect, test } from 'bun:test';
import {
  clearGuestQualificationDraftStorage,
  clearQualificationDraftsForOwner,
  consumeQualificationDraftReset,
  registerQualificationDraftReset,
} from '../src/qualificationLearning/qualificationDraftPersistence';

function installStorage(session: Map<string, string>, local?: Map<string, string>) {
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      get length() {
        return session.size;
      },
      key: (index: number) => [...session.keys()][index] ?? null,
      getItem: (key: string) => session.get(key) ?? null,
      setItem: (key: string, value: string) => void session.set(key, value),
      removeItem: (key: string) => session.delete(key),
    },
  });
  if (!local) return;
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => local.get(key) ?? null,
      setItem: (key: string, value: string) => void local.set(key, value),
    },
  });
}

function removeStorage() {
  Reflect.deleteProperty(globalThis, 'sessionStorage');
  Reflect.deleteProperty(globalThis, 'localStorage');
}

test('a tab entering after reset consumes the owner reset marker', () => {
  const session = new Map<string, string>([
    ['katana.qualification-draft.v1.member.2.member-a.saa-c03.unit-a', '{}'],
    ['katana.qualification-draft.v1.member.2.member-b.saa-c03.unit-a', '{}'],
  ]);
  const local = new Map([['katana.qualification-draft.v1.reset.member.member-a', 'r1']]);
  installStorage(session, local);
  consumeQualificationDraftReset('member.3.member-a.saa-c03.unit-a');
  expect([...session.keys()]).toEqual([
    'katana.qualification-draft.v1.member.2.member-b.saa-c03.unit-a',
    'katana.qualification-draft.v1.reset.seen.member.member-a',
  ]);
  removeStorage();
});

test('reset removes every generation for one owner and notifies listeners', () => {
  const session = new Map<string, string>([
    ['katana.qualification-draft.v1.guest.3.current.saa-c03.unit-a', '{}'],
    ['katana.qualification-draft.v1.member.3.member-a.saa-c03.unit-a', '{}'],
    ['katana.qualification-draft.v1.member.4.member-a.saa-c03.unit-b', '{}'],
    ['katana.qualification-draft.v1.member.3.member-b.saa-c03.unit-a', '{}'],
  ]);
  installStorage(session);
  let resetOwner = '';
  const unregister = registerQualificationDraftReset((owner) => {
    resetOwner = `${owner.kind}:${owner.userId ?? owner.generation}`;
  });
  clearQualificationDraftsForOwner({ kind: 'member', generation: 3, userId: 'member-a' });
  unregister();
  expect(resetOwner).toBe('member:member-a');
  expect([...session.keys()]).toEqual([
    'katana.qualification-draft.v1.guest.3.current.saa-c03.unit-a',
    'katana.qualification-draft.v1.member.3.member-b.saa-c03.unit-a',
  ]);
  removeStorage();
});

test('guest reset without consent does not publish a shared marker', () => {
  const session = new Map<string, string>([
    ['katana.qualification-draft.v1.guest.2.current.saa-c03.unit-a', '{}'],
  ]);
  const local = new Map<string, string>();
  installStorage(session, local);
  clearQualificationDraftsForOwner({ kind: 'guest', generation: 2 });
  expect([...session.keys()]).toEqual([]);
  expect([...local.keys()]).toEqual([]);
  removeStorage();
});

test('storage rejection does not suppress reset notification', () => {
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      get length(): number {
        throw new Error('blocked');
      },
    },
  });
  let notified = false;
  const unregister = registerQualificationDraftReset(() => {
    notified = true;
  });
  clearQualificationDraftsForOwner({ kind: 'member', generation: 1, userId: 'member-a' });
  unregister();
  expect(notified).toBe(true);
  removeStorage();
});

test('guest withdrawal clears a tab that re-enters after re-consent', () => {
  const local = new Map<string, string>();
  const firstTab = new Map([['katana.qualification-draft.v1.guest.2.current.saa-c03.unit-a', '{}']]);
  installStorage(firstTab, local);
  clearGuestQualificationDraftStorage();
  expect(local.get('katana.qualification-draft.v1.reset.guest')).toBeTruthy();
  expect(firstTab.get('katana.qualification-draft.v1.reset.seen.guest')).toBe(
    local.get('katana.qualification-draft.v1.reset.guest'),
  );

  const secondTab = new Map([['katana.qualification-draft.v1.guest.2.current.saa-c03.unit-a', '{}']]);
  installStorage(secondTab, local);
  consumeQualificationDraftReset('guest.3.current.saa-c03.unit-a');
  expect([...secondTab.keys()]).toEqual(['katana.qualification-draft.v1.reset.seen.guest']);
  secondTab.set('katana.qualification-draft.v1.guest.3.current.saa-c03.unit-a', '{"new":true}');
  consumeQualificationDraftReset('guest.3.current.saa-c03.unit-a');
  expect(secondTab.get('katana.qualification-draft.v1.guest.3.current.saa-c03.unit-a')).toBe(
    '{"new":true}',
  );
  removeStorage();
});

test('guest withdrawal still notifies when session storage is unavailable', () => {
  const local = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => local.get(key) ?? null,
      setItem: (key: string, value: string) => void local.set(key, value),
    },
  });
  let notified = false;
  const unregister = registerQualificationDraftReset(() => {
    notified = true;
  });
  clearGuestQualificationDraftStorage();
  unregister();
  expect(notified).toBe(true);
  expect(local.get('katana.qualification-draft.v1.reset.guest')).toBeTruthy();
  removeStorage();
});
