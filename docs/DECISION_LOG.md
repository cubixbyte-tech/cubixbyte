# CubixByte — Decision Log

## Owner-approved direction (from the supplied planning documents)

- Work in explicitly authorized phases; Phase 01 covers the repository foundation only.
- Spatial Intelligence / Jade & Mineral is the approved creative direction. Its design tokens and typography remain deferred to Phase 02.
- Content requires approved section briefs; no invented claims or marketing copy.
- Reusable, server-first architecture with clear feature ownership and shared layers.

These are recorded prior approvals, not new implementation or copy approvals.

## Phase 01 implementation decisions — 2026-12-23

Status: owner-approved; checkpoint `0b5f455` created with the authorized message.

- New npm project in `D:/company/cubixbyte`, App Router, `src/`, strict TypeScript and `@/*` alias. No previous application or Git repository existed.
- Generated with `create-next-app` 16.5.3 using explicit TypeScript, Tailwind, ESLint, App Router, src and npm flags. Automatic Git creation was disabled; Git was initialized separately without a commit or remote.
- Node 24.18.0 and npm 11.19.1 are the verified environment. `.nvmrc`, package manager metadata and Node 24 engine range record the baseline.
- Exact installed runtime dependencies: Next.js 16.5.3; React and React DOM 19.3.1.
- Exact installed development dependencies: Tailwind CSS and @tailwindcss/turbopack 4.3.3; TypeScript 5.9.3; ESLint 10.17.0; eslint-config-next 16.5.3; Prettier 3.10.3; @types/node 20.19.43; @types/react 19.3.4; @types/react-dom 19.3.0. `package-lock.json` locks the full dependency tree.
- Retained the generated Tailwind v4 Turbopack loader integration. Removed optional cache/prefetch configuration, starter fonts, artwork, CSS tokens and sample content. Global CSS contains only the Tailwind import.
- Root layout owns the single main landmark. The server page contains only the permitted technical heading. Metadata discourages indexing; this is not access control or a deployment configuration.
- Prettier is the sole formatter, with separate lint and formatting scripts. Supplied AGENTS.md and ARCHITECTURE.md are excluded from formatting to preserve their original contents; generated files and the npm lockfile are also excluded.
- `next typegen && tsc --noEmit` makes typechecking independent of a previous build. ESLint runs through its own CLI with zero warnings allowed.
- No extra runtime packages, empty component files, test framework, remote or deployment were introduced.

## Tooling caveat

The generated ESLint 10 baseline produces npm peer-range warnings for transitive eslint-plugin-import, eslint-plugin-jsx-a11y and eslint-plugin-react packages. The current Next.js configuration officially supports ESLint 10, and the lint check passes. An ESLint 9 compatibility trial emitted an unsupported-version deprecation, so the maintained generator baseline was retained. npm reports zero vulnerabilities. Revisit when upstream peer ranges update; no force or legacy-peer-deps setting is configured.

Sources: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [create-next-app CLI](https://nextjs.org/docs/app/api-reference/cli/create-next-app), [Next.js ESLint integration](https://nextjs.org/docs/app/api-reference/config/eslint).

## Pending approval

- Owner review of the Phase 02 token implementation and contrast usage restrictions.
- Separate authorization for Phase 03.
- Sitemap, navigation and individual content briefs before later implementation.

## Owner approval — Phase 01

Owner approved the Phase 01 implementation and authorized commit: chore: initialize Phase 01 foundation. The supplied project AGENTS rules were restored alongside framework guidance before checkpoint creation. Phase 02 design system implementation is separately authorized; later phases remain pending.

## Phase 02 — design system implementation

Authorization: explicit owner request for Phase 02 only. Phase 01 checkpoint: `0b5f455` — `chore: initialize Phase 01 foundation`. Phase 02 state: Ready for review, not owner-approved.

- Copied the master design specification into `docs/CUBIXBYTE_MASTER_DESIGN_SYSTEM_V1.0.md` without changing its contents. Inspiration references and component/section examples are guidance for later phases, not implementation requests.
- `src/styles/tokens.css` is the sole owner of primitive colors and foundation scales. `themes.css` owns the section-scoped semantic mappings and Tailwind v4 inline aliases. Responsive queries consume the same declared breakpoints through Tailwind `@variant`; no parallel JavaScript breakpoint configuration exists.
- Removed Tailwind's default color, type, spacing, radius, shadow and breakpoint scales in favor of the supplied system. CSS variables remain the canonical runtime source; utilities only alias them. Future component aliases must resolve to these roles, never a second palette.
- The default canvas remains light regardless of OS preference. Explicit light and dark section boundaries rebind semantic and compatibility aliases, including a nested light boundary inside dark. No global theme switch was introduced.
- Typography uses `next/font/google` with automatic local asset hosting: variable Manrope and Inter, plus IBM Plex Mono 400/500. The installed loader accepts `variable`, not custom weight range strings. Only approved weights are used by the tokens; mono is not preloaded. Build-time Google font access is required for an uncached build; browser requests stay local. Upstream OFL notices are supplied in `public/licenses/`.
- Fluid type interpolates between the specification's viewport endpoints and uses rem bounds. Responsive container, columns, gutters, spacing, measures, radii, borders, shadows and stacking levels are centralized. Motion values remain deferred to Phase 04.
- Global foundations provide semantic canvas, typography, inherited section colors, underlined links, visible separated focus, text wrapping and basic media/form inheritance. These are CSS foundations, not a production component library.
- The temporary `/dev/design-system` server route calls `notFound()` outside development. Its owning feature contains technical specimens and a small client island reading computed CSS values; no duplicated token values or production components. The homepage retains the Phase 01 technical heading.
- Playwright 1.66.1 is a dev-only dependency for repeatable font, layout, contrast and screenshot verification. It adds no production runtime dependency. QA uses installed Microsoft Edge on Windows; Chromium is supported elsewhere. Idle Next.js development indicators are hidden for clean preview captures.

### Contrast usage restriction discovered during validation

Of 66 tested color pairs, 64 meet their applicable thresholds. Light `link` and `success` (jade-700) on `surface-muted` (mineral-100) measure 4.203:1 and fail the 4.5:1 normal-text threshold. The baseline values are preserved; these two combinations are prohibited for normal text. They are not used for text in the preview. Use these roles on the default canvas or white surface; mineral specimens use `foreground`. The preview and implementation guide expose this restriction. Any future need for jade text on mineral needs a deliberate reviewed contextual alias or baseline revision.

Bright jade and decorative borders remain unsuitable as light-background normal text/required control boundaries, as stated in the specification. Overlays are opacity primitives without an assumed accessible text pairing; later compositions must validate their actual backing content. No disabled/control contrast or full WCAG conformance is claimed before components exist.

### Validation and review gate

Lint, strict typecheck, formatting, optimized build and browser QA are recorded in `PROJECT_STATUS.md`. QA checks actual custom font glyph rendering, ten viewport sizes, 200% text enlargement at 320/640px, keyboard focus/link behavior, nested theme inheritance, reduced motion, and production preview exclusion. The source and screenshots are review artifacts, not production copy approval. No Phase 02 commit, push or deployment is authorized or created. No Phase 03 work begins until requested.

### Tailwind naming contract

The content container is exposed as `max-w-content` (`--container-content`), while page padding is `px-page` (`--spacing-page`). Keeping those names distinct avoids Tailwind resolving a maximum width through the spacing namespace. Layer values are registered once in the theme and consumed by the custom `z-*` utility. Browser QA checks compiled utility output, not just custom property declarations.

## Phase 02 owner approval

Owner approved Phase 02 and authorized its local checkpoint before beginning Phase 03. Checkpoint message: feat: implement Phase 02 design foundations. Phase 03 is separately authorized in ordered milestones 03A through 03E.
