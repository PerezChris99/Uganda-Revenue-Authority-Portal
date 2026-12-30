# Audit Findings and Release Gates

## Executive position

This is a presentable **independent service-discovery concept**, not a production government portal or a replacement for official URA systems. Adoption, procurement and any integration require URA ownership, formal review and written approvals.

## Coverage

The content registry currently contains 100 routes. It now includes the major public navigation families observed on the public URA site: domestic taxes and taxpayer services, import/export, customs, digital services, tax education, Legal & Policy, Opportunities, Research & Publications and institutional information. The coverage register is based on live navigation, not the URA sitemap.

The 100-route count is an independent concept route count, not a claim that every URA historic URL, article, PDF, individual tender or publication attachment has been duplicated.

## Experience and visual design

Implemented:
- Home service cards for TIN, returns, payment and import/export use a main photo plus two supporting images.
- Each information page selects a four-image gallery with no duplicate photo within that gallery.
- Import/export has its own cargo, port, loading and warehouse image set.
- Hero visible controls, slide counters and dots are removed.
- Footer includes the project legal pages users need: Privacy, Cookies, Terms, Accessibility and Disclaimer.
- Navigation includes Legal & Policy, Opportunities and Research & Publications.
- Back-to-top piggy-bank includes an upward arrow.
- README explains user flow and architecture with Mermaid diagrams.
- Legal/safety and public-navigation coverage documents added.

Still required:
- Verify photo model/property rights and any depicted trademarks before commercial display.
- Obtain URA approval for service catalogue, content, forms, rates, deadlines, tax/legal text and any government brand use.
- Conduct user research and usability tests with taxpayers, employers, importers/exporters, agents and users on low-end mobile devices.
- Complete WCAG 2.2 AA and browser/real-device audits.

## SEO and portfolio identity

Implemented:
- Creator metadata and JSON-LD identify Kweezi Perez Christopher.
- Page-specific title, description, canonical, Open Graph, Twitter metadata and Person/WebSite/WebPage structured data are generated.
- Sitemap and robots rules are generated from the content registry.

Still required:
- Domain-owner verification in Google Search Console and submission of the generated sitemap.
- Confirm that the project appears as a clearly labelled independent concept on the creator's own project portfolio with a backlink to this live site.
- Monitor crawl and indexing status. No ranking or knowledge panel is guaranteed.

## Security and performance

Implemented:
- Static-only frontend with no taxpayer database, real auth, payment, filing or live system API.
- CSP and browser security headers are in place with Unsplash as the image origin.
- Images use responsive source sets, lazy loading and asynchronous decoding.
- Hero prepares only active/next slide; reduced-motion is respected.

Still required:
- Run dependency/SCA, SAST and secret scans on the release commit.
- Run Playwright browser tests, Lighthouse and Core Web Vitals after deployment.
- Verify real-device performance and accessibility.
- Complete threat modelling and penetration testing before any backend or API is introduced.
- Confirm deployment headers and production routes on the exact live build.

## Value evidence

No reduction in queues, call volume, filing errors, customs delays or compliance failures is claimed. A pilot should establish baseline measures and test correct-channel success, time to find a service, first-time-ready document preparation, wrong-channel demand, completion rates and accessibility outcomes.

## Non-negotiable boundaries

- No impersonation or URA endorsement claims.
- No official logo/trade dress without permission.
- No collection of real taxpayer credentials or records.
- No replica payment, filing, customs or application status transactions.
- No integration without documented approval and an authorized API.
- No commercial image use until all relevant rights are confirmed.
