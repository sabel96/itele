import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
//  site: 'https://www.itele.es', output: 'static', trailingSlash: 'ignore',
//  integrations: [sitemap({ filter: url => !/\/(aviso-legal|privacidad|cookies|404)\//.test(url) })],
//  server: { host: 'localhost', port: 4321 },
//  vite: { server: { strictPort: true } }
  site: 'https://github.io',
  base: '/nombre-repo',
});
