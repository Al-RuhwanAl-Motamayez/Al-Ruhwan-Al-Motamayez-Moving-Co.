import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://www.alruhwanalmotamayez.com', // placeholder — update when domain is chosen
  integrations: [icon(), sitemap()],
});
