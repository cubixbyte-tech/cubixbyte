# Phase 05B review evidence

Development preview: `/dev/home`; in-page target: `/dev/home#expertise`.

Run `npm run qa:phase05b` with development at port 3102 and production at port 3100. QA_BASE_URL, QA_PRODUCTION_URL and QA_BROWSER can override these defaults. The QA imports the actual typed service source, rather than maintaining a second service-name inventory.

- `results.json`: eight passing section browser cases, thirteen service entries, resizing geometry and computed contrast.
- `desktop-composition.png`: 1440px-wide full-page capture clipped to the first 1900px, using a 1440×1000 browser viewport. Shows preserved hero, transition and initial directory groups.
- `desktop-transition.png`: 1440×1100 scrolled transition viewport.
- `desktop-expertise.png`, `tablet-expertise.png`, `mobile-expertise.png`: complete section captures at 1440, 768 and 390px. Capture-only styles hide the sticky shell header and skip link to avoid overlays in these isolated section crops; application styles are unchanged.
- `mobile-transition.png`: 390×844 scrolled hero-to-section transition.
- `hero-regression/`: ten-case hero regression results and screenshots with the newly approved native anchor.

Contrast measured: headings/service links 16.83:1, descriptions 13.16:1, primary CTA 6.52:1, focus ring on forest 9.75:1. Keyboard anchor focus, all thirteen Tab stops, inspectors, reduced/live preference, no-JavaScript, 200% text and eleven widths plus resize-back checks passed. All sixteen unfinished index/contact/service requests returned 404 on production; the root retains its technical scaffold.

Regression commands: qa:phase03 (16 cases), qa:design-system (10 widths, 66 inspected color pairs with the two existing prohibited pairings retained as restrictions), test:motion (3), qa:phase04 (10), qa:phase05a (10). The first legacy WebGL run timed out during concurrent browser tests; its full isolated rerun passed without source changes. No new graphics or rendering code was introduced.

The typed-data test import emits Node's module-type detection notice. Its detection does not change application module configuration or test outcomes. Throttled development metrics in hero-regression are observations, not production CWV or physical-device certification. Screenshots are review evidence; final artwork and public-page activation remain gated.

Final rebuilt production results are in `production.json`: root 200, exactly one main, no homepage sections/navigation, all 21 preview and unfinished requests 404. Optimized build, lint, strict typecheck and formatting passed.
