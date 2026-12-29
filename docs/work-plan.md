# 13-block implementation plan and coverage

| Block | Scope | Current coverage | Gate |
|---|---|---|---|
| 1 | Master plan, stack, workflow and definition of done | React/Vite UI-only architecture and docs established | No backend or CI files added |
| 2 | Brand, design tokens, layout and motion | Responsive navy/blue/yellow system, serif/sans pairing, CSS artwork, reduced-motion support | Protected brand assets omitted pending permission |
| 3 | Global shell | Concept notice, header, nav, search, footer, consent, accessibility controls, skip link, 404/500/sitemap | Shared shell used by all routes |
| 4 | Home page | Hero, service tiles, tax topics, digital links, sample notices, illustrative calendar, purpose statement | No fabricated live statistics or imagery |
| 5 | Taxpayer services | TIN, individual/non-individual, registration, filing, payment, clearance, refunds, objections, agents, instalments, exemptions, charter, FAQs | Real service submissions excluded |
| 6 | Domestic taxes | Income, PAYE, corporate, VAT, rental, excise and illustrative VAT calculator | All figures explicitly flagged for verification |
| 7 | Customs | Import/export, agents, warehousing, AEO, RECTS, SCT, OSBP, exemptions, offences, auctions, border stations and forms | No live declarations or duties estimator |
| 8 | Digital services | Portal preview, EFRIS, AskURA, USSD, TouchPoint and Tujenge Bus | No live authentication or integrations |
| 9 | Tax education / publications | Learning, publication and download catalogue structures | No invented downloadable documents |
| 10 | Media / tenders / careers | Media, notices, tenders and careers placeholders | Explicitly labelled illustrative; no live notices |
| 11 | About / contact / service centres | Mandate, vision, mission, values, department functions, address/contact and whistleblowing | No invented leadership profiles or office directory |
| 12 | Legal and safeguards | Privacy, terms, cookies, accessibility, copyright, disclaimer, data protection, whistleblowing, access-to-information, official-site verification | Legal owner review required |
| 13 | Final QA and release | Test assets, QA register and release gates documented | Full QA not completed; no merge/tag |

## Workflow for remaining execution and acceptance

1. Inspect each block and classify findings as P0, P1 or P2.
2. Fix every P0 and P1 before advancing; document each finding in `docs/problems.md`.
3. Run available tests and code checks after each meaningful change.
4. Record any external dependency or legal approval as a release blocker in `docs/backlog.md`.
5. Keep changes on `perez` with conventional, reversible commits.
6. Do not merge to `main` or tag a release while required verification is missing.
