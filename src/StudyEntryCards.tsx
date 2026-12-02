import { appliedDirectory, appliedIndexPage } from './applied/routes.ts';
import { type Locale, localePath } from './locales.ts';
import { messages } from './messages.ts';

export function StudyEntryCards({ locale, headingLevel = 2 }: { locale: Locale; headingLevel?: 2 | 3 }) {
  const copy = messages[locale];
  const entries = [
    { page: 'study/fundamentals', title: copy.learnFundamentals, description: copy.fundamentalsEntry },
    { page: appliedIndexPage, ...appliedDirectory(locale) },
    {
      page: 'study/questions',
      title: copy.qualificationStudy,
      description: copy.qualificationStudyEntry,
    },
    { page: 'study/exams', title: copy.exam, description: copy.mockStudyEntry },
  ];
  return (
    <div className="entry-grid study-paths">
      {entries.map(({ page, title, description }) => (
        <a key={page} className="entry-card" href={localePath(locale, page)}>
          {headingLevel === 3 ? <h3>{title}</h3> : <h2>{title}</h2>}
          <p>{description}</p>
        </a>
      ))}
    </div>
  );
}
