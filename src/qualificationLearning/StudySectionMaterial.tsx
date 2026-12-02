import { imageSlot } from '../images/catalog';
import { ImageSlot } from '../images/ImageSlot';
import type { Locale } from '../locales';
import studyCopy from './copy.json' with { type: 'json' };
import type { StudySection } from './types';

export function StudySectionMaterial({
  locale,
  courseId,
  unitId,
  section,
  paragraphs = section.paragraphs,
}: {
  locale: Locale;
  courseId: string;
  unitId: string;
  section: StudySection;
  paragraphs?: readonly string[];
}) {
  const copy = studyCopy[locale];
  return (
    <>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <ImageSlot
        id={imageSlot('qualification', courseId, unitId, section.id)}
        locale={locale}
        expandLabel={copy.openDiagram}
      />
      <details>
        <summary>{copy.sources}</summary>
        <ul>
          {section.sources.map(({ label, url }) => (
            <li key={url}>
              <a href={url} hrefLang="ja">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
