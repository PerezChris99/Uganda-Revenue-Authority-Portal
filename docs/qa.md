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

## Mobile-first navigation and viewport regression coverage

| Check | Expected coverage | Status |
|---|---|---|
| Persistent bottom dock | Visible at initial page load; fixed to viewport edges; full viewport width; remains pinned after scrolling. | Playwright assertions added; execution pending. |
| Responsive width matrix | 320, 360, 390, 430, 540, 768, 844 and 900 CSS px. | Playwright assertions added; execution pending. |
| Route-wide horizontal overflow | Home, services, VAT, customs/import, digital/EFRIS, about and search at 390 CSS px. | Playwright assertions added; execution pending. |
| No sideways panning | Document/body width does not exceed viewport and horizontal scroll does not move the page. | Playwright assertions added; execution pending. |
| CSS/metadata invariants | Final stylesheet import order, visible/fixed dock rules, safe-area inset and `viewport-fit=cover`. | Node regression test added to `npm run check`; execution pending. |
| Production build | Netlify production deployment for the mobile fix. | Netlify reported deployment ready on 30 December 2026. |

See [Mobile-first responsiveness implementation record](mobile-responsiveness.md) and P-017 in `docs/problems.md` for the root cause, code changes and exact acceptance criteria.

## Explicit release limitations

- Netlify build must pass for the new commit before production readiness is claimed.
- Playwright, current browser matrix and real-device checks remain pending.
- Search Console verification and actual Google indexing are not confirmed.
- Google ranking cannot be guaranteed.
- Tax/legal content requires URA owner review before adoption.
- No official URA API, account, identity, filing, payment or customs transaction is connected.
