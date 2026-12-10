import { useEffect, useId, useState } from 'react';
import { localePath } from '../locales';
import { usePreferences } from '../preferences';
import { AnnouncementList } from './AnnouncementList';
import {
  type AwsAnnouncementPage,
  newestAnnouncements,
  operatorAnnouncements,
} from './announcementTypes';
import { awsAnnouncementLink, firstAwsAnnouncementYear } from './awsSource';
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

function AnnouncementArchive() {
  const { locale, t } = usePreferences();
  const [pickedOnly, setPickedOnly] = useState(true);
  const [input, setInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const [year, setYear] = useState('');
  const [page, setPage] = useState(0);
  const endpoint = `/api/aws-announcements/?${new URLSearchParams({ locale, page: String(page), ...(year && { year }), ...(keyword && { q: keyword }) })}`;
  const [result, setResult] = useState<{ endpoint: string; data: AwsAnnouncementPage | null }>();
  useEffect(() => {
    if (pickedOnly) return;
    const controller = new AbortController();
    void fetch(endpoint, { signal: controller.signal })
      .then(async (response) => (response.ok ? ((await response.json()) as AwsAnnouncementPage) : null))
      .catch(() => null)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ endpoint, data });
      });
    return () => controller.abort();
  }, [endpoint, pickedOnly]);

  const settled = result?.endpoint === endpoint ? result : undefined;
  const picks = localAwsAnnouncements(locale, true);
  const selected = new Map(picks.map((entry) => [entry.href?.replace(/\/$/u, ''), entry]));
  const blogEntries = pickedOnly
    ? []
    : localAwsAnnouncements(locale).filter((entry) => !entry.picked && entry.href?.includes('/blogs/'));
  const normalized = keyword.toLocaleLowerCase(locale);
  const local = (
    pickedOnly ? picks : [...picks, ...blogEntries, ...operatorAnnouncements(locale)]
  ).filter(
    ({ title, publishedAt }) =>
      (!year || publishedAt.startsWith(year)) &&
      (!normalized || title.toLocaleLowerCase(locale).includes(normalized)),
  );
  const remote = settled?.data?.entries ?? [];
  const pageEntries = new Map(
    (page === 0 ? local : []).map((entry) => [entry.href?.replace(/\/$/u, '') ?? entry.title, entry]),
  );
  for (const entry of remote) {
    const key = entry.href?.replace(/\/$/u, '') ?? entry.title;
    pageEntries.set(key, selected.get(key) ?? entry);
  }
  const entries = pickedOnly ? local : newestAnnouncements([...pageEntries.values()]);
  const currentYear = new Date().getUTCFullYear();

  return (
    <main className="shell announcements-page" id="main">
      <section className="announcements" aria-labelledby="announcements-title">
        <div className="announcements-heading">
          <h1 id="announcements-title">
            <span aria-hidden="true">📢</span> {t('announcements')}
          </h1>
        </div>
        <form
          className="announcements-filters"
          onSubmit={(event) => {
            event.preventDefault();
            setKeyword(input.trim());
            setPage(0);
          }}
        >
          <div className="announcements-picker">
            <button
              type="button"
              className="announcement-filter-tag"
              aria-pressed={pickedOnly}
              onClick={() => {
                setPickedOnly(!pickedOnly);
                setPage(0);
              }}
            >
              {t('announcementsPicked')}
            </button>
            <button
              type="button"
              className="announcement-filter-tag"
              aria-pressed={!pickedOnly}
              onClick={() => {
                setPickedOnly(false);
                setPage(0);
              }}
            >
              {t('announcementsShowAll')}
            </button>
          </div>
          <label>
            {t('announcementsKeyword')}
            <input
              type="search"
              value={input}
              maxLength={100}
              onChange={(event) => setInput(event.target.value)}
            />
          </label>
          <label>
            {t('announcementsYear')}
            <select
              value={year}
              onChange={(event) => {
                setYear(event.target.value);
                setPage(0);
              }}
            >
              <option value="">{t('announcementsAllYears')}</option>
              {Array.from(
                { length: currentYear - firstAwsAnnouncementYear + 1 },
                (_, index) => currentYear - index,
              ).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <button type="submit">{t('announcementsSearch')}</button>
        </form>
        {entries.length > 0 && <AnnouncementList entries={entries} />}
        {!pickedOnly && !settled ? (
          <p role="status">{t('announcementsLoading')}</p>
        ) : !pickedOnly && !settled?.data ? (
          <p role="status">{t('announcementsUnavailable')}</p>
        ) : (
          entries.length === 0 && <p role="status">{t('announcementsEmpty')}</p>
        )}
        {!pickedOnly && (
          <div className="announcements-controls">
            <a href={awsAnnouncementLink(locale)}>{t('announcementsAws')}</a>
            {page > 0 && (
              <button type="button" onClick={() => setPage(page - 1)}>
                {t('announcementsPrevious')}
              </button>
            )}
            {settled?.data?.hasNext && (
              <button type="button" onClick={() => setPage(page + 1)}>
                {t('announcementsNext')}
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export function AnnouncementsPage() {
  const { locale } = usePreferences();
  return <AnnouncementArchive key={locale} />;
}
