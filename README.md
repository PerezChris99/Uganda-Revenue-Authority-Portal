# Uganda Revenue Authority — Digital Experience Concept

> **Independent concept redesign — demonstration only. This is not the official Uganda Revenue Authority website and is not operated, endorsed or approved by URA.**

A frontend-only concept exploring a high-clarity public revenue information experience: taxpayer services, domestic taxes, customs, digital channels, learning resources and institutional information.

## Project boundary

This repository builds **the user interface only**. It does not include a backend, database, real authentication, live URA APIs, live taxpayer information, payment processing, submission of returns or customs declarations, or integrations with URA systems. All interactive data is local and synthetic.

Never enter a real TIN, NIN, password, one-time code, payment-card number, bank information or other confidential taxpayer data into this prototype.

## Experience direction

- Photo-led, accessible home slideshow using real, credited imagery.
- Editorial typography, strong content hierarchy, responsive grids and restrained motion.
- Clear Home navigation and topic-specific imagery.
- A concept favicon and a separate, clearly identified independent brand lockup.
- Official logo and insignia are not included without URA approval.

## Scope

The site includes taxpayer service routes, domestic tax information, customs and trade, digital service information, education, media, procurement, careers, institutional information, contact and legal safeguards.

## Technology

React 18, JSX, Vite, React Router 6, Zustand, i18next/react-i18next, CSS Modules with custom CSS, local JSON fixtures and a local frontend mock adapter. No backend services or GitHub Actions workflow are included.

## Run locally

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev
```

## Checks

```bash
npm run check
npm run build
npm run test:e2e
```

## Branch policy

- `main`: reviewed baseline.
- `perez-futuristic`: current photo-led visual refresh.
- Do not force-push or rewrite merged history.

## Legal and asset safeguards

- A visible concept-only notice remains on every route.
- The official URA logo, Coat of Arms and National Flag are excluded until the authentic asset and written permission are provided.
- Image sources, credits and required reuse approvals are listed in `docs/asset-register.md`.
- Tax rates, thresholds, deadlines and statutory references require authoritative review.
- No fabricated statistics, leadership profiles, live notices, vacancies, tenders or calendars are presented as real.

## Documentation

- `docs/decisions.md` — architectural and product decisions.
- `docs/problems.md` — discovered issues and status.
- `docs/backlog.md` — pre-launch dependencies.
- `docs/qa.md` — definition of done and verification record.
- `docs/content-register.md` — source and fact verification.
- `docs/asset-register.md` — image sources, attribution and permissions.
- `docs/netlify-deployment.md` — hosting setup.

## Netlify

A dedicated project has been provisioned: [ura-revenue-authority-portal](https://app.netlify.com/projects/ura-revenue-authority-portal). The repository is configured for Vite builds, SPA routes, security headers and a noindex concept deployment. Connect the repository and deploy the reviewed branch before treating the reserved URL as live.
