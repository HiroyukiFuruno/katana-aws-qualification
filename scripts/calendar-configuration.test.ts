import { expect, test } from 'bun:test';
import { calendarEnvironment } from '../supabase/functions/calendar/configuration.ts';

const settings: Record<string, string> = {
  SUPABASE_URL: 'https://supabase.example',
  SUPABASE_ANON_KEY: 'public',
  SUPABASE_SERVICE_ROLE_KEY: 'private',
  KAQ_CALENDAR_ENCRYPTION_KEY: 'A'.repeat(43),
  KAQ_CALENDAR_GOOGLE_ENABLED: 'true',
  KAQ_CALENDAR_GOOGLE_CLIENT_ID: 'test-google-client',
  KAQ_CALENDAR_GOOGLE_CLIENT_SECRET: 'test-google-secret',
};

test('authorizes the configured application origin and restricts the callback to it', async () => {
  const env = await calendarEnvironment((name) =>
    name === 'KAQ_CALENDAR_APP_ORIGIN' ? 'https://kaq-dev.example/' : settings[name],
  );
  const provider = env?.providers.google;
  expect(env?.allowedOrigin).toBe('https://kaq-dev.example');
  if (!provider) throw new Error('Expected configured calendar adapter');
  const url = new URL(
    await provider.authorizationUrl({ state: 'x', codeChallenge: 'x', nonce: 'x', forceConsent: false }),
  );
  expect(url.searchParams.get('redirect_uri')).toBe(
    'https://kaq-dev.example/calendar-authorization/google/',
  );
  await expect(
    calendarEnvironment((name) =>
      name === 'KAQ_CALENDAR_APP_ORIGIN' ? 'http://kaq-dev.example/other' : settings[name],
    ),
  ).rejects.toThrow('Invalid calendar application origin');
});
