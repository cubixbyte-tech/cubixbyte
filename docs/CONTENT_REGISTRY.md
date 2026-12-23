# CubixByte — Content Registry

## home-hero / Phase 05A

Status: owner-proposed exact copy, authorized for development composition by the Phase 05A request. Production publication and subsequent sections are not approved. Canonical implementation: `src/content/home.ts`; this registry references that typed record rather than creating alternate copy variants.

### Section brief and exact inventory

Audience: founders and business decision-makers from the approved market definition. User need: understand the combined product/business capability and choose either an enquiry path or capability discovery. Business goal: direct relevant visitors toward consultation or services without unsupported proof claims.

| Stable content ID    | Exact owner-proposed words                                                                                            | Purpose and rationale                                                                                                                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| home.hero.headline   | Build better products. / Run smarter businesses.                                                                      | Two linked outcomes; the explicit desktop line break separates product value from operational value. Mobile may wrap naturally, without rewriting words.                                                   |
| home.hero.supporting | We bring software engineering, AI, design and digital growth together to turn business challenges into opportunities. | Explains the multi-disciplinary proposition behind the headline. Source is the owner's exact requested sentence; no metrics, guarantees or client evidence are added.                                      |
| home.hero.primary    | Request a consultation                                                                                                | Clear enquiry intent. Targets central route ID contact, whose canonical path is /contact. In this milestone it opens the existing planned-destination inspector; it never submits data or reports success. |
| home.hero.secondary  | Explore our expertise                                                                                                 | Lower-commitment capability discovery. Targets route ID services, canonical /services, through the same preview inspector. No duplicate /expertise route is created.                                       |

No additional hero copy, eyebrow, badge, statistics, decorative labels, claims, logos or CTA states. Shared header/footer retain their previously approved navigation wording; they are not additional homepage sections.

### Visual and behavior contract

HomeHero is a dedicated server-owned section composed inside existing SiteShell/Container. A full-width Manrope display headline spans the scene above an offset static artwork field; Inter supporting copy and CTA hierarchy occupy an intentional safe area. Mobile reflows content before the decorative artwork, with no fixed text heights.

`src/config/assets.ts` owns the replaceable hero asset contract. The initial asset is a lightweight original planar SVG composition using existing semantic colors. It marks the future architectural artwork area and is neither a logo nor final artwork. It does not reuse/refine the Phase 04 sculpture or initialize WebGL. Replacing it with an approved static image changes asset configuration without replacing the section.

Headline, supporting text and actions remain static and immediately available. Only the decorative field uses existing MotionProvider/Reveal opacity/translation. Reduced motion and no-JavaScript retain the complete composition. Text/CTA contrast is checked on actual safe surfaces, with focus visibility and touch targets retained.

### Publication and acceptance

Development route: /dev/home; production must return 404 there and retain the existing technical root. Home remains draft and its content record preview-only. Optional previewPath in the single typed route source lets shared Home/brand links reach this real preview without publishing the canonical route. All other destinations keep the existing inspector mapping and publication filtering.

Acceptance: exact copy, one h1/main, no canvas/3D/GSAP startup, responsive 320–1920px, keyboard/focus, contrast, 200% text size, reduced/no-JS and throttled-device checks; lint, strict typecheck, formatting and build; desktop/mobile evidence. Owner art-direction/copy review remains pending before publication.
