# Deep audit findings and release gates

## Executive assessment

The visual concept is strong enough to demonstrate direction, but an organisation buying or adopting it would evaluate service correctness, operational fit, security, accessibility, integration, governance, procurement risk and measurable value—not just the interface.

**Purchase or adoption cannot be guaranteed.** URA has to confirm the problem, own the requirements, approve the architecture and content, and run its procurement process. A redesign-only pitch is weaker than a measured improvement layer around its existing systems.

## Findings from the code and product audit

### 1. Coverage and navigation

**Implemented**
- 83 registered information routes across taxpayer services, taxes, customs, digital services, learning, media, procurement, careers, institutional and legal information.
- Role-based task finder for individuals, businesses, employers, traders and tax agents.
- Dedicated group TIN, tax-agent registration, NIN/BRN/ERN transition, customs valuation, UESW, enforcement, voluntary disclosure, non-resident digital service and Digital Tax Stamp routes.
- Every registered information route resolves to a topic image and a checklist-based journey diagram.
- The sitemap groups route families and provides page-level navigation.

**Still required**
- URA to sign off the service inventory against its current live navigation and transaction catalogue.
- Add every official form, downloadable document, fee, eligibility condition, service time and exception only after its owner verifies it.
- Build a service-owner and content-owner register with effective dates, expiry/review dates and an approval workflow.

### 2. Tax and legal correctness

**Implemented**
- FY 2026/27 resident PAYE reference bands linked to the relevant URA publication.
- FY 2026/27 VAT rate guidance with standard-rated, zero-rated and exempt distinctions.
- FY 2026/27 rental income guidance linked to the current URA guide.
- NIN as TIN guidance distinguishes NIN for individuals and BRN/ERN terms in non-individual notices.
- Vehicle registration/ownership transfer guidance routes users to the Ministry of Works and Transport based on URA's published notice.

**Still required**
- Formal review by URA Legal, Domestic Taxes, Customs and policy officers.
- Legal source and effective date attached to every rate, deadline, threshold, exemption and statutory statement.
- A change-control process for Budget updates, statutory amendments and notices.
- No calculator should imply an official assessment or support every tax case unless URA validates the rules and rounding.

### 3. Existing systems and integration

**Implemented**
- An official-system directory for URA portal, EFRIS, ASYCUDA World, UESW, DTS and TouchPoint.
- A target architecture showing the experience layer, approved government gateway and authoritative systems.
- The design explicitly keeps the existing transaction systems authoritative and routes to them where an API is unavailable or not approved.

**Still required**
- API catalogue, system owners, data contracts, authentication/federation rules, rate limits, non-repudiation, audit logs, sandbox access and service-level agreements.
- Written approval from URA, NITA-U and relevant MDA/data owners before any integration.
- Production SSO, identity resolution, application tracking, payment reconciliation and notifications are not implemented.
- Never create a duplicate taxpayer database or scrape/copy protected taxpayer records.

### 4. Content and public trust

**Implemented**
- Fake homepage notices and calendar items removed.
- Official sources are linked from high-priority tax, TIN, EFRIS, customs and service pages.
- The concept-only disclaimer remains.
- No official URA logo is imitated.

**Still required**
- Replace remaining generic placeholder copy with reviewed URA wording, service-specific examples and approved local-language content.
- Complete Luganda and Kiswahili translations; current site language switching does not prove every page has a reviewed translation.
- Secure written commercial reuse rights or replace all third-party images with licensed assets.
- Add approved URA brand assets only after written permission.

### 5. User experience

**Implemented**
- Mobile-first responsive navigation with bottom dock and searchable sheet.
- Wide desktop layout, role-based task finder, related-topic cards, page-by-page diagrams and service-specific official-source links.
- Search now ranks title, keywords, path, related headings and checklist content.
- Smooth navigation, route scroll reset, parallax, reduced-motion support and back-to-top control.
- Privacy prompt no longer asks for analytics/marketing consent when those trackers are not installed.

**Still required**
- User research with taxpayers, SMEs, employers, agents, clearing agents and rural/low-literacy users.
- Validate task completion on low-end Android devices, poor mobile networks, keyboard-only, screen-reader and zoom scenarios.
- Full WCAG 2.2 AA audit and remediation; the code is not certified.
- Review every route for content density, reading level and mobile layout using real device testing.

### 6. Security and operations

**Implemented**
- Static frontend boundary, strict CSP and browser security headers.
- No live authentication, taxpayer data, payment or backend API.
- Reduced-motion-aware observer lifecycle and finite client-side motion.
- No analytics/ad trackers or background polling.

**Still required**
- Threat model with URA ICT/security team and an application security test.
- Dependency/SCA and SAST scans, SBOM, secrets scan, penetration test and external vulnerability management.
- Approved hosting, WAF/CDN, DDoS protection, backups, disaster recovery, incident response and log retention.
- Server-side security architecture if/when APIs are introduced.
- Production privacy notice, records retention and data-processing contracts.

### 7. Evidence of value

No revenue, queue, call-volume or compliance improvement is claimed. Before a purchase decision, establish baseline measurements and test a pilot. Suggested measures include correct-channel success, time to correct route, first-time-right readiness, wrong-channel contacts, first-contact resolution, journey abandonment, assisted-service demand and accessibility success.

## Current release status

| Area | Status |
|---|---|
| Frontend service experience concept | Implemented |
| Service catalogue expansion | Implemented as a concept; URA sign-off pending |
| Page-specific journey diagrams | Implemented for all 83 information routes |
| Proposed architecture diagram | Implemented; not a live integration |
| Route-specific static HTML metadata | Added to the production build pipeline; build verification pending |
| FY 2026/27 PAYE/VAT/rental source updates | Added; formal URA sign-off pending |
| Live URA APIs / identity / payments / status | Not implemented |
| EN / Luganda / Kiswahili reviewed content | Incomplete |
| Commercial image rights / official logo permission | Pending |
| WCAG 2.2 AA audit | Not certified |
| Playwright execution and real-device testing | Pending |
| Lighthouse / Core Web Vitals | Not measured |
| Security assessment / penetration test | Pending |
| URA ownership, procurement and budget approval | Not obtained |

## Go/no-go recommendation

Use this build as a **service-design and pilot proposal**, not as a finished government production replacement. The next decision should be a discovery workshop with URA service owners and ICT/NITA-U—not a promise to migrate every system in one contract.
