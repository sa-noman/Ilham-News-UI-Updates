# Homepage section transitions

Only International (international/America/Asia/Europe/Africa) and Top News (latest/most read/most discussed). Existing real data, labels, font, colors, card/list design and counts remain.

1. Use existing tab selection and data-fetching mechanism. Set role=tablist, unique tab IDs, role=tab, aria-controls, aria-selected, tabindex; panel IDs and role=tabpanel with aria-labelledby. Use .ilham-sliding-panes for viewport and .ilham-sliding-pane for each panel. Initially hide/inert nonselected panels.
2. When a tab is selected, use the existing query/cache to obtain real data. Call selectSlidingTab(button) with incoming and outgoing panels mounted. If a framework owns state/DOM, port the algorithm into its lifecycle rather than mixing imperative DOM with rerendering.
3. 380ms cubic-bezier(.3,.7,.2,1); opposite horizontal translations; direction determined by tab order. Hold minimum viewport height until motion finishes. Cancel prior animation on rapid switches, restore hidden/inert and height on cleanup. Honor reduced motion.
4. Use existing selected classes/colors; arrow keys/Home/End should use same handler. No animation when selecting same tab. Keep real links and list data. Handle loading/empty/error states and stale responses.
5. Never copy demo lists or simulate popularity. If real ranking metrics are unavailable, report blocker. No backend change without separate approval.

Provided helper is a DOM reference. It has no network or mock data. Verify both directions, rapid clicks, cleanup and all eight tabs in actual staging browsers.
