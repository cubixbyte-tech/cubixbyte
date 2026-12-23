# Hero creative refinement review

Development preview: `/dev/home`. Phase 05B approved checkpoint: `1255055`, created locally before hero edits. Expertise component/source styles have no diff from that checkpoint.

- `desktop-combined.png`, `mobile-combined.png`: complete hero plus approved expertise section and existing header, excluding the footer.
- `tablet-combined.png`: additional tablet composition.
- `*-viewport.png`: normal first viewport at each size.
- `results.json`: eight passing hero refinement cases, six encoded assets, source hash, responsive primary request selection, rendered-pixel contrast, crop/layout, no-JS, combined captures and development performance.
- `performance-repeat/results.json`: isolated cold-cache throttled development measurement.
- `hero-regression/`: existing ten-case hero regression, including 320-1920px, four-width 200% text, actual Manrope/Inter, keyboard/history/CTA, absent image, reduced/static/no-JS and isolation.
- `expertise-regression/`: existing twelve-case capability suite after hero changes; no expertise redesign.
- `production.json`: final optimized build HTTP results after recheck.

Original source SHA-256: 33f02ada9d28eb1ebdcff5457fa246119e49e5ac44b6b7b92c8edcf0e28dc08e. Original bytes retained at assets/originals/signature-hero.png. Desktop WebP widths 768/1280/1672; mobile crop widths 480/768/1050. No generated/traced/procedural artwork. Mobile crop preserves the whole central network frame; lower floor is cropped by a reserved art region above the readable text.

Actual rendered backdrop sampling hides only foreground text for a capture, retains identical layout and samples the underlying displayed scene pixels across heading and paragraph rectangles at 390/768/1024/1440/1920px. Minimum observed forest-text contrast: 11.45:1. Existing primary CTA text contrast: 5.37:1. The floor blend uses existing semantic ivory; no new palette.

Primary picture has matched media preload, eager loading and High fetch priority. Browser checks require exactly one matched source request; no duplicate desktop/mobile loading. Headline, artwork and CTAs are statically visible; only supporting copy uses a finite existing reveal. No-JS and reduced motion keep the composition complete.

Performance settings: cold browser cache, 390x844, 6x CPU slowdown, 150ms latency, 1.6Mbps down / 0.75Mbps up. Initial concurrent-browser development observation: FCP 6.312s, LCP 6.396s, artwork request 1.076s. Isolated repeat: FCP/LCP 4.496s, artwork request 0.591s. Both fetched one 480px mobile WebP (19,874 transferred bytes including headers), High priority, CLS 0 and zero canvas/WebGL. These are actual development results; no production CWV or physical-device performance claim is made. Production page activation remains intentionally gated.

Run `npm run qa:hero-refinement`; QA_BASE_URL / QA_PRODUCTION_URL default to 3102 / 3100. QA_FILTER and QA_OUTPUT support focused repeats without overwriting full-suite evidence. `npm run assets:hero` performs deterministic source resize/crop/encoding only.

Other regressions: shell/UI 16, design system 10 widths/66 color pair inspections/3 actual families (the two existing prohibited mineral pairings stay restricted), CPU motion 3 and legacy motion browser 10. No later sections, new animation dependency, hero commit, push or deployment.
