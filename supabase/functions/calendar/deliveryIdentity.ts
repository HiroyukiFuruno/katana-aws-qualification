import type {
  CalendarConnection,
  CalendarDeliveryRequest,
  CanonicalCalendarActivity,
} from './deliveryTypes.ts';

function base64Url(bytes: Uint8Array) {
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/u, '');
}

export async function deliveryIdentity(
  input: Pick<CalendarDeliveryRequest, 'provider' | 'calendarId' | 'certificationId'>,
  connection: Pick<CalendarConnection, 'id' | 'subjectHash'>,
  item: Pick<CanonicalCalendarActivity, 'kind' | 'id'>,
) {
  // 計画を保存し直しても同じ予定を特定できるよう、計画のリビジョンをキーに含めない。
  const source = JSON.stringify([
    'kaq-calendar-delivery-v1',
    input.provider,
    connection.id,
    connection.subjectHash,
    input.calendarId,
    input.certificationId,
    item.kind,
    item.id,
  ]);
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(source)));
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  const variant = ((Number.parseInt(hex[16], 16) & 0x3) | 0x8).toString(16);
  return {
    sourceKey: base64Url(bytes),
    eventId:
      input.provider === 'google'
        ? hex
        : `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20, 32)}`,
  };
}
