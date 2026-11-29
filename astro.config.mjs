import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://al-ruhwanalmotamayez.github.io',
  base: '/Al-Ruhwan-Al-Motamayez-Moving-Co.',
  integrations: [icon(), sitemap()],
});
