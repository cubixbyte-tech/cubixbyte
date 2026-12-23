# CubixByte — Design system implementation

The [master design specification](CUBIXBYTE_MASTER_DESIGN_SYSTEM_V1.0.md) is the visual baseline. This guide explains ownership and usage; it does not redefine token values.

## Ownership

| Source                   | Responsibility                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/styles/tokens.css`  | All primitive colors, scale definitions, fluid type, breakpoints, layout inputs, borders, shadows, stacking and semantic dimension aliases |
| `src/styles/themes.css`  | Light/dark roles, compatibility aliases, responsive bindings and Tailwind aliases                                                          |
| `src/styles/fonts.ts`    | Manrope, Inter, IBM Plex Mono loaders and fallback variables                                                                               |
| `src/styles/globals.css` | Imports, document defaults, heading semantics, links, focus and foundation utilities                                                       |

Do not put raw colors or ad hoc visual dimensions in route/feature code. Use semantic variables or mapped utilities. Primitive palette utilities are deliberately not exposed to application consumers. Raw primitive swatches exist only in the temporary preview.

## Themes and utilities

The default is light. Scope an explicit `data-theme="dark"` or `data-theme="light"` boundary to a section; descendants inherit its semantic roles. Nested light boundaries reset compatibility aliases correctly. No OS-driven palette or global switch is implemented.

```tsx
<section data-theme="dark" className="bg-background text-foreground">
  {/* Later approved content; no additional main landmark. */}
</section>
```

Available mapped utility examples: `bg-surface`, `bg-surface-muted`, `text-muted-foreground`, `text-link`, `text-danger`, `border-control-border`, `text-h1`, `font-heading`, `font-body`, `font-mono`, `px-page`, `py-section`, `gap-gutter`, `max-w-content`, `rounded-media`, `shadow-raised`, `border-hairline`, `border-emphasis`, `z-overlay`, `measure-article`, and `measure-narrative`. Responsive variants use the declared `xs`, `md`, `lg`, `xl`, `2xl`, `3xl` breakpoints.

Heading and body sizes are separate from font family: use `font-heading text-display` for display specimens. Native headings receive the heading family globally. Heading semantics must follow document structure, regardless of visual size. Mono is reserved for technical text.

For plain CSS, reference `var(--layout-padding)`, `var(--layout-gutter)`, `var(--layout-columns)`, `var(--layout-section)` and `var(--layout-max)`. The maximum container includes its padding through border-box sizing. No full-bleed Scene component is introduced yet. Section padding is owned once by its eventual section, not compounded by nested wrappers.

## Contrast constraints

- `link` and `success` on the **light mineral / surface-muted** background are **4.203:1**, below normal-text AA. These combinations are not allowed for normal text. Use those roles on background or white surface; use foreground on mineral. A future contextual alias or changed baseline requires review.
- Bright brand jade is decorative on light backgrounds; it is not a light-theme normal text color. Decorative `border` is not a required control boundary. Use `control-border` for that purpose.
- Primary text/state pairs, foreground/muted text, status text on default/surface backgrounds, and focus/control-border contrast pass the tested thresholds in both themes. Full results list all tested pairs, including the prohibited combinations.
- Overlay colors have no universal accessible text pairing. Validate the actual composed image/surface before placing text over them.
- Focus uses an outline with contrasting background separation. Disabled states, imagery, actual controls and production interaction tests are deferred with their components.

## Development preview and QA

Start both servers in separate terminals:

```sh
npm run dev -- --hostname 127.0.0.1 --port 3102
```

```sh
npm run build
npm start -- --hostname 127.0.0.1 --port 3100
```

Open [the development preview](http://127.0.0.1:3102/dev/design-system). Production must return 404 for the same route. The environment guard cannot be enabled with a public environment variable.

```sh
npm run qa:design-system
```

The verifier uses the installed Edge browser on Windows. Elsewhere, install Chromium with `npx playwright install chromium`. Optional environment overrides are `QA_BROWSER`, `QA_BASE_URL` and `QA_PRODUCTION_URL`. Screenshots and machine-readable results are saved under `docs/qa/phase-02/`. Token readouts inspect computed CSS; they do not maintain a second token table.

Browser QA validates ten widths, fluid typography, actual custom-font glyph rendering, text enlargement, keyboard link/focus behavior, nested aliases, contrast, OS preference isolation and preview exclusion. This is Chromium/Edge coverage, not a full browser or assistive-technology audit. Preview state swatches are static specimens, not working buttons. No production UI component or marketing content is approved by this preview.

Fonts are self-hosted through Next.js at build time; no browser Google font requests are required. Uncached builds require access to the upstream font service. Source copyright/OFL notices are included under `public/licenses/` and must accompany redistributed font assets.

Sources: [Tailwind theme variables](https://tailwindcss.com/docs/theme), [responsive variants](https://tailwindcss.com/docs/responsive-design), [Next font module](https://nextjs.org/docs/app/api-reference/components/font).
