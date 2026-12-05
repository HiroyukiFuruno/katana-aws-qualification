import type { ReactNode } from 'react';
import japaneseDraft from '../../docs/plans/20261203_terms_of_use.md?raw';
import { type Locale, localePath } from '../locales';
import { usePreferences } from '../preferences';
import { SiteFooter } from '../SiteFooter';
import { SiteHeader } from '../SiteHeader';
import { LearningTermsGate } from './LearningTermsGate';

const termsVersion = 'terms-publication';
const readSections = (draft: string) =>
  draft
    .split('\n## ')
    .slice(1, 7)
    .map((part) => {
      const [title, ...paragraphs] = part.trim().split('\n\n');
      return { title, paragraphs };
    });

const translatedDrafts = import.meta.glob<string>('../../docs/plans/20261203_terms_of_use.*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
});

function draftFor(locale: Locale) {
  if (locale === 'ja') return japaneseDraft;
  const draft = translatedDrafts[`../../docs/plans/20261203_terms_of_use.${locale}.md`];
  if (!draft) throw new Error(`Missing terms draft: ${locale}`);
  return draft;
}

function metadataFor(draft: string) {
  return (draft.split('\n\n')[1] ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' · ');
}

export function TermsEntry({ children, locale }: { children: ReactNode; locale: Locale }) {
  const { t } = usePreferences();
  const title = t('termsOfUse');
  return (
    <LearningTermsGate
      version={termsVersion}
      termsHref={localePath(locale, 'terms')}
      exitHref={localePath(locale, 'study')}
      labels={{
        title,
        description: t('termsDescription'),
        read: title,
        agree: t('termsAgree'),
        decline: t('termsDecline'),
        checking: t('termsChecking'),
        failure: t('termsSaveFailed'),
        retry: t('progressRetry'),
      }}
    >
      {children}
    </LearningTermsGate>
  );
}

export function TermsPage() {
  const { locale, t } = usePreferences();
  const draft = draftFor(locale);
  const sections = readSections(draft);
  return (
    <>
      <SiteHeader section="terms" />
      <main id="main" className="shell">
        <h1>{t('termsOfUse')}</h1>
        <article lang={locale}>
          <p>{t('termsDraftNotice')}</p>
          <p>{metadataFor(draft)}</p>
          {sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
        <p>
          <a href={localePath(locale, 'privacy')}>{t('privacy')}</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
