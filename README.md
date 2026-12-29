# Uganda Revenue Information Concept

> **Independent project by Perez. This is a design and information-architecture concept only — it is not the official Uganda Revenue Authority website and is not operated, endorsed or approved by URA.**

**Live demonstration:** https://ura-revenue-authority-portal.netlify.app/  
**Source code:** https://github.com/PerezChris99/Uganda-Revenue-Authority-Portal  
**Creator:** [Perez · kweeziperez.com](https://kweeziperez.com/)

An independently built, responsive public-service information concept exploring how people and businesses in Uganda can navigate taxpayer services, domestic tax topics, customs and trade, digital channels, tax education and institutional information.

## What is in the project

- 67 registered topic routes spanning TIN registration, tax obligations, returns, payments, VAT, PAYE, corporate and rental tax, customs, imports, exports, border procedures, EFRIS, digital channels, taxpayer education, procurement, careers, institutional information and legal notices.
- A photographic homepage carousel and topic-specific image selection for customs logistics, border inspection, EFRIS, taxpayer outreach, digital services and institutional information.
- Responsive navigation, including an iPhone-inspired mobile bottom dock, and a searchable navigation sheet.
- Contextual service links, a local illustrative VAT calculator, a route-aware search experience and accessible page structure.
- Route-specific SEO titles, descriptions, canonical URLs, Open Graph metadata, JSON-LD, robots.txt and a sitemap generated from the content registry.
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

The build generates `public/sitemap.xml` from the registered page data before Vite packages the site.

## Branch policy

- `main`: reviewed and deployed baseline.
- `perez`: active implementation branch; changes are reviewed and merged into `main`.
- No new working branches should be created.

## Search and content quality

The public site is configured for indexing and provides a sitemap for 69 canonical routes (home, 67 topic pages and the site index). Route metadata identifies the experience as an independent concept; it does not claim official government status. Search-engine discovery and ranking remain controlled by search providers.

Tax rates, thresholds, deadlines and legal references that came from the original project brief remain marked for authoritative review. No fabricated statistics, live notices, vacancies or procurement opportunities are presented as current facts.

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
