import type { Locale } from '../locales';

export type Announcement = {
  tag: 'aws' | 'kaq';
  title: string;
  picked?: boolean;
  publishedAt: string;
  href?: string;
};

export type AwsAnnouncementPage = {
  entries: Announcement[];
  hasNext: boolean;
};

type SiteAnnouncement = Omit<Announcement, 'tag' | 'title'> & {
  titles: Partial<Record<Locale, string>>;
};

// 運営告知は表示件数と切り離し、発表済みの全件を保持する。
const siteAnnouncements: readonly SiteAnnouncement[] = [];

export function operatorAnnouncements(locale: Locale): Announcement[] {
  return siteAnnouncements.flatMap(({ titles, ...entry }) => {
    const title = titles[locale];
    return title ? [{ ...entry, tag: 'kaq', title }] : [];
  });
}

export function newestAnnouncements(entries: readonly Announcement[]) {
  return entries.toSorted((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
