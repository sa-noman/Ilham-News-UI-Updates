# Strict implementation rules

- Only four approved changes: mobile bottom navigation, desktop hover, homepage tab transitions, shared responsive footer. No full redesign/rewrite.
- Do not replace the original frontend, root document, routing or build architecture. Do not deploy the preview index.html, SingleFile snapshot, iframe, reconstructed header, hardcoded news, mock popularity/comment data or demo router.
- Do not modify backend services, API contracts, database schema/data, migrations, authentication/authorization, CMS/admin, editorial publishing workflow, server config, secrets or infrastructure.
- Keep existing frontend framework, routes/URLs, article pages, search, pagination, newsletter, notifications, ads, analytics, metadata, SEO, accessibility and any other existing functionality.
- Reuse existing live data, IDs/slugs, images, taxonomy, timestamps, popularity metrics and discussion metrics. No invented metrics or new API/backend work without separately approved scope.
- No unrelated dependency upgrades, formatting/refactors, global CSS resets, or color/font/layout changes. Main carousel title stays white on hover; existing header/carousel functionality remains untouched.
- Scope CSS to intended components; preserve focus and reduced-motion preferences. Do not weaken CSP or other security protections.
- Work on a feature branch; review, staging and approval first. No direct production edits/force push. Save baseline and rollback plan.
- If a requirement conflicts with actual source, report and request approval; do not silently change unrelated functionality. Never share credentials or private data in handover/logs.

- Do not copy browser-extension-specific cleanup from the saved-page preview. Fix only application-owned UI issues.
