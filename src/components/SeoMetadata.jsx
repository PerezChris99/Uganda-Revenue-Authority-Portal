import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { contentPages } from '../data/content.js';
import { getTopicVisual, visualStories } from '../data/visuals.js';

const SITE_URL = 'https://ura-revenue-authority-portal.netlify.app';
const SITE_NAME = 'Uganda Revenue Information Concept';
const CREATOR = {
  '@type': 'Person',
  name: 'Kweezi Perez Christopher',
  alternateName: 'Kweezi Perez',
  url: 'https://kweeziperez.com/',
  sameAs: ['https://github.com/PerezChris99', 'https://ug.linkedin.com/in/kweezi-perez-christopher'],
};

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = url;
}

function escapeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export default function SeoMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = contentPages.find((item) => item.path === pathname);
    const isHome = pathname === '/';
    const isSearch = pathname === '/search';
    const isNotFound = !isHome && !page && pathname !== '/sitemap';
    const visual = isHome ? visualStories[0] : getTopicVisual(pathname);
    const title = isHome
      ? 'Uganda Revenue Information Concept | Kweezi Perez Christopher'
      : page
        ? `${page.title} | Uganda Revenue Information Concept`
        : pathname === '/sitemap'
          ? `Site map | ${SITE_NAME}`
          : isSearch
            ? `Search | ${SITE_NAME}`
            : `Page not found | ${SITE_NAME}`;

    const description = isHome
      ? 'Explore an independent Uganda revenue information concept covering taxpayer services, TIN registration, domestic taxes, VAT, PAYE, customs, importing and exporting, EFRIS and digital service guidance. Not the official URA website.'
      : page
        ? `${page.description} Independent concept only; confirm current requirements through official URA channels.`
        : pathname === '/sitemap'
          ? 'Browse the topic index for this independent Uganda revenue information concept, including taxpayer services, domestic taxes, customs, digital services and public information.'
          : isSearch
            ? 'Search the pages in this independent Uganda revenue information concept.'
            : 'The requested page is not part of this independent Uganda revenue information concept.';

    const keywords = isHome
      ? [
          'Uganda tax information', 'Uganda taxpayer services', 'Uganda TIN registration',
          'Uganda VAT', 'Uganda PAYE', 'Uganda customs', 'import and export Uganda',
          'EFRIS Uganda', 'Uganda tax education', 'URA service delivery concept', 'Kweezi Perez Christopher', 'Kweezi Perez portfolio project',
        ]
      : [
          ...(page?.keywords || []),
          page?.title,
          'Uganda',
          'tax information',
          'independent revenue information concept',
        ].filter(Boolean);

    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const robots = isSearch || isNotFound ? 'noindex, follow' : 'index, follow';

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', [...new Set(keywords)].join(', '));
    upsertMeta('name', 'author', 'Kweezi Perez Christopher');
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', visual.src);
    upsertMeta('property', 'og:image:alt', visual.alt);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', visual.src);
    upsertCanonical(url);

    const structuredData = isHome
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_NAME,
          alternateName: 'Uganda tax and customs information concept by Kweezi Perez Christopher',
          url: SITE_URL,
          description,
          inLanguage: 'en',
          creator: CREATOR,
          codeRepository: 'https://github.com/PerezChris99/Uganda-Revenue-Authority-Portal',
          mainEntity: CREATOR,
          isAccessibleForFree: true,
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: page?.title || title,
          description,
          url,
          inLanguage: 'en',
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
          author: CREATOR,
          image: visual.src,
          keywords: [...new Set(keywords)].join(', '),
        };

    document.getElementById('page-structured-data')?.remove();
    const structuredScript = document.createElement('script');
    structuredScript.id = 'page-structured-data';
    structuredScript.type = 'application/ld+json';
    structuredScript.textContent = escapeJsonLd(structuredData);
    document.head.appendChild(structuredScript);
  }, [pathname]);

  return null;
}
