import { expect, test } from 'bun:test';
import { exportPlanCalendar } from '../src/learningPlan/calendarExport';
import type { PlannedActivity } from '../src/learningPlan/planSchedule';

const lesson: PlannedActivity = {
  id: 'first-lesson',
  kind: 'lesson',
  date: '2027-01-04',
  title: `S3, 保護; \\ 復旧\n${'条件に合う設計を判断する。'.repeat(7)}`,
  href: '/ja/study/clf-c02/learn/',
  minutes: 30,
};

const review: PlannedActivity = { ...lesson, id: 'review', kind: 'review', title: '復習' };
const accountId = '77aab426-7b9e-49ef-b8cf-b40f638db58d';

const settings = {
  accountId,
  certificationId: 'clf-c02',
  items: [lesson, review],
  selected: new Set([lesson.id]),
  locale: 'ja',
  mode: { kind: 'all-day' },
  generatedAt: new Date('2026-11-29T12:34:56.789Z'),
} as const;

const unfold = (text: string) => text.replace(/\r\n[ \t]/gu, '');
const uid = (text: string) => unfold(text).match(/^UID:(.*)$/gmu);

test('only selected events are exported as UTF-8 DATE values with escaped and folded text', async () => {
  const file = await exportPlanCalendar(settings);
  expect(file.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n')).toBe(true);
  expect(file.endsWith('END:VCALENDAR\r\n')).toBe(true);
  expect(file.split('\r\n').every((line) => new TextEncoder().encode(line).byteLength <= 75)).toBe(true);
  const text = unfold(file);
  expect(text).toContain('DTSTAMP:20261129T123456Z\r\n');
  expect(text).toContain('DTSTART;VALUE=DATE:20270104\r\nDTEND;VALUE=DATE:20270105\r\n');
  expect(text).toContain('SUMMARY;LANGUAGE=ja:S3\\, 保護\\; \\\\ 復旧\\n');
  expect(text).toContain('URL:https://kaq.katana-projects.org/ja/study/clf-c02/learn/\r\n');
  expect(text).not.toContain(accountId);
  expect(text).not.toContain('復習');
  expect(uid(file)).toHaveLength(1);
  await expect(exportPlanCalendar({ ...settings, selected: new Set() })).rejects.toMatchObject({
    cause: 'selection',
  });
});

test('UIDs survive repeated exports and date changes and separate items and accounts', async () => {
  const first = await exportPlanCalendar(settings);
  const revised = await exportPlanCalendar({
    ...settings,
    locale: 'fr',
    items: [{ ...lesson, date: '2027-01-08' }, review],
    generatedAt: new Date('2026-11-30T00:00:00Z'),
  });
  expect(uid(first)).toEqual(uid(revised));
  for (const changes of [
    { selected: new Set([review.id]) },
    { accountId: '1007eb6f-a27c-441f-bf09-e67f7d3c3d5a' },
    { certificationId: 'saa-c03' },
  ]) {
    expect(uid(first)).not.toEqual(uid(await exportPlanCalendar({ ...settings, ...changes })));
  }
});

test('local time becomes UTC and consecutive activities keep individual durations', async () => {
  const file = await exportPlanCalendar({
    ...settings,
    selected: new Set([lesson.id, review.id]),
    mode: { kind: 'timed', time: '19:00', timeZone: 'Asia/Tokyo' },
  });
  const text = unfold(file);
  expect(uid(file)).toHaveLength(2);
  expect(new Set(uid(file)).size).toBe(2);
  expect(text).toContain('DTSTART:20270104T100000Z\r\nDTEND:20270104T103000Z');
  expect(text).toContain('DTSTART:20270104T103000Z\r\nDTEND:20270104T110000Z');
});

test('DST shifts actual UTC time and rejects nonexistent or repeated wall times', async () => {
  const zone = 'America/New_York';
  const exportAt = (date: string, time: string) =>
    exportPlanCalendar({
      ...settings,
      items: [{ ...lesson, date }],
      mode: { kind: 'timed', time, timeZone: zone },
    });
  expect(await exportAt('2027-03-13', '19:00')).toContain('DTSTART:20270314T000000Z');
  expect(await exportAt('2027-03-14', '19:00')).toContain('DTSTART:20270314T230000Z');
  await expect(exportAt('2027-03-14', '02:30')).rejects.toMatchObject({ cause: 'time' });
  await expect(exportAt('2027-11-07', '01:30')).rejects.toMatchObject({ cause: 'time' });
  await expect(
    exportPlanCalendar({
      ...settings,
      mode: { kind: 'timed', time: '29:00', timeZone: zone },
    }),
  ).rejects.toMatchObject({ cause: 'time' });
});

test('rejects export ranges beyond year 9999 and overlaps after a shorter DST day', async () => {
  await expect(
    exportPlanCalendar({ ...settings, items: [{ ...lesson, date: '9999-12-31' }] }),
  ).rejects.toMatchObject({ cause: 'date' });
  await expect(
    exportPlanCalendar({
      ...settings,
      items: [
        { ...lesson, date: '2027-03-13', minutes: 1440 },
        { ...review, date: '2027-03-14' },
      ],
      selected: new Set([lesson.id, review.id]),
      mode: { kind: 'timed', time: '19:00', timeZone: 'America/New_York' },
    }),
  ).rejects.toMatchObject({ cause: 'overlap' });
});
