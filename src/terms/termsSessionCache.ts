import type { TermsAcceptance } from './acceptance';

const sessionCachePrefix = 'katana-aws:terms-accepted-session:';

function isMemberIdentity(identity: string) {
  return identity.includes(':member:');
}

export function readSessionAcceptance(identity: string) {
  if (!isMemberIdentity(identity) || typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(`${sessionCachePrefix}${identity}`) === 'accepted';
  } catch {
    return false;
  }
}

export function writeSessionAcceptance(identity: string, accepted: boolean) {
  if (!isMemberIdentity(identity) || typeof window === 'undefined') return;
  try {
    const key = `${sessionCachePrefix}${identity}`;
    if (accepted) window.sessionStorage.setItem(key, 'accepted');
    else window.sessionStorage.removeItem(key);
  } catch {
    // storage拒否時もサーバー判定は継続する。
  }
}

export function initialGateState(acceptance: TermsAcceptance, identity: string) {
  if (readSessionAcceptance(identity)) return 'accepted' as const;
  try {
    if (!acceptance.loadSync) return 'checking' as const;
    const accepted = acceptance.loadSync();
    writeSessionAcceptance(identity, accepted);
    return accepted ? ('accepted' as const) : ('required' as const);
  } catch {
    return 'checkFailed' as const;
  }
}
