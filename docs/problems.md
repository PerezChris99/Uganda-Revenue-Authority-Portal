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
| P-017 | P1 | On narrow screens the mobile navigation could be obscured or appear inconsistent, and some pages could extend beyond the viewport, exposing horizontal panning. The prior checks only verified that the dock existed on the homepage; they did not verify its fixed geometry after scrolling or across internal routes. | Resolved in code: introduced a final responsive stylesheet loaded after legacy layout rules, pinned the mobile dock to the viewport from first paint, retained the top header in a sticky position, added safe-area spacing and root-level horizontal overflow containment, and expanded Playwright coverage across screen widths and representative routes. |

**Correction**

- `src/styles/responsive.css` is the final stylesheet in the application import order. It establishes the viewport width constraints and mobile navigation behavior after the older component and breakpoint rules have been applied.
- The mobile dock is explicitly fixed to the left, right and bottom viewport edges, has no entry animation or hidden initial state, and accounts for the device safe-area inset.
- The mobile header remains sticky rather than reverting to normal document flow.
- The document root and main content clip horizontal overflow, with a fallback for browsers that do not support `overflow-x: clip`.
- The viewport declaration opts into safe-area layout using `viewport-fit=cover`.

**Regression coverage**

- `e2e/site.spec.js` checks the dock's fixed positioning, full viewport width and bottom alignment at 320–900px, both before and after scrolling.
- The same suite checks the homepage, service, tax, customs, digital-services, about and search routes at a 390px viewport for document/body overflow and sideways scrolling.
- `src/data/responsive-layout.test.js` guards stylesheet import order, safe-area support and the persistent dock rules in `npm run check`.

This is a responsive layout correction only. The site remains an independent, non-official URA concept and does not become an official URA service.
