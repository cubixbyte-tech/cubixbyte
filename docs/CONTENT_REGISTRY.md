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

## home-expertise / Phase 05B

Status: exact section copy authorized by the owner's Phase 05B request for development implementation. Phase 05A working composition is approved; its placeholder is not final artwork. Production publication remains gated. Canonical typed record: `servicesPreviewContent` in `src/content/home.ts`.

Section brief: help a business decision-maker understand the five connected disciplines, scan specific capabilities and choose a relevant service. The business goal is informed capability discovery after the hero. The only headline is **Connected expertise. From product to growth.** It connects the hero's outcomes to the service taxonomy without adding a new claim or proof point.

| Stable ID              | Exact approved description                                                            | Rationale                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| expertise.engineering  | Build, modernize and scale the digital systems your business depends on.              | Explains the engineering/platform category in outcome terms.                     |
| expertise.intelligence | Simplify operations through intelligent automation and informed technology decisions. | Connects automation and consulting without splitting the approved taxonomy.      |
| expertise.design       | Create distinctive brands and digital experiences built around people.                | Links brand and UX capabilities under the existing category.                     |
| expertise.growth       | Reach the right audiences, strengthen visibility and generate demand.                 | Explains discovery/growth intent without invented results or guarantees.         |
| expertise.delivery     | Extend your team's capabilities with the technical expertise your project needs.      | Explains staff augmentation without introducing a separate dedicated-team offer. |

All category names and thirteen service labels are rendered from `navigation(mode).groups`, which derives them from `content/services.ts` and `config/routes.ts`. This registry intentionally does not create another label/URL inventory. Each exact canonical destination is retained on the entry; the guarded inspector is the clickable preview destination until publication. **Explore all services** uses the central services route ID and existing inspector; its purpose is broader capability discovery.

The hero's unchanged **Explore our expertise** wording now targets the stable local `expertise` section ID. This explicitly supersedes its Phase 05A inspector destination. Native fragment navigation moves focus and records browser history; section scroll margin avoids sticky-header occlusion. No successful enquiry state or form is introduced.

Visual contract: a dark forest editorial directory with large headings, clear description/service hierarchy, asymmetric columns, negative space and thin semantic dividers. Every name and description is visible without activation. Optional future decorative visual content has a replaceable slot; no new artwork is supplied. Mobile stacks in content order. Existing finite reveal utilities enhance the static server markup and are suppressed for reduced motion; native scrolling is retained.

Acceptance: preserve hero copy/art composition, all thirteen central service names/canonicals, exact descriptions and CTA, single main/h1, 320–1920px reflow, tablet/resizing, 200% text, keyboard anchor/service focus, contrast, reduced/no-JS layouts, production guards, existing regressions and lint/typecheck/format/build. No subsequent homepage sections or production activation.

## Phase 05B creative refinement — approved spatial reference

This supersedes the initial plain-directory presentation for JavaScript-enabled browsing. The owner explicitly approved the supplied UI concept and actual jade/porcelain PNG. The concept is a reference only; no screenshot background or extra section logo is shipped.

Existing section headline, five descriptions, CTA and all thirteen service labels/canonical destinations remain unchanged. Exact new contextual headlines in servicesPreviewContent.contextualHeadlines:

| Category ID  | Exact approved headline        | Rationale                                   |
| ------------ | ------------------------------ | ------------------------------------------- |
| engineering  | Build what comes next.         | Introduces platform/product capability.     |
| intelligence | Make complexity work for you.  | Frames automation and technology decisions. |
| design       | Make every interaction matter. | Connects branding and digital experience.   |
| growth       | Be found. Be chosen.           | Frames visibility and demand.               |
| delivery     | Extend what's possible.        | Frames additional engineering capability.   |

Engineering is selected by default. The five vertical tabs update contextual heading, approved description and relevant links. Category labels and all thirteen service entries remain derived from the single navigation/sitemap source. Without JavaScript, all server-rendered panels remain readable. This intentionally replaces the earlier no-interaction presentation as requested.

Artwork provenance: owner-supplied C:/Users/youna/Downloads/Jade and porcelain interlocking sculpture.png, preserved byte-for-byte at assets/originals/signature-jade.png. Four transparent WebP derivatives are resized/encoded only. No regeneration, tracing, background compositing or sculpture modification. The generated manifest supplies typed responsive dimensions; future artwork may be overridden by capability ID. Current artwork remains static across selections.

Desktop follows the reference with large heading, left selectors, dominant central artwork and lower-right contextual content. A forest text surface preserves contrast. Tablet puts selectors beside artwork and content below; mobile stacks navigation, artwork and content. No extra copy, claims, numbers, graphics or later section.

## Phase 05A hero creative refinement

Authorization: owner approved Phase 05B and its checkpoint, then approved use of the supplied Emerald Core Cubical Network PNG as the actual hero scene. The exact existing headline, supporting paragraph and CTA labels remain in homeHeroContent without rewriting. No new visible copy, labels, claims or statistics.

This supersedes the Phase 05A planar placeholder/art composition. HomeHero presents a full-width ivory architectural scene with the artwork as central focus; the large Manrope headline sits on the quiet lower-left floor, with CTAs beneath it and Inter supporting copy lower-right on wide screens. Mobile uses a core-preserving crop above readable static copy/actions. The approved dark expertise section immediately follows without redesign.

Asset source: C:/Users/youna/Downloads/Emerald Core Cubical Network.png. Preserved original: assets/originals/signature-hero.png. The owner-supplied scene is resized/encoded to desktop WebP widths 768/1280/1672; a deterministic mobile crop retains the entire central frame and is encoded at 480/768/1050. No regeneration, SVG tracing, procedural geometry, video or WebGL. public/images/hero/manifest.json owns all variant dimensions and crop metadata, consumed by typed configuration.

The primary scene is server-discoverable via picture/srcset and matched media preloads, eager loading and high fetch priority. It does not enter a reveal wrapper. A restrained existing Reveal affects only supporting copy; headline, actions and scene stay static and complete without JavaScript. Existing reduced-motion behavior is preserved.

CTA destinations are unchanged: consultation opens the guarded contact inspector, and expertise uses the existing accessible local anchor. Publication/readiness remain unchanged; the actual homepage composition stays development-only. The asset and composition are authorized for this review, not an instruction to publish unfinished pages.

## business-objectives / Phase 05C

Status: exact section copy, five goals and service relationships approved by the owner's Phase 05C request for development implementation. Canonical record: src/content/business-objectives.ts. The attached concept controls composition, not a license for extra visible labels. No extra marketing copy is introduced.

Section brief: help a business decision-maker start from an intended outcome and discover relevant existing capabilities, then follow a clear consultation path. Business goal: informed, contextual enquiry intent without a fake submission or premature service-page publication.

Headline: What are you looking to achieve? Supporting: Start with your business goal. We'll connect it with the right expertise. The headline is stored as two intentional visual lines while keeping one accessible sentence. Every recommendation uses the approved descriptions exactly from the canonical typed record. No result claims, proof metrics or customer evidence are added.

| Stable objective ID | Approved selector            | Approved contextual headline            | Purpose                                                                   |
| ------------------- | ---------------------------- | --------------------------------------- | ------------------------------------------------------------------------- |
| launch-product      | Launch a digital product     | From idea to digital product.           | Connect concept/experience validation with product engineering.           |
| modernize-systems   | Modernize existing systems   | Make your technology work better.       | Connect existing software improvement with infrastructure and consulting. |
| automate-operations | Automate business operations | Less manual work. More meaningful work. | Connect workflow simplification with practical intelligent automation.    |
| grow-presence       | Grow my digital presence     | Reach the right people.                 | Connect brand, visibility, acquisition and the web experience.            |
| extend-team         | Extend my engineering team   | The expertise your team needs.          | Connect additional technical capability with delivery priorities.         |

Descriptions and objective-to-service ID arrays are authored once in the typed configuration. Existing navEntry resolves labels, canonical URLs, readiness and preview destinations from the sitemap; there is no second service inventory. Approved relationships retain their requested order. The common CTA is Discuss this objective. It points to the existing contact route inspector, carries data-objective-id for future integration and neither submits nor persists an enquiry. Actual form integration remains deferred.

The mineral workspace follows the approved silhouette and clustered selector / modular pathway / recommendation composition. Radio-group semantics fit exclusive goal choice; Launch a digital product defaults selected. Shared keyboard interaction, visible check and forest fill distinguish selection. Forest text and semantic control-border replace the reference's prohibited jade/mineral text and faint required boundaries. The Relevant expertise label visible only in the concept is omitted because the requested content already makes the service list clear.

The connected pathway is lightweight original inline SVG with existing Code2/Layers3/Rocket icons; no external asset or 3D renderer. Active path opacity/fill changes and existing finite content reveal are suppressed for reduced motion. Tablet and mobile reorganize the workspace; no mandatory hover. All recommendations remain readable without JavaScript. Acceptance covers five states, exact relationships, safe navigation, keyboard/touch, reflow/enlargement, contrast, reduced/static layout and publication isolation. No SelectedWork or later section.

## selected-work / Phase 05D

Source and approval: owner Phase 05D request, five supplied authentic product screenshots and the supplied editorial layout concept. Canonical typed project records: src/content/projects.ts. Section headline is Ideas made real.; section CTA is Explore our work. These exact words supersede the concept's View all work wording. No illustrative-concept badge, client identity, launch status, testimonial, metric or business outcome is authored.

| Stable project ID | Approved title/category    | Approved description                                                          |
| ----------------- | -------------------------- | ----------------------------------------------------------------------------- |
| unblok            | Unblok / Productivity SaaS | Making blockers and dependencies visible so teams can keep work moving.       |
| safawells         | Safawells / TravelTech     | Simplifying travel discovery and booking through AI-assisted search.          |
| seyloq            | Seyloq / Communication     | Bringing messaging, community and everyday collaboration into one experience. |

Purpose: provide concrete product-interface evidence immediately after the goal explorer. Unblok is the primary feature; Safawells and Seyloq are compact supporting entries. Captions remain HTML; supplied product identities/colors/interfaces are preserved. The design uses an ivory editorial grid, thin jade/mineral rules and natural content height instead of generic enclosing cards or horizontal scrolling.

Owner clarification during implementation: preserve the user's single Unblok issue screenshot and 16:10 framing. Four screenshots are displayed (Unblok issues, Safawells search/destinations, Seyloq conversation); the fifth Unblok roadmap remains private as an unused alternate. No source or optimized image is redacted, regenerated or redesigned.

Screenshot inspection found account/team identities and internal workspace content in Unblok; inventory/coverage/review counts and price/cancellation/confirmation claims in Safawells; participants, chats and trip/payment details in Seyloq. These details are not independently cleared. The owner explicitly chose preservation in development only with public use held pending clearance. See docs/asset-reviews/selected-work.md. No in-image claim is repeated as website proof.

Both source PNGs and fifteen responsive WebP derivatives remain under Git-ignored assets/private-work. Generated metadata contains dimensions/hash/variant descriptors only. An allowlisted development image route serves the files with private/no-store headers; production returns 404 before reading them. Next's public image optimizer is restricted to approved public collections so it cannot proxy/cache pending-clearance media. Review captures are also ignored by Git; legacy full-page hero QA hides this section's private images during its capture only.

Future project URLs are centralized planned CaseStudyDetail records /work/unblok, /work/safawells and /work/seyloq. No case page exists or becomes clickable from the showcase. Project headings/images remain inactive until published readiness exists. The section CTA uses the existing Work inspector in development; public Work stays gated. Current delivery is preview-only, with public asset promotion and full case-study approval left to a later explicit decision.
