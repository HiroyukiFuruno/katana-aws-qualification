import { canPersistGuestProgress } from '../progress/guest';
import type { ProgressOwner } from '../progress/types';
import {
  markResetSeen,
  publishResetMarker,
  qualificationDraftPrefix,
  resetMarkerPrefix,
} from './qualificationDraftResetMarker';

export { qualificationDraftPrefix } from './qualificationDraftResetMarker';

const resetListeners = new Set<(owner: ProgressOwner) => void>();

function ownerKey(owner: ProgressOwner) {
  return owner.kind === 'member' ? `member.${owner.userId}` : 'guest';
}

function ownerKeyForScope(scope: string) {
  const parts = scope.split('.');
  if (parts[0] === 'guest') return 'guest';
  if (parts[0] === 'member') {
    const userId = Number.isSafeInteger(Number(parts[1])) ? parts[2] : parts[1];
    if (userId) return `member.${userId}`;
  }
  return undefined;
}

function clearSessionDrafts(ownerScope: string) {
  if (typeof sessionStorage === 'undefined') return;
  try {
    const keys: string[] = [];
    for (let index = 0; index < sessionStorage.length; index += 1) {
      const key = sessionStorage.key(index);
      if (!key?.startsWith(qualificationDraftPrefix)) continue;
      const parts = key.slice(qualificationDraftPrefix.length).split('.');
      const memberId = Number.isSafeInteger(Number(parts[1])) ? parts[2] : parts[1];
      if (parts[0] === 'guest' ? ownerScope === 'guest' : `member.${memberId}` === ownerScope)
        keys.push(key);
    }
    for (const key of keys) sessionStorage.removeItem(key);
  } catch {}
}

export function consumeQualificationDraftReset(scope: string) {
  const scopeOwner = ownerKeyForScope(scope);
  if (!scopeOwner || typeof sessionStorage === 'undefined' || typeof localStorage === 'undefined')
    return;
  try {
    const marker = localStorage.getItem(`${resetMarkerPrefix}${scopeOwner}`);
    const seenKey = `${resetMarkerPrefix}seen.${scopeOwner}`;
    if (!marker || sessionStorage.getItem(seenKey) === marker) return;
    clearSessionDrafts(scopeOwner);
    sessionStorage.setItem(seenKey, marker);
  } catch {}
}

let resetChannel: BroadcastChannel | undefined;

function broadcastReset(owner: ProgressOwner) {
  if (typeof BroadcastChannel === 'undefined') return;
  const message = {
    kind: owner.kind,
    userId: owner.kind === 'member' ? owner.userId : undefined,
  };
  if (resetChannel) {
    resetChannel.postMessage(message);
    return;
  }
  const channel = new BroadcastChannel('katana.qualification-draft-reset.v1');
  channel.postMessage(message);
  channel.close();
}

function isResetOwner(value: unknown): value is Pick<ProgressOwner, 'kind'> & { userId?: string } {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    (record.kind === 'guest' && record.userId === undefined) ||
    (record.kind === 'member' && typeof record.userId === 'string')
  );
}

function receiveReset(value: unknown) {
  if (!isResetOwner(value)) return;
  const owner =
    value.kind === 'member' && typeof value.userId === 'string'
      ? { kind: 'member' as const, userId: value.userId, generation: 0 }
      : { kind: 'guest' as const, generation: 0 };
  clearQualificationDraftsForOwner(owner, false);
  markResetSeen(ownerKey(owner));
}

export function registerQualificationDraftReset(listener: (owner: ProgressOwner) => void) {
  resetListeners.add(listener);
  if (!resetChannel && typeof BroadcastChannel !== 'undefined') {
    resetChannel = new BroadcastChannel('katana.qualification-draft-reset.v1');
    resetChannel.onmessage = (event) => receiveReset(event.data);
  }
  return () => {
    resetListeners.delete(listener);
    if (!resetListeners.size) {
      resetChannel?.close();
      resetChannel = undefined;
    }
  };
}

export function clearQualificationDraftsForOwner(owner: ProgressOwner, notify = true) {
  const scopeOwner = ownerKey(owner);
  clearSessionDrafts(scopeOwner);
  const marker = publishResetMarker(
    scopeOwner,
    notify &&
      (owner.kind === 'member' ||
        (typeof localStorage !== 'undefined' && canPersistGuestProgress(localStorage))),
  );
  markResetSeen(scopeOwner, marker);
  for (const listener of resetListeners) listener(owner);
  if (notify) broadcastReset(owner);
}

export function removeQualificationDraftStorage(scope: string) {
  if (typeof sessionStorage === 'undefined') return;
  try {
    sessionStorage.removeItem(`${qualificationDraftPrefix}${scope}`);
  } catch {
    // 保存領域が利用できない場合も、画面内draftは維持する。
  }
}

export function clearGuestQualificationDraftStorage() {
  if (typeof sessionStorage !== 'undefined') {
    try {
      const keys: string[] = [];
      for (let index = 0; index < sessionStorage.length; index += 1) {
        const key = sessionStorage.key(index);
        if (key?.startsWith(`${qualificationDraftPrefix}guest.`)) keys.push(key);
      }
      for (const key of keys) sessionStorage.removeItem(key);
    } catch {
      // 保存領域が利用できない場合も通知は継続する。
    }
  }
  const owner = { kind: 'guest' as const, generation: 0 };
  const marker = publishResetMarker('guest', true);
  markResetSeen('guest', marker);
  for (const listener of resetListeners) listener(owner);
  broadcastReset(owner);
}
