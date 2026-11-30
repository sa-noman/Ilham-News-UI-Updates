# Mobile Bottom Navigation

## Approved behavior
Mobile only <=700px; fixed five buttons. Feed returns home/top. International: international, America, Asia, Europe, Africa. Top News: latest, most read, most discussed. Analysis: analysis, opinion, explainer. Military: real defence news. Preserve existing mobile header/homepage; only the bottom navigation is changed.

## Mount and style
- Import dock.css and dock.js or translate their markup/state into the existing frontend framework. Use client mount and cleanup (SSR/hydration safe).
- Mount container id: ilham-dock-mount. Place it in a portal/sibling outside the actual background content to be made inert. Apply ilham-dock-space to existing content wrapper; merge its bottom padding rather than replacing existing layout padding. Do not create another body/root.
- Set --ilham-existing-bengali-font to the existing SolaimanLipi family/variable. No font file is included; reuse site assets. No preview iframe or header reconstruction.
- Keep 64px bar plus safe-area; 72dvh sheet, expands to 90dvh; active green/gold theme and backdrop blur. Typography: story 15px bold, chip 12px, time 11px, 60x60 rounded thumbnails. Preserve 44px touch targets where practical.
- Opening 450ms; closing 240ms; scrim 220ms; expansion 320ms; news entry 300ms with stagger 140+40ms per index; chip opacity 150ms. Honor reduced-motion.

## Live data and routing adapter
Call mountIlhamDock({mount,background,adapter}) once on client mount. The helper uses a synchronous read from the existing query/cache; implement fetching upstream with the site's existing hooks. Required adapter functions:
- getNews({index,chip,category}) -> array of {id,title,image,date}. Use actual article IDs, real image URLs, ISO timestamps with timezone and genuine live data.
- url(route,param) -> existing canonical URL (not a guessed search URL or hash).
- navigate(route,param) -> existing application router.
- isHome() -> current route predicate.
Optional: subscribe(refresh) and onRouteChange(callback) return cleanup functions; getStatus(query) returns loading/error/ready. Use refresh after real data changes; guard against stale async responses. On teardown call destroy().
Map Bengali labels to existing IDs/slugs, not arbitrary tags. Index 1 regions; index 2 latest/actual most-read/actual most-discussed; index 3 analysis/opinion/explainer; index 4 defence. Do not fake views or comments. If rankings are unavailable, report the blocker and obtain approval before release.
Use existing modal-history/back conventions to dismiss sheet before leaving page; helper intentionally does not mutate browser history. Coordinate with existing modal manager and scroll lock (including iOS). The integration helper is a framework-neutral reference: if actual app owns rendering/scroll locking, port the algorithm instead of mounting competing DOM handlers.

## V23 mobile chip transitions
The mobile homepage International and Top News tab groups, and the same two groups inside the mobile bottom sheet, must use the identical 380ms directional horizontal slide as desktop (cubic-bezier(.3,.7,.2,1)). Animate content only; keep the header, chip positions, other dock sections and opening/closing behavior unchanged. Respect reduced motion and cancel an in-flight slide before switching again.
The supplied dock.js and dock.css implement this for the two mobile dock chip groups. Keep the incoming and outgoing lists mounted for the motion, disable the old list's interactions, and do not combine the row-entry stagger with the chip slide. Other sheet openings retain the previous stagger.

## Acceptance
All five buttons, 11 subcategories, active states, close/backdrop, expand/collapse, rapid taps, scroll/focus restore, image links and View all must work on actual devices. Time only relative (e.g. ৫ ঘণ্টা আগে), no clock/date. Ranked rows retain number instead of image. Desktop unchanged. Verify no pointer/stacking conflicts. Keep all existing header/footer controls and user features.
