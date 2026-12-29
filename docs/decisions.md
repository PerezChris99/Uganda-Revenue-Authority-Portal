# Architecture and product decisions

## D-001 — UI-only delivery

**Decision:** Build a frontend-only demonstration. The earlier full-stack architecture is excluded. Use local static fixtures and local interaction state. Do not add an API, database, backend runtime, real authentication, payment processing or a taxpayer account system.

**Reason:** The implementation scope was explicitly narrowed to UI only. A local mock adapter is sufficient to exercise routes and presentation without creating a false impression of live service connectivity.

## D-002 — React and Vite

**Decision:** React 18 with JSX, Vite and React Router 6.

**Reason:** Component reuse, route-level layouts, fast local iteration and a straightforward static build.

## D-003 — Local state only

**Decision:** Zustand stores display preferences, selected language and the local consent choice. Search, the illustrative VAT calculator and demo dashboard run in the browser.

**Reason:** No server-side state is required. Local storage is limited to non-sensitive interface preferences.

## D-004 — No official marks without permission

**Decision:** Do not recreate URA's official logo, Coat of Arms, National Flag or other protected insignia. The new header uses a distinct concept monogram and the favicon is labelled in the asset register as a non-official concept mark. Official artwork is excluded pending written approval.

**Reason:** The public concept must not imply URA endorsement or use protected institutional artwork without permission.

## D-005 — Mandatory concept disclosure

**Decision:** Show the same concept-only notice in the shared layout on every route, with further explanatory text on legal pages and external-channel prompts.

**Reason:** Each page may be reached directly from a search result or shared link; the non-official status must not depend on the homepage.

## D-006 — Unverified rates and statutory material

**Decision:** Preserve brief-supplied figures only as clearly labelled, unverified reference data. The VAT calculator is illustrative and has no filing or assessment effect. Do not infer or fabricate missing legal requirements.

**Reason:** Tax law, rates, thresholds and effective dates change. This prototype does not include a controlled legal-source review process.

## D-007 — No tracking by default

**Decision:** No analytics, advertising or marketing trackers are installed. Consent UI explains this. The only local storage is language, accessibility/display preferences and the consent choice.

**Reason:** Minimise data collection and avoid suggesting that analytics consent controls trackers that do not exist.

## D-008 — Language coverage

**Decision:** Provide English, Luganda and Kiswahili language resources for the shared interface. Content pages currently use English source copy unless separately translated and verified.

**Reason:** Do not falsely claim complete legal or technical translation. Translation review is a release dependency.

## D-009 — No CI workflows

**Decision:** Do not add GitHub Actions workflows.

**Reason:** The project instructions explicitly exclude CI configuration. Verification commands are documented for local execution.

## D-010 — Branch discipline

**Decision:** The previous `perez` implementation was merged to `main`. The visual refresh is developed on a new branch based on current `main`, without rewriting the merged history.

**Reason:** Keep reviewed production history intact and allow a clean follow-up review.

## D-011 — Authoritative contact and mandate review

**Decision:** The official URA About and Contact pages were checked on 30 December 2026. The mandate, vision, mission, values, current main contact channels and headquarters address were reconciled against them.

**Reason:** Preserve the supplied brief where it matches current source content. Rate and statutory facts remain unverified.

## D-012 — Photographic editorial direction

**Decision:** Use real photographs from URA public pages and clearly credited publisher/social sources. Add an accessible five-slide hero with pause, previous, next and direct slide controls, and use related imagery on topic routes.

**Reason:** Real, relevant images provide context and specificity without generic generated government imagery. Remote sources and reuse rights remain documented deployment dependencies.

Sources: https://ura.go.ug/en/about-ura/ and https://ura.go.ug/en/contact-us/
