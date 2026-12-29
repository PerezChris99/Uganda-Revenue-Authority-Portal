# Performance and security hardening

## Runtime and privacy model

This repository is a static React/Vite frontend concept. It does not provide a server, identity system, taxpayer record store, payment processor, API, or privileged integration. It must not collect real credentials, taxpayer records, payment data, or other sensitive information. Production-grade server and account security cannot be assessed from this frontend alone.

## Implemented safeguards

- A restrictive Content Security Policy blocks plug-ins, frames, inline scripts, dynamic evaluation, unapproved image hosts, and unapproved network connections. Inline styles remain permitted because the current hero uses a data-driven object position.
- Browser security headers deny framing, disable MIME sniffing, limit referrer detail, constrain browser permissions, and enforce HTTPS.
- The concept remains noindex/nofollow; the response header and HTML metadata both prevent search indexing.
- React renders user-entered search text as text, and search navigation URL-encodes the query. External links opened in a new tab use noopener and noreferrer.
- There are no analytics or advertising scripts, no service worker, and no background polling. External image origins are explicitly allow-listed and images use lazy loading where appropriate, asynchronous decoding, and a strict-origin referrer policy.
- Scroll effects use a single route-scoped IntersectionObserver, unobserve items after reveal, disconnect on cleanup, and do not install a perpetual animation loop. CSS transitions animate opacity and transforms rather than layout dimensions.
- The mobile navigation locks background scrolling only while its sheet is open, supports Escape and a contained keyboard tab sequence, and restores the previous body overflow style on close.
- The motion system respects both prefers-reduced-motion and the site's accessibility-toolbar preference.

## Limits and production gates

No website can honestly be guaranteed safe against every known or future attack. The controls above reduce common browser-side risks; they do not replace threat modelling, server-side validation, authentication and authorization controls, dependency scanning, penetration testing, incident response, or operational monitoring.

Before any public or commercial launch:
1. Run dependency and source-code security scans against the exact release and resolve all high/critical findings.
2. Test in current iOS Safari, Android Chrome, Firefox, Edge, and desktop Safari/Chrome at real device sizes, including keyboard and assistive-technology flows.
3. Measure Lighthouse and Core Web Vitals from production-like hosting; optimize approved images and serve them from an owned CDN with explicit commercial reuse rights.
4. Obtain URA's written authorization and approved logo/imagery before representing this concept as official. Until then, retain the concept branding and disclosure.
5. If a backend is added, perform separate API, authentication, authorization, privacy, data-retention, rate-limit, and infrastructure security reviews.

## Resource discipline

Motion is event-driven and finite: no continuous decorative canvas, WebGL, video background, polling timer, or forced animation loop is used. The slideshow remains user-controllable and already respects reduced-motion settings. Image downloads remain the main third-party bandwidth cost until approved, optimized copies are hosted locally or on a controlled CDN.
