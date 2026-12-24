# CubixByte — Decision Log

## CI and branch strategy — 2026-12-24

Owner-approved: use main as the sole default branch, a dedicated branch per page or infrastructure milestone, and one consolidated milestone commit rather than per-file commits. Review through pull requests before integrating into main. No deployment is authorized.

Implementation decisions:

- CI uses GitHub-hosted Ubuntu runners, the existing Node version in `.nvmrc`, npm 11.19.1 and `npm ci` for repeatable installs.
- Required quality gate proposed: lint, typecheck, formatting, motion unit tests and production build in one job named Quality checks. Pull requests against main and changes merged into main trigger validation; stale runs are canceled.
- The workflow has read-only repository permissions and no deployment credentials. Production publishing and screenshot clearance remain separate approvals. Private-media and browser visual tests remain manual for now.
- Require the quality check on main after the first successful run; do not claim enforcement until repository settings are verified.

## Phase 04 implementation decisions

Owner authorized motion foundations and an original development-only spatial prototype. Phase 03 checkpoint was created first as `b07d175`, including the verified three-column refinement and no Phase 04 code.

- One CSS source adopts the master motion durations/easings/stagger/distances. Motion reads values for DOM reveals; GSAP CustomEase reads the same curve for assembly. Motion owns DOM properties; GSAP owns normalized scroll/assembly; Three renders supplied state. No overlapping animation ownership.
- SSR/no-JS content is visible. Desktop WebGL requires opt-in. Mobile/reduced/no-JS/unavailable/lost-context modes remain static. Existing public UI is not animated and no mandatory intro is added.
- Runtime additions: Motion 15.0.3, GSAP 3.15.1, Three 0.188.0. Development: @types/three 0.188.0 and sharp 0.35.6. Lockfile records the tree. No R3F, Lenis or remote model asset.
- Original 78-element connected lattice: porcelain frames/spines/ribs, jade glass shelves/fins, frosted screens, metal joints and curved loops. Optical settings and lighting are artwork parameters, not another UI palette. Three's procedural environment supplies reflections, not competitor geometry.
- Posters are captured from the same deterministic model, separately framed for mobile. WebP captures: 40,954 bytes desktop, 23,862 bytes mobile. A focused 12.64-second WebM demonstrates assembly, forward/reverse scroll and reveals.
- Bounded DPR/transmission/shadow/environment settings and demand rendering. Observer/visibility pauses, full renderer/model/context disposal, scoped tween/ScrollTrigger cleanup and asynchronous cancellation protect lifecycle. Failed controller initialization releases its engine.
- Native scroll drives assembly then orientation without scroll interception or JavaScript pin spacers. Manual replay is finite and the next scroll update takes ownership again. No perpetual motion.
- CPU tests exercise model/state/materials/disposal without WebGL. Browser QA uses reproducible software WebGL, not device performance certification. Owner visual review and later real-device validation remain pending.

Final result: Ready for review. Lint, strict typecheck, formatting and optimized build passed. Three CPU tests and ten browser cases passed, including six widths, 200% text size, assembly/scroll, reduced motion, resource cleanup and unavailable/lost WebGL. Final production check returned root 200 with one main/no prototype; eight preview/planned requests returned 404 and both fallback assets returned 200. Exact evidence is in PROJECT_STATUS.md and the Phase 04 QA folder.

Phase 04 remains uncommitted. No Phase 05, homepage, push or deployment. Owner visual review and real-device performance validation remain pending.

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

- Owner review of Phase 03 UI and shell implementation.
- Production logo asset, actual page content, company/contact data and policies remain gated.
- Separate authorization for Phase 04 or later page implementation.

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

## 03A — UI primitives

Implemented shadcn-derived native primitives, Radix interaction primitives, Lucide, CVA and the single cn re-export. Central component aliases consume existing dimensions; palette unchanged. Sheet reuses Dialog behavior; overlay portals explicitly carry section theme. Mineral contrast restriction is enforced by foreground links and surfaced status/field components. Added registry and development-only UI fixture. Strict typecheck passed before showcase; integrated browser verification follows shell assembly. State: implemented, pending integrated review.

## 03B — Central route planning and availability

Implemented one typed route inventory: seven core contracts and thirteen service details derived from the single service metadata inventory, five stable category anchors, plus explicitly gated collection/optional/policy patterns. All marketing destinations remain planned; Home is draft/technical scaffold, not published marketing content. Header, mobile, footer and future breadcrumb helpers resolve IDs from this source. Public eligibility requires published plus approved-content. Preview-only links inspect the canonical destination inside /dev/shell; no destination stubs are created. Exact wording is preserved. Verification: static inventory count/labels checked against supplied table; strict typecheck follows. State: implemented, pending integrated review.

## 03C — Desktop header and Services disclosure

Implemented token-based sticky header and editorial Services panel using Radix non-modal Popover: ordinary navigation links, explicit click baseline, outside/Escape dismissal and focus return. A single ResizeObserver measures the actual header content against its container and the existing lg breakpoint; it falls back rather than clipping enlarged text. Header inverse theme is explicit; portals use the same theme context. Brand is plain text only in the technical preview; no logo invented. Shared NavLink consumes route entries and exact labels. Strict typecheck is run below; browser keyboard/responsive verification follows complete shell. State: implemented, pending integrated review.

## 03D — Mobile navigation

Implemented a reusable Sheet using the same navigation result as desktop. Nested Radix accordions expose Services then the five categories; CTA occupies its own non-overlapping footer region while link content scrolls. Modal behavior, focus trapping/restoration and scroll locking are inherited from the shared Dialog implementation, not reimplemented. Responsive presentation changes close the effective modal and release its lock. All links resolve through the same shared entry mapper. State: implemented, pending integrated browser review.

## 03E — Footer, shell and preview isolation

Implemented server SiteShell/Footer, shared Container/NavLink and a single MainContent/SkipLink contract. The root document retains HTML/body/fonts; a route-group layout delegates the public landmark to SiteShell, while isolated token/UI previews reuse MainContent without shell duplication. The full shell preview owns one SiteShell. This URL-neutral layout choice supports the requested isolated previews without nested main landmarks. Public mode currently has no approved published marketing route and therefore emits only skip link/main plus the existing technical scaffold; no empty nav regions or fake links. Full planned shell and destination inspection are development-only. Footer uses shared category anchors, exact labels, current-year ownership, and no unsupported contact/legal/social information. State: implemented, pending integrated checks and owner review.

## Phase 03 integration decisions and checkpoint record

Phase 02 approved checkpoint: `9f77b90` — `feat: implement Phase 02 design foundations`. It was missing and created before Phase 03 using only the known Phase 02 diff; the working tree was clean immediately afterward. Phase 03 remains uncommitted as requested.

- shadcn/ui new-york registry source was installed for six basic components, then adapted to existing semantic roles. Other primitives use the same Radix composition pattern; the source is owned locally, not a second visual system. Runtime additions: radix-ui 1.9.1, cn 0.5.2, class-variance-authority 0.7.1 and lucide-react 1.96.0; npm lockfile pins the installed tree. No advanced motion dependency.
- Buttons use existing primary roles and clear outlined danger semantics on an explicit surface. Link text uses foreground plus underline rather than the prohibited jade/mineral pairing. Semantic status badges supply a surface. No palette alias revision is needed.
- Proposed header baselines and control sizes are adopted for this review using derived aliases. At enlarged text, header height may grow to preserve content. Actual content-fit measurement, not a duplicated breakpoint table, controls desktop/mobile. Mega panel uses measured semantic padding/offset and available-height scrolling. No desktop scroll lock or hide-on-scroll behavior.
- Approved sitemap labels and paths are implemented as metadata only. No inferred industry list, project evidence, policy text, contact information or social destinations. The local inspector identifies the true planned canonical URL and status. Home is draft/technical, so even its planned brand link is omitted publicly until actual content is approved.
- Footer adopts the proposed forest treatment with a shared brand fallback, category anchors and explore/contact groups. Legal links are omitted until real policy routes become published. No separate promotional CTA/footer content was invented.
- Existing document layout delegates shell/landmark rendering through route-group layouts to satisfy explicit internal preview isolation while retaining one main landmark. This changes organization, not URLs, content scope or the token system.
- The full shell exposes an explicit inverse header fixture via its development query only. No public theme switch is introduced. Theme context crosses portal boundaries for select, popover, tooltip, dialog/sheet and toast.
- Browser tests found an enlarged-text tab-label overflow and an error description included in its field label. The shared wrapping rule and fixture label/description association were corrected. Keyboard tests now wait for asynchronous Radix state and exercise actual key down/up and Tab focus events rather than checking before a focus update settles.

State: implementation complete; integrated verification and owner review are recorded in PROJECT_STATUS.md. No Phase 03 commit/push/deployment or later phase is authorized by passing checks.

## Phase 03 final verification and review gate

Final result: Ready for review. All ordered sub-milestones are implemented. `npm run lint`, `npm run typecheck`, `npm run format:check` and `npm run build` passed. Full `npm run qa:phase03` passed with filter `all`: 16 cases, six shell widths, 200% enlargement, keyboard/focus/scroll lifecycle, themed portals, production gating and 40 displayed contrast samples (minimum 5.1606:1). Foundation regression `npm run qa:design-system` passed, retaining only the two known prohibited palette pairings, avoided by the new components. Screenshots and JSON evidence are in the respective QA folders.

Final production HTTP recheck: scaffold 200 with one main and no marketing navigation; all eleven preview/planned route requests 404, including a preview query, service detail and policy paths. Git whitespace check passed. Initial test-harness unused-variable warning was removed; final lint has zero warnings. No source change was required after the final application build.

Phase 03 owner approval and any future checkpoint remain pending. No Phase 03 commit, push, deployment or Phase 04 work. Remaining content/assets/policies are intentional future gates, not fabricated implementation details.

## Phase 03 checkpoint and refinement approval

Owner authorized Phase 03 checkpoint after the three-column menu refinement. Added a pure reusable contiguous balancing helper; no approved content/navigation configuration changed. Lint, typecheck, optimized build and full browser suite passed, including desktop three-column structure, enlarged text and menu behavior. Phase 04 is separately authorized by this request; no homepage or marketing content is authorized.

## Phase 05A — Homepage hero preview

Owner authorized the exact proposed headline, supporting copy and CTA labels for a development composition. This does not approve production publication. The content registry records the compact section brief, each copy decision and its source; no extra marketing labels or claims are added.

HomeHero is a server-owned feature section. The route composes HomePreview, existing SiteShell, typed content and typed artwork configuration. Existing semantic colors, display/body typography, Container and buttons remain canonical. The large primary action adds a backwards-compatible TextLink size prop backed by the existing button variant source. A 44px minimum target is applied to the inline secondary action using the existing control token.

The editorial display spans the scene above an offset architectural aperture. The original lightweight SVG is a disposable static placeholder, not final artwork, a logo or the Phase 04 sculpture. Its asset union supports replacement with a dimensioned approved image. No new dependencies, videos, models or WebGL initialization. Motion is limited to the existing decorative reveal; copy and CTAs are always statically present.

The approved sitemap's Contact and Services IDs remain the CTA destinations. Until actual pages are published they resolve to the existing guarded inspector, which makes no successful-consultation claim. The centralized home previewPath allows shared Home links to reach `/dev/home`; canonical `/` remains draft and unchanged publicly.

Client navigation testing found an existing Reveal teardown error: animation controls were updated after unmount. The shared cleanup now disconnects and stops only; live reduced-motion setup retains visible restoration. The complete hero suite covers client CTA navigation and return, reduced motion and no-JavaScript behavior with zero unhandled page errors.

All ten browser cases passed: eleven widths 320–1920px; 200% text enlargement at four widths; actual font rendering; keyboard/focus; contrast minimum 5.37:1 for primary text and 5.83:1 across decorative headline surfaces; absent artwork; reduced motion; no-JS; production isolation. A cold-cache 6x CPU/1.6Mbps development observation recorded FCP/LCP 1.112s, CLS 0.014 and zero WebGL. This is not production performance certification. Evidence is under `docs/qa/phase-05a/`.

Phase 05A is Ready for review, not approved. No subsequent sections, checkpoint, push or deployment. Existing Phase 04 changes remain uncommitted and preserved.

## Phase 05B — Expertise directory and Phase 05A checkpoint

Owner approved Phase 05A as a working composition, not final artwork, and authorized its local checkpoint. Prior commits 0b5f455/9f77b90/b07d175 verified; fresh Phase 05A lint, strict typecheck, formatting, build and ten browser cases passed. Created e199623 locally, including required shared Motion dependencies. The index package/lockfile excludes the existing prototype-only GSAP/Three/development additions; uncommitted Phase 04 graphics, capture assets, scripts and route work are preserved. No new Phase 04 approval is inferred.

The approved five descriptions, headline and CTA are centralized in typed home content keyed by existing ServiceCategoryId. ServicesPreview consumes navigation(mode).groups, the same resolver used by header/mobile/footer, retaining all thirteen exact names and canonical destinations. No new service inventory, URL construction or destination activation. The existing inspector remains the safe development link destination.

The new section uses the existing dark ThemeScope and semantic foreground/muted/border/primary tokens, Container and TextLink. Asymmetric editorial rows keep category descriptions and service lists visible, with no cards or mandatory interaction. The optional decorative visual slot reserves desktop space while collapsing empty mobile space; no artwork is created. Existing finite Reveal owns transform/opacity only; static and reduced-motion content remains complete.

Hero copy, typography and artwork composition remain unchanged. Its secondary action now targets the centralized expertise anchor as explicitly requested. Testing showed NextLink scrolled but did not focus the fragment target, so a native InPageLink was added to the existing link primitive module. It reuses the same link styles and browser focus/history/native scrolling; no duplicated scrolling logic or client effect. The focusable section has token-driven sticky-header scroll margin.

Phase 05B verification results are recorded in PROJECT_STATUS.md and docs/qa/phase-05b. Phase 05B is not committed; no subsequent sections, push or deployment.

Phase 05B final verification: Ready for review. Lint, strict typecheck, formatting and optimized build passed. Eight section cases, ten hero cases, sixteen shell/UI cases, foundation regression, three CPU motion cases and ten legacy motion browser cases passed. Legacy WebGL startup timed out during the first concurrent run; a full isolated rerun passed without code changes. Rebuilt production root remains technical (200, one main); all 21 guarded/unpublished requests return 404. Contrast and responsive/accessibility details and screenshots are recorded in PROJECT_STATUS.md. No Phase 05B commit, push, deployment or subsequent section.

## Phase 05B creative refinement

Owner approved the attached concept and actual jade/porcelain PNG. Replace the plain directory with the requested spatial interface, preserving ServicesPreview's guard, the hero and composition-only route. Do not ship the concept screenshot or reproduce its logo inside the section.

Selectors reuse shared Radix Tabs and Button, retaining one keyboard/touch state source. Contextual headlines are exact owner copy; descriptions, category titles, service names and URLs remain in their existing typed sources. The client experience receives server-rendered content nodes. No-JS content remains fully visible; hydration reveals only the selected panel. Existing Reveal owns finite opacity/transform; artwork is static.

Preserve original PNG byte-for-byte under assets/originals. Existing sharp tooling resizes/encodes transparent WebP at 480/768/1024/1312px without generation, tracing or recreation. The manifest feeds typed configuration once; optional capability overrides support future approved assets. Native responsive img/srcset intentionally serves already optimized files with exact width descriptors; one documented lint exemption avoids a second optimizer. No new dependencies, videos or WebGL.

Reference composition is adopted with selectors left, sculpture center and contextual content right. Forest behind text prevents illustration colors reducing contrast. Tablet/mobile reorganize the regions rather than shrinking the desktop overlay. No additional section/content.

Actual keyboard/back testing exposed a native-fragment/router-history mismatch: the homepage URL could return with inspector content. The existing InPageLink now uses NextLink navigation with onNavigate target focus, retaining normal browser scrolling and no-JS anchor behavior. The same keyboard/back case passes after this shared correction; no custom scroll driver.

Actual verification and review evidence follow in PROJECT_STATUS.md and docs/qa/phase-05b-refinement. No commit, push or deployment.

Refinement final result: Ready for review. All eleven section browser cases and an additional actual hover/focus state check passed; hero (10), shell/UI (16), foundation regression, CPU motion (3) and legacy motion browser (10) passed. Lint, strict typecheck, formatting and optimized build passed. Actual original/derivative metadata, contrast, responsive, reduced/no-JS, touch and throttling evidence is in docs/qa/phase-05b-refinement. Final production retains one technical main and returns 404 for all 21 preview/unfinished requests; four optimized images load 200. No new dependencies or later sections; no commit/push/deployment.

## Phase 05B approval/checkpoint and hero creative refinement

Owner approved Phase 05B based on desktop preview and verification. Rechecked twelve expertise browser cases, lint, strict typecheck, formatting and optimized build before modifying HomeHero. Created local checkpoint 1255055 (feat: implement Phase 05B spatial expertise section) in D:/company/cubixbyte. It includes approved expertise assets/components, shared anchor fix and central padding values used by the approved preview. Required sharp tooling is declared directly. Unrelated unapproved Phase 04 graphics/GSAP/Three/prototype work remains uncommitted; no push/deploy.

Use the supplied Emerald Core Cubical Network PNG as the actual hero artwork. Preserve its original bytes under assets/originals/signature-hero.png. Generate six optimized responsive WebP variants from that source, including a central-frame-preserving mobile crop. Manifest dimensions/crop metadata are canonical. No image generation, traced SVG, procedural geometry, WebGL, video or additional dependency.

Refine existing HomeHero rather than creating a second hero. The full-width scene dominates the upper field; oversized approved headline occupies the lower-left floor, actions below, supporting copy lower-right on wide screens. Mobile stacks an intentionally cropped scene and static readable content. Existing semantic ivory/forest colors and a floor blend maintain text contrast. Typography/navigation/buttons remain actual HTML. No additional copy and no redesign of the approved expertise section.

Primary art is eager/high-priority with responsive media preloads; browser checks require one matching request, avoiding duplicate desktop/mobile downloads. It is excluded from reveal animation to protect LCP. Only supporting copy reuses the existing finite reveal, with reduced/static alternatives. Publication gates and CTA destinations are unchanged.

Verification, actual development performance limitations and review evidence are recorded in PROJECT_STATUS.md and docs/qa/phase-05a-refinement. Stop after this refinement; no new hero checkpoint, later section, push or deployment.

Hero refinement final verification: Ready for review. Eight scene-specific cases, ten existing hero cases, twelve approved expertise cases, sixteen shell/UI cases, foundation regression, three CPU motion cases and ten legacy motion browser cases passed. Lint, strict typecheck, formatting and optimized build passed. Rendered scene-backed text minimum 11.45:1; primary image single High-priority matched request; cold-cache isolated development LCP 4.496s, image request 0.591s, CLS 0. These are development observations, not production CWV certification. Final production root remains technical; 21 preview/unfinished routes return 404, six new optimized assets 200, original source PNG not public. ServicesPreview source/styles remain identical to 1255055. No hero refinement commit, push, deployment or later section.

## Hero refinement approval and deferred performance

Owner approved the hero refinement for Phase 05C. The observed 4.496s (reported as 4.50s) development LCP is recorded as deferred performance optimization. Phase 05C must not run further performance investigations; it is limited to functional/quality checks for the business objectives explorer. Existing hero/asset measurements are retained as historical evidence, not rerun.

## Phase 05C - Business Objectives Explorer

Owner approved hero refinement and authorized a local checkpoint before section work. Created cc1a8a0 (feat: refine approved homepage hero scene) in D:/company/cubixbyte, including approved scene/assets and earlier verification. The observed 4.50s development LCP is deferred performance optimization, as explicitly instructed. This milestone runs functional/quality checks only; existing hero and expertise timing investigations are skipped and historical data retained. Unrelated Phase 04 work remains preserved/uncommitted.

Use one typed objective content module with stable IDs launch-product, modernize-systems, automate-operations, grow-presence and extend-team. Store approved headline/description/selector copy once and reference existing ServiceId records in the exact requested order. Server navEntry resolves all labels, canonicals and availability. Discuss this objective keeps the existing guarded contact destination; the selected ID is available as typed data-objective-id for future form integration, not a simulated or persisted enquiry.

The concept is implemented as real HTML controls and recommendation text in an ivory section with a mineral workspace and distinctive decorative silhouette. A clustered radio group fits exclusive goal selection and is deliberately distinct from the expertise tab-list layout. Shared RadioGroupItem gains asChild/custom children support; shared Button/TextLink gain a semantic contrast variant/tone to reuse the reference's forest selected/action treatment. All other consumers retain defaults. Required outlines use control-border and links use foreground, respecting the prohibited jade-on-mineral pairing. No extra visible label, badge or statistic.

An original lightweight inline SVG connects modular tiles using existing icons. Typed paths highlight the selected objective through finite token transitions; reduced-motion policy disables them. No new image asset, dependency, video or WebGL. Tablet/mobile rearrange the cluster, pathway and content. No-JS server output retains all recommendations.

A small typed useProgressiveSelection hook now owns the already existing SSR/enhancement selection pattern for both capabilities and objectives. The expertise visual layout, assets and copy remain unchanged. Native Radix arrow selection is tested using actual key-down/focus/check/key-up sequence, matching human input and the repository's existing test approach.

Only BusinessObjectives is added after ServicesPreview in HomePreview. The route remains composition-only and production publication guards unchanged. Current verification and screenshots are recorded in PROJECT_STATUS.md; no SelectedWork, Phase 05C commit, push or deployment.

Phase 05C final handoff: Ready for review. Nine explorer cases passed, with all five states at eleven widths plus resize-back; 200% text at four widths; measured text minimum 4.93:1; safe inspector navigation and stable IDs; keyboard/touch; reduced/static/no-JS and screenshots. Hero 9 and expertise 11 functional cases passed with their performance cases explicitly skipped. Shell/UI 16, foundations and CPU motion 3 passed. Lint, strict typecheck, formatting and optimized build passed; final production root remains technical and all 21 preview/unfinished requests return 404. No new performance investigation. An independently authored hero CSS change was preserved, present before the final build, and covered by a functional-only recheck. Phase 05C is uncommitted; no SelectedWork, push or deployment.

## Phase 05C owner approval and GitHub checkpoint

Owner authorized the Phase 05C implementation checkpoint and a normal push of the current master branch plus its completed ancestor checkpoints to https://github.com/cubixbyte-tech/cubixbyte.git. Scope excludes concurrent hero CSS edits and unrelated Phase 04 work/dependencies. Existing quality/functional verification is recorded above; no new development or performance investigation. Publication requires tracked/index/history checks for secrets, environment files, dependencies and build outputs before push. No force-push or deployment.

## Phase 05D - Selected Work authorization and asset review

Phase 05C approval/checkpoint already exists as 0bb5cb9 on main, with owner approval recorded inside the committed status document. It was verified before Phase 05D; no duplicate/empty checkpoint was created. Current milestone authorizes SelectedWork only, immediately after BusinessObjectives, without push or deployment. Existing unrelated Phase 04 work and user hero edits remain preserved.

Use the approved editorial reference as layout direction, not as a background or source of invented projects. Exact site copy is Ideas made real. / Explore our work. and the three owner-provided project names, categories and descriptions. Unblok is featured; Safawells and Seyloq are compact. No client, launch, testimonial, statistic or business-outcome claims added. Typed project records and three planned case URLs extend the central route catalog to 23 metadata records while preserving the original 20 core/service entries and service/navigation data.

Inspection found privacy-sensitive names/workspace/chat/payment information and unverified travel marketing counts/guarantees inside the supplied screenshots. Owner explicitly directed: preserve screenshots in development only; hold public use pending clearance. Therefore originals/optimized WebP remain Git-ignored and outside public, served through a width/ID allowlisted development-only handler. Production returns 404. The public Next image optimizer only accepts approved /images and /visuals collections, excluding development media and preventing proxy/cache exposure. Review screenshots are ignored too. No redaction, interface redesign, generation or claim substantiation is invented.

A concurrent owner edit changed Unblok to one issue screenshot with 16:10 framing. Owner confirmed leave it as it is. Preserve that edit: four displayed screenshots; the supplied roadmap remains a private optimized alternate. The reusable featured/compact showcase architecture supports the approved composition and future Work previews. Unpublished case studies are text/images, not clickable placeholders. Explore our work. resolves the existing development inspector; real Work/case pages stay unavailable.

Existing finite image reveals and lightweight hover motion are reused with reduced/static/no-JS behavior. No new dependency or rendering engine. Functional tests use localhost because the existing development-origin guard blocks 127.0.0.1 HMR; switching the test host restores hydration without weakening that guard. The restarted local development server remains on port 3000. Prior unhydrated runs are not treated as successful interactive verification.

Public screenshot clearance and case narratives remain future gates. Development LCP optimization remains deferred; no new timing investigation is part of this milestone. Final verification and private review captures are recorded in PROJECT_STATUS.md and docs/qa/phase-05d.

Phase 05D final verification: lint with zero warnings, strict typecheck, formatting and optimized build passed. Nine targeted cases plus 16 shell/UI and nine objectives regression cases passed. Private media paths remain ignored/untracked. Ready for review; no Phase 05D commit, push or deployment.

Owner authorized the Phase 05D checkpoint and non-force push to both main and master. Commit includes Selected Work and the preserved owner hero adjustment; separate Phase 04 prototype changes and historical recaptures are excluded. Tracked-path and credential-pattern inspection found no .env, node_modules, build outputs, private project screenshots or matching credentials.

Owner approved a separate checkpoint for the remaining Phase 04 prototype and dependency changes, followed by non-force synchronization of main and master. Reverification passed all three CPU motion tests and all ten Edge browser cases, lint with zero warnings, strict typecheck, formatting and optimized build. Dependency manifest/lock consistency and tracked-path/credential-pattern checks passed. Regenerated Phase 02/03 QA evidence remains local and excluded; private work screenshots and recording intermediates remain ignored. This checkpoint preserves the prototype and does not approve it as final homepage artwork.
