# CubixByte

Phase 01 development scaffold. Ready for owner review after the checks recorded in
[project status](docs/PROJECT_STATUS.md). No production content or design system is implemented.

## Local development

Use Node.js 24.18.0 (see `.nvmrc`) and npm 11.19.1. Install from the committed lockfile:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The only page displays a temporary technical scaffold heading.

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm start
```

`typecheck` generates Next.js route types before running TypeScript, so it also works
on a clean checkout. `npm start` requires a successful build. `npm run format` applies
Prettier formatting; ESLint handles framework and TypeScript rules.

## Architecture and scope

- `src/app/layout.tsx`: document and single primary main landmark.
- `src/app/page.tsx`: minimal server-rendered smoke-test route.
- `src/styles/globals.css`: Tailwind baseline only; no custom tokens or theme.
- `@/*` resolves to `src/*`; TypeScript strict mode is enabled.
- `AGENTS.md` and `docs/ARCHITECTURE.md`: project rules and dependency direction.
- `docs/DECISION_LOG.md`: approvals and implementation choices.
- `docs/PROJECT_STATUS.md`: actual validation, risks and review state.

Create future directories only when needed: `components/{ui,shared,shell,layouts,motion,graphics}`,
`features/<feature>/components`, `config`, `content`, `hooks`, `providers`, `lib`, and `types`.
Routes compose features; features consume shared layers; shared layers never import features.
Keep server components as the default and content separate from rendering. Reusable components
use named exports. Avoid speculative abstractions and empty placeholder modules.

The generated starter artwork and remote fonts were removed. Tailwind uses the generated
v4 Turbopack integration. No additional runtime library, remote, deployment, analytics,
UI components, navigation, animation or marketing content is included.

Phase 02 requires separate authorization and an approved design system. See the status
and decision log for deferred content and design approvals.
