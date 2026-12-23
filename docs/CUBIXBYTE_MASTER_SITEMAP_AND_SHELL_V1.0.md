# CubixByte — Master Sitemap & Application Shell v1.0

Scope: Phase 03 information architecture and shell specification. Companion to master design system, AGENTS.md and ARCHITECTURE.md; ready for owner review. Route contracts and labels are approved for implementation when owner submits Phase 03 prompt. Do not interpret proposed future pages, labels or data schema as approved final page content.

## 1. Objectives and principles
- Help a founder, SME decision-maker or enterprise buyer find a relevant capability, evidence of work, information about the company and a direct enquiry path.
- Use one canonical URL for each distinct intent. Avoid synonyms as duplicate routes (e.g., /expertise and /services; /portfolio and /work). Use redirects only if a real historical URL needs migration.
- Keep a restrained header and a categorized service mega menu. No unnecessary navigation items, decorative text or unsupported proof claims.
- Organize by the confirmed five service pillars without multiplying pages. These are categories, not separate offers.
- Keep route definitions, labels, menu structure, availability and metadata in shared typed data. Design mobile and desktop from the same source; do not create separate service datasets for menus and pages.
- Use original, premium Jade & Mineral Spatial Intelligence styling; use references only for principles.
- Separate route planning from publishing: no dead public links, empty content pages, fake portfolio items, contact endpoints or placeholder legal promises. Phase 03 provides a working shell in non-production preview; planned destinations activate only when approved pages exist.

## 2. Canonical sitemap

### Seven core routes

| ID | Exact nav label | URL | Visitor intent | Page template |
|---|---|---|---|---|
| home | Home | / | Establish relevance and orient the viewer | Home |
| services | Services | /services | Find suitable capabilities | ServiceIndex |
| work | Work | /work | Find evidence of relevant results | WorkIndex |
| industries | Industries | /industries | Find sector-specific capabilities | IndustryIndex |
| company | Company | /company | Understand people, approach and credibility | Company |
| insights | Insights | /insights | Find helpful technical or business resources | InsightsIndex |
| contact | Start a project | /contact | Initiate a project enquiry | Contact |

Home is accessed through the brand mark in desktop header; explicit Home link in mobile/footer. Work, Industries and Insights are planned but must not publish empty or unverifiable content. Company contains story, approach and team only when confirmed; no separate duplicate About page. The Contact route handles project enquiries and general business contact, without a separate booking/quote page unless an approved need emerges.

### Thirteen service details

All service detail URLs use the same ServiceDetail template and a data-driven /services/[slug] route. Use service IDs distinct from slugs. The five category groups appear in the service index and navigation; category anchor IDs are stable.

| Group (anchor on /services) | Exact service label | Canonical route |
|---|---|---|
| Engineering & Platforms (#engineering) | Custom Software Development | /services/custom-software-development |
| Engineering & Platforms | Web Development | /services/web-development |
| Engineering & Platforms | Mobile App Development | /services/mobile-app-development |
| Engineering & Platforms | SaaS Development | /services/saas-development |
| Engineering & Platforms | E-commerce Development | /services/ecommerce-development |
| Engineering & Platforms | Cloud & DevOps | /services/cloud-devops |
| Intelligence & Strategy (#intelligence) | AI & Automation | /services/ai-automation |
| Intelligence & Strategy | IT Consulting | /services/it-consulting |
| Design & Experience (#design) | UI/UX Design | /services/ui-ux-design |
| Design & Experience | Branding & Graphic Design | /services/branding-graphic-design |
| Digital Growth (#growth) | SEO | /services/seo |
| Digital Growth | Digital Marketing | /services/digital-marketing |
| Engineering Delivery (#delivery) | Staff Augmentation | /services/staff-augmentation |

AI integration and automation are addressed within AI & Automation, with meaningful internal subheadings; do not duplicate AI integration, AI development and automation as separate landing pages yet. SEO and Digital Marketing can have separate pages because the intents differ; keep scopes distinct. Branding & Graphic Design is one combined page initially. Staff augmentation is confirmed, but managed dedicated teams as an independent product is not confirmed. Do not add game development, cybersecurity, web scraping or other unapproved services.

### Scalable collection routes (record-driven)

| Pattern | Template | Publish criteria |
|---|---|---|
| /work/[slug] | CaseStudyDetail | Verified client/project, publish permission, approved narrative/assets and actual outcomes or honest outcome limitations |
| /industries/[slug] | IndustryDetail | Real capability and differentiated sector needs, approved relevant work where available; no invented expertise |
| /insights/[slug] | ArticleDetail | Original useful article, approved editorial content and metadata |
| /careers | Careers (optional) | Owner approves careers scope and genuine recruiting information |
| /careers/[slug] | JobDetail (optional) | Approved real job posting and application process |
| /privacy | Privacy (launch review) | Approved privacy notice matching real data practices; include before collection where applicable |
| /terms | Terms (as applicable) | Owner/legal-approved actual terms if needed |
| /cookies | Cookie information (as applicable) | Actual cookie/consent inventory and reviewed requirements |

No assumed industry list, fabricated case study or blog titles. Keep collection models ready for real content; do not generate record routes until approved. No fake countries, locations, headcount, pricing, partner badges, testimonials, recruitment or project results.

**Count:** 20 planned core URLs (7 core + 13 services); three expandable editorial/portfolio/industry detail patterns; optional careers and policy pages are separate gates. This is a route plan, not a commitment to publish incomplete pages. Search, filtering, forms, FAQs and success states are components/behaviors by default, not redundant routes. Sitemap XML, robots, metadata, not-found and error handling are technical facilities, not marketing pages; production sitemap enumerates published canonical routes only.

## 3. Header content and hierarchy

### Desktop

```text
[CubixByte logo → /]     Services ▾   Work   Industries   Company   Insights     [Start a project ↗]
```

| Visible text | Why | Behavior |
|---|---|---|
| CubixByte (brand logo) | Recognition and reliable way home | Link to /; accessible name "CubixByte — Home" |
| Services | Broad clear intent, more direct than ambiguous "Expertise" | Disclosure button opens mega menu; All services link inside it goes to /services |
| Work | Easy path to case studies and proof | Link to /work |
| Industries | Buyers can find relevant sector material | Link to /industries when approved content exists |
| Company | Human and business credibility | Link to /company |
| Insights | Useful perspective and discovery | Link to /insights when editorial content exists |
| Start a project | Clear conversion intent without false promise | Link to /contact |

No redundant Home text in desktop header, search icon, social icons, phone number, language selector, extra Book a call CTA or "Get a free quote" claim. Add only if real need/content is approved. Use visible current-page state and appropriate aria-current on active links. For Services, recognize active descendants without marking the disclosure button as a link.

### Services mega menu

Use a single well-structured panel. On large viewports: a modest introduction column and grouped link columns (adaptive to width, not fixed positions). The introduction displays exactly:

- Heading: Services
- Description: "Find the right expertise for your next project."
- Link: "All services" → /services

Five groups with exact names and ordered links in section 2. Group headings are labels; no duplicate category detail routes and no separate overlapping click/hover control unless a category anchor link is explicitly needed. Use a compact editorial composition, forest text, ivory/white themed surfaces, hairline separators, jade interaction accents and optional original approved decorative crop only if justified. No generic icon on every item, cards, fake imagery or paragraph repeated per service.

Interaction: click/tap toggles disclosure; hover may enhance after explicit baseline works, without stealing focus. Keyboard Tab/Shift+Tab follows logical order; Escape closes and restores focus; outside click closes; route navigation closes. Keep panel reachable and avoid dismissing when focus moves within it. Ensure inert hidden content, aria-expanded/controls, clear focus; no application-menu roles for simple site links. Use viewport-aware width, available height, scroll for longer content without clipping. Do not lock page scroll for ordinary non-modal desktop disclosure.

### Visual contract

- Original premium editorial navigation, not an imitation of SpiderHunts. Clear fixed-height header baseline: proposed 80px desktop, 64px mobile; central container and responsive paddings from tokens, not ad hoc values.
- Header may be sticky with stable space reserved and no layout jumps, including keyboard focus/anchor offsets. No hide-on-scroll behavior in Phase 03.
- Use existing light/dark semantic tokens; baseline header light ivory with accessible boundary and jade CTA. Design a documented inverse variant for future dark scenes, triggered explicitly by theme/scene config, not uncontrolled CSS.
- Desktop menu active above a tested breakpoint, suggested >=1024px; use the mobile navigation if full links/CTA don't fit. At 200% text enlargement or narrower windows, reflow without clipping or hiding functionality.
- Use actual owner's approved logo asset if available. Otherwise technical preview uses plain text CubixByte as text fallback, not invented geometric mark. Do not recolor asset without authorization.
- Motion is limited to existing micro-interaction tokens and reduced-motion support. Advanced scroll/3D is Phase 04.
- Maintain visible focus and good contrast; no light mineral links/success text using the prohibited 4.20:1 pair. Use approved accessible context-specific styling or forest foreground with non-color link cue; document any necessary semantic alias change.

## 4. Mobile navigation

```text
[CubixByte logo → /]                              [Menu]
```

Open a full-height drawer or sheet with heading "Menu", close control accessible name "Close menu", links Home, Services (expandable; All services and five groups), Work, Industries, Company, Insights, Start a project. The Services group may use nested accordion disclosure to keep mobile menu manageable. Keep CTA visible within available drawer layout without obscuring focus or content. Use approved primitive; trap focus when modal, restore trigger focus on dismissal, Escape closes, lock background scrolling only while modal and restore scroll position. Use one shared navigation dataset. Do not make independent mobile route labels.

All expected visible public labels are defined; button names and aria-labels should identify action or destination. Loading/error status messages should be meaningful and localized later only if a real localization plan is approved.

## 5. Footer and shell content

Footer is a structured, editorial closing-navigation surface, not a duplicate promotional hero or generic wall of text.

| Region | Content | Purpose |
|---|---|---|
| Brand | CubixByte | Consistent identity; home link |
| Services | Services, plus five category anchor links using exact pillar names | Capability discovery without duplicating all thirteen links |
| Explore | Home, Work, Industries, Company, Insights | Secondary information access |
| Contact | Start a project | Clear path to the common enquiry route |
| Legal | Privacy, Terms, Cookie information only when actual policies are available and approved | Trust and applicable compliance |
| Copyright | © [current year] CubixByte (no unverified corporate suffix) | Ownership notice |

No invented slogan, phone, email, office, links to unconfirmed social profiles, newsletter signup, registration claims or contact schedule. Owner-supplied contact and brand social URLs may be added in a later approved brief. Footer must not repeat a separate future FinalCTA; the page can compose a page-specific CTA above footer later.

Footer design proposal: dark forest section with ivory text and jade interaction accents, strong alignment, restrained rule/dividers, compact stacked layout on mobile. No huge decorative text or redundant illustrations. Use shared Container; adapt between columns and stacked groups. Header/footer have named navigation landmarks where helpful. Include keyboard-accessible "Skip to content" linked to the single main landmark. Shell displays on public pages except explicitly isolated internal previews; test the main id and focus behavior.

## 6. Shared data, route availability and scaling

Recommended structures aligned with existing architecture:
- config/routes.ts: typed stable IDs, href/path builder, label, status (planned/draft/published or equivalent), optional nav visibility/SEO flags. Central route IDs/path builder used by header, mobile, footer, breadcrumbs and internal links.
- content/services.ts (or existing equivalent): stable ID, slug, title, pillar ID, status/content readiness; categories retain IDs and anchors. Only metadata needed now; add approved body content later from section briefs.
- config/navigation.ts: order and groups referencing route/service IDs; no duplicate labels or raw href scattered across components. Preview can read planned entries; production filters to published destinations, removes empty groups/disclosures, and never substitutes '#' or demo actions for real links.
- content collection types later: slug, title, excerpt, status, seo fields and approved record-specific fields, not speculative content. Unknown/unpublished slugs return 404. Generate static params only from published data where appropriate; schema supports future CMS migration without route/signature changes.
- Shell: SiteHeader, DesktopNavigation/ServicesMegaMenu, MobileNavigation, SiteFooter, SiteShell, shared NavLink, route state helpers. Prefer server shell and narrowly scoped interactive client islands; no duplicate markup/state logic beyond necessary responsive presentation.
- For future quote/contact form, use /contact, approved form labels and endpoint in its own phase; no placeholder submissions now.
- Preview: development-only route (reuse existing preview conventions) with real functioning open/close and keyboard interactions, plus clearly separated technical destination inspection for planned routes. Preview links may use local preview-only route mapping to display exact planned destination, never pretend production routes exist. Do not publish stub pages just to make links navigate. Production root remains technical scaffold, or wraps with SiteShell displaying only published entries; full navigation activates as real pages become available. Keep previews 404 in production. Do not create noindex stub spam or expose placeholder destinations.

## 7. Phase 03 delivery milestones
03A — Essential primitives: reuse existing ones; Button, Link, Icon, Input, Textarea, Select, Checkbox, Radio, Badge, Accordion, Tabs, Dialog, Sheet, Tooltip, Separator, Skeleton, Toast. Use accessible underlying primitives where appropriate; avoid duplicating frameworks. Showcase technical specimen states only. Create/extend component registry.
03B — Typed sitemap/nav content and route availability; no marketing page bodies. Audit labels and ensure a single source of truth.
03C — Desktop branded header + Services mega menu; all planned labels demonstrable in dev preview.
03D — Mobile menu using same data, accessible disclosure and drawer.
03E — Footer, shell integration, skip-link/main landmark, dev showcase and accessibility verification.

Each sub-milestone has a focused diff, verification, status/decision log update. Stop on material conflicts and at end of Phase 03 for owner review. Do not automatically start Phase 04 or 05. Later sitemap changes require recorded rationale and approved updates.

## 8. Acceptance criteria
- All shared design values use existing semantic tokens; no token duplication or unapproved theme redesign.
- Each primitive has applicable variants/states, typed API, keyboard and focus behavior, theme compatibility, touch sizes and loading/disabled semantics as appropriate; document tests.
- No duplicate service record, href ambiguity, duplicated navigation data or fake route. Verify the seven core routes and thirteen service route contracts in data and every category ID.
- Preview the full navigation at 320/390/768/1024/1440/1920px and 200% text enlargement; no horizontal overflow, overlap or clipped focus.
- Test disclosure state, Escape, Tab order, outside click, mobile focus trap/restore, scroll lock cleanup, route-change close and one main landmark.
- Test contrast combinations, reduced motion and static rendering. Correct the documented restricted mineral pair in usage, not by silently altering the palette.
- Links use real destinations when published; planned entries demonstrable only in dev preview; production preview routes return 404.
- Run lint, typecheck, format, build and actual browser checks, report commands and results with screenshots. Do not claim full accessibility compliance from limited checks.
- Update COMPONENT_REGISTRY.md, PROJECT_STATUS.md and DECISION_LOG.md; record decisions as proposals where appropriate.
- No hero, homepage sections, new marketing copy, fake contact info, advanced motion, WebGL, deployments or push in this phase.

## 9. Open decisions intentionally deferred
Production logo asset/recolor; confirmed portfolio and industry taxonomy; company details and contact data; careers and legal requirements; high-fidelity hero and approved homepage text. Treat these as content gates, not reasons to invent material. Proposed header sizes and footer treatment are design decisions subject to visual review; sitemap and copy should only be changed by documented owner decision.
