# CubixByte

Phases 01–03 are checkpointed locally (`0b5f455`, `9f77b90`, `b07d175`). Phase 04 motion foundations and the original development-only visual are Ready for review. No production marketing pages are published.

## Development and checks

Use Node.js 24.18.0 (`.nvmrc`) and npm 11.19.1:

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3102
```

Development-only fixtures:

- `/dev/design-system`: canonical token and typography specimens.
- `/dev/ui`: reusable primitive states in light and dark themes.
- `/dev/shell`: full planned header, mega menu, drawer, footer and destination inspector.
- `/dev/shell?theme=dark`: explicit inverse-header fixture.

All fixtures return 404 in production. Planned navigation opens the local inspector, which identifies the real canonical path and publication state. It never pretends a marketing page exists. Production `/` remains the technical scaffold inside the availability-filtered SiteShell; unavailable navigation is omitted entirely.

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm start -- --hostname 127.0.0.1 --port 3100
```

With both servers running, use another terminal:

```sh
npm run qa:phase03
npm run qa:design-system
```

QA uses installed Microsoft Edge on Windows. Elsewhere run `npx playwright install chromium`; `QA_BROWSER`, `QA_BASE_URL` and `QA_PRODUCTION_URL` override defaults. Results/screenshots are in `docs/qa/phase-03/` and the foundation regression folder `docs/qa/phase-02/`. Playwright is development-only.

`typecheck` generates Next route types before TypeScript. Prettier is the sole formatter (`npm run format` writes changes); ESLint runs separately. Use the lockfile with `npm ci`.

## Ownership and reuse

- `styles/tokens.css`, `themes.css`, `fonts.ts`, `globals.css`: canonical foundations. `component-tokens.css` derives component dimensions from approved values; it does not redefine the palette.
- `components/ui`: shadcn-derived/Radix primitives and their semantic styles. `lib/utils.ts` owns the cn export. Sheet shares Dialog lifecycle; explicit theme context crosses portals.
- `content/services.ts`, `config/routes.ts`, `config/navigation.ts`: the single service/category, route, ordering and availability sources. Public eligibility requires published plus approved-content readiness.
- `components/shared/Container.tsx`, `components/shell`: reusable layout and shell. Server composition surrounds narrow client interactions. One MainContent/SkipLink contract is delegated through URL-neutral route layouts.
- `features/*-preview`: temporary technical specimens, never imported by production UI.

Read [AGENTS.md](AGENTS.md), [architecture](docs/ARCHITECTURE.md), [component registry](docs/COMPONENT_REGISTRY.md), [design-system guide](docs/DESIGN_SYSTEM_IMPLEMENTATION.md), [sitemap/shell specification](docs/CUBIXBYTE_MASTER_SITEMAP_AND_SHELL_V1.0.md), [decision log](docs/DECISION_LOG.md), and [project status](docs/PROJECT_STATUS.md).

Primitive values must remain centralized. The prohibited light mineral/jade text pairing is avoided by foreground links and surfaced status components. Exact copy, route IDs and paths come from the typed planning sources. Do not activate a route until its real content and implementation are approved and verified.

Phase 03 is checkpointed as `b07d175`. Phase 04 motion and development-only graphics are authorized; production homepage/content, contact endpoints, policies, logo assets and deployment remain separate gates. Phase 04 stays uncommitted for review.

## Phase 04 preview

Open `/dev/motion` on the development server. It defaults to a static poster with explicit desktop WebGL opt-in. Mobile, reduced motion, no JavaScript and failed/lost WebGL retain static fallback.

```sh
npm run test:motion
npm run qa:phase04
npm run demo:motion
npm run assets:signature
```

The last commands record the focused demonstration and regenerate original posters from guarded `/dev/visual-capture`. Video recording uses Playwright's FFmpeg helper (`npx playwright install ffmpeg`). Both new routes must return 404 in production. See [motion API and ownership](docs/MOTION_DESIGN_SYSTEM.md) and [review evidence](docs/qa/phase-04/README.md). No production homepage is implemented.

Phase 05A hero review: run `npm run dev` and open `/dev/home`. The exact-copy hero and replaceable static artwork are development-only; production remains the technical scaffold. `npm run qa:phase05a` expects development on port 3102 and production on port 3100 (override QA_BASE_URL / QA_PRODUCTION_URL as needed).

Phase 05B: the same development preview now composes the expertise directory after the hero. `#expertise` is the native in-page target; `npm run qa:phase05b` verifies the exact section copy, existing thirteen service destinations and accessible responsive behavior. Production publication remains disabled.

Phase 05B creative refinement uses the supplied static sculpture with accessible capability tabs. `npm run assets:expertise` regenerates transparent WebP sizes from the preserved original PNG. The generated manifest feeds typed asset configuration. `npm run qa:phase05b` captures refinement evidence under docs/qa/phase-05b-refinement; QA_FILTER / QA_OUTPUT support focused checks without overwriting full-suite evidence.

Hero creative refinement: the same guarded `/dev/home` now uses the actual supplied architectural scene as eager/high-priority responsive artwork. `npm run assets:hero` regenerates the six WebP variants from the preserved original; `npm run qa:hero-refinement` verifies loading priority, mobile crop, rendered-backdrop contrast, stable static layout and combined hero/expertise screenshots. Actual development performance measurements and limits are documented in docs/qa/phase-05a-refinement.

Phase 05C adds the guarded BusinessObjectives explorer after expertise at `/dev/home#business-objectives`. `npm run qa:phase05c` verifies the five approved goals, centralized service relationships, accessible selection and responsive/static behavior. The prior 4.50s development LCP is deferred; no further performance investigation belongs to this milestone. Use QA_SKIP_PERFORMANCE=1 for the functional hero regression and exclude the expertise cold-cache case as documented in docs/qa/phase-05c.

## Selected Work development preview

Phase 05D is available at http://localhost:3000/dev/home#selected-work. Run the development server on localhost to preserve same-origin hydration. Its project records support future Work-page reuse; unpublished case studies stay inactive.

Project screenshots are pending public-use clearance. Originals and WebP derivatives live only in ignored assets/private-work and are served by an allowlisted, development-only endpoint with private/no-store responses. Fresh checkouts must restore the owner-supplied originals locally before running npm run assets:work. See docs/asset-reviews/selected-work.md and docs/qa/phase-05d/README.md. Never place these images in public/ or import them into production bundles.
