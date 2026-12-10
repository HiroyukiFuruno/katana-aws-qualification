import { type AwsAnnouncementPage, newestAnnouncements } from '../src/announcements/announcementTypes.ts';
import {
  awsAnnouncementLink,
  awsAnnouncementLocale,
  awsAnnouncementPageSize,
  awsAnnouncementSource,
  firstAwsAnnouncementYear,
} from '../src/announcements/awsSource.ts';

type AwsDirectory = {
  items: { item?: { additionalFields?: Record<string, unknown> } }[];
  metadata: { totalHits: number };
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = awsAnnouncementLocale(searchParams.get('locale'));
  const keyword = searchParams.get('q')?.trim().slice(0, 100);
  const raw = searchParams.get('page') ?? '0';
  if (!/^\d{1,4}$/u.test(raw)) return new Response(null, { status: 400 });
  const page = Number(raw);
  const requestedYear = searchParams.get('year');
  const year = requestedYear === null ? undefined : Number(requestedYear);
  if (requestedYear !== null && (!/^\d{4}$/u.test(requestedYear) ||
    year === undefined || year < firstAwsAnnouncementYear || year > new Date().getUTCFullYear())) {
    return new Response(null, { status: 400 });
  }
  try {
    const upstream = await fetch(awsAnnouncementSource(locale, page, year, keyword), {
      signal: AbortSignal.timeout(8000),
      redirect: 'error',
    });
    if (!upstream.ok) return new Response(null, { status: 502 });
    const { items, metadata } = (await upstream.json()) as AwsDirectory;
    const entries = newestAnnouncements(items.flatMap(({ item }) => {
      const { headline, headlineUrl, postDateTime } = item?.additionalFields ?? {};
      if (
        typeof headline !== 'string' || !headline.trim() ||
        typeof headlineUrl !== 'string' ||
        !/^\/about-aws\/whats-new\/\d{4}\/\d{2}\/(?:\d{2}\/)?[a-z0-9-]+\/?$/iu.test(headlineUrl) ||
        typeof postDateTime !== 'string' || !Number.isFinite(Date.parse(postDateTime))
      ) return [];
      return [{ tag: 'aws', title: headline.trim(), publishedAt: postDateTime, href: awsAnnouncementLink(locale, headlineUrl) }];
    }));
    const payload: AwsAnnouncementPage = {
      entries,
      hasNext: items.length === awsAnnouncementPageSize && (page + 1) * awsAnnouncementPageSize < metadata.totalHits,
    };
    return Response.json(payload, {
      headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800, stale-while-revalidate=3600' },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
