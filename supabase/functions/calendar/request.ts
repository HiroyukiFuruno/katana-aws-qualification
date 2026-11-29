import type { Locale } from '../../../src/locales.ts';
import type { CalendarProvider } from './authorization.ts';
import { calendarLocale } from './canonicalDelivery.ts';
import { type CalendarDeliverySelection, calendarDeliverySelection } from './requestDelivery.ts';

const maxBodyLength = 24576;
export type CalendarRequest =
  | { action: 'availability' }
  | CalendarDeliverySelection
  | { action: 'start'; provider: CalendarProvider; locale: Locale; forceConsent: boolean }
  | { action: 'complete'; provider: CalendarProvider; state: string; denied: boolean; code?: string }
  | { action: 'calendars'; provider: CalendarProvider }
  | {
      action: 'disconnect' | 'forget';
      provider: CalendarProvider;
      connectionId: string;
      revision: number;
    };

async function readJson(request: Request): Promise<unknown> {
  if (request.headers.get('content-type')?.split(';')[0]?.trim() !== 'application/json')
    return undefined;
  const reader = request.body?.getReader();
  if (!reader) return undefined;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  let size = 0;

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyLength) {
        await reader.cancel();
        return undefined;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return undefined;
  } finally {
    reader.releaseLock();
  }
}

export async function calendarRequest(request: Request): Promise<CalendarRequest | undefined> {
  const raw = await readJson(request);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const value = raw as Record<string, unknown>;
  const { action, provider } = value;
  if (action === 'availability') return { action };
  if (provider !== 'google' && provider !== 'outlook') return undefined;

  switch (action) {
    case 'start': {
      const { locale, forceConsent } = value;
      if (!calendarLocale(locale) || typeof forceConsent !== 'boolean') return undefined;
      return { action, provider, locale, forceConsent };
    }
    case 'complete': {
      const { state, denied, code } = value;
      if (typeof state !== 'string' || typeof denied !== 'boolean') return undefined;
      if (denied) return { action, provider, state, denied };
      return typeof code === 'string' && code.length > 0 && code.length <= 4096
        ? { action, provider, state, denied, code }
        : undefined;
    }
    case 'deliver':
      return calendarDeliverySelection(value, provider);
    case 'calendars':
      return { action, provider };
    case 'forget':
    case 'disconnect': {
      const { connectionId, revision } = value;
      if (
        typeof connectionId !== 'string' ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu.test(connectionId) ||
        typeof revision !== 'number' ||
        !Number.isSafeInteger(revision) ||
        revision < 0
      )
        return undefined;
      return { action, provider, connectionId, revision };
    }
    default:
      return undefined;
  }
}
