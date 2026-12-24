# CubixByte — Development Architecture (Phases 01–04)

Status: Phases 01–03 are checkpointed. Phase 04 motion foundations and a development-only procedural visual are authorized. Production homepage, service content and later phases remain gated.

## 1. Stack and setup
- Next.js App Router + React + TypeScript (strict), with src/ directory and @/* alias pointing at src/.
- Tailwind CSS: configure only the compatible baseline; defer semantic tokens/theme mapping to Phase 02. Use the selected major version's configuration conventions.
- ESLint with framework-compatible rules; formatting with Prettier or existing repository formatter (choose one, not competing formatters).
- Use the existing package manager/lockfile; if new repository, npm is a simple default. Lockfile must be versioned. Record exact Node and dependency versions after inspecting compatibility. Prefer maintained stable versions; use official documentation for changed setup.
- Git; README with install, dev, lint, typecheck, build commands; .gitignore for local dependencies, artifacts and secrets. Preserve existing project config. No new remote or deployment.
- Do not initialize shadcn, install icon/motion/3D libraries, Storybook or analytics in Phase 01. Add only when a later approved phase requires them.

## 2. Planned structure
This is a target organization, not a demand for empty files. Create only necessary scaffold files now; other directories may be documented in README instead of filled with placeholder files.

```text
AGENTS.md
README.md
docs/
  ARCHITECTURE.md
  PROJECT_STATUS.md
  DECISION_LOG.md
  # Later: design system, sitemap, section/component specs, motion
src/
  app/
    layout.tsx              # HTML/body; eventually shell + main
    page.tsx                # Minimal scaffold now
  components/
    ui/                     # Accessible primitives and variants
    shared/                 # Reusable patterns across features
    shell/                  # Header, navigation, footer, shell
    layouts/                # Scene, grids and reusable page templates
    motion/                 # Shared motion primitives/presets
    graphics/               # Graphic/3D wrappers and fallbacks
  features/
    home/components/        # Home-only sections
    services/components/
    industries/components/
    work/components/
    company/components/
    contact/components/
  styles/                   # Global CSS, later tokens and theme styles
  config/                   # Site metadata, navigation, feature config
  content/                  # Typed approved content modules/records
  hooks/                    # Truly shared hooks
  providers/                # Shared providers when needed
  lib/                      # Pure helpers and infrastructure
  types/                    # Shared types only
public/                     # Authorized static assets only
```

Dependency direction: routes -> feature sections/templates -> shared/layout/shell primitives -> UI/foundations. Shell consumes configuration and UI/shared, never a specific route's components. Shared UI does not import feature modules. Feature modules own feature-scoped hooks/types/data unless genuinely shared. No circular dependencies. Use named exports for reusable components; use framework-required defaults for routes/layouts; prefer explicit imports and avoid large indiscriminate barrel files.

## 3. Route composition contract (future)
A route may declare metadata, read typed content, perform server-side data loading and compose sections. Complex DOM, interactions, graphics and motion belong to owning components. Root layout is the single source of global shell and primary landmark. Do not add nested main elements to page routes.

Illustration only — not an approved homepage section inventory:

```tsx
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CapabilitiesSection />
      <FeaturedWorkSection />
      <FinalCTA />
    </>
  );
}
```

This example must not be implemented in Phase 01. Use one minimal, semantic scaffold page for the smoke test, e.g. h1 "CubixByte — Development scaffold" (temporary internal label, not final copy). No starter branding, generic template sections, external links, decorative assets or fictitious content. Keep it unstyled/minimally styled.

## 4. Future implementation rules
- Design tokens: primitive -> semantic -> component aliases, central CSS source and Tailwind mapping. Use the approved master design system only once Phase 02 starts.
- Content: approved briefs before sections; each repeated entity stored once in typed content, then consumed in templates. Use route params and data-driven rendering for detail pages after approved sitemap. No speculative routes.
- Components: shared library only where meaningfully reusable; maintain documented state and variants. Create a registry as components are introduced.
- Motion: shared durations/presets, scoped effects and static alternatives; no heavy package or canvas until needed.
- Rendering: server-first, client islands where interaction is required; no global state library absent a demonstrated need.
- Quality: accessibility/reduced motion, lightweight asset delivery and semantic SEO. Actual performance budgets and verified results introduced with the design implementation.

## 5. Phase 01 execution and acceptance
1. Inspect current files, Git status, runtime and package manager. If repository already exists, integrate rather than overwrite. Ask if an irreconcilable setup conflict exists.
2. Initialize compatible Next.js + React + TypeScript + Tailwind baseline. Set strict TypeScript and @/* alias. Choose one package manager and preserve existing lockfile.
3. Configure dev, lint, typecheck and build scripts; add a formatter/check script if no existing formatter. Use current supported lint integration rather than assuming a specific CLI.
4. Remove starter branding/marketing from the new scaffold only. Root layout and one minimal technical smoke-test route should work. No shell visuals, tokens, final typography or marketing copy.
5. Establish docs, README and .gitignore; initialize docs/DECISION_LOG.md with owner-approved decisions (phased workflow, Jade & Mineral direction, content-first, reusable architecture) and label exact dependency versions/formatter choice as implementation decisions.
6. Run lint, typecheck, format check if configured, build and local homepage smoke test when feasible. Record commands and outcomes; verify the route loads and any existing user changes remain intact.
7. Update PROJECT_STATUS.md honestly and stop at Ready for review. Provide concise change summary, exact verification, dependency choices, any blockers and a suggested Git checkpoint; do not commit unrelated changes or push/deploy.

Phase 01 is complete only when the repository baseline is verified and the owner reviews it. Passing build does not authorize Phase 02.


## 6. Phase 02 foundation ownership

Authoritative visual baseline: `docs/CUBIXBYTE_MASTER_DESIGN_SYSTEM_V1.0.md`.
Implementation contract and usage restrictions: `docs/DESIGN_SYSTEM_IMPLEMENTATION.md`.

- `src/styles/tokens.css`: primitive values and foundation scales; the only raw color source.
- `src/styles/themes.css`: scoped light/dark semantic roles, compatibility aliases, responsive layout bindings and Tailwind v4 integration. Queries reference the declared Tailwind breakpoint tokens through `@variant`.
- `src/styles/fonts.ts`: single Next font-loader instance per family, consumed by root layout.
- `src/styles/globals.css`: imports and global semantic/typographic/focus foundations; no feature styles.
- `src/features/design-system-preview/`: temporary feature-owned technical fixtures; never import from production UI. The small TokenValues client boundary reads actual computed CSS rather than duplicating values.
- `src/app/dev/design-system/page.tsx`: composition-only route with a development environment guard; production renders 404 without preview content. Root layout continues to own the only main landmark.
- `scripts/verify-design-system.mjs`: development browser QA and screenshot capture. Results under `docs/qa/phase-02/` record coverage and limitations.

No production shared primitives, navigation, homepage sections or motion are introduced by Phase 02. Promote components only when their later approved contracts exist.


## 7. Phase 03 shell and UI ownership

- `components/ui/`: shadcn-derived native foundations and Radix interaction primitives. UI modules import only foundations/helpers and sibling primitives, never shell/config/features. Dialog owns modal lifecycle; Sheet aliases it rather than duplicating behavior. ThemeScope propagates explicit section theme through portals.
- `components/shared/Container.tsx`: the sole content container; uses existing layout dimensions and includes padding in its maximum width.
- `components/shell/`: server SiteShell/Footer/MainContent/SkipLink and client Header/DesktopNavigation/MobileNavigation. Shell consumes typed navigation and UI/shared, never feature fixtures. BrandLink is the shared approved plain-text fallback until the real asset exists.
- `content/services.ts`: the single service/category label, ID, slug and readiness inventory. `config/routes.ts` derives service routes and owns core/pattern contracts. `config/navigation.ts` owns order, shell wording, filtering, destination mapping and future breadcrumb entries. No route arrays or copy are duplicated in presentations.
- Publication requires BOTH published status and approved-content readiness. The technical homepage remains draft. Current public shell has no marketing links; planned route contracts do not create pages. Optional/policy/collection contracts remain gated metadata.
- The root layout remains the single HTML/body/font document. Its URL-neutral `(site)` child layout delegates the public shell and primary landmark to SiteShell. Isolated development token/UI previews delegate to the same MainContent contract without shell. `/dev/shell` composes exactly one SiteShell for the full fixture. This implements the root's landmark responsibility by delegation; no page duplicates a main landmark.
- Development route guards precede rendering or search-parameter inspection. Planned links resolve only inside the shell inspector; production guards cannot be enabled by a public flag.
- SiteHeader has the only responsive-fit observer; both navigation presentations consume that result. Non-modal Popover handles desktop dismissal; shared Dialog/Sheet handles mobile modal lifecycle. Navigation links close through the same NavLink callback contract. Header is keyed by active route to clean up open state on browser history navigation.
- Component dimensions in `styles/component-tokens.css` are derived aliases of existing approved values. Palette/typography/spacing definitions are not changed. No motion engine, animate package, CMS or form endpoint is added.

The public root URL remains `/`; no service/contact/policy/collection stub route is created. See `COMPONENT_REGISTRY.md`, the approved sitemap/shell specification and actual QA results for contracts and coverage.

## 8. Phase 04 ownership

`styles/motion.css` is the canonical motion-token source. `components/motion/` owns policy, DOM reveal wrappers, pure math and the scoped GSAP scroll adapter. `components/graphics/` owns the procedural model/settings, WebGL engine and GSAP controller. Neither layer imports preview features or routes. The model is independently CPU-testable; artwork scene units are local parameters, with colors read from existing primitives.

`features/motion-preview/` composes technical fixtures. Guarded `/dev/motion` and `/dev/visual-capture` remain thin routes returning 404 in production. Static posters are original review assets; capture reuses the real model rather than maintaining another illustration.

Motion owns DOM opacity/translation/clipping. GSAP owns model progression and native scroll reading. Three has no independent animation clock. Feature-scoped providers and dynamic opt-in keep the new runtime out of the public scaffold. No homepage integration. See MOTION_DESIGN_SYSTEM.md and COMPONENT_REGISTRY.md.

## 9. Phase 05A homepage preview ownership

`content/home.ts` owns typed copy and CTA route IDs; `config/assets.ts` owns typed artwork metadata. `features/home/components/` owns the server HomeHero section, replaceable decorative artwork and composition styles, importing shared/UI/motion foundations without modifying their data ownership. `features/home-preview/` assembles these with SiteShell. The thin `/dev/home` route guards before rendering; the production site layout/root is unchanged.

Route metadata may supply a typed previewPath; the shared navigation resolver uses it only in development preview mode. Unavailable destinations continue to use the existing status inspector. Canonical URLs and publication/readiness requirements are unchanged. Content preview status is additionally enforced by HomeHero itself. No final artwork or production content is implied by a successful build.

Only decorative artwork enters the existing small motion client boundary; text/actions are server-rendered. The hero does not import graphics, GSAP, Three or initialize canvas. See CONTENT_REGISTRY.md and COMPONENT_REGISTRY.md for exact content and APIs.

## 10. Phase 05B directory ownership

ServicesPreview is a server section in `features/home/components/`, consuming typed home descriptions and shared navigation groups. It owns only its editorial composition CSS and optional decorative visual slot; it does not own copies of service names, category labels or URLs. ThemeScope supplies existing forest semantics to shared primitives. HomePreview composes Hero followed by ServicesPreview; the guarded route remains unchanged.

The hero and expertise section share HOME_EXPERTISE_ID in typed content. Native InPageLink in the existing UI link module reuses link styling while preserving browser anchor focus/history and scrolling. The target supplies token-based scroll margin and a programmatically focusable section. No custom scroll observer/handler, new dependency or graphics import is introduced. Production content/readiness gates remain unchanged.


## 11. Phase 05B spatial refinement ownership

ServicesPreview keeps server publication/navigation resolution. CapabilityExperience owns only controlled tab state, receiving server-rendered CapabilityContent nodes and shared groups. CapabilityNavigation composes existing Tabs and Button. CapabilityArtwork renders one dimensioned static responsive image using the generated manifest through config/assets.ts. No service inventory or URL logic is duplicated.

Original artwork lives in assets/originals; scripts/optimize-expertise-artwork.mjs encodes public/images/expertise variants and one manifest. No artwork rendering engine is imported. No-JS SSR exposes all panels; enhancement hides inactive content accessibly. InPageLink is a small client helper for router-synchronized fragment focus, normal scrolling and server anchor fallback. Homepage route and hero remain composition-only and unchanged respectively.


## 12. Hero scene ownership

HomeHero remains a server section composed by unchanged HomePreview. HeroArtwork owns static responsive picture/preload markup only. config/assets.ts consumes the generated hero manifest for typed desktop/mobile metadata. scripts/optimize-hero-artwork.mjs reads the preserved source PNG and performs deterministic resize/crop/encoding to public/images/hero. There is no scene engine, placeholder geometry or new package.

Primary art, headline and CTA DOM stay outside animation wrappers. Only the supporting paragraph uses the existing isolated motion boundary. Asset dimensions reserve layout; mobile crop and desktop composition are separate responsive decisions in the feature style/asset configuration. Existing publication guards, navigation resolver and approved expertise source remain unchanged.


## 13. Phase 05C objectives ownership

src/content/business-objectives.ts owns exact objective copy, stable BusinessObjectiveId values and ordered ServiceId relationships. BusinessObjectives is the server boundary resolving all service/contact navigation via the existing sitemap resolver, then composing an ivory header and ObjectiveExplorer with server-rendered ObjectiveRecommendation nodes. No route, service label, canonical URL or form endpoint is duplicated.

ObjectiveExplorer owns only radio selection/enhancement, using shared RadioGroup/Button behavior and useProgressiveSelection. ObjectiveNavigation owns the clustered choice presentation; ObjectivePathway owns decorative SVG coordinates and reduced-motion highlighting; feature CSS owns the mineral workspace silhouette. The shared hook is also consumed by CapabilityExperience with unchanged layout/copy. UI contrast roles are centralized in the shared variant source.

HomePreview composes Hero, ServicesPreview, BusinessObjectives in that order. The route and public technical root remain unchanged. Contact CTA data reserves an objective ID without submission/persistence. Complete static SSR panels are progressively enhanced into one recommendation. No new asset, animation library, rendering engine or later section. Development performance optimization remains explicitly deferred.


## 14. Phase 05D project showcase and restricted media ownership

content/projects.ts owns approved project IDs/slugs/copy and screenshot references. routes.ts derives planned CaseStudyDetail records; navigation/breadcrumbs share these records. No Work/case page is generated. features/home/components/selected-work composes reusable components/work/ProjectShowcase and ProjectScreenshot in featured/compact variants, after BusinessObjectives in HomePreview. The route remains composition-only.

Original PNGs and optimized WebP live under ignored assets/private-work, not public or static image imports. scripts/optimize-work-screenshots.mjs creates full-interface responsive encodings and a non-sensitive generated dimension/hash manifest. Restoring this private local source library is required for screenshot previews in another checkout; it is intentionally not pushed or bundled as public media. Current policy is development-only/pending public clearance.

The thin /dev/work-assets/[assetId]/[width] handler delegates to lib/server/work-screenshot, which checks environment before params/files, then serves exact allowlisted variants with no-store/nosniff. Public Next image optimization accepts only existing approved /images/** and /visuals/** collections; /dev media cannot enter that proxy/cache. Production returns 404 for every pending media URL. Promotion to public delivery requires an explicit future clearance decision and implementation; current component reuse does not bypass the gate.

ImageReveal/MotionProvider remain the only client motion boundaries; project layout/copy/media metadata are server-owned. Private review captures are ignored under docs/qa/phase-05d/screenshots. Captures made by unrelated legacy full-page hero QA hide SelectedWork's pending images via capture-only styles to avoid writing them into tracked historical captures. No continuous clock, WebGL, new dependency or later section.
