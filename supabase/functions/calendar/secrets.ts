const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
const tokenShape = /^[A-Za-z0-9_-]+$/u;

function base64Url(value: Uint8Array) {
  return btoa(String.fromCharCode(...value))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/u, '');
}

function decodeBase64Url(value: string) {
  if (!tokenShape.test(value)) throw new Error('Invalid calendar credential encoding.');
  const padded = value
    .replaceAll('-', '+')
    .replaceAll('_', '/')
    .padEnd(Math.ceil(value.length / 4) * 4, '=');
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
}

export type CalendarCredential = {
  owner: string;
  provider: 'google' | 'outlook';
  purpose: 'refresh-token' | 'pkce-verifier' | 'oidc-nonce';
};

function associatedData(context: CalendarCredential) {
  return encoder.encode(
    JSON.stringify(['calendar-v1', context.owner, context.provider, context.purpose]),
  );
}

export async function createCalendarVault(encodedKey: string) {
  const raw = decodeBase64Url(encodedKey);
  if (raw.length !== 32) throw new Error('The calendar encryption key must contain 32 bytes.');
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    async seal(secret: string, context: CalendarCredential) {
      if (!secret || secret.length > 8192) throw new Error('Invalid calendar credential length.');
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = await crypto.subtle.encrypt(
        {
          name: 'AES-GCM',
          iv,
          additionalData: associatedData(context),
        },
        key,
        encoder.encode(secret),
      );
      return `v1.${base64Url(iv)}.${base64Url(new Uint8Array(data))}`;
    },
    async open(sealed: string, context: CalendarCredential) {
      const [version, encodedIv, encodedData, extra] = sealed.split('.');
      if (
        version !== 'v1' ||
        !encodedIv ||
        !encodedData ||
        extra !== undefined ||
        encodedData.length > 45000
      )
        throw new Error('Invalid encrypted calendar credential.');
      const iv = decodeBase64Url(encodedIv);
      if (iv.length !== 12) throw new Error('Invalid calendar initialization vector.');
      const data = await crypto.subtle.decrypt(
        {
          name: 'AES-GCM',
          iv,
          additionalData: associatedData(context),
        },
        key,
        decodeBase64Url(encodedData),
      );
      return decoder.decode(data);
    },
  };
}

export async function calendarDigest(secret: string) {
  return base64Url(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(secret))));
}

export async function newCalendarAuthorization() {
  const opaque = () => base64Url(crypto.getRandomValues(new Uint8Array(32)));
  const state = opaque();
  const verifier = opaque();
  return {
    state,
    stateHash: await calendarDigest(state),
    verifier,
    challenge: await calendarDigest(verifier),
    nonce: opaque(),
  };
}
