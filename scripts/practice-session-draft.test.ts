import { expect, test } from 'bun:test';
import type { PracticeSession } from '../src/practiceSession';
import {
  practiceDraftKey,
  readPracticeDraft,
  removePracticeDraft,
  removePracticeDrafts,
  writePracticeDraft,
} from '../src/practiceSessionDraft';
import { setGuestProgressConsent } from '../src/progress/guest';
import type { ProgressOwner } from '../src/progress/types';
import type { Question } from '../src/questions';
import { memoryStorage as storage } from './memory-storage.fixture';

const question: Question = {
  id: 'draft-question',
  revision: 1,
  category: 'aws',
  title: 'Draft question',
  prompt: 'Which choice is correct?',
  choices: [
    { id: 'a', text: 'A', explanation: 'A' },
    { id: 'b', text: 'B', explanation: 'B' },
  ],
  correct: ['a'],
  version: '2026-12-06',
  source: { url: 'https://example.com/source', label: 'Source' },
};

const session: PracticeSession = {
  questions: [question],
  index: 0,
  correct: 0,
  selections: { 0: ['b'] },
  elapsedMs: { 0: 1200 },
};

const member: ProgressOwner = { kind: 'member', userId: 'member-a', generation: 3 };
const otherMember: ProgressOwner = { kind: 'member', userId: 'member-b', generation: 3 };

function withStorage<T>(callback: () => T) {
  const previous = globalThis.localStorage;
  const local = storage();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: local });
  try {
    return callback();
  } finally {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: previous });
  }
}

test('study and review drafts are separate and submitting clears the current draft', () =>
  withStorage(() => {
    writePracticeDraft(member, 'cert-a', 'study', session);
    writePracticeDraft(member, 'cert-a', 'review', session);
    expect(readPracticeDraft(member, 'cert-a', 'study', [question])).toEqual(session);
    expect(readPracticeDraft(member, 'cert-a', 'review', [question])).toEqual(session);

    removePracticeDraft(member, 'cert-a', 'study');
    expect(readPracticeDraft(member, 'cert-a', 'study', [question])).toBeUndefined();
    expect(readPracticeDraft(member, 'cert-a', 'review', [question])).toEqual(session);
  }));

test('drafts are isolated by account and revision', () =>
  withStorage(() => {
    writePracticeDraft(member, 'cert-a', 'study', session);
    expect(readPracticeDraft(otherMember, 'cert-a', 'study', [question])).toBeUndefined();
    const changed = { ...question, version: '2026-12-07' };
    expect(readPracticeDraft(member, 'cert-a', 'study', [changed])).toBeUndefined();
  }));

test('drafts survive a progress generation refresh for the same account', () =>
  withStorage(() => {
    const beforeRefresh: ProgressOwner = { kind: 'member', userId: 'member-a', generation: 1 };
    const afterRefresh: ProgressOwner = { kind: 'member', userId: 'member-a', generation: 2 };
    writePracticeDraft(beforeRefresh, 'cert-a', 'study', session);
    expect(readPracticeDraft(afterRefresh, 'cert-a', 'study', [question])).toEqual(session);
  }));

test('restored drafts keep the saved choice order', () =>
  withStorage(() => {
    const guest: ProgressOwner = { kind: 'guest', generation: 4 };
    setGuestProgressConsent(localStorage, true);
    const saved = { ...question, choices: [...question.choices].reverse() };
    writePracticeDraft(guest, 'cert-a', 'study', { ...session, questions: [saved] });
    const restored = readPracticeDraft(guest, 'cert-a', 'study', [question]);
    expect(restored?.questions[0]?.choices.map((choice) => choice.id)).toEqual(['b', 'a']);
  }));

test('guest drafts require progress consent and reset clears both modes', () =>
  withStorage(() => {
    const guest: ProgressOwner = { kind: 'guest', generation: 4 };
    writePracticeDraft(guest, 'cert-a', 'study', session);
    expect(localStorage.getItem(practiceDraftKey(guest, 'cert-a', 'study') ?? '')).toBeNull();

    setGuestProgressConsent(localStorage, true);
    writePracticeDraft(guest, 'cert-a', 'study', session);
    writePracticeDraft(guest, 'cert-a', 'review', session);
    expect(readPracticeDraft(guest, 'cert-a', 'study', [question])).toEqual(session);
    removePracticeDrafts(guest, 'cert-a');
    expect(readPracticeDraft(guest, 'cert-a', 'study', [question])).toBeUndefined();
    expect(readPracticeDraft(guest, 'cert-a', 'review', [question])).toBeUndefined();
  }));

test('storage exceptions do not block learning or answer submission', () => {
  const previous = globalThis.localStorage;
  const failing = {
    getItem: () => {
      throw new Error('quota');
    },
    removeItem: () => {
      throw new Error('quota');
    },
    setItem: () => {
      throw new Error('quota');
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: failing });
  try {
    expect(() => writePracticeDraft(member, 'cert-a', 'study', session)).not.toThrow();
    expect(readPracticeDraft(member, 'cert-a', 'study', [question])).toBeUndefined();
    expect(() => removePracticeDraft(member, 'cert-a', 'study')).not.toThrow();
    expect(() => removePracticeDrafts(member, 'cert-a')).not.toThrow();
  } finally {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: previous });
  }
});
