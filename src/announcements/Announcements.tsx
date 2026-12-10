import { useEffect, useId, useState } from 'react';
import { localePath } from '../locales';
import { usePreferences } from '../preferences';
import { AnnouncementList } from './AnnouncementList';
import {
  type AwsAnnouncementPage,
  mergeAnnouncementPages,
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
  const query = new URLSearchParams({
    locale,
    ...(year && { year }),
    ...(keyword && { q: keyword }),
  }).toString();
  const [result, setResult] = useState<{
    query: string;
    pages: AwsAnnouncementPage[];
    failed: boolean;
  }>();
  useEffect(() => {
    if (pickedOnly) return;
    const controller = new AbortController();
    void fetch(`/api/aws-announcements/?${query}&page=${page}`, { signal: controller.signal })
      .then(async (response) => (response.ok ? ((await response.json()) as AwsAnnouncementPage) : null))
      .catch(() => null)
      .then((data) => {
        if (controller.signal.aborted) return;
        setResult((previous) => {
          const pages = previous?.query === query ? previous.pages.slice(0, page) : [];
          return { query, pages: data ? [...pages, data] : pages, failed: !data };
        });
      });
    return () => controller.abort();
  }, [query, page, pickedOnly]);

  const current = result?.query === query ? result : undefined;
  const pages = current?.pages ?? [];
  const latestPage = pages.at(-1);
  const loading = !pickedOnly && !current?.failed && pages.length <= page;
  const picks = localAwsAnnouncements(locale, true);
  const normalized = keyword.toLocaleLowerCase(locale);
  const local = (
    pickedOnly ? picks : [...localAwsAnnouncements(locale), ...operatorAnnouncements(locale)]
  ).filter(
    ({ title, publishedAt }) =>
      (!year || publishedAt.startsWith(year)) &&
      (!normalized || title.toLocaleLowerCase(locale).includes(normalized)),
  );
  const entries = pickedOnly
    ? local
    : loading && !pages.length
      ? []
      : mergeAnnouncementPages(pages, local, picks);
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
            if (input.trim() === keyword) return;
            setKeyword(input.trim());
            setPage(0);
          }}
        >
          <div className="announcements-picker">
            <button
              type="button"
              className="announcement-filter-tag"
              aria-pressed={pickedOnly}
              onClick={() => setPickedOnly(true)}
            >
              {t('announcementsPicked')}
            </button>
            <button
              type="button"
              className="announcement-filter-tag"
              aria-pressed={!pickedOnly}
              onClick={() => setPickedOnly(false)}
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
        {loading ? (
          <p role="status">{t('announcementsLoading')}</p>
        ) : !pickedOnly && current?.failed ? (
          <p role="status">{t('announcementsUnavailable')}</p>
        ) : (
          entries.length === 0 && <p role="status">{t('announcementsEmpty')}</p>
        )}
        {!pickedOnly && (
          <div className="announcements-controls">
            <a href={awsAnnouncementLink(locale)}>{t('announcementsAws')}</a>
            {!current?.failed && latestPage?.hasNext && (
              <button type="button" disabled={loading} onClick={() => setPage(page + 1)}>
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
