import { expect, test } from 'bun:test';
import { calendarTimings } from '../supabase/functions/calendar/deliveryTiming.ts';

const activity = {
  id: 's3-basics',
  kind: 'lesson' as const,
  date: '2027-03-14',
  minutes: 30,
  title: 'Amazon S3 を学ぶ',
  href: '/ja/study/qualification/saa-c03/s3-basics/',
};
const mode = { kind: 'timed' as const, time: '09:00', timeZone: 'Asia/Tokyo' };

test('computes selected activities on the same day sequentially', () => {
  const timings = calendarTimings([activity, { ...activity, id: 'iam-basics', minutes: 20 }], mode);
  expect(timings.get('s3-basics')?.end).toEqual({
    dateTime: '2027-03-14T00:30:00Z',
    timeZone: 'Asia/Tokyo',
  });
  expect(timings.get('iam-basics')?.start).toEqual({
    dateTime: '2027-03-14T00:30:00Z',
    timeZone: 'Asia/Tokyo',
  });
});

test('rejects reverse plan order and carries an all-day year boundary', () => {
  expect(() =>
    calendarTimings(
      [
        { ...activity, date: '2027-01-02' },
        { ...activity, id: 'iam-basics', date: '2027-01-01' },
      ],
      mode,
    ),
  ).toThrow('plan order');
  expect(
    calendarTimings([{ ...activity, date: '2027-12-31' }], { kind: 'all-day' }).get('s3-basics')?.end,
  ).toEqual({ date: '2028-01-01' });
});

test('keeps an explicit all-day destination zone on both local date boundaries', () => {
  expect(
    calendarTimings([{ ...activity, date: '2026-12-31' }], {
      kind: 'all-day',
      timeZone: 'Asia/Tokyo',
    }).get('s3-basics'),
  ).toEqual({
    start: { date: '2026-12-31' },
    end: { date: '2027-01-01' },
    timeZone: 'Asia/Tokyo',
  });
});

test('accepts named IANA zones with numeric offsets used in the file preview', () => {
  const timings = calendarTimings([activity], { ...mode, timeZone: 'Etc/GMT+5' });
  expect(timings.get(activity.id)?.start).toEqual({
    dateTime: '2027-03-14T14:00:00Z',
    timeZone: 'Etc/GMT+5',
  });
});
