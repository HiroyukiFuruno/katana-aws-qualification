import { useId } from 'react';
import { localePath } from '../locales';
import { usePreferences } from '../preferences';
import { AnnouncementArchive } from './AnnouncementArchive';
import { AnnouncementList } from './AnnouncementList';
import { localAwsAnnouncements } from './pickups';
import './announcements.css';

export function Announcements() {
  const { locale, t } = usePreferences();
  const heading = useId();
  return (
    <section className="announcements" aria-labelledby={heading}>
      <div className="announcements-heading">
        <h2 id={heading}>
          <span aria-hidden="true">📢</span> {t('announcements')}
        </h2>
        <a href={localePath(locale, 'announcements')}>{t('announcementsAll')}</a>
      </div>
      <AnnouncementList entries={localAwsAnnouncements(locale, true).slice(0, 3)} />
    </section>
  );
}

export function AnnouncementsPage() {
  const { locale } = usePreferences();
  return <AnnouncementArchive key={locale} />;
}
