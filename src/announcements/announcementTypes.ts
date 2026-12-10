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

export function mergeAnnouncementPages(
  pages: readonly AwsAnnouncementPage[],
  local: readonly Announcement[],
  picks: readonly Announcement[],
) {
  const remote = pages.flatMap(({ entries }) => entries);
  const latest = pages.at(-1);
  const oldest = remote.at(-1);
  const cutoff = latest?.hasNext && oldest ? Date.parse(oldest.publishedAt) : -Infinity;
  const key = ({ href, tag, title, publishedAt }: Announcement) =>
    href?.replace(/\/$/u, '') ?? `${tag}:${publishedAt}:${title}`;
  const pickedByKey = new Map(picks.map((entry) => [key(entry), entry]));
  const merged = new Map(
    local
      .filter(({ publishedAt }) => Date.parse(publishedAt) >= cutoff)
      .map((entry) => [key(entry), entry]),
  );
  for (const entry of remote) {
    const id = key(entry);
    const picked = pickedByKey.get(id);
    merged.set(id, picked ? { ...entry, title: picked.title, picked: true } : entry);
  }
  return newestAnnouncements([...merged.values()]);
}
