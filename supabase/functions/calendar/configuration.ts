import { GoogleCalendarProvider } from './google.ts';
import type { CalendarEnvironment } from './handler.ts';
import { createOutlookAdapter } from './outlook.ts';
import { createCalendarVault } from './secrets.ts';

const productionOrigin = 'https://kaq.katana-projects.org';

function applicationOrigin(value: string | undefined) {
  const url = new URL(value ?? productionOrigin);
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (
    (url.protocol !== 'https:' && !(loopback && url.protocol === 'http:')) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  )
    throw new Error('Invalid calendar application origin.');
  return url.origin;
}

export async function calendarEnvironment(read: (name: string) => string | undefined) {
  const apiUrl = read('SUPABASE_URL');
  const publicKey = read('SUPABASE_ANON_KEY');
  const serviceRoleKey = read('SUPABASE_SERVICE_ROLE_KEY');
  const key = read('KAQ_CALENDAR_ENCRYPTION_KEY');
  if (!apiUrl || !publicKey || !serviceRoleKey || !key) return undefined;
  const allowedOrigin = applicationOrigin(read('KAQ_CALENDAR_APP_ORIGIN'));

  const providers: CalendarEnvironment['providers'] = {};
  const googleId = read('KAQ_CALENDAR_GOOGLE_CLIENT_ID');
  const googleSecret = read('KAQ_CALENDAR_GOOGLE_CLIENT_SECRET');
  if (read('KAQ_CALENDAR_GOOGLE_ENABLED') === 'true' && googleId && googleSecret)
    providers.google = new GoogleCalendarProvider({
      clientId: googleId,
      clientSecret: googleSecret,
      redirectUri: new URL('/calendar-authorization/google/', allowedOrigin).href,
    });
  const microsoftId = read('KAQ_CALENDAR_OUTLOOK_CLIENT_ID');
  const microsoftSecret = read('KAQ_CALENDAR_OUTLOOK_CLIENT_SECRET');
  const audience = read('KAQ_CALENDAR_OUTLOOK_AUDIENCE');
  if (
    read('KAQ_CALENDAR_OUTLOOK_ENABLED') === 'true' &&
    microsoftId &&
    microsoftSecret &&
    (audience === 'consumers' || audience === 'organizations')
  )
    providers.outlook = createOutlookAdapter({
      clientId: microsoftId,
      clientSecret: microsoftSecret,
      audience,
      redirectUri: new URL('/calendar-authorization/outlook/', allowedOrigin).href,
    });
  return {
    allowedOrigin,
    apiUrl,
    publicKey,
    serviceRoleKey,
    providers,
    vault: await createCalendarVault(key),
  };
}
