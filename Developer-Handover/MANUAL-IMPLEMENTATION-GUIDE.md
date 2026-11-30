# Manual / Offline Implementation Guide — Ilham News V23

## Purpose

This is a fallback delivery method for the same four approved frontend enhancements. It is not a new website, a replacement repository, or a production deployment package. If GitHub cannot be accessed, cloned, or used for integration, work from the extracted ZIP locally. Do not copy the preview index.html, saved-page HTML, iframe, mock data, or preview routing into production.

## A. Obtain and retain the files

1. Download the handover-only ZIP:
   https://github.com/sa-noman/Ilham-News-UI-Updates/archive/refs/heads/developer-handover-v23.zip
2. Extract it with Windows Extract All, macOS Archive Utility, or an equivalent local ZIP tool. Open the Developer-Handover folder. Keep an untouched backup of the ZIP. The ZIP contains the feature sources and instructions; no GitHub connection is required to read them once downloaded.
3. If downloading the ZIP itself is unavailable, ask the project owner for their previously downloaded copy by email or file transfer. Do not recreate missing code from screenshots or use an unrelated version.
4. Read README.md, IMPLEMENTATION-GUIDE.md, STRICT-RULES.md, TESTING-CHECKLIST.md and the individual INTEGRATION.md files before modifying the production source.

## B. Prepare the real production project locally

1. Obtain the actual existing Ilham News frontend source from the owner or the authorized internal repository. The handover ZIP does not contain the original application or its backend.
2. Make a backup of the current known-good source and record the release/commit identifier. Use an isolated working copy or local feature branch if Git is available. Record the existing build/test commands and component structure.
3. Open both the extracted handover folder and the actual project in your editor. Identify the real layout, existing mobile navigation, card/hero components, homepage tab groups, footer component, router, and existing data hooks. Do not assume preview CSS module names or example paths match the real source.
4. Preserve the existing backend, database, API contracts, authentication, CMS, routing, metadata, analytics, search, subscriptions, notification functionality, and all other existing features. Do not install unrelated dependencies.

## C. Integrate manually, one feature at a time

### 1. Mobile Bottom Navigation

Source files: 01-Mobile-Navigation/dock.js and dock.css; read its INTEGRATION.md.

- Open the actual frontend mobile layout or navigation component. Copy/adapt the five-button markup, sheet state, controls and scoped CSS into that component. Use the existing framework's client-mount lifecycle/portal; do not paste an entire HTML document. Replace only the existing mobile bottom navigation. Keep the header and homepage unchanged.
- If using the supplied JS helper, import mountIlhamDock from the copied module, mount once into a container with id ilham-dock-mount outside the inert background, and pass the real mount/background elements and application adapter.
- Implement adapter.getNews({index,chip,category}) using the existing query/cache and actual taxonomy; adapter.url(route,param), adapter.navigate(route,param), and adapter.isHome() must use the real router. Use existing loading/error state and refresh/subscription hooks; connect Back/route changes to the app's current modal conventions. Clean up on unmount.
- Copy the CSS into the existing scoped stylesheet, use the site's current SolaimanLipi font, reserve bottom space without covering content, and preserve safe areas. Do not include a second competing dock.
- Validate all five buttons, all subcategories, open/close, expand/collapse, focus, scroll, genuine relative timestamps, images and links. Keep the V23 timing and colors.

### 2. Desktop Hover Effects

Source file: 02-Hover-Effects/hover.css; read its INTEGRATION.md.

- Open the real card, headline, header/control and footer stylesheets. Copy the relevant declarations into each actual component's local CSS or equivalent existing style system.
- Map the snapshot selectors to stable production selectors. Do not copy broad a/button rules globally.
- Preserve the normal layout. Headlines turn #075449 on hover, images scale to 1.05 within their existing wrapper, and the main carousel headline remains white. Keep reference durations, focus and reduced-motion behavior.
- Test desktop hover and confirm touch, links, carousel controls and existing pages remain unaffected.

### 3. Section Transitions

Source files: 03-Section-Transitions/sliding-tabs.js and sliding-tabs.css; read its INTEGRATION.md.

- Open the actual International and Top News homepage components. Copy the directional sliding algorithm and scoped styles into the current frontend implementation, or import the helper and wire it to existing tab controls and panels.
- Maintain real data and existing selected-state logic. Use unique tab/panel IDs, aria-controls/aria-selected and hidden/inert states. Keep outgoing and incoming panels mounted until the animation finishes. Adapt to framework lifecycle instead of fighting its DOM updates.
- Use the reference 380ms easing/direction, cancel previous animation on rapid switches, preserve keyboard and reduced-motion behavior.
- Verify the five region tabs and three top-news tabs display actual distinct lists. Never use mock rankings or copied preview headlines. If genuine popularity/discussion metrics are unavailable, report the blocker rather than changing the backend.

The mobile homepage International and Top News tab groups, and the same two groups inside the mobile bottom sheet, must use the identical 380ms directional horizontal slide as desktop (cubic-bezier(.3,.7,.2,1)). Animate content only; keep the header, chip positions, other dock sections and opening/closing behavior unchanged. Respect reduced motion and cancel an in-flight slide before switching again.

V22 preview-only correction: the saved HTML contained a captured browser-extension overlay ([data-lastpass-root]); the preview removes it before initializing the homepage tabs. Do not port extension-specific DOM removal into production. Use the actual application markup, confirm touch/pointer hit targets with normal browser behavior, and fix only application-owned stacking, overlays, or event bindings if necessary.

### 4. Responsive Footer Redesign

Source files: 04-Footer-Redesign/footer.html and footer.css; read its INTEGRATION.md.

- Open the actual footer component(s). Copy the supplied footer markup into the component's existing template/JSX equivalent, adapting syntax and scoped CSS as necessary. Use the same footer content on desktop and mobile; apply the supplied responsive rules. Do not replace the page shell.
- Resolve all data-route/data-route-label placeholders to actual existing canonical routes. Reuse the embedded reference logo or the verified equivalent site asset and existing font. Verify social/Telegram links with the owner.
- Preserve existing required legal, privacy, subscription/newsletter and other functionality. If a required link conflicts with the approved appearance, obtain approval for its placement.
- Verify both footer views match V23, all links are reachable, and there is no horizontal overflow or overlap with the mobile bottom navigation.

## D. Validate and hand over without GitHub

1. Run the project's existing lint/type checks/tests/build locally. Test the actual app in desktop and mobile browsers; use the supplied TESTING-CHECKLIST.md. Local syntax checks alone are not acceptance tests.
2. Record a per-feature file list and before/after diff. If GitHub remains unavailable, supply a ZIP of only changed production source files with their relative paths, a patch/diff against the known baseline, and the completed checklist. Do not package credentials, environment secrets, node_modules, database backups, or unrelated files.
3. Provide staging screenshots or recordings, staging link if available, and the rollback instructions. If remote staging cannot be reached, provide local test evidence and state that staging verification is pending.
4. Obtain owner approval on staging before release. Deploy through the existing authorized release process only; do not upload the handover ZIP directly to the web root. Roll back the affected frontend changes if regression occurs.

## Final rule

The GitHub route and manual/offline route must produce the same approved frontend behavior. Neither authorizes replacing the existing application or changing the backend. The handover code is a framework-neutral integration reference, not a turnkey patch; real production source and browser acceptance testing are mandatory.
