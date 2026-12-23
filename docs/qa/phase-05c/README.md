# Phase 05C functional review

Preview: `/dev/home#business-objectives`. The section immediately follows ServicesPreview. Hero approval checkpoint: `cc1a8a0`, created before section implementation.

- `desktop.png`: complete 1440px section with the mineral workspace silhouette.
- `mobile.png`: complete 390px section, with all choices, pathway and default recommendation.
- `tablet.png`: additional 768px composition.
- `results.json`: nine functional cases, five states, relationship/canonical checks, keyboard/touch, reflow, contrast, reduced/static/no-JS and production isolation.
- `hero-regression/results.json`: nine passed functional cases; the performance case is explicitly skipped with owner-deferred reason.
- `expertise-regression/results.json`: eleven passed functional cases; QA_FILTER excludes its single cold-cache timing investigation.
- `production.json`: final optimized build root 200, exactly one main, no public homepage marketing/navigation; 21 preview/unfinished requests 404.

Isolated section screenshot styles hide the sticky shell header and skip link so they do not obscure content in full-height crops. Application styling is unchanged. All section content and controls are real HTML. SVG is decorative, authored geometry with existing icons; no image/media assets or 3D renderer.

Responsive checks cover 320, 360, 390, 480, 640, 768, 1023, 1024, 1280, 1440 and 1920px, all five states, plus resize-back. 200% text checks cover 320/390/768/1440px. Targets stay at least 44px high and there is no horizontal overflow. Keyboard covers radio arrows/wrapping, Home plus Space, visible focus, recommendation/link Tab stops and safe inspector navigation. Radio key-down/focus/checked/key-up sequence matches human input and avoids an artificial zero-duration keypress race in the test harness.

Measured text contrast: selected choice/CTA 13.96:1; forest headings/links on mineral 11.76:1; descriptions 4.93:1. Semantic control-border and focus checks meet 3:1. No prohibited jade-on-mineral text. No-JS retains all five recommendations; enhanced mode hides inactive content from keyboard/accessibility tree. Live reduced motion disables path transitions and reveals complete content. No fake form or success state; data-objective-id reserves future context only.

Other checks: shell/UI 16, foundation regression (10 widths, 66 pair inspections, 3 actual fonts; two known prohibited pairings remain restricted), CPU motion 3, lint, strict typecheck, formatting, optimized build and Git whitespace check. Node's typed-data import emits its existing informational module-type notice; no global module-mode change was introduced.

The observed 4.50s development LCP is deferred performance optimization by explicit owner instruction. No new timing, throttling or performance investigation was run. Existing historical measurements are retained. A concurrent hero CSS edit was preserved and present before the final build; functional-only hero recheck covers it. Hero assets/copy and expertise visual layout were preserved. Shared selection state was extracted to a small typed hook without duplicating capability interaction logic.

Run `npm run qa:phase05c` with development port 3102 and production port 3100 (QA_BASE_URL / QA_PRODUCTION_URL overrides). Functional hero regression: set QA_SKIP_PERFORMANCE=1 and QA_OUTPUT to this evidence folder before qa:phase05a. Expertise regression uses QA_FILTER=^(?!cold-cache) and separate QA_OUTPUT. No SelectedWork, Phase 05C commit, push or deployment.
