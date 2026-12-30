# Mobile-first responsiveness: incident and implementation record

**Issue:** P-017  
**Repository:** `PerezChris99/Uganda-Revenue-Authority-Portal`  
**Production site:** https://ura-revenue-authority-portal.netlify.app/  
**Resolution date:** 30 December 2026  
**Status:** Implemented and published; automated browser/device verification still pending.

## 1. Problem statement

The mobile experience did not consistently behave like a screen-sized application. The reported problems were:

- The bottom mobile navigation dock was not reliably visible immediately after opening a page and appeared to become visible only after scrolling.
- The top header was not retained at the top of the mobile viewport.
- Some page layouts extended wider than the phone screen. Users could pan horizontally to reveal the rest of the content and navigation, making the page look staggered or misaligned.
- Navigation and content did not consistently fit the available viewport width.

The target behavior is simple: on compact/touch viewports, the header stays at the top, the five-item dock stays at the bottom, and the document has no unintended horizontal scroll.

## 2. Technical findings

### 2.1 Header positioning was undone by a later breakpoint

The experience stylesheet defines the modern site header as sticky for desktop presentation. A later mobile breakpoint in `src/styles/discoverability-layout.css` sets `.site-header.civic-header` to `position: relative` and `top: auto`. Because this responsive rule is loaded after the earlier header styling, the sticky behavior is lost at mobile widths.

### 2.2 The dock's entrance animation introduced an initial hidden/translated state

The previous dock rule in `src/styles/motion-mobile.css` used the `civic-dock-in` animation. Its first keyframe starts at `opacity: 0` and `translateY(16px)`. Even though the dock is fixed, this intentionally delays its fully visible state. That is not suitable for a primary navigation element that must be present immediately and consistently.

### 2.3 Horizontal overflow was constrained at only one layer

The previous mobile styling used `overflow-x: clip` on `body`, but did not create one consistent width/overflow contract for the document root, React root and main content. Nor did it ensure that all relevant flex/grid containers could shrink below their children's intrinsic width. The correction therefore addresses the document and its main layout roots, rather than hiding overflow on one element only.

### 2.4 Mobile safe-area support was incomplete

The viewport metadata did not include `viewport-fit=cover`. The mobile dock and page bottom spacing needed an explicit safe-area allowance for devices with a home indicator or display cut-out.

## 3. Implemented correction

### 3.1 One final responsive stylesheet

Created `src/styles/responsive.css` and imported it last in `src/main.jsx`, after:

1. `tokens.css`
2. `global.css`
3. `experience.css`
4. `motion-mobile.css`
5. `discoverability-layout.css`

This import order is intentional. It gives the responsive guardrails the final word over older component and breakpoint declarations.

### 3.2 Mobile header

At viewports up to 900 px, and on touch-oriented devices:

- `.site-header.civic-header` is set to `position: sticky !important`.
- `top: 0` keeps it at the top edge.
- A deliberate stacking level and isolated stacking context keep it above page content.
- The header's inner row uses a non-wrapping flex layout with `min-width: 0`; brand copy can truncate/wrap instead of pushing the viewport wider.

### 3.3 Persistent mobile bottom dock

The dock is explicitly configured to:

- Use `position: fixed !important`.
- Occupy the entire bottom edge using `inset: auto 0 0 !important`.
- Display as a five-column grid with `minmax(0, 1fr)` tracks.
- Stay visible with `display: grid !important`, `opacity: 1 !important` and `visibility: visible !important`.
- Avoid its previous initial slide/opacity state using `transform: none !important` and `animation: none !important`.
- Keep each item and label inside its own grid track with `min-width: 0` and bounded widths.

The page reserves bottom space for the dock, so it does not permanently cover the final content.

### 3.4 Horizontal overflow and width constraints

The new stylesheet sets `width: 100%` and `max-width: 100%` for `html`, `body` and `#root`. It allows `#root` and `main` to shrink with `min-width: 0`, constrains main content to the viewport, and clips horizontal overflow at the document/main level. It also keeps media elements within their containers.

Where `overflow-x: clip` is unsupported, the stylesheet falls back to `overflow-x: hidden`. This is a defensive fallback, not a substitute for fixing component widths.

### 3.5 Safe-area and device fit

The viewport declaration in `index.html` now includes `viewport-fit=cover`. The mobile page bottom padding and dock height/padding use `env(safe-area-inset-bottom)` to account for supported devices' safe areas.

## 4. Files changed

| File | Responsibility |
|---|---|
| `src/styles/responsive.css` | Final responsive guardrails, pinned navigation, viewport containment and safe-area rules. |
| `src/main.jsx` | Loads the responsive stylesheet after all existing styles. |
| `index.html` | Enables safe-area viewport layout with `viewport-fit=cover`. |
| `src/data/responsive-layout.test.js` | Node-level regression checks for CSS/import/viewport invariants. |
| `e2e/site.spec.js` | Browser-level assertions for dock geometry, scroll persistence, breakpoints and route overflow. |
| `docs/problems.md` | Records P-017 in the project problem register. |
| `docs/qa.md` | Records expected checks and current verification boundaries. |

## 5. Regression and acceptance criteria

Run from the repository root after installing dependencies:

```bash
npm ci
npm run check
npm run test:e2e
```

The mobile implementation is accepted only when all of the following hold:

| Area | Required result |
|---|---|
| Initial dock visibility | The dock is visible immediately after navigation, without needing a scroll event. |
| Fixed dock geometry | Computed position is `fixed`; left edge is 0; width equals `window.innerWidth`; bottom edge equals `window.innerHeight`. |
| Scroll persistence | The dock remains at the same viewport coordinates after scrolling to the bottom of a long page. |
| Header | The mobile header remains sticky at `top: 0` while scrolling. |
| Horizontal width | `document.documentElement.scrollWidth` and `document.body.scrollWidth` do not exceed `window.innerWidth`. |
| Sideways scroll | Attempting to scroll horizontally does not change `window.scrollX` from 0. |
| Mobile breakpoints | Checks pass at 320, 360, 390, 430, 540, 768, 844 and 900 CSS pixels. |
| Internal routes | Checks cover home, services, VAT, customs/import, digital/EFRIS, about and search. |
| Desktop | The mobile dock is hidden at desktop widths and the desktop navigation remains visible. |
| Safe area | Dock/page bottom spacing includes `env(safe-area-inset-bottom)`. |

## 6. Verification record

- PR #13: https://github.com/PerezChris99/Uganda-Revenue-Authority-Portal/pull/13
- Merged commit: `d2a0803511fb438a9c930252b47699915e6c721f`
- Netlify deploy preview: https://deploy-preview-13--ura-revenue-authority-portal.netlify.app/
- Production site: https://ura-revenue-authority-portal.netlify.app/
- Netlify production deployment ID: `6b34d19c654c5abaa7c54da8`
- Netlify reported the production deployment as `ready` on 30 December 2026.
- `main` and `perez` were synchronized to the merged commit.

**Verification limitation:** the Netlify build/deployment completed, but the Playwright suite and `npm run check` were not executed in the available environment. No real iOS or Android device test was performed. The new tests are regression coverage ready to run, not evidence of a passing browser matrix. Update this section after those commands and device checks have actually been completed.

## 7. Scope boundary

This change addresses layout and navigation responsiveness only. It does not add a backend, live URA services, taxpayer accounts, filing, payments or official integrations. The website remains an independent concept and is not affiliated with or endorsed by URA.
