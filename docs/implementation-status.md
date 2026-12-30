# Implementation status

## Current release

The current branch contains the photo-led civic concept, responsive mobile navigation, motion system, route-level imagery, search metadata, sitemap generation and portfolio attribution. The scope remains a frontend-only concept; it does not authenticate taxpayers, submit returns, process payments or connect to URA systems.

## Search and content updates

- Route metadata is generated from the registered content data: page title, description, keywords, canonical URL, Open Graph, Twitter and JSON-LD.
- The independent author is identified as Perez and linked to https://kweeziperez.com/.
- Robots.txt allows public content crawling and excludes search-result and error routes.
- The sitemap is generated at build time for 85 public URLs (home, 83 topic pages and the site index); static HTML is written for 87 routes including search and error pages.
- The README describes the live project and the two-branch workflow.
- All 83 registered pages receive an image selected by subject area; customs, border scanning and EFRIS now have distinct imagery.
- Homepage parallax and the piggy-bank back-to-top control are added with reduced-motion support.

## Branch and deployment workflow

- Active development: `perez`.
- Production baseline: `main`.
- Changes are staged on `perez`, reviewed via a pull request and merged to `main`.
- `perez-futuristic` is an old branch whose visual work was merged into `main` in PR #2; it has no unique content required by the current release.

## Outstanding release gates

- Run unit checks and Vite production build for this change set.
- Run Playwright in a browser-enabled environment and verify mobile/tablet/desktop layouts.
- Measure Lighthouse and Core Web Vitals after deployment.
- Complete WCAG 2.2 AA review and real-device checks.
- Obtain commercial rights for every third-party photograph and social graphic, or replace them with licensed assets.
- Keep the concept-only status and independent branding unless URA formally authorises a different status.
- Confirm all tax rates, thresholds, deadlines and statutory references before factual publication.


## Service experience and layout

- Role-based task finder supports individuals, businesses, employers, importers/exporters and tax agents.
- TIN route selector separates instant individual, alternative individual, non-individual, group-TIN and update journeys.
- Every one of the 83 routes receives a journey diagram; homepage, service family, customs/digital and institutional areas include higher-level service-system diagrams.
- Official-system cards link to URA's existing systems rather than pretending this concept performs transactions.
- A proposed architecture diagram illustrates the approved-gateway pattern; no URA API or taxpayer database is connected.
- Desktop navigation uses a full-width rail with wide multi-column dropdown panels; search is in the utility row.
- The page canvas now uses up to 1,880px with responsive gutters, wider card grids and mobile collapse rules.

