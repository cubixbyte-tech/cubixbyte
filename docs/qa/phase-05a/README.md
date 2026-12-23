# Phase 05A review evidence

Run `npm run qa:phase05a` with development on port 3102 and production on port 3100. Environment overrides: QA_BASE_URL, QA_PRODUCTION_URL and QA_BROWSER. The suite launches installed Edge on Windows by default.

- `results.json`: all ten browser cases and measured layout, contrast and development-throttling observations.
- `desktop-hero.png`: 1440 × 1000 viewport, full desktop composition.
- `mobile-hero.png`: 390 × 844 first viewport.
- `mobile-page.png`: complete 390px-wide page, including the reused shell footer.
- `mobile-throttled.png`: cold-cache, 6x CPU, 150ms latency, 1.6Mbps down / 0.75Mbps up development observation.

Screenshots are static review evidence. Throttled numbers are one development-browser sample, not production CWV or physical-device certification. No videos or WebGL were generated or initialized for this milestone. Production guards were also rechecked against the final rebuilt application.
