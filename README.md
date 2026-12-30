# Uganda Revenue Information Concept

**Independent project by [Kweezi Perez Christopher](https://kweeziperez.com/).** This is a public-service information and experience-design concept. It is **not** the official Uganda Revenue Authority (URA) website and is not operated, sponsored, endorsed or approved by URA.

- **Live concept:** https://ura-revenue-authority-portal.netlify.app/
- **Source repository:** https://github.com/PerezChris99/Uganda-Revenue-Authority-Portal
- **Creator portfolio:** https://kweeziperez.com/projects/

## Project overview

A responsive service-discovery interface exploring how people and businesses in Uganda could find tax, taxpayer-service, customs, digital-channel, education, legal-policy and institutional information through clearer task-based journeys.

The content registry currently contains **100 information routes**. Page families are based on publicly visible URA navigation and service topics reviewed for this concept. This is an independently authored information architecture, not a copy of every URA news article, archived notice, downloadable file or transaction screen. The original URA website remains the authoritative source.

## Experience flow

```mermaid
flowchart TD
  A[Visitor arrives] --> B[Choose a task or audience]
  B --> C[Read plain-language guidance]
  C --> D[Review checklist and illustrative steps]
  D --> E[Open the linked official URA source]
  E --> F[Complete any real action on an official government system]
  F --> G[Retain the official receipt or acknowledgement]
  style A fill:#e8f0f5,stroke:#42647c,color:#132b3c
  style F fill:#e8f0f5,stroke:#42647c,color:#132b3c
```

## What the concept demonstrates

- A task-oriented home page for TIN registration, tax returns, payments and import/export.
- Four-image, route-specific visual collections: one main image with three different supporting images for the relevant service family.
- A simplified navigation structure covering domestic taxes, import/export, digital services, tax education, legal and policy, opportunities, research and publications, and institutional information.
- Search, audience-based task discovery, topic cross-links, TIN route guidance and illustrative service checklists.
- Direct links to authoritative government systems and source publications where available.
- Responsive layouts, keyboard-aware navigation and reduced-motion support.
- Route-level metadata, canonical URLs, structured data, robots rules and XML sitemap generation.

## Architecture and boundaries

```mermaid
flowchart LR
  V[Visitor browser] --> UI[React and Vite static frontend]
  UI --> C[Local content registry and illustrative UI state]
  UI --> O[Outbound link to official URA or MDA system]
  O --> S[Authoritative government service]
  UI -. no connection .-> DB[(No taxpayer database)]
  UI -. no connection .-> API[No URA API or transaction backend]
  UI -. no connection .-> PAY[No payment processor]
```

The repository contains a static frontend only. There is no backend, account authentication, taxpayer database, live application status, identity verification, filing submission, payment processing, customs declaration or live URA/MDA API. Local examples and interactions are illustrative and do not create an official record.

**Never enter a real TIN, NIN, password, one-time code, identity document, bank detail, payment-card detail or confidential taxpayer information into this concept.** Use verified official URA channels for real tasks.

## Legal and safety position

The interface deliberately uses independent concept branding and does not reproduce the URA logo, national coat of arms or an official government identity. It states its independent status and routes users to official channels for real transactions. No claim of URA approval, integration, procurement, adoption or endorsement is made.

Tax, customs and legal content must be checked against the latest legislation and official publications. This concept is not tax advice, legal advice, an official notice or a substitute for professional advice. Photo copyright licensing and any separate model, property, trademark or endorsement rights must be considered before commercial promotion or handover.

The detailed controls, exclusions and pre-launch approval gates are recorded in [Legal and Safety Guardrails](docs/legal-and-safety-guardrails.md).

## Visual assets

The photo collections use Unsplash images under the Unsplash License, with source links and creator credits recorded in [the asset register](docs/asset-register.md). Photos are generic illustrative imagery and do not depict official URA premises, staff, systems or customers. The Unsplash copyright licence does not itself grant rights to trademarks, artwork or recognizable people shown in an image; check those separately before a commercial deployment.

## Search visibility and creator attribution

Page metadata and JSON-LD identify **Kweezi Perez Christopher** as the independent project creator and reference the public source repository. This improves clarity for search crawlers but cannot guarantee indexing, a knowledge panel or any particular Google ranking. Search engines control crawling, indexing and ranking. The project owner should verify the deployed domain in Google Search Console and keep a direct project entry and backlink on the creator portfolio.

## Documentation

- [Legal and Safety Guardrails](docs/legal-and-safety-guardrails.md) — IP, privacy, safety, data and approval boundaries.
- [Legacy Navigation Coverage](docs/legacy-navigation-coverage.md) — observed public navigation families and concept route mapping.
- [Service Delivery Proposal](docs/ura-service-delivery-proposal.md) — the proposed experience layer and integration concept.
- [Audit Findings](docs/audit-findings.md) — implementation assessment and open release gates.
- [Asset Register](docs/asset-register.md) — photo sources, credits and rights notes.
- [Content Register](docs/content-register.md) — authoritative source references and verification status.
- [Performance and Security](docs/performance-security.md) — client-side protections and production security gates.
- [SEO Strategy](docs/seo-strategy.md) — creator identity, indexing and discoverability.
- [QA and Acceptance](docs/qa.md) — test coverage and what remains unverified.

---

© Kweezi Perez Christopher. Independent demonstration project. URA and other referenced government names remain the property of their respective owners.
