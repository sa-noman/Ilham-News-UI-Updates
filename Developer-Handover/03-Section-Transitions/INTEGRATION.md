# Homepage section transitions

Only International (international/America/Asia/Europe/Africa) and Top News (latest/most read/most discussed). Existing real data, labels, font, colors, card/list design and counts remain.

1. Use existing tab selection and data-fetching mechanism. Set role=tablist, unique tab IDs, role=tab, aria-controls, aria-selected, tabindex; panel IDs and role=tabpanel with aria-labelledby. Use .ilham-sliding-panes for viewport and .ilham-sliding-pane for each panel. Initially hide/inert nonselected panels.
2. When a tab is selected, use the existing query/cache to obtain real data. Call selectSlidingTab(button) with incoming and outgoing panels mounted. If a framework owns state/DOM, port the algorithm into its lifecycle rather than mixing imperative DOM with rerendering.
3. 380ms cubic-bezier(.3,.7,.2,1); opposite horizontal translations; direction determined by tab order. Hold minimum viewport height until motion finishes. Cancel prior animation on rapid switches, restore hidden/inert and height on cleanup. Honor reduced motion.
4. Use existing selected classes/colors; arrow keys/Home/End should use same handler. No animation when selecting same tab. Keep real links and list data. Handle loading/empty/error states and stale responses.
5. Never copy demo lists or simulate popularity. If real ranking metrics are unavailable, report blocker. No backend change without separate approval.

Provided helper is a DOM reference. It has no network or mock data. Verify both directions, rapid clicks, cleanup and all eight tabs in actual staging browsers.

## Mobile parity (V22)
The mobile homepage International and Top News tab groups, and the same two groups inside the mobile bottom sheet, must use the identical 380ms directional horizontal slide as desktop (cubic-bezier(.3,.7,.2,1)). Animate content only; keep the header, chip positions, other dock sections and opening/closing behavior unchanged. Respect reduced motion and cancel an in-flight slide before switching again.
Use the supplied dock helper for the mobile sheet; use the existing homepage tab algorithm for the homepage itself. Do not treat desktop-only testing as sufficient.

## V22 acceptance
V22 preview-only correction: the saved HTML contained a captured browser-extension overlay ([data-lastpass-root]); the preview removes it before initializing the homepage tabs. Do not port extension-specific DOM removal into production. Use the actual application markup, confirm touch/pointer hit targets with normal browser behavior, and fix only application-owned stacking, overlays, or event bindings if necessary.
At 360 × 800, verify each of the five regional and three top-news tabs on the actual homepage by touch, including rapid switching in both directions. Test desktop separately. Check click hit-testing and absence of transparent application overlays.
