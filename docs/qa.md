# QA and Acceptance Record

## Implemented in the current change set

- A 100-route content registry includes all existing taxpayer-service, tax, customs, digital, education, institutional and project-legal topics plus Legal & Policy, Opportunities and Research & Publications families.
- Homepage service cards for TIN, returns, payments and import/export render one main photograph and two supporting photographs.
- Every registered information route resolves to a four-image set with a unique main image and three distinct supporting images.
- The Import & Export collection has dedicated port, freight, cargo-handling and warehouse photos.
- Carousel pause/play, previous/next arrows, slide dots and image-count display have been removed from the hero.
- Carousel image preparation remains limited to the active and next image and continues to respect hover, focus and reduced-motion preferences.
- The piggy-bank back-to-top control now includes an upward arrow.
- Footer legal links include Privacy, Cookies, Terms, Accessibility and Disclaimer.
- README replaced developer setup, quality-check and branch-policy sections with project overview, flow diagrams, scope boundaries and relevant documentation.
- Legal/safety guardrails and legacy navigation coverage documentation added.
- Full creator name and person structured data identify Kweezi Perez Christopher.
- Responsive image sources and CSP allow-list updated for Unsplash photography.

## Automated checks

| Check | Status |
|---|---|
| Every route resolves to an image set | Automated Node tests added; execution pending the PR build |
| Four distinct images per route family | Automated Node tests added; execution pending the PR build |
| Navigation destination coverage | Existing and new destination checks added; execution pending the PR build |
| Sitemap generation | Runs from content registry during production build; deployment verification pending |
| Static route metadata | Generated for home, system routes and content pages; deployment verification pending |
| Playwright browser suite | Authored; not executed in this change set |
| Lighthouse / Core Web Vitals | Not measured |
| WCAG 2.2 AA | Not certified |
| Image permissions | Unsplash copyright licence recorded; model/property/trademark rights remain to be reviewed where relevant |
| Official URA logo / endorsement | Not used or claimed |

## Explicit release limitations

- Netlify build must pass for the new commit before production readiness is claimed.
- Playwright, current browser matrix and real-device checks remain pending.
- Search Console verification and actual Google indexing are not confirmed.
- Google ranking cannot be guaranteed.
- Tax/legal content requires URA owner review before adoption.
- No official URA API, account, identity, filing, payment or customs transaction is connected.
