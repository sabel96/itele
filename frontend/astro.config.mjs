import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// Los comandos :github establecen este destino desde scripts/astro.mjs.
const github = process.env.ITE_DEPLOY_TARGET === 'github';
const env = { ...loadEnv(github ? 'github' : 'production', process.cwd(), ''), ...process.env };
  const site = github ? 'https://sabel96.github.io' : (env.SITE_URL || 'https://www.itele.es');
  const base = github ? '/itele/' : '/';
  // ignore admite /api/contact sin barra final. Los enlaces de páginas usan /ruta/.
  const contactEndpoint = env.PUBLIC_CONTACT_ENDPOINT ?? (github ? '' : '/api/contact');
  if (github && contactEndpoint && !contactEndpoint.startsWith('https://')) {
    throw new Error('GitHub Pages necesita PUBLIC_CONTACT_ENDPOINT con una URL HTTPS absoluta.');
  }
export default defineConfig({
    site, base, output: 'static', trailingSlash: 'ignore',
    build: { format: 'directory' },
    integrations: github ? [] : [sitemap({
      filter: (page) => !/^\/(aviso-legal|privacidad|cookies|guias|404)(\/|\.|$)/.test(new URL(page).pathname),
    })],
    server: { host: 'localhost', port: 4321 },
    vite: {
      define: {
        'import.meta.env.PUBLIC_GITHUB_PAGES': JSON.stringify(github),
        'import.meta.env.PUBLIC_CONTACT_ENDPOINT': JSON.stringify(contactEndpoint),
      },
      server: {
        strictPort: true,
        proxy: { '/api': { target: 'http://127.0.0.1:3001', changeOrigin: false } },
      },
    },
});
