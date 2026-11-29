import type { Locale } from '../locales';
import { usePreferences } from '../preferences';

const helpLocales = {
  en: 'en-us',
  ja: 'ja-jp',
  de: 'de-de',
  fr: 'fr-fr',
  es: 'es-es',
  it: 'it-it',
  ko: 'ko-kr',
  pt: 'pt-br',
  'zh-CN': 'zh-cn',
  'zh-TW': 'zh-tw',
} satisfies Record<Locale, string>;

export function CalendarImportHelp() {
  const { locale, t } = usePreferences();
  const language = helpLocales[locale];
  const help = [
    {
      title: t('learningPlanCalendarGoogle'),
      instructions: t('learningPlanCalendarImportGoogle'),
      href: `https://support.google.com/calendar/answer/37118?hl=${locale}`,
    },
    {
      title: t('learningPlanCalendarOutlook'),
      instructions: t('learningPlanCalendarImportOutlook'),
      href: `https://support.microsoft.com/${language}/outlook/import-or-subscribe-to-a-calendar-in-outlook-com-or-outlook-on-the-web`,
    },
    {
      title: t('learningPlanCalendarApple'),
      instructions: t('learningPlanCalendarImportApple'),
      href: `https://support.apple.com/${language}/guide/calendar/icl1023/mac`,
    },
  ];
  return (
    <div className="plan-calendar-help">
      <p className="muted">{t('learningPlanCalendarImportHint')}</p>
      <ul>
        {help.map(({ href, instructions, title }) => (
          <li key={href}>
            <a href={href}>{title}</a>
            <p>{instructions}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
