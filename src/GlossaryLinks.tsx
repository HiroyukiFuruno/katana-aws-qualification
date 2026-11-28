import { termAnchor } from './glossaryAnchor';
import { type Locale, localePath } from './locales';
import { messages } from './messages';

export function GlossaryLinks({
  locale,
  terms,
  openInNewTab = false,
}: {
  locale: Locale;
  terms: readonly string[];
  openInNewTab?: boolean;
}) {
  return (
    <details className="qualification-glossary">
      <summary>{messages[locale].glossary}</summary>
      <ul>
        {terms.map((term) => (
          <li key={term}>
            <a
              href={`${localePath(locale, 'glossary')}#${termAnchor(term)}`}
              target={openInNewTab ? '_blank' : undefined}
              rel={openInNewTab ? 'noreferrer' : undefined}
            >
              {term}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
