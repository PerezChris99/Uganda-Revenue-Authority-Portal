# Quality and acceptance record

## Definition of done

- All route families are represented and navigable.
- Every route carries an obvious concept-only notice and does not imply official URA operation.
- No real taxpayer identity, login, payment, filing, customs declaration or API integration exists.
- No protected official symbols are used without appropriate permission.
- Tax facts and legal references have authoritative sources and review metadata before publication.
- Shared interface is keyboard-accessible, semantically structured, responsive and supports reduced motion.
- English, Luganda and Kiswahili content is complete and reviewed.
- Automated tests, browser checks and manual acceptance checks pass.
- Lighthouse target of 95+ is independently measured.
- Image source attribution and reuse permission are cleared before public production.
- The final reviewed changes are merged to `main` only after acceptance gates pass.

## Visual refresh implemented

- Photo-led five-slide homepage hero with automatic rotation, pause, next, previous and direct slide controls.
- Real photography selected for Tujenge/mobile outreach, tax education, customs/border processing, digital services and institutional context.
- A Node test checks HTTPS image sources, source credits, alternative text and topic-to-image mapping.
- Photo-feature blocks added to topic pages.
- New editorial visual system: dark civic header, clean type hierarchy, yellow/blue brand accents, restrained transitions and responsive image-led service cards.
- Explicit Home link in the main navigation and footer.
- New non-official concept favicon. Official URA logo remains withheld pending approved artwork and written permission.

## Verification status

| Check | Status | Evidence / limitation |
|---|---|---|
| Branch / source changes | In review | Visual refresh committed to `perez-futuristic`; draft PR #2 targets current `main`. |
| Node unit tests | Pending re-run | Run `npm run check` and `npm test`; a dedicated visual-asset metadata test has been added. |
| JSX syntax and relative imports | Pending re-run | Repeat parser/import scan after the visual refresh. |
| CSS syntax | Pending re-run | Parse new `experience.css` and existing styles. |
| Vite production build | Netlify deploy ready | Netlify Deploy Preview #2 reports `ready` for commit `3eccaac1c209f7c1b1a38f932ea74de30a40e778`, using Vite. This confirms Netlify completed the build and publish step; it does not replace browser or source-level tests. |
| Playwright desktop/mobile | Not run | Eight browser scenarios are authored; execution remains outstanding. Netlify deployment readiness does not execute the Playwright suite. |
| WCAG 2.2 AA | Not certified | Manual keyboard, screen-reader, contrast, zoom and focus review remains required. |
| Lighthouse 95+ | Not measured | Measure after successful Netlify deploy; external image host latency may affect performance. |
| Photo reuse rights | Pending | Asset register records each source; rights/permissions must be cleared before production. |
| Official URA logo | Not included | Requires approved authentic artwork and written permission. The favicon is a concept mark, not the URA logo. |

## Release decision

**Not production-approved.** This remains an independent UI concept, not a live or officially endorsed URA service. Do not remove the noindex safeguard or represent the site as official until legal, content, image-rights, brand and QA gates are complete.
