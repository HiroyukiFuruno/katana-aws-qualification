import { practiceDraftPrefix } from './learningStorage';
import type { PracticeSession } from './practiceSession';
import { canPersistGuestProgress } from './progress/guest';
import type { ProgressOwner } from './progress/types';
import { localizeSessionQuestions } from './questionPresentation';
import { type Question, questionKey } from './questions';

const practiceDraftTabKey = 'katana.practice-draft-tab.v1';

function tabId() {
  try {
    const existing = sessionStorage.getItem(practiceDraftTabKey);
    if (existing) return existing;
    const created = crypto.randomUUID();
    sessionStorage.setItem(practiceDraftTabKey, created);
    return created;
  } catch {
    return 'shared';
  }
}

function storageKey(owner: ProgressOwner, certificationId: string, mode: 'study' | 'review') {
  const identity = owner.kind === 'member' ? `member.${owner.userId}` : 'guest';
  return `${practiceDraftPrefix}${identity}.${owner.generation}.${certificationId}.${tabId()}.${mode}`;
}

export function practiceDraftKey(
  owner: ProgressOwner | undefined,
  certificationId: string,
  mode: 'study' | 'review',
) {
  return owner ? storageKey(owner, certificationId, mode) : undefined;
}

function consented(owner: ProgressOwner) {
  try {
    return owner.kind === 'member' || canPersistGuestProgress(localStorage);
  } catch {
    return false;
  }
}

function readRaw(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function removeRaw(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // 保存領域の制限で削除できなくても、学習操作は継続する。
  }
}

function removeMatching(prefix: string) {
  try {
    const keys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index));
    for (const key of keys) if (key?.startsWith(prefix)) localStorage.removeItem(key);
  } catch {
    // 保存領域の制限で削除できなくても、学習操作は継続する。
  }
}

function ownerPrefix(owner: ProgressOwner) {
  const identity = owner.kind === 'member' ? `member.${owner.userId}` : 'guest';
  return `${practiceDraftPrefix}${identity}.${owner.generation}.`;
}

function validSession(value: unknown): value is PracticeSession {
  if (!value || typeof value !== 'object') return false;
  const session = value as Record<string, unknown>;
  return (
    Array.isArray(session.questions) &&
    typeof session.index === 'number' &&
    Number.isInteger(session.index) &&
    session.index >= 0 &&
    typeof session.correct === 'number' &&
    Number.isInteger(session.correct) &&
    (session.selections === undefined || typeof session.selections === 'object') &&
    (session.elapsedMs === undefined || typeof session.elapsedMs === 'object')
  );
}

export function readPracticeDraft(
  owner: ProgressOwner,
  certificationId: string,
  mode: 'study' | 'review',
  questions: Question[],
): PracticeSession | undefined {
  if (!consented(owner)) return undefined;
  const key = storageKey(owner, certificationId, mode);
  const raw = readRaw(key);
  if (!raw) return undefined;
  try {
    const value: unknown = JSON.parse(raw);
    if (!validSession(value)) return undefined;
    const available = new Map(questions.map((question) => [questionKey(question), question]));
    const currentQuestions = value.questions.map((question) => {
      if (!question || typeof question !== 'object') throw new Error('invalid draft');
      const current = available.get(questionKey(question as Question));
      if (!current || current.version !== (question as Question).version) throw new Error('stale draft');
      return current;
    });
    if (value.index >= currentQuestions.length) return undefined;
    return { ...value, questions: localizeSessionQuestions(value.questions, currentQuestions) };
  } catch {
    removeRaw(key);
    return undefined;
  }
}

export function writePracticeDraft(
  owner: ProgressOwner,
  certificationId: string,
  mode: 'study' | 'review',
  session: PracticeSession,
) {
  if (consented(owner))
    try {
      localStorage.setItem(storageKey(owner, certificationId, mode), JSON.stringify(session));
    } catch {
      // ドラフト保存の失敗は、回答や送信の失敗にはしない。
    }
}

export function removePracticeDraft(
  owner: ProgressOwner | undefined,
  certificationId: string,
  mode: 'study' | 'review',
) {
  if (owner) removeRaw(storageKey(owner, certificationId, mode));
}

export function removePracticeDrafts(owner: ProgressOwner | undefined, certificationId: string) {
  if (!owner) return;
  removePracticeDraft(owner, certificationId, 'study');
  removePracticeDraft(owner, certificationId, 'review');
  removeMatching(`${ownerPrefix(owner)}${certificationId}.`);
}

export function clearPracticeDraftsForOwner(owner: ProgressOwner | undefined) {
  if (owner) removeMatching(ownerPrefix(owner));
}
