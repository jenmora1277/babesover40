import type { APIRoute } from 'astro';
import { getEvents, endsAt, type Ev } from '../../lib/util';

export async function getStaticPaths() {
  const { all } = await getEvents();
  return all.map((e) => ({ params: { slug: e.id }, props: { e } }));
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');

export const GET: APIRoute = ({ props, site }) => {
  const e = (props as { e: Ev }).e;
  const d = e.data;
  const url = new URL(`/events/${e.id}/`, site).href;
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Babes Over 40//Events//EN',
    'BEGIN:VEVENT',
    `UID:${e.id}@babesover40.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(d.start)}`,
    `DTEND:${stamp(endsAt(e))}`,
    `SUMMARY:${esc(d.title + ' (Babes Over 40)')}`,
    `DESCRIPTION:${esc(d.summary + '\n' + url)}`,
    `LOCATION:${esc(d.online ? 'Online' : [d.venue, d.address].filter(Boolean).join(', '))}`,
    `URL:${url}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
