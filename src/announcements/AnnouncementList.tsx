import { usePreferences } from '../preferences';
import type { Announcement } from './announcementTypes';

export function AnnouncementList({ entries }: { entries: readonly Announcement[] }) {
  const { locale, t } = usePreferences();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  return (
    <ul className="announcements-list">
      {entries.map(({ tag, title, publishedAt, href, picked }) => (
        <li key={href ?? `${tag}:${publishedAt}:${title}`} data-picked={picked || undefined}>
          <div className="announcement-tags">
            <span className={`announcement-tag announcement-tag--${tag}`}>
              {t(tag === 'aws' ? 'announcementsAwsTag' : 'announcementsKaqTag')}
            </span>
            {picked && (
              <span className="announcement-tag announcement-tag--picked">
                {t('announcementsPicked')}
              </span>
            )}
          </div>
          <time dateTime={publishedAt}>{date.format(new Date(publishedAt))}</time>
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            <span>{title}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
