# Phase 03 browser evidence

Reproduce with the development server on 3102 and production build/server on 3100, then run `npm run qa:phase03`. `results.json` records the exact browser, cases, widths and measured contrast ratios; only a report with filter `all` represents the complete run. QA_FILTER is a local debugging filter, not a substitute for full validation.

- [Desktop shell](desktop-shell.png)
- [Desktop mega menu](desktop-mega-menu.png)
- [Inverse header and menu](desktop-inverse.png)
- [Mobile shell and footer](mobile-shell.png)
- [Mobile menu with expanded category](mobile-menu.png)
- [Desktop primitive specimens](desktop-ui.png)
- [Mobile primitive specimens](mobile-ui.png)

The captures show technical preview content and planned destinations, not approved production marketing pages. Root/preview HTTP checks and all actual outcomes are recorded in PROJECT_STATUS.md.

Coverage is Chromium/Edge on Windows, not full WCAG certification, Safari/Firefox coverage, physical-device testing or a screen-reader audit. Text enlargement is tested through root text size; browser-toolbar zoom is not claimed.
