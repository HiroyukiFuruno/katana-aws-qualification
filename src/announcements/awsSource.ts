import type { Locale } from '../locales';

const awsLocales = {
  en: ['', 'en_US'],
  ja: ['jp', 'ja_JP'],
  de: ['de', 'de_DE'],
  es: ['es', 'es_ES'],
  fr: ['fr', 'fr_FR'],
  it: ['it', 'it_IT'],
  ko: ['ko', 'ko_KR'],
  pt: ['pt', 'pt_BR'],
  'zh-CN': ['cn', 'zh_CN'],
  'zh-TW': ['tw', 'zh_TW'],
} satisfies Record<Locale, [string, string]>;

const origin = 'https://aws.amazon.com';
export const awsAnnouncementPageSize = 20;
export const firstAwsAnnouncementYear = 2004;

export function awsAnnouncementLocale(value: string | null): Locale {
  return value && Object.hasOwn(awsLocales, value) ? (value as Locale) : 'en';
}

export function awsAnnouncementLink(locale: Locale, pathname = '/about-aws/whats-new/'): string {
  const [prefix] = awsLocales[locale];
  return `${origin}${prefix ? `/${prefix}` : ''}${pathname}`;
}

export function awsAnnouncementSource(
  locale: Locale,
  page: number,
  year?: number,
  keyword?: string,
): URL {
  const url = new URL('/api/dirs/items/search', origin);
  url.search = new URLSearchParams({
    'item.directoryId': 'whats-new-v2',
    'item.locale': awsLocales[locale][1],
    sort_by: 'item.additionalFields.postDateTime',
    sort_order: 'desc',
    size: String(awsAnnouncementPageSize),
    page: String(page),
  }).toString();
  if (year) url.searchParams.set('tags.id', `whats-new-v2#year#${year}`);
  if (keyword) url.searchParams.set('q', keyword);
  return url;
}
