# Performance and Security

## Application boundary

This is a static React/Vite frontend. It has no backend, database, authentication service, taxpayer record store, live URA API, payment processor or customs transaction service. Server-side security properties cannot be inferred from the client-only code.

## Implemented performance measures

- Topic and service galleries use distinct photo choices and responsive `srcSet` widths rather than one repeated image.
- Image elements use fixed aspect ratios or width/height attributes to reduce layout shifts, lazy loading for below-the-fold content and asynchronous decoding.
- The homepage slideshow prepares only the active and next slide. Its visible pause, arrow, dot and slide-count controls have been removed as requested.
- The slideshow pauses while the pointer is over the hero or keyboard focus is inside it, and it does not auto-advance when reduced motion is enabled.
- Photo delivery uses the Unsplash CDN with `auto=format`, bounded display widths and quality settings.
- Scroll-linked work uses requestAnimationFrame and passive listeners; event handlers are cleaned up on unmount.
- There are no analytics, advertising, video-background, WebGL or third-party JavaScript bundles.

## Implemented browser security controls

- Strict Content Security Policy with same-origin scripts, no object/embed content, no framing, no dynamic script attributes and an explicit image host allow-list.
- Browser headers include MIME-sniffing protection, clickjacking protection, strict-origin referrer handling, restrictive browser permissions, cross-origin opener isolation and HSTS.
- External links opened in a new tab use `noopener` and `noreferrer`.
- Search input is rendered by React as text; it is not injected as HTML.
- Form submissions remain same-origin; no external form target is configured.
- No server credentials, secrets or service API keys are present in the frontend contract.

## SEO/indexing configuration

- Public topic pages are indexable. Search results and error pages are noindex.
- Canonical, page title, description, author, Open Graph, Twitter and JSON-LD data are generated from each route.
- Sitemap generation is based on the 100-route content registry; it is not used as the source for the legacy navigation audit.
- Google Search Console ownership verification and indexing inspection remain actions for the domain owner.

## Security and performance limits

No implementation can be honestly guaranteed free of all vulnerabilities or performance problems. This repository's client-side measures do not replace dependency scanning, a full accessibility review, browser testing, threat modelling or infrastructure-level security.

Before a real public service or commercial handover:
1. Run dependency, source and secrets scans against the release commit and resolve high/critical findings.
2. Run Playwright across supported viewports and test keyboard, focus, screen-reader and reduced-motion flows.
3. Measure Lighthouse and Core Web Vitals on production hosting; no current score is claimed.
4. Test the website over slower mobile connections and verify that image requests are bounded and responsive.
5. Complete WCAG 2.2 AA review and test with current iOS Safari, Android Chrome, Firefox, Edge and desktop Safari/Chrome.
6. Perform threat modelling and penetration testing with the responsible security team.
7. If any backend/API is added, separately design server-side input validation, authentication, authorization, audit logs, rate limits, secrets management, retention, monitoring, backups and incident response.

## External assets

The photo system loads images from `images.unsplash.com`. This is an external dependency and must remain on the CSP allow-list. The rights register describes the source pages and the separate model/property/trademark limitations. Commercial production should use approved, rights-cleared, optimized assets under an owned media/CDN arrangement.
