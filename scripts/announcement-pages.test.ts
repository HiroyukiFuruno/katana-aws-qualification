import { expect, test } from 'bun:test';
import { announcementPaginationState } from '../src/announcements/announcementPagination';
import { type Announcement, mergeAnnouncementPages } from '../src/announcements/announcementTypes';

const entry = (title: string, day: number): Announcement => ({
  tag: 'aws',
  title,
  publishedAt: `2026-12-${String(day).padStart(2, '0')}T00:00:00Z`,
  href: `https://aws.amazon.com/${title}/`,
});

test('reveals saved articles in chronological order and deduplicates picks across loaded pages', () => {
  const newer = entry('newer', 10);
  const picked = { ...entry('picked', 8), picked: true };
  const blog = entry('blog', 7);
  const oldest = entry('oldest', 6);
  const local = [picked, blog];
  const first = { entries: [newer, entry('boundary', 9)], hasNext: true };

  expect(mergeAnnouncementPages([first], local, [picked])).toEqual(first.entries);
  const second = {
    entries: [{ ...picked, picked: undefined, href: picked.href?.slice(0, -1) }, oldest],
    hasNext: false,
  };
  const merged = mergeAnnouncementPages([first, second], local, [picked]);
  expect(merged.map(({ title }) => title)).toEqual(['newer', 'boundary', 'picked', 'blog', 'oldest']);
  expect(merged.filter((item) => item.picked).map(({ title }) => title)).toEqual(['picked']);
});

test('supports 25-item windows without dropping local entries or duplicating remote entries', () => {
  const remote = Array.from({ length: 50 }, (_, index) => entry(`remote-${index}`, 10));
  const local = Array.from({ length: 30 }, (_, index) => entry(`local-${index}`, 9));
  const pages = [
    { entries: remote.slice(0, 25), hasNext: true },
    { entries: remote.slice(25), hasNext: false },
  ];
  const merged = mergeAnnouncementPages(pages, local, []);
  const first = merged.slice(0, 25);
  const second = merged.slice(25, 50);

  expect(first).toHaveLength(25);
  expect(second).toHaveLength(25);
  expect(new Set([...first, ...second].map(({ href }) => href)).size).toBe(50);
  expect(merged).toHaveLength(80);
});

test('keeps incomplete pages blocked and retries failed remote pages', () => {
  const first = {
    entries: Array.from({ length: 20 }, (_, index) => entry(`remote-${index}`, 10)),
    hasNext: true,
  };
  const pending = announcementPaginationState({
    pickedOnly: false,
    page: 0,
    pages: [first],
    mergedLength: 20,
  });
  expect(pending).toMatchObject({ requestPage: 1, requestNeeded: true, blocked: true });

  const failed = announcementPaginationState({
    pickedOnly: false,
    page: 0,
    pages: [first],
    failedAtPage: 0,
    mergedLength: 20,
  });
  expect(failed).toMatchObject({
    requestPage: 0,
    requestNeeded: false,
    failed: true,
    blocked: true,
    hasMore: true,
  });

  const fullFirst = {
    entries: Array.from({ length: 25 }, (_, index) => entry(`full-${index}`, 10)),
    hasNext: true,
  };
  const previousPage = announcementPaginationState({
    pickedOnly: false,
    page: 0,
    pages: [fullFirst],
    failedAtPage: 1,
    mergedLength: 25,
  });
  expect(previousPage).toMatchObject({ failed: true, blocked: false, hasMore: true });

  const failedTarget = announcementPaginationState({
    pickedOnly: false,
    page: 1,
    pages: [fullFirst],
    failedAtPage: 1,
    mergedLength: 25,
  });
  expect(failedTarget).toMatchObject({ failed: true, blocked: true });

  const retry = announcementPaginationState({
    pickedOnly: false,
    page: 0,
    pages: [first],
    mergedLength: 20,
  });
  expect(retry).toMatchObject({ requestPage: 1, requestNeeded: true, failed: false, blocked: true });

  const complete = announcementPaginationState({
    pickedOnly: false,
    page: 0,
    pages: [first, { entries: [entry('last', 9)], hasNext: false }],
    mergedLength: 21,
  });
  expect(complete).toMatchObject({ requestNeeded: false, blocked: false, hasMore: false });

  const localTail = announcementPaginationState({
    pickedOnly: false,
    page: 0,
    pages: [{ entries: [entry('last', 9)], hasNext: false }],
    mergedLength: 30,
  });
  expect(localTail).toMatchObject({ requestNeeded: false, blocked: false, hasMore: true });
});
