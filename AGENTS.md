<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# CubixByte — Agent Instructions

## 1. Mission
Build an original, premium, international technology agency website with clean, maintainable, reusable architecture. CubixByte provides software engineering, web/mobile, SaaS, e-commerce, cloud/DevOps, AI and automation, IT consulting, UI/UX, branding and graphic design, SEO and digital marketing, and staff augmentation. Target USA, UK and Europe, from startups to enterprises. Goals: qualified project enquiries and brand credibility.

The approved creative direction is **Spatial Intelligence / Jade & Mineral**, light, premium, architectural, editorial and motion-driven. The master design system will be introduced in Phase 02. Do not invent or implement its visual tokens in Phase 01.

## 2. Work in approved phases
- Read this file, `docs/ARCHITECTURE.md`, `docs/PROJECT_STATUS.md`, and only the specifications relevant to the current task. Read any closer-scope AGENTS.md before editing.
- Inspect the existing repo and Git status first. Preserve user changes; do not reset, overwrite or scaffold over existing work. Report conflicts before destructive changes.
- Implement only the explicitly authorized milestone. Do not silently start the next phase.
- For a nontrivial task, state a short plan and affected areas before coding. Make focused, reviewable changes; avoid broad unrelated refactors.
- Do not treat an illustrative example or a competitor reference as approved production copy or a final design.
- If an implementation detail materially changes scope, brand, content, cost, dependencies or architecture, explain the tradeoff and ask for approval. Make reversible low-risk implementation choices when requirements clearly support them.

## 3. Reuse and code ownership
- Page routes are composition and data-loading entry points, not the home of large markup, animation timelines, CSS, or complex client state.
- The global shell owns the common layout, navigation and footer. The document has a single primary main landmark.
- Implement semantic design tokens centrally when Phase 02 is authorized. No duplicated palette, spacing, typography, radius or easing definitions.
- Shared UI primitives and common reusable patterns belong in shared layers; page-specific sections belong to their feature. Check existing components before creating new ones.
- Keep React Server Components the default; isolate interactive components behind small client boundaries when needed. Do not make a whole page client-side just for animation.
- Use TypeScript types and explicit variants; no unnecessary any, duplicated interfaces, prop explosions or speculative abstractions. Extract repeated patterns when they have a meaningful common contract, not every small DOM node.
- Avoid duplicate CSS, duplicated event handlers, parallel component systems, cyclic dependencies, and business logic inside presentational UI. Reuse helpers and data structures.
- Keep content data separate from its visual rendering. Shared templates must consume typed content rather than duplicated page markup.

## 4. Content is an approval gate
Every public-facing word, heading, label, image, CTA, statistic and interaction must serve a visitor need or business objective.
Before building any public-facing section, obtain approval for a compact Section Brief containing:
1. User need, target audience, business goal and intended outcome.
2. Exact copy: headline, supporting copy, labels, CTA text, CTA destination, error/empty/success states where applicable.
3. A reason for each meaningful element; no redundant labels, unnecessary eyebrow text, decorative numbering or generic filler.
4. Source/evidence for factual claims, results, names, client references and assets.
5. Visual composition, responsive behavior, interactions/motion, accessibility and reused/new components.
6. Acceptance criteria.

Keep approved briefs in a feature-appropriate content spec or docs/content/; use stable identifiers. The content inventory must point to actual approved copy, not silently author new variations. If information is missing, ask or omit it. Do not invent customer logos, certifications, metrics, testimonials, office addresses, real case studies, pricing or promises. Clearly mark unapproved prototypes and avoid publishing placeholders. Do not send enquiry data to external services without authorization. In Phase 01 only a minimal technical scaffold message is allowed; it is NOT marketing copy.

## 5. Quality requirements
- Build with accessibility and responsive design from the start; use semantic HTML, keyboard navigation, named controls, visible focus and reduced-motion support.
- Do not block primary content with loading animations. Use static fallbacks for optional 3D; centralize and clean up motion effects.
- No broken navigation, fake interactions, unexplained dependency bloat, secret credentials in source, or generated minified assets committed unnecessarily.
- Prefer standard framework features before adding packages. Pin dependencies with the package manager lockfile; document additional dependencies and their justification. Do not install advanced libraries before the phase that needs them.
- Run available lint, typecheck, build and relevant tests; report exact results and skipped checks honestly. Do not claim QA based on unrun tests.
- Do not publish, deploy or push unless explicitly requested. Do not create a commit containing unrelated existing changes. A Git checkpoint is proposed at each approved milestone.

## 6. Tracking and handoff
At the end of each task, update docs/PROJECT_STATUS.md with actual changes, files, commands/tests, pending work, open risks and review status. Record substantive approved decisions in docs/DECISION_LOG.md, clearly separating proposals and approvals. When changes materially affect architecture or shared APIs, update their relevant specs.
Return a concise handoff: completed scope, verification, remaining blockers/decisions, suggested checkpoint and next requested review. Mark status Ready for review unless the owner has explicitly approved it; do not equate passing tests with owner approval.
