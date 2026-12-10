import { expect, test } from 'bun:test';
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
