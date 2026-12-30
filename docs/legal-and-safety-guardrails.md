# Legal and Safety Guardrails

**Status:** Engineering and product guardrails for an independent concept. This document is not legal advice and does not state that URA has approved the project.

## 1. Independent status and non-affiliation

The project is an independent design and information-architecture concept. It must not be described as the official URA website, a URA portal, a government-operated service, an approved URA vendor product or a live URA integration.

Controls followed:
- Independent name, monogram, favicon and visual language are used.
- The header, footer, key landing content and information pages disclose that this is an independent concept.
- External links are labelled as official URA destinations and open the actual government website.
- No endorsement, procurement award, partnership, integration or service-level claim is made.

Required before any government adoption:
- Written authorization from URA defining the permitted project name, scope, demo access and public statements.
- Approved brand artwork and written trademark/logo usage terms if URA wants the interface to display its official identity.
- Review by URA Legal, Communications, ICT and service owners.

## 2. Copyright, trademarks and visual assets

URA, government and third-party names, logos, photographs, documents and publications remain owned by their respective rights holders. Public accessibility does not mean public-domain or commercial reuse permission.

Controls followed:
- No official URA logo or national emblem is reproduced as a project mark.
- The concept favicon and monogram are independent design elements.
- New gallery photography is sourced from Unsplash and linked to the photographer/source page under the Unsplash License.
- Captions describe each photo as illustrative; no stock image is presented as a URA employee, office, service counter, scanner, system or customer.
- The asset register records source URLs, creator names and licence notes.

Important licence boundary:
The Unsplash License grants broad copyright use for eligible images, including commercial use, but it does not grant rights to third-party trademarks, artwork or recognizable people pictured. A separate model/property release or other permission may be needed depending on the intended use. Before a commercial presentation, advertising campaign or production handover, verify model/property rights and remove any photograph that may imply an endorsement or depicts protected third-party material.

## 3. Tax, legal and customs accuracy

This concept is not a tax agent, law firm, customs broker or official source of statutory interpretation.

Controls followed:
- Guidance is framed as an information pathway and directs users to current official URA channels.
- Time-sensitive rates, tax bands, thresholds and process descriptions link to official publications where available.
- Calculators are marked illustrative and do not issue assessments, returns or tax opinions.
- The content register records sources and identifies where formal review is still needed.
- No fake notice, fabricated deadline, invented tender, fictitious vacancy or fabricated government system status should be published.

Required before release:
- Service-owner and Legal/Policy sign-off on every tax, customs, statutory and procedural statement.
- A named content owner, authoritative source, effective date and next review date for each time-sensitive claim.
- A controlled update process after Budget changes, statutory amendments, public notices and service redesigns.
- Legal review of disclaimers, terms and any wording that could be mistaken for personalized tax or legal advice.

## 4. Privacy and personal data

The concept must not solicit or store actual taxpayer or identity data.

Controls followed:
- No backend, database, identity provider, real account sign-in or API integration exists.
- Search and illustrative interactions run locally in the browser.
- TIN and NIN routes explain where users should go; the prototype does not ask them to enter an identifier or upload documents.
- No live application status, taxpayer balance, payment or customs declaration is displayed.
- No analytics or advertising tracker is bundled.
- The privacy and cookies pages explain local preference storage and the current absence of tracking technologies.

Never collect through this concept:
- TIN, NIN, BRN/ERN, passport or other identity numbers.
- Passwords, one-time codes, security questions, access tokens or account credentials.
- Bank account details, card details, mobile-money PINs, payment references tied to an individual or receipts exposing personal data.
- Tax returns, invoices, payroll, customs declarations or any other confidential taxpayer or commercial records.

If a real service is ever proposed, URA must define its lawful purpose, controller/processor roles, data minimization, transparency, consent/legal basis where applicable, retention, data-subject rights, breach handling and cross-border processing. Conduct a privacy impact assessment and put appropriate data-processing agreements and security controls in place before processing personal data.

## 5. Security and external service boundaries

Controls followed:
- Static frontend delivery; no server-side credentials, sensitive storage or privileged integration.
- Content Security Policy restricts scripts, frames, form destinations, network requests and image origins.
- Browser headers include MIME-sniffing protection, clickjacking protection, strict referrer policy, restrictive permissions and HTTPS enforcement.
- External links opened in a new tab use `noopener` and `noreferrer`.
- User search text is rendered through React rather than inserted as raw HTML.
- No dynamic `eval`, third-party script tags, cross-site forms or iframe-embedded account portals are required.

Security limits:
These measures reduce common client-side risks; they do not prove the site is secure against all attacks. A future backend or integration would require a separate threat model, SAST/SCA, dependency review, secrets scanning, API security tests, authentication and authorization design, penetration testing, monitoring, backup and incident response.

Do not scrape protected taxpayer information or automate actions against official systems. Any approved integration must use documented APIs, authorized credentials, explicit system-owner permission, least privilege, logging, rate limits and a formal agreement.

## 6. Official system links and user safety

Controls followed:
- Real account actions are directed to official URA or responsible government systems.
- No replica login form, payment page, upload form or transaction confirmation is presented as real.
- The prototype tells users to verify the official domain before providing any confidential information.
- Vehicle-registration material identifies the responsible agency where the service is outside URA's mandate.

Before publication, validate every external destination, HTTPS certificate, domain ownership and link target. Remove any stale or misleading link promptly.

## 7. Accessibility and user trust

Controls followed:
- Navigation supports keyboard use, Escape to close dropdowns and mobile-sheet focus handling.
- Motion preferences are respected.
- Images include descriptive alternative text and the mobile/desktop layouts are responsive.
- Disclaimers are kept visible rather than hidden in legal-only pages.

Outstanding:
- Complete WCAG 2.2 AA assessment, screen-reader testing, zoom/reflow and low-bandwidth device testing.
- Review local-language translations with competent human translators and URA content owners.

## 8. Search, authorship and presentation

Metadata names Kweezi Perez Christopher as the independent creator and links to the public source repository and personal professional identity. It does not identify the author as URA or mark the site as a government institution. Search metadata must not use URA branding or keywords to mislead users into thinking this is the official domain.

Search engines decide whether and how to index or rank the project. No ranking, indexing or Google knowledge-panel result is guaranteed.

## 9. Pre-launch approval checklist

- [ ] Written URA permission for the proposed use, if promoted as a URA-facing solution.
- [ ] Legal and communications approval of public naming, disclaimers and all content.
- [ ] Rights clearance for each image, including model/property releases where needed.
- [ ] No official logos, seals or trade dress until an approved written licence exists.
- [ ] Content owner, source, effective date and review date for every live policy statement.
- [ ] Data protection review and DPIA before any personal-data processing.
- [ ] Approved integration architecture and written system-owner authorization before any API/SSO access.
- [ ] Independent security assessment and penetration test before production use.
- [ ] WCAG 2.2 AA and real-device testing.
- [ ] Hosting, incident response, backups, monitoring and operational ownership confirmed.
- [ ] Procurement, contract, intellectual-property ownership and maintenance obligations agreed in writing.

**Non-negotiable boundary:** Until the approvals above exist, keep the site an independent frontend demonstration, keep real transactions on official channels and do not represent any unbuilt integration as working.
