# Phase 05B creative refinement review

Preview: `/dev/home#expertise`. Engineering & Platforms selected by default.

- `desktop.png`: complete 1440px section.
- `tablet.png`: complete 768px section.
- `mobile.png`: complete 390px section.
- `results.json`: eleven passing section cases, responsive measurements, asset metadata/hash equality, text contrast, touch/reduced/static and throttling evidence.
- `interaction-states/results.json`: additional actual selector/service hover color and keyboard focus token check.
- `hero-regression/`: ten passing hero cases after the shared anchor correction.
- `production.json`: final rebuilt root 200, one main, no homepage composition; all 21 guarded/unfinished routes 404; all four optimized asset variants load 200.

Section screenshot-only styles hide the sticky shell header and skip link so that isolated full-section captures remain unobscured. No application styling is removed. The artwork is the actual supplied PNG, resized/encoded to transparent WebP only. Original SHA-256: CBC9C9CD6876ACF02D6829561E0DED68E50F25A53D5C57795AA2B3BAAA828E5F.

Run `npm run qa:phase05b` with development port 3102 and production port 3100; QA_BASE_URL/QA_PRODUCTION_URL override. QA_FILTER and QA_OUTPUT support focused verification. The typed source import emits Node's informational module-type detection notice; no global module setting was changed for tests.

All five states tested at 320, 360, 390, 480, 640, 768, 1024, 1280, 1440 and 1920px, including resize-back. 200% text tests cover four widths. Keyboard covers native-scroll anchor target focus, roving arrows, Home/End, panel/link focus, destination inspector and actual Back restoration. A discovered fragment/router history mismatch was fixed in the shared helper. No-JS exposes all server panels; enhanced mode hides inactive panels accessibly.

Minimum measured text contrast 6.52:1; headings/service links 16.83:1, descriptions 13.16:1. Focus/hover actual colors use existing tokens. Throttled observation: 6x CPU, 150ms latency, 1.6Mbps download; 390px viewport chose 480px artwork (22,760 transferred bytes, request 3.211s), CLS 0, no canvas/WebGL. This is an emulated development sample, not physical-device or production CWV certification.

Existing regressions also passed: shell/UI 16, foundations (10 widths, 66 color-pair inspections, 3 actual fonts, with two existing prohibited pairings retained), CPU motion 3 and legacy motion browser 10. Lint, strict typecheck, formatting and optimized production build passed. No new dependencies, sections, commit, push or deploy.
