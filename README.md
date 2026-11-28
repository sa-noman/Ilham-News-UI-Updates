# Ilham News UI Updates — Phase 01

## Preview
Open index.html through a static server, or preview.html directly on mobile (<=700px). The home view is a reconstruction from the supplied screenshot, not production source. Header icons are decorative; news labels, rankings and comments are mock data. Remote image/font assets reference the user-provided repository. No live API is connected.

## Integration
- dock.css: extracted mobile dock rules and keyframes from reference public/styles.css (blob 676930e034f1bcfc454a76d228928ac765307731).
- dock.js: extracted dock functions from public/app.js (blob bfe02bb17e765783b3edd5a3e4bb72daf95a3166); adapter at top and demo rendering at end. Focus trap excludes hidden items. Replace demo wire/select/popularStories/readComments/date/clock/url/pageState and renderDemo with production equivalents. Use your actual article URLs and navigation handling.
- Mount mobileDock(page,param) inside #publication, alongside header/main/footer; remove existing bottom navigation only. Keep production layout, data, routing and other features. Port body scroll lock, popstate/hash routing to your framework; do not install competing history handlers blindly.
- base.css and preview.html are demo only; do not copy into production. Supply existing --sans font, reset styles and safe-area viewport setting.
- Source reference: https://github.com/sa-noman/Ilham-International-Website. Confirm asset/code redistribution rights before production; no LICENSE found at root.

## Motion
Slide-up 450ms, close 240ms, backdrop 220ms, expand 320ms, story entrance 300ms staggered 40ms. Reduced motion supported. Switching dock sections replaces list without reopening sheet, matching reference.

## QA checklist (not yet browser-tested)
Five tabs; same-tab close; chips; close/back/Escape; expand/collapse; scroll restoration; keyboard focus; rapid taps; reduced motion; 320–700px widths; article and more links; mobile safe-area; desktop dock hidden.

## GitHub Pages
Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save. Expected URL: https://sa-noman.github.io/Ilham-News-UI-Updates/ . Deployment is not verified.
