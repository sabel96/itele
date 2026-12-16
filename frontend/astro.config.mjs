import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import datos from './src/data/itele.json' with { type: 'json' };

// Los comandos :github establecen este destino desde scripts/astro.mjs.
const github = process.env.ITE_DEPLOY_TARGET === 'github';
const env = { ...loadEnv(github ? 'github' : 'production', process.cwd(), ''), ...process.env };
const dominio = new URL(env.SITE_URL || datos.dominio).origin;
const site = github ? 'https://sabel96.github.io' : dominio;
const base = github ? '/itele/' : '/';
// ignore admite /api/contact sin barra final. Los enlaces de páginas usan /ruta/.
const contactEndpoint = env.PUBLIC_CONTACT_ENDPOINT ?? (github ? '' : '/api/contact');
if (github && contactEndpoint && !contactEndpoint.startsWith('https://')) {
  throw new Error('GitHub Pages necesita PUBLIC_CONTACT_ENDPOINT con una URL HTTPS absoluta.');
}
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: github
    ? []
    : [
        sitemap({
          filter: (page) =>
            !/^\/(aviso-legal|privacidad|cookies|404)(\/|\.|$)/.test(new URL(page).pathname),
        }),
      ],
  server: { host: 'localhost', port: 4321 },
  vite: {
    define: {
      'import.meta.env.PUBLIC_ITELE_DOMAIN': JSON.stringify(dominio),
      'import.meta.env.PUBLIC_GITHUB_PAGES': JSON.stringify(github),
      'import.meta.env.PUBLIC_CONTACT_ENDPOINT': JSON.stringify(contactEndpoint),
    },
    server: {
      strictPort: true,
      proxy: { '/api': { target: 'http://127.0.0.1:3001', changeOrigin: false } },
    },
  },
});
