# CubixByte — Decision Log

## Owner-approved direction (from the supplied planning documents)

- Work in explicitly authorized phases; Phase 01 covers the repository foundation only.
- Spatial Intelligence / Jade & Mineral is the approved creative direction. Its design tokens and typography remain deferred to Phase 02.
- Content requires approved section briefs; no invented claims or marketing copy.
- Reusable, server-first architecture with clear feature ownership and shared layers.

These are recorded prior approvals, not new implementation or copy approvals.

## Phase 01 implementation decisions — 2026-12-23

Status: implemented; ready for owner review.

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

- Owner review of the Phase 01 implementation and suggested Git checkpoint.
- Phase 02 authorization, approved tokens and typography.
- Sitemap, navigation and individual content briefs before later implementation.

## Owner approval — Phase 01

Owner approved the Phase 01 implementation and authorized commit: chore: initialize Phase 01 foundation. The supplied project AGENTS rules were restored alongside framework guidance before checkpoint creation. Phase 02 design system implementation is separately authorized; later phases remain pending.
