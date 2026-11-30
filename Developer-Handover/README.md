# Ilham News — Developer Handover (V23)

## Start here
- [Implementation Guide](IMPLEMENTATION-GUIDE.md)
- [Strict Rules](STRICT-RULES.md)
- [Testing Checklist](TESTING-CHECKLIST.md)
- [Manual / Offline Implementation Guide](MANUAL-IMPLEMENTATION-GUIDE.md)
- [Download handover-only ZIP](https://github.com/sa-noman/Ilham-News-UI-Updates/archive/refs/heads/developer-handover-v23.zip)

If GitHub is unavailable after download, extract the saved ZIP and follow the manual guide. Do not deploy the ZIP directly.

Only four approved frontend changes:
1. [Mobile Bottom Navigation](01-Mobile-Navigation/INTEGRATION.md)
2. [Desktop Hover Effects](02-Hover-Effects/INTEGRATION.md)
3. [Homepage Section Transitions](03-Section-Transitions/INTEGRATION.md)
4. [Responsive Footer Redesign](04-Footer-Redesign/INTEGRATION.md)

Original site: https://ilhamnews.com/
Visual reference: https://sa-noman.github.io/Ilham-News-UI-Updates/?v=23
Frozen approved preview: https://github.com/sa-noman/Ilham-News-UI-Updates/tree/a148940d23556e77c0352dca4460f964c615ea65

Do not deploy the preview or replace the existing app. Integrate these feature references into actual production source and existing architecture. No mock data, iframe or preview router is needed. Actual production source/framework/API were not supplied to the handover author; the modules are integration references, not a turnkey production patch. Syntax checks do not replace staging browser/regression tests.

## Mobile and desktop transition parity
The mobile homepage International and Top News tab groups, and the same two groups inside the mobile bottom sheet, must use the identical 380ms directional horizontal slide as desktop (cubic-bezier(.3,.7,.2,1)). Animate content only; keep the header, chip positions, other dock sections and opening/closing behavior unchanged. Respect reduced motion and cancel an in-flight slide before switching again.

## V22 preview-only correction
V22 preview-only correction: the saved HTML contained a captured browser-extension overlay ([data-lastpass-root]); the preview removes it before initializing the homepage tabs. Do not port extension-specific DOM removal into production. Use the actual application markup, confirm touch/pointer hit targets with normal browser behavior, and fix only application-owned stacking, overlays, or event bindings if necessary.

## File map
- dock.js / dock.css: mobile navigation logic and approved styles, adapted to a live-data/router adapter.
- hover.css: V23 visual rules; map snapshot selectors to actual components.
- sliding-tabs.js / .css: reference motion algorithm without demo panels.
- footer.html / .css: V23 template and styles; resolve real routes before use.
- Each feature has an INTEGRATION.md with exact behavior and boundaries.
