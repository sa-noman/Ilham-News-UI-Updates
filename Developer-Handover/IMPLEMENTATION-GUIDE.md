# Implementation Guide — Ilham News V23

## Objective
This is not a website rebuild or replacement. Implement only the four approved UI enhancements while preserving the existing frontend and backend. This specification is intentionally framework-neutral.

Original: https://ilhamnews.com/
Approved visual reference: https://sa-noman.github.io/Ilham-News-UI-Updates/?v=23
Reference motion/design source: https://github.com/sa-noman/Ilham-International-Website
Frozen preview commit: a148940d23556e77c0352dca4460f964c615ea65

## Delivery and fallback
- GitHub handover: https://github.com/sa-noman/Ilham-News-UI-Updates/tree/main/Developer-Handover
- Downloadable handover-only ZIP: https://github.com/sa-noman/Ilham-News-UI-Updates/archive/refs/heads/developer-handover-v23.zip
- If GitHub access, cloning, or integration fails, extract the saved ZIP and follow [Manual / Offline Implementation Guide](MANUAL-IMPLEMENTATION-GUIDE.md). Both methods require the actual production source; neither authorizes deploying the preview.

## 0. Inspect the actual application and establish baseline
1. Work in the actual production source repository, not this preview repository. Identify framework, routing, client/server boundaries, existing responsive breakpoints, layout, cards, tab components, footer, live query/cache, taxonomy, and ranking/comment sources.
2. Record current production commit and deployment ID, baseline desktop/mobile screenshots, existing interactions, and known issues. Create a feature branch from the current source. Confirm existing build/test commands and rollback process.
3. Prepare a component mapping: feature -> real source file/component -> existing data hook -> canonical route -> test coverage. CSS-module class fragments in the preview are clues, not stable production selectors.
4. Review STRICT-RULES.md. No backend changes are authorized. If a required metric or data source is unavailable, document the blocker and ask owner for approval rather than inventing data or adding a backend endpoint.
5. Preserve all unrelated frontend styling and functionality.

## 1. Mobile Bottom Navigation
Use 01-Mobile-Navigation/dock.js, dock.css and INTEGRATION.md. Integrate via the existing frontend component/portal mechanism; mount once only on mobile (<=700px) and outside the inert content subtree. Use real routes, images and live news. Keep the existing header and homepage. Support five buttons and the specified subcategories, scroll/focus restoration, Back, close, expansion, and safe-area padding. Use existing application modal/history conventions, not preview hash navigation.
Do not copy the preview header reconstruction, fixed article arrays, iframe, or demo router. Use actual publication timestamps for relative time. Confirm all categories before proceeding.

## 2. Desktop Hover Effects
Use 02-Hover-Effects/hover.css and INTEGRATION.md. Map the selectors to the actual cards, links, controls and headlines; avoid global CSS overrides. Normal layout stays the same. Main carousel headline stays white on hover; feature/card headlines turn green. Zoom only within existing image wrapper. Preserve all clicks and carousel behavior.

## 3. Section Transitions
Use 03-Section-Transitions/sliding-tabs.js and sliding-tabs.css and INTEGRATION.md.
Add the 380ms directional slide only to the existing International and Top News homepage tab groups, in every responsive variant where those groups appear. Reuse original data/selected state and existing markup. Keep outgoing/incoming content mounted through the animation; do not fabricate most-read/discussed lists. Preserve original style, ranking count and links. Handle rapid switching, asynchronous loading, no results, failures, keyboard navigation, reduced motion and unmount cleanup.

The mobile homepage International and Top News tab groups, and the same two groups inside the mobile bottom sheet, must use the identical 380ms directional horizontal slide as desktop (cubic-bezier(.3,.7,.2,1)). Animate content only; keep the header, chip positions, other dock sections and opening/closing behavior unchanged. Respect reduced motion and cancel an in-flight slide before switching again.

V22 preview-only correction: the saved HTML contained a captured browser-extension overlay ([data-lastpass-root]); the preview removes it before initializing the homepage tabs. Do not port extension-specific DOM removal into production. Use the actual application markup, confirm touch/pointer hit targets with normal browser behavior, and fix only application-owned stacking, overlays, or event bindings if necessary.

## 4. Responsive Footer
Use 04-Footer-Redesign/footer.html, footer.css and INTEGRATION.md. Integrate one shared footer design for desktop and mobile using the supplied responsive CSS (mobile <=700px). Resolve data-route placeholders using the actual existing URLs. Keep the same content, colors, logo and typography on both views; reflow columns vertically on mobile and keep the bottom navigation clear of footer links. Existing newsletter and legally required links/functions must remain reachable; get owner approval for placement if required. No redesign elsewhere.

## 5. Verify and release
- Run existing lint, typecheck, unit/integration tests and production build. Verify the actual integrated app on staging against the original site and V23.
- Complete TESTING-CHECKLIST.md, capture browser/device evidence, test all new buttons and existing features, verify real rankings/data and canonical URLs.
- Review the diff to ensure backend/database/API contracts, routing, CMS, authentication, and other unrelated functionality did not change.
- Use four feature-specific commits or a clearly scoped PR. Include file list and test evidence, known limitations and any explicitly approved exceptions.
- Obtain owner approval on staging before production deployment. Use the existing release mechanism and maintain the known-good release for rollback.
- If regression occurs, revert only the relevant feature commit(s) or restore the baseline using the existing rollback procedure. Do not migrate/modify data.
- Do not declare completion on syntax checks alone.

## Developer deliverables
1. PR link with actual production source changes and per-feature file map.
2. Staging link, desktop and mobile screenshots/videos and completed test checklist.
3. Confirmation that live data and routes are used; list any unavailable metrics.
4. Confirmation that no backend/database/API/other-feature change occurred.
5. Release/rollback plan and owner approval.

## Status and limitation
The handover author has inspected the V23 preview repository, not the original application's source or backend. Included code is a scoped reference and must be adapted to the real framework. V23 is a saved-page prototype with test data for some panels. It is not a source of truth for real rankings or routes. No production integration or full browser acceptance test is claimed here.
