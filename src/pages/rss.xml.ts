import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/util';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  return rss({
    title: 'Babes Over 40 Journal',
    description: 'Event recaps, wellness, beauty and friendship after 40, from Miami.',
    site: site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/journal/${p.id}/`,
    })),
  });
};
