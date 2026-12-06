import { imageSlot } from '../../images/catalog';
import { ImageSlot } from '../../images/ImageSlot';
import type { Locale } from '../../locales';
import figureCopy from '../../qualificationLearning/copy.json' with { type: 'json' };
import { inlineCaseText } from '../AppliedSectionContent';
import type { ServiceLessonSection } from './types';

export function ServiceLessonReading({
  locale,
  lessonId,
  section,
  sourceLabel,
}: {
  locale: Locale;
  lessonId: string;
  section: ServiceLessonSection;
  sourceLabel: string;
}) {
  return (
    <>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph}>{inlineCaseText(paragraph)}</p>
      ))}
      <ImageSlot
        id={imageSlot('applied-service', lessonId, section.id)}
        locale={locale}
        expandLabel={figureCopy[locale].openDiagram}
        zoomLabel={figureCopy[locale].zoomDiagram}
        closeLabel={figureCopy[locale].closeDiagram}
      />
      <details>
        <summary>{sourceLabel}</summary>
        <ul>
          {section.sources.map(({ label, url, language }) => (
            <li key={url}>
              <a href={url} hrefLang={language}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
