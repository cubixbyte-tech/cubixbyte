# CubixByte

Phase 01 is approved and checkpointed as `0b5f455`. Phase 02 design foundations are implemented and Ready for review. No production UI or marketing content is implemented.

## Local development

Use Node.js 24.18.0 (`.nvmrc`) and npm 11.19.1:

```sh
npm ci
npm run dev
```

The homepage displays a technical scaffold heading. Open `/dev/design-system` on the development server to inspect tokens. The preview returns 404 in production.

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm start
```

`typecheck` generates Next route types before TypeScript, so it works on a clean checkout. `npm start` requires a build. `npm run format` applies the sole formatter, Prettier. ESLint runs framework and TypeScript rules separately.

## Design foundations

`src/styles/tokens.css` owns primitive values and scales; `themes.css` owns semantic roles and Tailwind aliases. `fonts.ts` centralizes Manrope, Inter and IBM Plex Mono. `globals.css` supplies document typography, section inheritance, underlined links and visible focus. The default canvas is light; section-scoped themes are explicit.

Read [the implementation guide](docs/DESIGN_SYSTEM_IMPLEMENTATION.md) for token usage, contrast restrictions, font hosting and browser QA. The preview is a temporary feature, not a production component library.

Run `npm run qa:design-system` against the development and production servers described in the guide. Playwright is a dev-only dependency; on Windows it uses installed Edge. QA writes screenshots and results under `docs/qa/phase-02/`.

## Architecture and status

- Root layout owns the document and single main landmark; routes compose owned features.
- TypeScript strict mode is enabled; `@/*` resolves to `src/*`.
- Keep Server Components as the default and content separate from rendering.
- Reusable components use named exports; shared layers never import features.
- Create future `components/{ui,shared,shell,layouts,motion,graphics}`, feature modules and supporting directories only when approved contracts need them.
- Follow [AGENTS.md](AGENTS.md), [architecture](docs/ARCHITECTURE.md), [master design system](docs/CUBIXBYTE_MASTER_DESIGN_SYSTEM_V1.0.md), [decision log](docs/DECISION_LOG.md) and [project status](docs/PROJECT_STATUS.md).

Phase 03 requires separate authorization. No production components, navigation, homepage sections, motion, remote or deployment were added in Phase 02.
