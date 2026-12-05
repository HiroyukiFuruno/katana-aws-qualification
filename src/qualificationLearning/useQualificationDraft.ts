import { useCallback, useEffect, useRef, useState } from 'react';
import {
  consumeQualificationDraftReset,
  qualificationDraftPrefix,
  readQualificationDraftRaw,
  registerQualificationDraftReset,
  removeQualificationDraftStorage,
} from './qualificationDraftPersistence';
import type { StudyCheckpointResponse } from './StudyCheckpoint';

function isDraftResponse(value: unknown): value is StudyCheckpointResponse {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.submitted === 'boolean' &&
    Array.isArray(record.selected) &&
    record.selected.every((choice) => typeof choice === 'string')
  );
}

export function parseQualificationDrafts(raw: string | null) {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, response]) => isDraftResponse(response))
        .map(([id, response]) => {
          const valid = response as StudyCheckpointResponse;
          return [id, { selected: [...valid.selected], submitted: valid.submitted }];
        }),
    );
  } catch {
    return {};
  }
}

function readDrafts(key: string | undefined, persistent: boolean) {
  if (!key || typeof sessionStorage === 'undefined') return {};
  try {
    consumeQualificationDraftReset(key);
    if (!persistent) return {};
    return parseQualificationDrafts(readQualificationDraftRaw(key));
  } catch {
    return {};
  }
}

function writeDrafts(
  key: string | undefined,
  persistent: boolean,
  drafts: Record<string, StudyCheckpointResponse>,
) {
  if (!key || !persistent || typeof sessionStorage === 'undefined') return;
  try {
    if (Object.keys(drafts).length === 0) {
      removeQualificationDraftStorage(key);
      return;
    }
    sessionStorage.setItem(`${qualificationDraftPrefix}${key}`, JSON.stringify(drafts));
  } catch {
    // 保存領域が利用できない場合も、画面内draftは維持する。
  }
}

export function useQualificationDraft(scope?: string, persistent = false) {
  const [drafts, setDrafts] = useState<Record<string, StudyCheckpointResponse>>(() =>
    readDrafts(scope, persistent),
  );
  const draftsRef = useRef(drafts);
  const scopeRef = useRef(scope);
  draftsRef.current = drafts;
  useEffect(() => {
    const previousScope = scopeRef.current;
    scopeRef.current = scope;
    const restored = readDrafts(scope, persistent);
    const previousOwner = previousScope?.split('.')[0];
    const nextOwner = scope?.split('.')[0];
    const sameTarget =
      previousScope?.split('.').slice(-2).join('.') === scope?.split('.').slice(-2).join('.');
    const keepCurrent =
      previousScope === scope || (previousOwner === 'unknown' && nextOwner !== 'unknown' && sameTarget);
    const next = keepCurrent ? { ...restored, ...draftsRef.current } : restored;
    draftsRef.current = next;
    setDrafts(next);
    writeDrafts(scope, persistent, next);
  }, [scope, persistent]);
  useEffect(() => {
    const currentScope = scope;
    const ownerPrefix = currentScope?.split('.').slice(0, 3).join('.');
    if (!currentScope || !ownerPrefix || ownerPrefix === 'unknown') return;
    return registerQualificationDraftReset((owner) => {
      const parts = currentScope.split('.');
      const memberId = Number.isSafeInteger(Number(parts[1])) ? parts[2] : parts[1];
      if (parts[0] !== owner.kind || (owner.kind === 'member' && memberId !== owner.userId)) return;
      draftsRef.current = {};
      setDrafts({});
    });
  }, [scope]);
  function save(id: string, response: StudyCheckpointResponse) {
    const next = { ...draftsRef.current, [id]: response };
    draftsRef.current = next;
    setDrafts(next);
    writeDrafts(scope, persistent, next);
  }
  function discard(id: string) {
    const next = { ...draftsRef.current };
    delete next[id];
    draftsRef.current = next;
    setDrafts(next);
    writeDrafts(scope, persistent, next);
  }
  const discardMatching = useCallback(
    (responses: Record<string, StudyCheckpointResponse>) => {
      const current = draftsRef.current;
      const next = Object.fromEntries(
        Object.entries(current).filter(([id, draft]) => {
          const stored = responses[id];
          if (!stored) return true;
          const sameSelection =
            JSON.stringify([...stored.selected].sort()) === JSON.stringify([...draft.selected].sort());
          return !(sameSelection && (stored.submitted === draft.submitted || stored.submitted));
        }),
      );
      if (Object.keys(next).length === Object.keys(current).length) return;
      draftsRef.current = next;
      setDrafts(next);
      writeDrafts(scope, persistent, next);
    },
    [persistent, scope],
  );
  function conflicts(id: string, stored: StudyCheckpointResponse | undefined) {
    const draft = drafts[id];
    return Boolean(
      draft &&
        stored &&
        (draft.submitted !== stored.submitted ||
          JSON.stringify([...draft.selected].sort()) !== JSON.stringify([...stored.selected].sort())),
    );
  }
  return { drafts, draftsRef, save, discard, discardMatching, conflicts };
}
