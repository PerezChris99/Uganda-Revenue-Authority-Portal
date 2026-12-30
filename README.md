# Uganda Revenue Information Concept

> **Independent project by Perez. This is a design and information-architecture concept only — it is not the official Uganda Revenue Authority website and is not operated, endorsed or approved by URA.**

**Live demonstration:** https://ura-revenue-authority-portal.netlify.app/  
**Source code:** https://github.com/PerezChris99/Uganda-Revenue-Authority-Portal  
**Creator:** [Perez · kweeziperez.com](https://kweeziperez.com/)

An independently built, responsive public-service information concept exploring how people and businesses in Uganda can navigate taxpayer services, domestic tax topics, customs and trade, digital channels, tax education and institutional information.

## What is in the project

- 83 registered topic routes spanning TIN registration, tax obligations, returns, payments, VAT, PAYE, corporate and rental tax, customs, imports, exports, border procedures, EFRIS, digital channels, taxpayer education, procurement, careers, institutional information and legal notices.
- A photographic homepage carousel and topic-specific image selection for customs logistics, border inspection, EFRIS, taxpayer outreach, digital services and institutional information.
- Modern full-width desktop navigation with multi-column dropdowns, top-row search, responsive mobile bottom dock and an accessible searchable navigation sheet.
- Role-based task finder, TIN route selector, service-pathway diagrams on all 83 topics, an official-systems directory, proposed target architecture, local illustrative VAT calculator and relevance-ranked search.
- Route-specific static SEO titles, descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD, robots.txt and a sitemap generated from the content registry.
- Expanded desktop content canvas (up to 1,880px), fluid gutters and responsive full-width grids across all page families.
- Smooth homepage parallax, reduced-motion support and a piggy-bank back-to-top control.

## Project boundaries

This repository builds the frontend only. It does not include a backend, database, real authentication, live URA APIs, taxpayer account information, payment processing, filing submissions or customs declarations. Interactive data is local and synthetic.

Never enter a real TIN, NIN, password, one-time code, payment-card number, bank information or other confidential taxpayer data into this prototype.

## Technology

React 18, JSX, Vite, React Router 6, Zustand, i18next/react-i18next, CSS Modules and custom CSS, local JSON fixtures and a frontend mock adapter. No backend services are included.

## Run locally

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run check
npm run build
npm run test:e2e
```

The build generates `public/sitemap.xml`, builds the Vite application, then writes route-specific static HTML metadata (title, description, canonical, robots, Open Graph, Twitter and JSON-LD) for crawler and social-preview requests.

## Branch policy

- `main`: reviewed and deployed baseline.
- `perez`: active implementation branch; changes are reviewed and merged into `main`.
- No new working branches should be created.

## Search and content quality

The public site is configured for indexing and provides a sitemap for 86 canonical routes (home, 83 topic pages, search, error and site-index routes). Route metadata identifies the experience as an independent concept; it does not claim official government status. Search-engine discovery and ranking remain controlled by search providers.

The interface includes source-linked FY 2026/27 PAYE, VAT and rental-income guidance. Legal/tax policy owners must still approve the full text before public adoption; any content without an authoritative source is labelled for verification.

## Brand and photography safeguards

- The concept-only disclosure remains visible on every information route.
- The official URA logo, Coat of Arms and National Flag are not reproduced as standalone brand assets without authentic approved artwork and written permission.
- Image sources, credits and reuse status are listed in `docs/asset-register.md`. Public availability is not a commercial reuse licence.
- Keep this concept clearly independent unless URA formally authorises a different status.

## Documentation

- `docs/decisions.md` — architectural and product decisions.
- `docs/problems.md` — discovered issues and status.
- `docs/backlog.md` — pre-launch dependencies.
- `docs/qa.md` — acceptance and verification record.
- `docs/content-register.md` — source and fact verification.
- `docs/asset-register.md` — image sources, attribution and permissions.
- `docs/performance-security.md` — performance and browser security boundaries.
- `docs/seo-strategy.md` — indexing, metadata and content discoverability.
- `docs/netlify-deployment.md` — hosting setup.
