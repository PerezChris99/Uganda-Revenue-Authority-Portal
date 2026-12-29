import { writeFile } from 'node:fs/promises';
import { contentPages } from '../src/data/content.js';

const siteUrl = (process.env.SITE_URL || 'https://ura-revenue-authority-portal.netlify.app').replace(/\/$/, '');
const routes = [...new Set(['/', ...contentPages.map((page) => page.path), '/sitemap'])];
const lastmod = new Date().toISOString().slice(0, 10);
const entries = routes.map((route) => {
  const loc = `${siteUrl}${route === '/' ? '/' : route}`;
  const priority = route === '/' ? '1.0' : route.split('/').length === 2 ? '0.8' : '0.6';
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml, 'utf8');
process.stdout.write(`Generated sitemap for ${routes.length} routes.\n`);
