import type { Locale } from '../locales';
import { type Announcement, newestAnnouncements } from './announcementTypes';
import history from './aws-announcement-history.json';
import { awsAnnouncementLink } from './awsSource';

type Assessment = { learning: number; impact: number; reach: number; action: number };

export function pickupScore(assessment?: Assessment) {
  if (
    !assessment ||
    Object.values(assessment).some((score) => !Number.isInteger(score) || score < 0 || score > 5)
  )
    return 0;
  const { learning, impact, reach, action } = assessment;
  return learning * 7 + impact * 6 + reach * 4 + action * 3;
}

const entries: readonly {
  path: string;
  publishedAt: string;
  titles: Partial<Record<Locale, string>>;
  assessment?: Assessment;
}[] = history;

export function localAwsAnnouncements(locale: Locale, pickedOnly = false): Announcement[] {
  return newestAnnouncements(
    entries.flatMap(({ titles, publishedAt, path, assessment }) => {
      const picked = pickupScore(assessment) >= 75;
      const title = titles[locale] ?? titles.en ?? titles.ja;
      if (!title || (pickedOnly && !picked)) return [];
      return [
        {
          tag: 'aws',
          picked,
          title,
          publishedAt,
          href: path.includes('/blogs/')
            ? `https://aws.amazon.com${path}`
            : awsAnnouncementLink(locale, path),
        },
      ];
    }),
  );
}
