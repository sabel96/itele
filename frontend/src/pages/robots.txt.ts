import type { APIRoute } from 'astro';
import { url } from '../utils/paths';
export const GET: APIRoute = ({ site }) => {
  // Permitir rastreo para que Google pueda leer noindex en la copia de prueba.
  const sitemap = import.meta.env.PUBLIC_GITHUB_PAGES
    ? ''
    : `\nSitemap: ${new URL(url('/sitemap-index.xml'), site).href}\n`;
  return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
