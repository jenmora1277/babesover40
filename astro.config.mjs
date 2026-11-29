import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.babesover40.com',
  trailingSlash: 'always',
  image: { layout: 'constrained' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/welcome/') }),
  ],
});
