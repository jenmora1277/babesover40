import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every field here matches a field in public/admin/config.yml (the editor Jenn uses).

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['Pilates', 'Fitness', 'Wellness talk', 'Beauty', 'Social', 'Retreat']),
      start: z.coerce.date(),
      end: z.coerce.date().optional(),
      online: z.boolean().default(false),
      venue: z.string(),
      address: z.string().optional(),
      price: z.number().optional(),
      priceNote: z.string().optional(),
      ticketUrl: z.string().optional(),
      status: z.enum(['On sale', 'Coming soon', 'Sold out', 'Cancelled', 'Postponed']).default('On sale'),
      summary: z.string().max(200),
      poster: image().optional(),
      posterAlt: z.string().optional(),
      recap: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().max(200),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      topic: z.enum(['Event recap', 'Wellness', 'Beauty', 'Fitness', 'Friendship', 'Style & home']).default('Event recap'),
      videoUrl: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

export const collections = { events, posts, pages };
