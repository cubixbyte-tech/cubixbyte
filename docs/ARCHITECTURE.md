# CubixByte — Development Architecture (Phase 01)

Status: proposed implementation baseline, authorized for repository initialization only. The master design system follows in Phase 02. Do not design pages, tokens, UI primitives, graphics, motion, service routes or final copy during Phase 01.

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
