# Uganda Revenue Authority — Digital Experience Concept

> **Independent concept redesign — demonstration only. This is not the official Uganda Revenue Authority website and is not operated, endorsed or approved by URA.**

A frontend-only prototype exploring a clearer, accessible and multilingual information architecture for taxpayer services, domestic taxes, customs, digital channels, learning resources and institutional information.

## Project boundary

This repository builds **the user interface only**. It does not include a backend, database, real authentication, live URA APIs, live taxpayer information, payment processing, submission of returns or customs declarations, or integrations with URA systems. All interactive data is local and synthetic.

Never enter a real TIN, NIN, password, one-time code, payment-card number, bank information or other confidential taxpayer data into this prototype.

## Current scope

- Responsive public-site shell, navigation, search, footer and breadcrumbs.
- Home page with service discovery, domestic tax topics, digital service pathways, sample notices and illustrative calendar items.
- Taxpayer service routes for TIN, registration, returns, payments, clearance, refunds, objections, agents, instalments, exemptions, charter and FAQs.
- Domestic tax routes for income tax, PAYE, corporate tax, VAT, rental tax, excise duty and an illustrative VAT calculator.
- Customs routes for imports, exports, customs agents, warehousing, AEO, RECTS, SCT, OSBP, exemptions, offences, auctions, border stations and forms.
- Digital services information for the URA portal, EFRIS, AskURA, USSD, TouchPoint and Tujenge Bus.
- Learning, Taxman blog, publications, downloads, media, tenders, careers, about, organisational structure, service centres, contact and whistleblowing information.
- Legal pages: privacy, terms, cookies/local storage, accessibility, copyright, disclaimer, data protection, whistleblowing policy, access to information and official-site verification.
- English, Luganda and Kiswahili shared-interface resources; accessibility controls; local consent preferences.

## Technology

React 18, JSX, Vite, React Router 6, Zustand, i18next/react-i18next, CSS Modules with custom CSS tokens, local JSON fixtures and a local frontend mock adapter. Node's built-in test runner covers deterministic helper logic; Playwright browser checks are included.

There is no Python application and no backend service in this project.

## Run locally

Requires Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Checks

```bash
npm run check
npm run build
npm run test:e2e
```

The UI dependencies and browser binaries must be installed before build and Playwright checks can run. No GitHub Actions workflow is included by design.

## Branch policy

- `perez`: active implementation branch.
- `main`: reserved for a reviewed final merge after the acceptance gates in `docs/qa.md` pass.
- Do not force-push or rewrite shared history.

## Legal, brand and content safeguards

- A visible concept-only notice appears on every route.
- No URA logo, Coat of Arms, National Flag or other protected official insignia is recreated. The current lockup is plain text with a neutral “INFO” marker.
- Authentic official assets may be included only when supplied with appropriate permission and used unaltered.
- Written URA permission is required before any public launch that implies official ownership, endorsement or operation.
- Rates, thresholds, deadlines and statutory references from the project brief are labelled as unverified. The mandate, vision, mission, values and displayed contact/address details have been reconciled against official URA pages checked on 30 December 2026.
- No fabricated statistics, leadership profiles, live notices, recruitment openings, tenders or calendars are presented as real.

## Documentation

- `docs/decisions.md` — architectural and product decisions.
- `docs/problems.md` — discovered issues, severity and resolution state.
- `docs/backlog.md` — explicitly deferred work and pre-launch dependencies.
- `docs/qa.md` — definition of done and current verification status.
- `docs/content-register.md` — supplied facts, confidence and verification requirements.
- `docs/work-plan.md` — staged block coverage and acceptance gates.

## Netlify

A dedicated Netlify project has been created: [ura-revenue-authority-portal](https://app.netlify.com/projects/ura-revenue-authority-portal). The repository includes `netlify.toml`, SPA route fallback, security headers and noindex controls. Connect this repository to the Netlify project and deploy branch `perez` for the first preview. See `docs/netlify-deployment.md`.

## Status

The complete first-pass route structure and frontend interactions are in place. Node tests pass locally (8/8). The Vite production build, Playwright browser checks, formal accessibility audit and Lighthouse measurements remain unverified in the current environment. The Netlify project exists but has no successful deploy yet. The prototype is not approved for public launch. See `docs/qa.md`.
