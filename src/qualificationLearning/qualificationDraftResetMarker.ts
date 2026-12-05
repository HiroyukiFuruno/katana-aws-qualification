export const qualificationDraftPrefix = 'katana.qualification-draft.v1.';
export const resetMarkerPrefix = `${qualificationDraftPrefix}reset.`;
let resetSequence = 0;

function resetMarker() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
      return crypto.randomUUID();
  } catch {}
  resetSequence += 1;
  return `${Date.now()}-${resetSequence}`;
}

export function publishResetMarker(scopeOwner: string, allowed: boolean) {
  if (!allowed || typeof localStorage === 'undefined') return undefined;
  try {
    const marker = resetMarker();
    localStorage.setItem(`${resetMarkerPrefix}${scopeOwner}`, marker);
    return marker;
  } catch {
    return undefined;
  }
}

export function markResetSeen(scopeOwner: string, marker?: string) {
  if (typeof sessionStorage === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    const value = marker ?? localStorage.getItem(`${resetMarkerPrefix}${scopeOwner}`);
    if (value) sessionStorage.setItem(`${resetMarkerPrefix}seen.${scopeOwner}`, value);
  } catch {}
}
