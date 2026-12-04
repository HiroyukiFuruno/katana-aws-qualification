import { useRef, useState } from 'react';
import type { StudyCheckpointResponse } from './StudyCheckpoint';

export function useQualificationDraft() {
  const [drafts, setDrafts] = useState<Record<string, StudyCheckpointResponse>>({});
  const draftsRef = useRef(drafts);
  draftsRef.current = drafts;
  function save(id: string, response: StudyCheckpointResponse) {
    const next = { ...draftsRef.current, [id]: response };
    draftsRef.current = next;
    setDrafts(next);
  }
  function discard(id: string) {
    const next = { ...draftsRef.current };
    delete next[id];
    draftsRef.current = next;
    setDrafts(next);
  }
  function conflicts(id: string, stored: StudyCheckpointResponse | undefined) {
    const draft = drafts[id];
    return Boolean(
      draft &&
        stored &&
        (draft.submitted !== stored.submitted ||
          JSON.stringify([...draft.selected].sort()) !== JSON.stringify([...stored.selected].sort())),
    );
  }
  return { drafts, draftsRef, save, discard, conflicts };
}
