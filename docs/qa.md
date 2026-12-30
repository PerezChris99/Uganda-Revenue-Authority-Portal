# Quality and acceptance record

## Completed in the current implementation

- All 83 registered information routes render a topic photograph with descriptive alt text and a source attribution.
- Customs import/export and logistics routes use freight imagery; border-control routes use scanner imagery; EFRIS and VAT pages use receipt imagery; digital, outreach and institutional routes retain their own subject photography.
- Related-topic tiles and search results include context-matched image thumbnails.
- Route metadata is updated on navigation and pre-rendered into route-specific static HTML for crawlers and social previews.
- The site is configured for indexing, provides an XML sitemap generated from the page registry and exposes its location in robots.txt.
- The homepage uses a scroll-linked parallax effect that respects reduced-motion preferences.
- The footer credits Perez and links to kweeziperez.com.
- The wide editorial canvas uses more available screen width while keeping breakpoints for small screens.
- The concept-only notice remains visible and all taxpayer, payment and customs actions remain synthetic.

## Automated checks

| Check | Status | Evidence |
|---|---|---|
| Visual asset metadata | Implemented | Node tests check secure URLs, credit labels, alt text and topic mapping. |
| Route-to-image coverage | Implemented | Node test iterates every page in the 83-route content registry. |
| SEO metadata | Implemented | Playwright assertions added for page title, robots, canonical, Open Graph and JSON-LD. |
| Sitemap generation | Implemented | Build script generates 85 public sitemap URLs from the content registry. |
| Modern dropdown navigation | Implemented | E2E coverage verifies full-width navigation, single-open dropdown, keyboard Escape and 1,600px canvas use. |
| Unit checks | Pending PR preview build | Netlify runs `npm run check` before production build. |
| Production Vite build | Pending PR preview build | Must pass after this change set. |
| Playwright browser suite | Authored, execution pending | Execute via `npm run test:e2e` in a browser-enabled runner. |
| WCAG 2.2 AA | Not certified | Keyboard, screen-reader, contrast, focus and zoom review still required. |
| Lighthouse / Core Web Vitals | Not measured | Measure on the deployed production URL; no score is claimed. |
| Image rights | Pending | Public availability does not confer commercial reuse rights; each source needs clearance or replacement. |
| Official URA logo | Not included | Requires approved authentic artwork and written permission. |

## Search and legal release gates

The pages are now indexable by design. Keep the independent-concept disclosure in titles, metadata and visible page notices. Do not represent the site as URA-operated, and do not imply official endorsement.

Tax rates, thresholds, deadlines and statutory references supplied in the original brief remain subject to authoritative review. The image set also requires rights clearance before any commercial handover.


## Experience-layer additions in this release

- Role-based task finder and TIN application route selector (individual NIN, alternative individual route, entity, group TIN and update).
- 83 information routes, each with a source-attributed image selection and a service-pathway diagram.
- Official system directory and proposed target architecture that keeps existing URA/MDA systems authoritative.
- Modern full-width desktop dropdown navigation, one-open-at-a-time behaviour, outside-click close, Escape close and a persistent search affordance.
- Expanded fluid page canvas up to 1,880px; route pages, home sections, grids and directories use additional desktop width.
- Static route-specific metadata generation after the Vite build, so crawler requests can receive meaningful route metadata without depending on client-side React execution.

