import type { ProgressRpcClient } from '../progress/types';

export type TermsAcceptance = {
  load(): boolean | Promise<boolean>;
  loadSync?(): boolean;
  accept(): void | Promise<void>;
};

export function guestTermsAcceptance(
  storage: Pick<Storage, 'getItem' | 'setItem'>,
  version: string,
): TermsAcceptance {
  const key = `katana-aws:terms-accepted:${version}`;
  return {
    load: () => storage.getItem(key) === 'accepted',
    loadSync: () => storage.getItem(key) === 'accepted',
    accept: () => storage.setItem(key, 'accepted'),
  };
}

export function memberTermsAcceptance(
  client: Pick<ProgressRpcClient, 'rpc'>,
  version: string,
): TermsAcceptance {
  const args = { p_terms_version: version };
  return {
    async load() {
      const accepted = await client.rpc<unknown>('load_terms_acceptance', args);
      if (typeof accepted !== 'boolean') throw new Error('Invalid terms acceptance.');
      return accepted;
    },
    async accept() {
      const saved = await client.rpc<unknown>('accept_terms', args);
      if (saved !== true) throw new Error('Terms acceptance was not recorded.');
    },
  };
}
