import { createAuthClient } from './auth/client';
import { authConfiguration } from './auth/config';
import {
  type CalendarAuthorizationStatus,
  callbackPayload,
  completeResponse,
  planDestination,
  providerFromDocument,
  rememberedAuthorizationLocale,
} from './calendarAuthorization/relayContract';

const provider = providerFromDocument(document.documentElement.dataset.calendarProvider);
const payload = provider ? callbackPayload(location.search, provider) : undefined;

// 認可コード、state、provider のエラー値を取得した直後に URL から除去する。
history.replaceState(null, '', location.pathname);

const fallbackLocale = rememberedAuthorizationLocale(sessionStorage);
document.documentElement.lang = fallbackLocale;
const notice = document.querySelector('[data-calendar-authorization-status]');
if (notice) {
  void import(`./locales/${fallbackLocale}.json`).then(
    ({ default: messages }: { default: { learningPlanCalendarAuthorizing: string } }) => {
      notice.textContent = messages.learningPlanCalendarAuthorizing;
    },
    () => undefined,
  );
}
const returnToPlan = (status: CalendarAuthorizationStatus) =>
  location.replace(planDestination(fallbackLocale, status));

async function verifiedAccessToken() {
  const configuration = authConfiguration({
    url: import.meta.env.VITE_SUPABASE_URL,
    key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  });
  if (!configuration) return undefined;
  const client = createAuthClient(configuration);
  const first = await client.getSession();
  if (first.error || !first.data.session) return undefined;
  const originalAccount = first.data.session.user.id;
  let token = first.data.session.access_token;
  let verified = await client.getUser(token);
  if (verified.error?.status === 401) {
    const refreshed = await client.refreshSession();
    if (refreshed.error || !refreshed.data.session || refreshed.data.session.user.id !== originalAccount)
      return undefined;
    token = refreshed.data.session.access_token;
    verified = await client.getUser(token);
  }
  return !verified.error && verified.data.user?.id === originalAccount ? token : undefined;
}

async function relay() {
  if (!payload) return returnToPlan('invalid-attempt');
  try {
    const configuration = authConfiguration({
      url: import.meta.env.VITE_SUPABASE_URL,
      key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    });
    const token = await verifiedAccessToken();
    if (!configuration || !token) return returnToPlan('unauthorized');
    const response = await fetch(new URL('/functions/v1/calendar', configuration.url), {
      method: 'POST',
      headers: {
        apikey: configuration.key,
        Authorization: `Bearer ${token}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    const completed = response.ok ? completeResponse(await response.json(), fallbackLocale) : undefined;
    if (!completed) return returnToPlan(response.ok ? 'provider-error' : 'unavailable');
    location.replace(
      planDestination(
        completed.locale,
        completed.status,
        completed.status === 'reauthorization-required' ? payload.provider : undefined,
      ),
    );
  } catch {
    returnToPlan('unavailable');
  }
}

void relay();
