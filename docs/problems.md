# Problems register

This register records issues identified during the first implementation and the current known limitations. “Resolved” means a code or content safeguard has been added; it does not imply independent external acceptance.

| ID | Severity | Finding | Resolution / status |
|---|---|---|---|
| P-001 | P0 | The project scope could be mistaken for a live tax portal. | Resolved in prototype: global concept disclaimer on every route, legal disclaimer page, external official-channel prompts, no live integrations. |
| P-002 | P0 | Real taxpayer credentials or payment details must not be collected. | Resolved in prototype: no login fields or transaction forms; mock dashboard is static; privacy and legal pages explain the boundary. |
| P-003 | P1 | Unapproved URA logo, Coat of Arms or flag assets were not supplied. | Resolved in code: neutral INFO marker and abstract CSS artwork; no official insignia or purported URA photos. |
| P-004 | P1 | Tax values and statutory references came from the supplied brief and were not independently verified. | Mitigated: rate notes and relevant pages carry explicit verification warnings; content register tracks required review. |
| P-005 | P1 | Brief-supplied contact details and address format needed verification. | Resolved for displayed details: official URA contact page checked 30 Dec 2026; corrected address to Plot M193/M194 and expanded the non-toll-free contact. Recheck before public launch. |
| P-006 | P1 | Complete Luganda and Kiswahili page translation is not yet verified. | Open: shared interface strings are translated; legal and page-specific content remains English and requires competent review. |
| P-007 | P1 | Formal WCAG 2.2 AA audit has not been completed. | Open: semantic landmarks, skip link, keyboard focus, responsive zoom, contrast tokens and accessibility controls are implemented; automated and assistive-technology verification remains outstanding. |
| P-008 | P1 | Official homepage photography was not supplied. | Resolved for prototype: CSS illustration used; no generated or stock imagery presented as official URA photography. |
| P-009 | P1 | No independent responsive-browser or performance measurements can be run in the current environment. | Open: Playwright tests and performance acceptance steps documented; dependencies/browser binaries must be installed and tests run in a network-enabled environment. |
| P-010 | P2 | Font files are not bundled; the UI uses system font fallbacks. | Open / accepted: avoid an external font request and preserve fast rendering; licensed local fonts can be added later. |
| P-011 | P2 | “Public notices”, tenders, careers and dates must not look like live announcements. | Resolved in copy: explicit illustrative/sample labels; no fake live vacancies or tender details. |
| P-012 | P1 | Consent dialog and keyboard interaction require manual focus/assistive technology validation. | Open: consent controls and labels present; focus trapping and full screen-reader test should be checked before release. |

## Visual refresh findings

| ID | Severity | Finding | Status |
|---|---|---|---|
| P-013 | P1 | Hero and topic photography depends on third-party hosts and published image rights. | Mitigated: source credits and exact origins are documented in docs/asset-register.md; commercial reuse permission and resilient local/CDN hosting remain pre-launch gates. |
| P-014 | P1 | The user requested the official URA logo, but no approved original asset or written permission is provided. | Open: do not recreate or substitute the protected logo. A distinct concept identity and concept favicon are used until URA supplies/approves authentic artwork. |
| P-015 | P2 | Remote image sources may change URLs or restrict hotlinking. | Open: verify each image in the Netlify preview, then move approved/licensed images to local assets or a permitted media CDN. |

| P-016 | P1 | The homepage's service-landscape, published-compliance-priority and feature sections became deformed after their single-image layouts were changed to multi-photo galleries. Copy was squeezed or hidden and supporting photos overlapped. | Resolved in code: added explicit grid layouts for pillar galleries, four-track compliance rows and feature mosaics; reset legacy absolute positioning for supporting images; added tablet/mobile arrangements and regression tests. |

### P-016 — Homepage editorial gallery layout regression

**Root cause**

The gallery JSX introduced additional image elements and wrappers, but the original component styles still described the earlier single-image markup:

- .civic-pillar retained its old narrow icon column and had no layout rules for the new .civic-pillar-gallery wrapper. The three-image strip therefore had no controlled sizing and competed with the title and description.
- .civic-insight-row retained a three-column grid designed for a number, text block and arrow. The new gallery added a fourth direct child, so the gallery, text and arrow were auto-placed into the wrong tracks.
- .civic-outreach-image img and .civic-institution-image img still applied position: absolute; inset: 0 to every image. That was valid when each container held one photograph, but it stacked the new main and supporting photographs on top of one another.
- The responsive styles inherited the same old assumptions, so the issue persisted at narrow widths.

**Correction**

src/styles/discoverability-layout.css now defines the final homepage gallery layouts. The service-landscape rows have a dedicated three-photo mosaic track; priority rows reserve separate number, gallery, copy and arrow tracks; and outreach/public-mandate features use one main photograph with two supporting photographs. Legacy absolute positioning is reset for those multi-image galleries. Tablet and mobile breakpoints stack content deliberately and preserve readable copy.

**Regression coverage**

- src/data/homepage-layout.test.js guards the presence of the required desktop and mobile gallery layout rules as part of npm run check.
- e2e/site.spec.js checks that the service landscape, all four published priorities, outreach and public-mandate copy remain visible and that the three photographs in each gallery have non-zero dimensions without overlapping at desktop and mobile viewport sizes.

The prototype's photographs remain illustrative, not official URA photography. This visual fix does not change the prototype's non-transactional or non-official status.


## P-017 — Mobile navigation visibility and viewport overflow

| ID | Severity | Finding | Status |
|---|---|---|---|
| P-017 | P1 | On mobile, the bottom navigation could appear delayed or inconsistent, the top header did not remain pinned, and some layouts extended beyond the physical viewport so the user could pan horizontally to reveal off-screen content. The old responsive checks confirmed only that the dock was present on the home page; they did not prove its initial visibility, viewport geometry, scroll persistence or route-wide overflow behavior. | Resolved in code and published to production on 30 December 2026. A dedicated mobile-first override stylesheet now owns the final cascade, and regression coverage has been added. Browser execution and physical-device verification remain pending. |

### User-visible symptoms

- The bottom navigation dock was not reliably visible as soon as the page opened; its entrance animation began with reduced opacity and a downward translation.
- The top header scrolled away on narrow screens instead of remaining available.
- The page could be wider than the device viewport, producing horizontal panning and making the navigation/content appear staggered or off-centre.
- Existing responsive checks covered a limited home-page scenario and did not assert fixed dock geometry after scrolling or inspect representative internal routes.

### Root cause

The issue was caused by conflicting responsive rules and incomplete viewport constraints rather than one isolated navigation component:

1. **CSS cascade conflict on the header.** The earlier mobile breakpoint in `src/styles/discoverability-layout.css` explicitly changed `.site-header.civic-header` back to `position: relative`. That overrode the sticky header behavior defined in the experience styles. On mobile, the header therefore moved with the document.
2. **Dock had an animated initial state.** `src/styles/motion-mobile.css` already defined the dock as fixed, but its `civic-dock-in` animation started at zero opacity and translated below its final position. That made the dock's initial visibility dependent on the animation completing and did not meet the requirement that it be present immediately.
3. **Horizontal overflow handling was incomplete.** The earlier rule clipped horizontal overflow on `body` only. It did not establish width constraints and overflow handling consistently across `html`, `body`, the React root and `main`. Flex/grid descendants could also retain intrinsic minimum widths unless explicitly allowed to shrink.
4. **Safe-area behavior was not fully declared.** The viewport metadata did not opt into `viewport-fit=cover`, so devices with display cut-outs or a home indicator did not have a complete safe-area layout contract.

### How it was fixed

A dedicated `src/styles/responsive.css` was added and imported **after** the other application stylesheets in `src/main.jsx`. This makes it the final authority for responsive behavior and prevents legacy breakpoints from silently undoing the mobile layout.

- **Persistent bottom dock:** the dock is explicitly fixed with `inset: auto 0 0`, uses five equal `minmax(0, 1fr)` columns, and is forced visible with `opacity: 1`, `visibility: visible` and `display: grid`. Its entrance animation and transform are disabled so it does not start hidden or stagger into view.
- **Sticky top header:** the mobile header is explicitly restored to `position: sticky; top: 0` after older CSS has loaded, with an appropriate stacking context.
- **Viewport width constraints:** `html`, `body`, `#root` and `main` are constrained to the available width. Main content and media elements cannot expand beyond their containing viewport, and flex/grid layout roots are allowed to shrink with `min-width: 0`.
- **Horizontal panning prevention:** horizontal overflow is clipped at the document and main-content levels, with an `overflow-x: hidden` fallback for browsers that do not support `overflow-x: clip`. Horizontal overscroll is disabled.
- **Safe areas and content clearance:** `index.html` now declares `viewport-fit=cover`. The page reserves space for the fixed dock, and the dock's height/padding account for `env(safe-area-inset-bottom)` so it does not cover the phone's home-indicator area or page content.
- **Narrow-screen fit:** header branding and language controls are allowed to shrink without forcing the viewport wider; dock labels use responsive sizing and cannot widen their grid cells.

### Files changed

| File | Change |
|---|---|
| `src/styles/responsive.css` | New final responsive rules for viewport containment, sticky header, persistent dock, safe areas and narrow-screen sizing. |
| `src/main.jsx` | Imports the responsive stylesheet last, after legacy layout CSS. |
| `index.html` | Adds `viewport-fit=cover` to the viewport declaration. |
| `src/data/responsive-layout.test.js` | Adds Node regression assertions for stylesheet order, fixed/visible dock rules, safe-area support and viewport metadata. |
| `e2e/site.spec.js` | Expands mobile checks across viewport widths and internal routes; verifies dock position/width/bottom alignment before and after scroll and checks document/body overflow. |
| `docs/qa.md` | Records the responsive acceptance checks and their execution status. |

### Regression coverage and verification status

The following checks are now encoded in the repository:

- The existing mobile-breakpoint Playwright test checks widths **320, 360, 390, 430, 540, 768, 844 and 900 px**. It asserts that the dock is visible, fixed, flush with the viewport bottom and equal to the viewport width, including after scrolling to the bottom of the page.
- A route-wide Playwright test checks **home, services, VAT, customs/import, digital/EFRIS, about and search** at a 390 px viewport. It asserts that document/body widths do not exceed the viewport and that horizontal scrolling does not move the page.
- The desktop navigation test continues to check that the mobile dock is hidden at desktop widths.
- The Node regression test is included in `npm run check`; the browser suite is invoked with `npm run test:e2e`.

**What was actually verified:** the Netlify deploy preview for PR #13 completed successfully, and the production deployment for commit `d2a0803511fb438a9c930252b47699915e6c721f` reached Netlify state `ready` on 30 December 2026. PR #13 was merged, and `main` and `perez` were synchronized.

**What remains unverified:** the Playwright browser suite and `npm run check` were not executed in the available environment, and no physical iOS/Android device matrix was run. The tests are present but must not be described as passed until they are executed.

See [Mobile-first responsiveness incident and implementation record](mobile-responsiveness.md) for the detailed implementation and acceptance specification.

This is a responsive layout correction only. The site remains an independent, non-official URA concept and does not become an official URA service.
