import { useEffect, useState } from 'react';
import { usePreferences } from '../preferences';
import { AnnouncementList } from './AnnouncementList';
import { announcementPageSize, announcementPaginationState } from './announcementPagination';
import {
  type AwsAnnouncementPage,
  mergeAnnouncementPages,
  operatorAnnouncements,
} from './announcementTypes';
import { awsAnnouncementLink, firstAwsAnnouncementYear } from './awsSource';
import { localAwsAnnouncements } from './pickups';

export function AnnouncementArchive() {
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
    failedAtPage?: number;
  }>();
  const current = result?.query === query ? result : undefined;
  const pages = current?.pages ?? [];
  const failedAtPage = current?.failedAtPage;
  const picks = localAwsAnnouncements(locale, true);
  const normalized = keyword.toLocaleLowerCase(locale);
  const matches = ({ title, publishedAt }: { title: string; publishedAt: string }) =>
    (!year || publishedAt.startsWith(year)) &&
    (!normalized || title.toLocaleLowerCase(locale).includes(normalized));
  const filteredPicks = picks.filter(matches);
  const local = (
    pickedOnly ? picks : [...localAwsAnnouncements(locale), ...operatorAnnouncements(locale)]
  ).filter(matches);
  const merged = mergeAnnouncementPages(pages, local, filteredPicks);
  const pagination = announcementPaginationState({
    pickedOnly,
    page,
    pages,
    failedAtPage,
    mergedLength: merged.length,
  });
  useEffect(() => {
    if (!pagination.requestNeeded) return;
    const controller = new AbortController();
    void fetch(`/api/aws-announcements/?${query}&page=${pagination.requestPage}`, {
      signal: controller.signal,
    })
      .then(async (response) => (response.ok ? ((await response.json()) as AwsAnnouncementPage) : null))
      .catch(() => null)
      .then((data) => {
        if (controller.signal.aborted) return;
        setResult((previous) => {
          const loaded = previous?.query === query ? [...previous.pages] : [];
          if (data) loaded[pagination.requestPage] = data;
          return {
            query,
            pages: loaded,
            failedAtPage: data ? undefined : page,
          };
        });
      });
    return () => controller.abort();
  }, [query, page, pagination.requestPage, pagination.requestNeeded]);
  const loading = pagination.requestNeeded;
  const entries = pickedOnly
    ? local.slice(0, 3)
    : pagination.blocked
      ? []
      : merged.slice(page * announcementPageSize, (page + 1) * announcementPageSize);
  const currentYear = new Date().getUTCFullYear();
  const clearFailure = () =>
    setResult((previous) =>
      previous?.query === query ? { ...previous, failedAtPage: undefined } : previous,
    );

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
              onClick={() => {
                setPickedOnly(true);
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
        {pagination.failed && failedAtPage === page ? (
          <p role="status">
            {t('announcementsUnavailable')}{' '}
            <button type="button" onClick={clearFailure}>
              {t('announcementsRetry')}
            </button>
          </p>
        ) : loading ? (
          <p role="status">{t('announcementsLoading')}</p>
        ) : (
          entries.length === 0 && <p role="status">{t('announcementsEmpty')}</p>
        )}
        {!pickedOnly && (
          <div className="announcements-controls">
            <a href={awsAnnouncementLink(locale)} target="_blank" rel="noopener noreferrer">
              {t('announcementsAws')}
            </a>
            {page > 0 && (
              <button type="button" disabled={loading} onClick={() => setPage(page - 1)}>
                {t('announcementsPrevious')}
              </button>
            )}
            {pagination.hasMore && (
              <button
                type="button"
                disabled={loading || (pagination.failed && failedAtPage === page)}
                onClick={() => {
                  if (pagination.failed && failedAtPage !== page) clearFailure();
                  setPage(page + 1);
                }}
              >
                {t('announcementsNext')}
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
