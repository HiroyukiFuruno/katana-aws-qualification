import { useCallback, useEffect, useRef, useState } from 'react';
import {
  consumeQualificationDraftReset,
  qualificationDraftPrefix,
  readQualificationDraftRaw,
  registerQualificationDraftReset,
  removeQualificationDraftStorage,
} from './qualificationDraftPersistence';

export { parseQualificationDrafts } from './qualificationDraftCodec';

import { parseQualificationDrafts } from './qualificationDraftCodec';
import type { StudyCheckpointResponse } from './StudyCheckpoint';

function readDrafts(key: string | undefined, persistent: boolean, generation?: number) {
  if (!key || typeof sessionStorage === 'undefined') return {};
  if (key.startsWith('member.') && generation === undefined) return {};
  try {
    consumeQualificationDraftReset(key);
    if (!persistent) return {};
    return parseQualificationDrafts(readQualificationDraftRaw(key), generation);
  } catch {
    return {};
  }
}

function writeDrafts(
  key: string | undefined,
  persistent: boolean,
  drafts: Record<string, StudyCheckpointResponse>,
  generation?: number,
) {
  if (!key || !persistent || typeof sessionStorage === 'undefined') return;
  if (key.startsWith('member.') && generation === undefined) return;
  try {
    if (Object.keys(drafts).length === 0) {
      removeQualificationDraftStorage(key);
      return;
    }
    const value = key.startsWith('member.') ? { version: 1, generation, drafts } : drafts;
    sessionStorage.setItem(`${qualificationDraftPrefix}${key}`, JSON.stringify(value));
  } catch {
    // 保存領域が利用できない場合も、画面内draftは維持する。
  }
}

export function useQualificationDraft(scope?: string, persistent = false, generation?: number) {
  const [drafts, setDrafts] = useState<Record<string, StudyCheckpointResponse>>(() =>
    readDrafts(scope, persistent, generation),
  );
  const draftsRef = useRef(drafts);
  const scopeRef = useRef(scope);
  const generationRef = useRef(generation);
  draftsRef.current = drafts;
  useEffect(() => {
    const previousScope = scopeRef.current;
    const previousGeneration = generationRef.current;
    scopeRef.current = scope;
    generationRef.current = generation;
    const restored = readDrafts(scope, persistent, generation);
    const previousOwner = previousScope?.split('.')[0];
    const nextOwner = scope?.split('.')[0];
    const sameTarget =
      previousScope?.split('.').slice(-2).join('.') === scope?.split('.').slice(-2).join('.');
    const keepCurrent =
      (previousScope === scope &&
        (previousGeneration === generation || previousGeneration === undefined)) ||
      (previousOwner === 'unknown' && nextOwner !== 'unknown' && sameTarget);
    const next = keepCurrent ? { ...restored, ...draftsRef.current } : restored;
    draftsRef.current = next;
    setDrafts(next);
    writeDrafts(scope, persistent, next, generation);
  }, [scope, persistent, generation]);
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
    writeDrafts(scope, persistent, next, generation);
  }
  function discard(id: string) {
    const next = { ...draftsRef.current };
    delete next[id];
    draftsRef.current = next;
    setDrafts(next);
    writeDrafts(scope, persistent, next, generation);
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
          return !(
            sameSelection &&
            stored.signature === draft.signature &&
            (stored.submitted === draft.submitted || (stored.submitted && draft.pending))
          );
        }),
      );
      if (Object.keys(next).length === Object.keys(current).length) return;
      draftsRef.current = next;
      setDrafts(next);
      writeDrafts(scope, persistent, next, generation);
    },
    [generation, persistent, scope],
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
