# Release acceptance checklist — complete on actual staging

All boxes initially unchecked. Record commit, date, device/browser, viewport, results and screenshot/video where useful. This is not a report of completed production tests.

## Baseline and scope
- [ ] Baseline captured; diff contains only four authorized features.
- [ ] Existing build/lint/typecheck/tests pass; no new console errors.
- [ ] Desktop 701/1024/1440px; mobile 320/360/390/430/700px; actual iOS Safari and Android Chrome plus supported desktop browsers.
- [ ] Header, brand, layout, SEO, and unrelated controls unchanged; no horizontal overflow.

## Mobile navigation
- [ ] Five buttons visible only on mobile; Feed returns home/top; correct active state.
- [ ] International: all five categories show correct real news.
- [ ] Top News: latest, most read, most discussed reflect real metrics.
- [ ] Analysis: analysis, opinion, explainer; Military: correct defence data.
- [ ] Open/close/backdrop/expand/collapse and rapid switching; expected timing/blur.
- [ ] Images, title links and View all route correctly; relative time only.
- [ ] Scroll lock/restoration, focus return, Back, rotation, safe area, touch/keyboard/reduced motion.
- [ ] Loading/empty/error/stale request handled; no fake content.

## Desktop hover
- [ ] Normal state unchanged; title green on hover except hero remains white.
- [ ] Smooth 1.05 zoom clipped; image 450ms, title 160ms, logo 180ms, footer gold.
- [ ] Existing links/buttons/controls functional, focus visible, reduced motion respected.

## Home tabs
- [ ] All five region and three top-news tabs show correct distinct live lists.
- [ ] Both directions slide 380ms, rapid taps recover, no blank/duplicate list or stuck height.
- [ ] Existing styling/counts/links intact; keyboard navigation and reduced motion work.

- [ ] On mobile, both homepage tab groups and both matching bottom-sheet groups have the same 380ms direction/easing as desktop; rapid switches and reduced motion work; other navigation stays unchanged.

- [ ] At 360 × 800 and other mobile sizes, tap each visible homepage International tab (including America, Asia, Europe, Africa) and each Top News tab; verify the active indicator, correct live news list, and slide animation. Test actual pointer/touch events, not only programmatic clicks. Ensure no application overlay blocks these controls.

## Footer
- [ ] Desktop and mobile match V23 shared design; correct font/logo and no broken images.
- [ ] Category/institution/social/Telegram links verified; legal/newsletter functionality retained.
- [ ] Mobile footer has the same content/design as desktop with responsive stacked layout; no horizontal overflow or overlap with fixed navigation.

## Regression and release
- [ ] Existing home, categories, article, search, carousel/pause, notifications, newsletter, auth/admin/CMS (authorized tests only), publishing, ads/analytics work as before.
- [ ] No mock data, database/API/backend changes, new credentials or weakened CSP.
- [ ] No unacceptable performance regression or duplicate network requests.
- [ ] Staging evidence and PR delivered; owner approved; rollback baseline ready.
