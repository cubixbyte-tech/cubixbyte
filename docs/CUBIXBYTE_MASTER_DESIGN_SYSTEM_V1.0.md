# CubixByte — Master Design System v1.0

**Creative direction:** Spatial Intelligence  
**Brand identity:** Jade & Mineral  
**Status:** Approved creative direction; v1 implementation baseline. Validate in a representative desktop/mobile prototype before freezing all visual values.  
**Audience:** Designers, Codex, frontend engineers, motion designers and content creators.  
**Scope:** Public-facing global B2B technology agency website, with reusable brand applications for marketing.  
**Target market:** USA, UK and Europe; startups, SMEs and enterprises.  
**Primary goals:** Qualified project enquiries, brand credibility and demonstration of technical capabilities.

## 1. Mandatory design principles

1. Light, premium, art-directed and architectural. The website should feel like a curated digital exhibition, not an off-the-shelf agency template.
2. Use original high-fidelity modular structures inspired by the existing CubixByte logo: jade glass, porcelain, frosted acrylic and restrained brushed metal. Do not reuse competitor artwork or recreate their interfaces.
3. Creative spatial composition is the default for narrative sections. Use conventional layouts only where clarity benefits (e.g. forms, articles, comparison tables).
4. Motion communicates structure, change, relationships or feedback. Content remains available when animation, JavaScript enhancement or WebGL is unavailable.
5. Clear business outcomes, genuine case evidence and intuitive navigation take priority over spectacle. No fabricated logos, testimonials, metrics or certifications.
6. Reusability is mandatory at token, primitive, shared-component, shell, template, section and motion levels. Do not duplicate code or invent new token values to implement a single page.
7. Every page has its own meaningful composition within a unified system; diversity is achieved by composition and variants, not by inconsistent UI.
8. Use concise, human, professional English. Avoid filler labels, arbitrary section numbering and meaningless technical annotation.

### Research influence

| Reference | Principle to study |
|---|---|
| [SpiderHunts](https://spiderhunts.com/) | Creative experience, content placement, navigation and services |
| Arbor visual reference supplied by owner | Art-directed immersive spatial composition and premium materials |
| Cube visual reference supplied by owner | Detailed modular geometry and physical material quality |
| [Clay](https://clay.global/) | Editorial portfolio and premium art direction |
| [Linear](https://linear.app/) | Consistent interaction and component refinement |
| [Netguru](https://www.netguru.com/) | Service taxonomy, proof and enquiry UX |
| [DEPT](https://www.dept.global/) | Outcome-first positioning |
| [Locomotive](https://locomotive.ca/) | Creative engineering and storytelling |

These are inspiration sources, not a license to copy. Desktop observations were sampled previously; full mobile, motion and performance benchmarking is not completed.

**Explicit rejection:** Generic left-text/right-cube hero, plain repeating three-column cards, excessive glow, gratuitous gradients, logo replacements, scroll hijacking, superficial technical decoration. 

## 2. Brand expression

**Brand name:** CubixByte (use this casing in copy).  
**Positioning:** End-to-end partner connecting engineering, AI, design and digital growth.  
**Voice:** Confident, precise, approachable, internationally understandable.  
**Logo:** Use the owner's original geometric mark as the source. Recolor to Jade & Mineral only with approval; supplied or generated concept marks are not production logos. Prepare SVG, mono, inverse, icon-only and favicon assets, preserve proportions and clear space (at least half the mark's height on each side until official logo guidelines are set). Do not stretch, distort or add random effects.

### Design direction by application

| Application | Approach |
|---|---|
| Website | Ivory gallery atmosphere, forest text, jade accents; selected dark forest scenes |
| Social posts | Bold editorial headlines, high contrast jade/forest blocks, modular crops, restrained logo |
| Stickers/merch | Original silhouette geometries, tactile materials, mono and inverse options, legible print sizes |
| Presentations | Light canvas, repeatable editorial grids, real evidence, consistent diagram system |
| Project imagery | Use actual project assets with permission; label concepts and anonymized work honestly |

Proposed website color balance: 70% ivory/white, 15% minerals, 10% forest and 5% jade. This is art direction, not an enforced CSS ratio. Campaigns may use more jade. Brand color print equivalents must be proofed rather than treating screen HEX as a universal print match.

## 3. Token architecture

Maintain three levels: primitive values, semantic roles and component aliases. Components reference semantic tokens by default; tokens are defined centrally and exposed through CSS variables and the chosen Tailwind version's theme mapping. Keep Figma variable names aligned. No raw HEX or arbitrary utility values in page or component code except documented one-off artwork.

### 3.1 Color primitives

| Token | HEX | Use |
|---|---|---|
| jade-500 | #00B87A | Signature artwork, high-impact surface |
| jade-700 | #007A53 | Strong interactive foreground and primary button |
| forest-800 | #122B24 | Main light-theme text |
| forest-950 | #0C211A | Dark theme canvas |
| ivory-50 | #F6F7F1 | Default light canvas |
| mineral-100 | #DDE6DC | Quiet surfaces |
| white | #FFFFFF | Elevated/light surfaces |
| slate-600 | #52645B | Secondary light-theme text |
| border-200 | #D5DDD6 | Decorative dividers |
| forest-900 | #16352A | Dark elevated surface (new baseline) |
| forest-600 | #456757 | Dark decorative border (new baseline) |
| jade-800 | #006544 | Primary hover (new baseline) |
| jade-900 | #005438 | Primary pressed (new baseline) |
| jade-300 | #62DAB0 | Dark-theme link hover (new baseline) |
| red-700 | #B42318 | Light error text |
| amber-800 | #854D0E | Light warning text |
| blue-700 | #175CD3 | Light informational text |
| red-200 | #FECACA | Dark error text |
| amber-200 | #FDE68A | Dark warning text |
| blue-200 | #BFDBFE | Dark informational text |

### 3.2 Semantic mapping

| Semantic variable | Light | Dark |
|---|---|---|
| --background | ivory-50 | forest-950 |
| --foreground | forest-800 | white |
| --surface | white | forest-900 |
| --surface-muted | mineral-100 | forest-900 |
| --muted-foreground | slate-600 | mineral-100 |
| --border | border-200 | forest-600 |
| --control-border | slate-600 | mineral-100 |
| --brand-accent | jade-500 | jade-500 |
| --primary | jade-700 | jade-500 |
| --primary-foreground | white | forest-950 |
| --primary-hover | jade-800 | jade-300 |
| --primary-pressed | jade-900 | jade-500 |
| --link | jade-700 | jade-500 |
| --link-hover | jade-800 | jade-300 |
| --focus-ring | jade-700 | jade-300 |
| --success | jade-700 | jade-500 |
| --warning | amber-800 | amber-200 |
| --danger | red-700 | red-200 |
| --info | blue-700 | blue-200 |
| --overlay | forest-950 at 48% opacity | forest-950 at 72% opacity |

Dark sections use section-scoped theme tokens (e.g. data-theme="dark"); the default public-site canvas remains light. Do not introduce a global theme switch unless separately requested. Component states inherit the active section. Use semantic aliases for shadcn base components (background, foreground, primary, muted, border, ring and destructive) instead of a parallel palette.

**Color contrast spot-checks:** white on jade-700 = 5.37:1; jade-700 on ivory = 4.99:1; forest-800 on jade-500 = 5.83:1; slate-600 on ivory = 5.85:1; forest-950 on jade-500 = 6.52:1. Bright jade on white is only 2.58:1; decorative border on white is only 1.39:1. Thus neither is suitable for normal text or a required control boundary on white. Use control-border for identification and a visible focus ring with contrasting separation. These are mathematically calculated opaque-color pairs, not complete WCAG conformance tests. Check hover, focus, overlays, imagery, disabled controls, and dark variants during implementation.

## 4. Typography

Fonts: **Manrope** display/headings (400–700 as needed), **Inter** body/UI (400–600), **IBM Plex Mono** for genuinely technical labels only (400–500). Use locally hosted optimized variable font assets if licensing allows; keep fallbacks. Suggested fallback stacks: Manrope/Inter/system sans; IBM Plex Mono/ui-monospace/monospace.

| Token | Desktop max | Mobile min | Weight | Leading |
|---|---:|---:|---:|---:|
| display | 96px | 48px | 600 | 1.05 |
| h1 | 72px | 40px | 600 | 1.08 |
| h2 | 56px | 32px | 600 | 1.12 |
| h3 | 40px | 28px | 600 | 1.15 |
| h4 | 28px | 22px | 600 | 1.2 |
| h5 | 22px | 18px | 500 | 1.25 |
| body-lg | 20px | 18px | 400 | 1.6 |
| body | 16px | 16px | 400 | 1.6 |
| small | 14px | 14px | 400 | 1.5 |
| label | 12px | 12px | 500 | 1.4 |

Use fluid clamp values between 390px and 1440px with rem endpoints, not independent ad hoc breakpoints; for display, a starting formula is clamp(3rem, calc(1.886rem + 4.571vw), 6rem). Keep text legible at zoom and small screens; check longer titles. Display tracking -0.04em; headings -0.02em; body normal; optional technical label +0.03em. Text measure 55–75 characters for articles, 45–65 for narrative sections. One descriptive h1 per page; semantic heading order independent of visual size.

## 5. Layout, spacing and surfaces

| Layout | Desktop >=1024 | Tablet 768–1023 | Mobile <768 |
|---|---:|---:|---:|
| Reference canvas | 1440 | 768 | 390 |
| Columns | 12 | 8 | 4 |
| Page inline padding | 64px | 32px | 20px |
| Gutter | 24px | 20px | 16px |
| Section vertical padding | 128px | 96px | 64px |

Content container max-width 1440px INCLUDING padding; use a separate full-bleed Scene wrapper for art-directed backgrounds and media. At 1920px+ preserve readable text rather than enlarging everything. Test also at 320px. Breakpoint tokens: 480, 768, 1024, 1280, 1440, 1920px; use mobile-first queries.

**Spacing scale (px):** 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128, 160. Semantic aliases: inline gap 8, control padding 12/16, card gap 24, block gap 32/48, section gap 64/96/128. Do not compound full section spacing between siblings; section owns its own block padding.

**Radius:** 0, 4, 8, 12, 16, 24px, full (9999px). Default sharp architectural sections; inputs 8px; media 12px when framed; buttons full for primary actions; dialogs 16px. Avoid uniformly rounded cards. 

**Border:** hairline 1px; emphasis 2px; focus ring 2px plus offset.  
**Elevation:** none (default); raised = 0 8px 24px rgba(12,33,26,.08); overlay = 0 16px 48px rgba(12,33,26,.16). Shadows mostly derived from real artwork lighting.  
**Layer order:** base 0, scene 10, sticky 20, navigation 30, popover 40, overlay 50, dialog 60, toast 70. Keep stacking contexts intentional and background effects non-interactive.

## 6. Component system and ownership

Build the base primitive once from accessible native HTML or a selected shadcn/Radix primitive; wrap only where brand variants or behavior add value. Use typed props and documented variants; do not fork a shared component into page copies.

| Layer | Directory | Responsibility |
|---|---|---|
| Foundation | styles/, config/ | Semantic tokens and global configuration |
| UI primitives | components/ui/ | Button, Link, Input, Textarea, Select, Checkbox, Radio, Badge, Accordion, Tabs, Dialog, Sheet, Tooltip, Separator, Skeleton, Toast |
| Shared | components/shared/ | Container, Section, SectionHeading, CTAGroup, MediaFrame, CaseStudyCard, ServiceLink, Breadcrumb, EmptyState, ErrorState, Testimonial |
| Shell | components/shell/ | Header, desktop mega menu, mobile drawer, SiteFooter, skip link |
| Layouts | components/layouts/ | EditorialGrid, Scene, ArticleLayout, ServiceTemplate, IndustryTemplate, CaseStudyTemplate |
| Motion | components/motion/ | Reveal, Stagger, StickyScene, TextReveal, MotionProvider, reduced-motion policy |
| Graphics | components/graphics/ | Signature brand modules, image/3D wrappers, optimized static fallbacks |
| Features | features/<feature>/components/ | Page-specific compositions using the above |
| Routes | app/ | Route entry, metadata/data wiring and section composition only |

### Component contracts (starting inventory)

- Button: primary, secondary, outline, ghost, danger; sm 36px, md 44px, lg 52px min-height; icon-only accessible label. States default, hover, pressed, focus-visible, disabled, loading. Provide 44px practical target size on touch.
- Link: inline (visible underline or other non-color cue), navigation, editorial arrow; accessible name describes destination; anchor for navigation, button for actions.
- Form fields: persistent label, hint, required/optional indicator and field-specific error association; min-height 44px. States valid, invalid, disabled, loading and success. Never use placeholder as sole label.
- Cards: case-study editorial, service link, testimonial. Use data props, optional media and a single clear interaction; no nested interactive controls inside links.
- Navigation: desktop mega menu grouped by pillar; keyboard opening/closing with Escape and focus return; mobile drawer with progressive disclosure, accessible scroll and direct primary CTA. No hover-only discovery.
- Tabs, accordion, filters: semantic selected/expanded state, keyboard support, empty state, clear controls. Avoid unnecessary tabs hiding core content.
- Modals: focus trap, restoration and Escape dismissal where appropriate; use dialog for short tasks, routes for deep multi-step content.
- Media: descriptive alternative text where informative, empty alt for purely decorative images; aspect ratio or intrinsic dimensions reserved before load; caption/controls for video when appropriate.

Each component must document API, supported themes, responsive behavior, states, examples and accessibility behavior. Add Storybook stories or equivalent visual fixtures before widespread reuse.

## 7. Section composition grammar

These are reusable composition patterns, not the final homepage inventory:

- **Immersive Scene:** spatially integrated headline/CTA and a dominant original visual. Maintain a text-safe zone and responsive reflow; no exact competitor hero recreation.
- **Editorial Statement:** oversized meaningful typography and negative space.
- **Capabilities Explorer:** service categories with contextual imagery, accessible active state and detail links.
- **Sticky Narrative:** sequential evidence/diagram with captions and native scroll; mobile becomes a normal stacked sequence.
- **Selected Work Gallery:** varied project proportions and explicit outcome headlines; no fabricated results.
- **Process Diagram:** real steps and relationship labels, not decorative data.
- **Proof Section:** approved client logos, testimonials or documented metrics; omit if unavailable.
- **Article/Insights:** editorial typography, featured articles and accessible filters.
- **CTA/Enquiry:** one primary action, clear expectations and email alternative. Label forms and show success/error states.

Every section has a single owner, a clear purpose, theme contract, semantic heading, reusable layout where meaningful and a documented mobile behavior. Keep content in typed feature data or content modules; avoid duplicate marketing copy across pages. Prefer section composition over excessive abstraction; promote a feature component to shared only when its contract is genuinely reusable.

## 8. Motion and 3D foundations

| Token | ms | Typical use |
|---|---:|---|
| feedback | 100 | Press/focus response |
| micro | 180 | Hover and small state changes |
| component | 300 | Disclosure, menu, dialog |
| reveal | 600 | Section entrance |
| page | 800 | Optional route transition |
| signature | 1200 | Modular transformation |

Easing tokens: standard cubic-bezier(.2,.8,.2,1); enter cubic-bezier(.16,1,.3,1); exit cubic-bezier(.4,0,1,1); linear for progress only. Preset stagger 60ms (max group delay 240ms). Shared reveals start from a restrained 16–24px displacement. Do not hide content indefinitely waiting for an entrance animation.

Motion tiers: CSS for simple states; Motion for reusable component transitions; GSAP/ScrollTrigger only for advanced scenes; R3F/Three.js only for selective signature 3D. Optional Lenis requires demonstrated benefit and must not interfere with keyboard, anchor, touch or browser history. Never animate the same property with two engines. Centralize motion presets, reduce-motion policy, breakpoints and cleanup; dispose scenes/listeners on unmount. Render a static poster by default and lazy-load the interactive enhancement. Stop offscreen rendering, limit DPR and offer reduced-motion/fallback mode. Ensure CTA, navigation and main content are available before the scene loads. No forced intro or blocking preloader.

3D/material guidance: original modular lattice, jade glass, frosted acrylic, warm white porcelain, subtle brushed metal, realistic directional light, consistent scale and soft shadows. Build a coherent family for Engineering, Intelligence, Experience, Growth and Delivery. No generic floating cube clip-art or uncontrolled particle effects. Responsive artwork may be recomposed rather than cropped. Provide static WebP/AVIF poster and descriptive captions only if informative; motion must not obscure text.

## 9. Codex implementation architecture

Suggested React/Next.js App Router + TypeScript, Tailwind, shadcn/Radix, Lucide, Motion, selective GSAP, optional R3F; Storybook for UI fixtures and Blender for asset production. Versions, package choices and compatibility must be confirmed at project initialization. No blanket dependency installation. Use cn() centrally for class composition.

```text
src/
  app/                  # Layout, metadata, route-level composition
  components/
    ui/ shared/ shell/ layouts/ motion/ graphics/
  features/
    home/components/
    services/components/
    industries/components/
    work/components/
    company/components/
    contact/components/
  styles/               # tokens.css, themes.css, globals.css
  config/               # site, navigation, typed public configuration
  content/              # typed content and case study records
  hooks/ providers/ lib/ types/
```

Root layout owns HTML/body, providers, skip link, SiteHeader, single main landmark and SiteFooter. Nested route layouts must not duplicate the global shell or create nested main landmarks. Page files may import components, load data, set metadata and compose sections. Keep visuals, state, effects, event handlers and animation timelines in their owning feature/shared components. Route content must not import other route components. Prefer server rendering; isolate client-only UI in small boundaries. Keep forms and server operations separate from visual primitives.

```tsx
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CapabilitiesSection />
      <FeaturedWorkSection />
      <IndustriesSection />
      <DeliveryProcessSection />
      <InsightsSection />
      <FinalCTA />
    </>
  );
}
```

This is a composition example, not a fixed homepage inventory. Root layout supplies the main landmark. Shared components must have no dependency on specific routes or page data; features may consume shared, primitives, layouts and foundations; shell consumes shared/primitives and site config. Avoid circular dependencies. Use semantic tokens, typed variants and centralized site navigation. Do not force universal section components with dozens of optional props. No inline duplicated styles, route-specific hardcoded token values or animation timelines in main pages.

## 10. Accessibility, performance and SEO

Targets: WCAG 2.2 AA, mobile-first usability, documented contrast checks, complete keyboard navigation and visible focus. Test 320px–1920px, 200% zoom/reflow, reduced motion, screen reader labels, menu/drawer focus, form validation and error recovery. Verify representative artwork overlays manually. Use clear hit areas (44px practical design target), no hover-only features or color-only status.

Core Web Vitals field goals at 75th percentile: LCP <=2.5s, INP <=200ms, CLS <=0.1, measured separately for desktop/mobile when enough real data exists. Set initial project budgets after prototype measurement (suggested: marketing route initial client JS <=200 KiB compressed excluding justified deferred enhancements; hero poster <=350 KiB desktop as a starting budget). These budgets are project proposals, not measured performance results. Lazy-load below-fold media, reserve aspect ratios, prioritize hero poster only when needed, defer WebGL and video, minimize fonts, avoid heavy JS for static sections. Use semantic content, canonical URLs, page metadata, OG assets and sitemap. No invented SEO results, privacy promises or legal compliance claims.

Reference standards: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Web Vitals](https://web.dev/articles/vitals). Use actual test results, not design intentions, to claim conformance.

## 11. Service taxonomy (working)

| Pillar | Scope confirmed by owner |
|---|---|
| Engineering & Platforms | Custom software, web, mobile, SaaS, e-commerce, cloud/DevOps |
| Intelligence & Strategy | AI and automation, IT consulting |
| Design & Experience | UI/UX, branding, graphic design |
| Digital Growth | SEO, digital marketing |
| Engineering Delivery | Staff augmentation |

Route inventory, content details, certifications, industries and portfolios are next-phase decisions. Do not invent extra offerings or pages.

## 12. Acceptance gate and governance

Before creating a new component or section, Codex must check existing registry and primitives, document any new contract, choose a reusable semantic token and preserve the existing direction. For each implementation milestone verify:
- [ ] Typecheck, lint, build and relevant automated tests succeed.
- [ ] No duplicated shell, equivalent component or raw route-level styling.
- [ ] Route files are readable section composition; reusable logic sits in owner module.
- [ ] All states and themes render; no clipping or horizontal overflow at target widths.
- [ ] Navigation, buttons, forms and interactive controls perform their advertised actions.
- [ ] Keyboard, accessible names, focus, reduced motion, fallback visuals and contrast checked.
- [ ] Actual desktop and mobile prototype reviewed; visual assets match approved brand.
- [ ] Performance and SEO checked with actual tools and evidence where available.
- [ ] No fake claims or unlicensed copied assets.

This file is the authoritative visual baseline. Changes to tokens or shared API are deliberate, versioned and recorded; page-specific exceptions need a rationale. Future docs must reference this system rather than redefine it: MASTER_SITEMAP.md, SECTION_INVENTORY.md, COMPONENT_REGISTRY.md, MOTION_DESIGN_SYSTEM.md, ARCHITECTURE.md, AGENTS.md, IMPLEMENTATION_PLAN.md.

**Open validations:** Original logo recolor and asset licensing; actual font/typography rendering on mobile; complete color/state contrast; desktop/mobile hero concept; production asset pipeline; package versions and actual performance. This specification establishes implementation rules but is not a coded design system or completed website.
