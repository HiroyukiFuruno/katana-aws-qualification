import localeNames from './locale-names.json' with { type: 'json' };
import { type Locale, localePath, locales } from './locales';
import { messages } from './messages';

export function LandingLocaleLinks({ locale }: { locale: Locale }) {
  return (
    <nav className="landing-locale-links" aria-label={messages[locale].language}>
      {locales.map((language) => (
        <a
          key={language}
          href={localePath(language)}
          hrefLang={language}
          lang={language}
          aria-current={language === locale ? 'page' : undefined}
        >
          {localeNames[language]}
        </a>
      ))}
    </nav>
  );
}
