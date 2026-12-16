import { createHmac } from 'node:crypto';

const loopbackOrigin = (name: string, fallback: string) =>
  `http://127.0.0.1:${process.env[name] ?? fallback}`;

export const appOrigin = loopbackOrigin('KAQ_PROGRESS_APP_PORT', '5273');
export const gatewayOrigin = loopbackOrigin('KAQ_PROGRESS_GATEWAY_PORT', '54432');
export const authOrigin = loopbackOrigin('KAQ_DATA_AUTH_PORT', '54430');
export const restOrigin = loopbackOrigin('KAQ_DATA_REST_PORT', '54431');

const jwtSecret = 'kaq-data-integration-jwt-secret-not-for-production';

export function fixtureKey(role: 'anon' | 'service_role') {
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const header = encode({ alg: 'HS256', typ: 'JWT' });
  const payload = encode({ aud: 'authenticated', exp: 4_102_444_800, role });
  return `${header}.${payload}.${createHmac('sha256', jwtSecret).update(`${header}.${payload}`).digest('base64url')}`;
}
