# URA Service Delivery Experience Layer — Proposal

## Executive proposition

Do not sell this as a replacement for URA's website or core systems. NITA-U already offers government website development and maintenance services. A standalone redesign would risk duplicating a capability government can obtain through an existing public-sector channel.

The stronger proposition is an **URA Service Delivery Experience Layer**: a single, accessible front door that helps an individual, business, employer, tax agent or trader identify the correct service, understand requirements, prepare correctly, reach the authoritative URA/MDA system, preserve a reference and find help when a process fails.

It would sit around existing systems. It would not create another taxpayer register, payment rail, customs system or competing authentication database.

## Service problems this design is intended to address

These are hypotheses to validate with URA service owners and real users—not asserted URA performance statistics.

| Problem to validate | Experience-layer response | Evidence required before rollout |
|---|---|---|
| People do not know which service or channel to use | Role- and task-based service finder with plain-language route guidance | Moderated task-completion tests; wrong-channel enquiry sample |
| Applicants start with the wrong form or missing evidence | Eligibility prompts, step diagrams and document checklists before the official transaction | Sample of incomplete or returned applications; service-team review |
| Tax rules and identifier transitions change | Dated, source-owned information with effective dates and change approval | Content-owner register; legal/tax sign-off; update SLA |
| Services sit across eTax, EFRIS, ASYCUDA, UESW and separate support channels | Explain the correct system and hand off to it; later consume only approved APIs | System-owner inventory; approved API catalogue; data-sharing decisions |
| Traders repeat information across regulatory agencies | UESW-first trade journeys and a consistent document/permit checklist | MDA process map; trader interviews; UESW owner approval |
| Customers struggle to find an answer or recover after a failed process | Route to published support, TouchPoint, service charter and a reference-based help journey | Support taxonomy; response and escalation ownership |
| Digital services are not equally usable on low-end devices, poor networks or assistive technology | Low-bandwidth pages, progressive images, accessible forms, language options and assisted-service routing | Device tests, network tests, WCAG review, Luganda/Kiswahili review |

## Priority journeys

### 1. Individual identity and TIN

- Explain NIN use for individuals and BRN/ERN terminology for non-individuals with a live source link and effective date.
- Make the distinction between instant individual TIN, standard individual registration, non-individual registration, group TIN and updating an existing record.
- Do not collect NIN, BRN, ERN, TIN or identity documents in the experience layer.
- Route to the relevant URA page or approved API only after the user understands the route.

### 2. Business compliance and EFRIS

- Ask whether the business is VAT registered or belongs to a designated non-VAT sector.
- Explain available EFRIS options: web portal, mobile, desktop, EFD and system-to-system integration.
- Explain the distinction between online and supported offline modes, fiscal document verification and the FDN/QR/verification code.
- For an existing billing platform, route to URA's approved integration guidance rather than forcing a duplicate billing workflow.

### 3. Import and export

- Identify import, export, transit, warehousing, customs valuation and permit needs.
- Route customs declarations to ASYCUDA World and cross-agency permit/document processes to the Uganda Electronic Single Window.
- Surface document checklists by goods category and selected route only when sourced and reviewed.
- Show which information is handled by URA and which is owned by another MDA.

### 4. Tax-agent and employer journeys

- Provide registration, tax-type activation and representation guidance for agents.
- Provide PAYE and withholding guides with clear effective dates and resident/non-resident distinctions.
- Use service-charter expectations and contact routes as part of the journey.

### 5. Support and service recovery

- Explain where a person should go when a transaction fails, a reference cannot be found, a payment is not reconciled or an application is returned.
- Link to TouchPoint and the live station directory.
- Only show a live case status if a system owner approves an API and data-sharing rules. Otherwise provide a secure link or support route.

## Target architecture

The experience layer should be lightweight and replaceable. Authoritative records stay in the system that owns them.

```mermaid
flowchart TD
  A[Individuals, businesses, agents, traders] --> B[Guided service experience]
  B --> C[Task finder, eligibility, checklists, status links, support]
  C --> D{Approved integration available?}
  D -->|No| E[Verified hand-off to official system]
  D -->|Yes| F[Government-approved gateway / UGHub]
  F --> G[URA identity and service APIs]
  F --> H[Approved MDA APIs and UESW]
  G --> I[eTax · EFRIS · ASYCUDA · DTS · TouchPoint]
  H --> J[Permits · licences · regulatory decisions]
  E --> K[Authoritative system completes transaction]
  I --> L[Reference, status, acknowledgement]
  J --> L
  K --> L
  L --> M[Guided next step and support]
```

**Integration boundary:** NITA-U's e-Government Interoperability Framework and UGHub provide the relevant government interoperability context. Any use must follow the current government architecture and be approved by URA, NITA-U, the system owner and the data owner. The diagram describes a target state, not a live connection in this repository.

## Service standards shown before the user starts

Each important journey should surface, once approved by the service owner:

- Who is eligible and who is not.
- What documents and data are required.
- Fees or taxes, with effective date and legal source.
- Steps, expected service time and what happens next.
- Which system or office owns the transaction.
- What reference or acknowledgement the user should keep.
- What to do when a step fails, is delayed or is rejected.
- How to complain, appeal or request assistance.
- The content owner, source URL, last review date and next review date.

Do not invent processing times, fees or response promises. Populate them from the current Client Service Charter and operational service-owner approval.

## Measurement and evidence

Collect a baseline before setting targets. The concept must not claim to reduce queues, increase revenue or improve compliance until the pilot measures it.

| Measure | Definition |
|---|---|
| Task success | Share of representative users who reach the correct official service without moderator intervention |
| Time to correct channel | Median elapsed time from stating a task to identifying the authoritative service |
| First-time-right readiness | Share of test applicants who correctly identify the required category and document checklist |
| Wrong-channel rate | Share of enquiries sent to a service team that does not own the requested process |
| First-contact resolution | Share of sampled support requests resolved without another contact |
| Journey abandonment | Share of users who leave at each step, segmented by device and language |
| Accessibility success | Completion rate using keyboard, screen reader, zoom, reduced motion and low-bandwidth conditions |
| Content freshness | Share of active service pages within their approved review date |

Use privacy-preserving analytics only after URA approves the purpose, lawful basis, retention, controller/processor roles and data-protection impact assessment. Never send taxpayer identifiers or transaction details to analytics.

## Delivery plan

### Stage 0 — Service discovery and baseline

- Nominate URA service owners, legal/tax reviewers, ICT architecture, security, DPO, communications and procurement.
- Map the current website, portal, eTax, EFRIS, ASYCUDA, UESW, DTS, TouchPoint, call centre and station channels.
- Collect real user enquiries and service failure patterns with personal data removed.
- Agree service catalogue, canonical source, owner, effective date, service standard and review SLA.
- Agree the measurable pilot problem and the baseline method.

### Stage 1 — Validated experience prototype

- Test the role/task finder and diagrams with individuals, SMEs, employers, agents, clearing agents and rural users.
- Review English, Luganda and Kiswahili terminology with URA-approved translators and subject-matter experts.
- Run device, keyboard, screen-reader, contrast, low-bandwidth and security reviews.
- Confirm exact service content and imagery rights.

### Stage 2 — Controlled pilot

Suggested pilot scope: TIN/NIN/BRN identity guidance, EFRIS route selection, customs import/export route finding and service recovery.

- Link out to existing systems first.
- Integrate only where the relevant owner approves a documented API/data contract.
- Use test/sandbox data before production data.
- Require threat modelling, penetration test, privacy review, monitoring and rollback plan.

### Stage 3 — Scale and handover

- Add services only after content and system owners sign off.
- Operate a content change process linked to legislation and service notices.
- Transfer source, documentation, deployment procedures, accessibility evidence, security artefacts, monitoring playbooks and support runbooks.
- Agree ownership, hosting, service levels, incident response, disaster recovery, exit/portability and total cost of ownership.

## Procurement and commercial shape

A credible procurement proposal should separate:

1. Discovery and service-design engagement.
2. Fixed-scope pilot and acceptance criteria.
3. Optional approved integration work, priced per API/system and its support obligations.
4. Training, knowledge transfer and support.
5. Ongoing content operations and accessibility/security maintenance.

Do not quote an assumed revenue impact or an arbitrary enterprise price before scope and baseline are agreed. If the need is only a public website build, compare the proposal with NITA-U's existing government offering rather than disguising duplication as innovation.

## Required approvals

- URA business sponsor and service owners.
- URA ICT architecture / application owners.
- NITA-U / UGHub architecture and interoperability approval where relevant.
- URA legal, tax-policy and communications approval.
- Data Protection Officer and applicable data-protection assessment.
- Security review, penetration test and operational acceptance.
- Branding, logo, photography and content permissions.
- Procurement, budget, contract, SLA and intellectual-property terms.

## What this repository is today

A frontend-only, independent concept with 83 registered topic routes, route diagrams, a task finder, official-system directory, source-linked topic guidance and a proposed integration architecture. It contains no live URA API, taxpayer data, identity, payment, filing, customs or service-status integration. It is a demonstration of the experience, not a production-ready government platform.
