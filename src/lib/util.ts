import { getCollection, type CollectionEntry } from 'astro:content';

export const TZ = 'America/New_York';

const fmt = (opts: Intl.DateTimeFormatOptions) => (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: TZ, ...opts }).format(d);

export const day = fmt({ day: '2-digit' });
export const mon = fmt({ month: 'short' });
export const year = fmt({ year: 'numeric' });
export const longDate = fmt({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
export const shortDate = fmt({ month: 'short', day: 'numeric', year: 'numeric' });
// Date-only fields (post dates, "last updated") are stored as midnight UTC.
// Format them in UTC so June 17 doesn't show as June 16 in Miami time.
const fmtDay = (opts: Intl.DateTimeFormatOptions) => (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...opts }).format(d);
export const longDay = fmtDay({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
export const shortDay = fmtDay({ month: 'short', day: 'numeric', year: 'numeric' });
const timeOnly = fmt({ hour: 'numeric', minute: '2-digit' });
export const time = (d: Date) => timeOnly(d).replace(':00', '');

export function timeRange(start: Date, end?: Date) {
  return end ? `${time(start)}–${time(end)}` : time(start);
}

export function money(n?: number) {
  if (n === undefined) return '';
  return n === 0 ? 'Free' : `$${n % 1 ? n.toFixed(2) : n}`;
}

export type Ev = CollectionEntry<'events'>;

/** When an event is over: its end time, or two hours after it starts. */
export const endsAt = (e: Ev) => e.data.end ?? new Date(e.data.start.getTime() + 2 * 36e5);

/** Upcoming events (soonest first) and past events (newest first), as of build time. */
export async function getEvents() {
  const all = await getCollection('events', ({ data }) => !data.draft || import.meta.env.DEV);
  const now = Date.now();
  const upcoming = all.filter((e) => +endsAt(e) >= now).sort((a, b) => +a.data.start - +b.data.start);
  const past = all.filter((e) => +endsAt(e) < now).sort((a, b) => +b.data.start - +a.data.start);
  return { all, upcoming, past };
}

export async function getPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft || import.meta.env.DEV)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
}

export function readingTime(text = '') {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function mapsUrl(q: string) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
}

/** Wraps a run of the heading in <em> for the pink italic accent: "You've found *your people*". */
export function accent(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}
