import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contentPages } from '../src/data/content.js';
import { getTopicVisual } from '../src/data/visuals.js';

const SITE_URL = (process.env.SITE_URL || 'https://ura-revenue-authority-portal.netlify.app').replace(/\/$/, '');
const SITE_NAME = 'Uganda Revenue Information Concept';
const CREATOR = { '@type': 'Person', name: 'Kweezi Perez Christopher', alternateName: 'Kweezi Perez', url: 'https://kweeziperez.com/', sameAs: ['https://github.com/PerezChris99', 'https://ug.linkedin.com/in/kweezi-perez-christopher'] };
const outputRoot = fileURLToPath(new URL('../dist/', import.meta.url));
const baseHtml = await readFile(join(outputRoot, 'index.html'), 'utf8');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function addMeta(html, attribute, key, value) {
  const tags = [
    '<meta ' + attribute + '="' + escapeHtml(key) + '" content="' + escapeHtml(value) + '" />',
  ];
  html = html.replace(/<meta\b[^>]*>\s*/gi, (tag) => {
    const nameMatch = tag.match(/\bname=["']([^"']+)["']/i);
    const propertyMatch = tag.match(/\bproperty=["']([^"']+)["']/i);
    const actual = attribute === 'name' ? nameMatch?.[1] : propertyMatch?.[1];
    return actual === key ? '' : tag;
  });
  return html.replace('</head>', '    ' + tags.join('\n    ') + '\n  </head>');
}

function routeTitle(page, route) {
  if (route === '/') return 'Uganda Revenue Information Concept | Kweezi Perez Christopher';
  if (route === '/sitemap') return 'Service directory and site map | ' + SITE_NAME;
  if (route === '/search') return 'Search | ' + SITE_NAME;
  if (route === '/500') return 'Service temporarily unavailable | ' + SITE_NAME;
  return page.title + ' | Uganda Revenue Information Concept';
}

function routeDescription(page, route) {
  if (route === '/') return 'Explore an independent Uganda revenue information concept covering taxpayer services, TIN registration, domestic taxes, VAT, PAYE, customs, imports, exports, EFRIS, Digital Tax Stamps and service guidance. Not the official URA website.';
  if (route === '/sitemap') return 'Browse ' + contentPages.length + ' independent concept topics across taxpayer services, domestic taxes, customs, digital channels, education and institutional information.';
  if (route === '/search') return 'Search taxpayer, tax, customs and digital service topics in this independent Uganda revenue information concept.';
  if (route === '/500') return 'The concept page is temporarily unavailable. No taxpayer transaction is being processed.';
  return page.description + ' Independent concept only; confirm current requirements through official URA channels.';
}

function buildRouteHtml(route) {
  const page = contentPages.find((candidate) => candidate.path === route);
  const title = routeTitle(page, route);
  const description = routeDescription(page, route);
  const visual = getTopicVisual(route);
  const url = SITE_URL + (route === '/' ? '/' : route);
  const noindex = route === '/search' || route === '/500';
  const keywords = route === '/'
    ? ['Uganda tax information', 'Uganda taxpayer services', 'Uganda TIN registration', 'Uganda VAT', 'Uganda PAYE', 'Uganda customs', 'import export Uganda', 'EFRIS Uganda', 'Digital Tax Stamps', 'Kweezi Perez Christopher', 'Kweezi Perez portfolio project']
    : (page?.keywords || []).concat([page?.title, 'Uganda tax information', 'independent revenue information concept']).filter(Boolean);
  const htmlKeywords = [...new Set(keywords)].join(', ');

  let html = baseHtml.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(title) + '</title>');
  html = addMeta(html, 'name', 'description', description);
  html = addMeta(html, 'name', 'keywords', htmlKeywords);
  html = addMeta(html, 'name', 'author', 'Kweezi Perez Christopher');
  html = addMeta(html, 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  html = addMeta(html, 'property', 'og:type', 'website');
  html = addMeta(html, 'property', 'og:site_name', SITE_NAME);
  html = addMeta(html, 'property', 'og:title', title);
  html = addMeta(html, 'property', 'og:description', description);
  html = addMeta(html, 'property', 'og:url', url);
  html = addMeta(html, 'property', 'og:image', visual.src);
  html = addMeta(html, 'property', 'og:image:alt', visual.alt);
  html = addMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = addMeta(html, 'name', 'twitter:title', title);
  html = addMeta(html, 'name', 'twitter:description', description);
  html = addMeta(html, 'name', 'twitter:image', visual.src);

  html = html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi, '');
  html = html.replace('</head>', '    <link rel="canonical" href="' + escapeHtml(url) + '" />\n  </head>');

  const structuredData = route === '/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        description,
        creator: CREATOR,
        codeRepository: 'https://github.com/PerezChris99/Uganda-Revenue-Authority-Portal',
        mainEntity: CREATOR,
        inLanguage: 'en',
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url,
        image: visual.src,
        author: CREATOR,
        isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
        inLanguage: 'en',
      };

  const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');
  const schemaTag = '    <script id="page-structured-data" type="application/ld+json">' + jsonLd + '</script>\n  ';
  html = html.replace('</head>', schemaTag + '</head>');
  return html;
}

const routes = ['/', '/sitemap', '/search', '/500'].concat(contentPages.map((page) => page.path));
const uniqueRoutes = [...new Set(routes)];
for (const route of uniqueRoutes) {
  const routeParts = route.split('/').filter(Boolean);
  const outputDirectory = join(outputRoot, ...routeParts);
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(join(outputDirectory, 'index.html'), buildRouteHtml(route), 'utf8');
}

process.stdout.write('Generated route-specific HTML metadata for ' + uniqueRoutes.length + ' routes.\n');
