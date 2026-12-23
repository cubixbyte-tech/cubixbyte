import {
  breakpointNames,
  layerNames,
  primitiveNames,
  radiusNames,
  semanticNames,
  spacingNames,
  typeSpecimens,
} from "./specimens";
import styles from "./preview.module.css";
import { TokenValues } from "./TokenValues";

function ThemeSpecimen({ theme }: { theme: "light" | "dark" }) {
  return (
    <section
      data-theme={theme}
      className={styles.theme}
      aria-labelledby={`${theme}-title`}
    >
      <div className={styles.themeHeading}>
        <code className="text-label tracking-technical">
          data-theme=&quot;{theme}&quot;
        </code>
        <h3 id={`${theme}-title`}>
          {theme === "light" ? "Ivory & mineral" : "Forest & jade"}
        </h3>
        <p className="text-muted-foreground">
          Foreground, muted text and semantic states on the active canvas.
        </p>
        <a className={styles.focusSample} href="#type-scale">
          Inspect typography
        </a>
      </div>
      <div className={styles.surfaceRow}>
        <div className="bg-surface text-foreground">
          <code>surface</code>
          <p>Elevated surface</p>
        </div>
        <div className="bg-surface-muted text-foreground">
          <code>surface-muted</code>
          <p>Quiet surface</p>
        </div>
      </div>
      <div
        className={styles.stateRow}
        aria-label="Static primary state color specimens; not controls"
      >
        <div className="bg-primary text-primary-foreground">Default</div>
        <div className="bg-primary-hover text-primary-foreground">Hover</div>
        <div className="bg-primary-pressed text-primary-foreground">
          Pressed
        </div>
      </div>
      <div className={styles.statusRow}>
        <span className="text-success">Success</span>
        <span className="text-warning">Warning</span>
        <span className="text-danger">Danger</span>
        <span className="text-info">Info</span>
      </div>
      <dl className={styles.semanticGrid}>
        {semanticNames.map((name) => (
          <div key={name}>
            <dt>
              <code>{name}</code>
            </dt>
            <dd
              style={{ background: `var(--${name})` }}
              aria-label={`${name} swatch`}
            />
          </div>
        ))}
      </dl>
      {theme === "dark" && (
        <div data-theme="light" className={styles.nestedTheme}>
          <code>Nested light boundary</code>
          <p className="text-muted-foreground">
            Semantic aliases reset locally.
          </p>
        </div>
      )}
    </section>
  );
}

export function DesignSystemPreview() {
  return (
    <div className={styles.preview}>
      <header className={styles.header}>
        <p className="font-mono text-label tracking-technical text-muted-foreground">
          CubixByte / Phase 02 / Development only
        </p>
        <h1 className="text-display">Design system</h1>
        <p className="text-body-lg text-muted-foreground">
          Jade & Mineral · v1.0 token implementation
        </p>
        <p className="text-small text-muted-foreground">
          Temporary technical specimens. No production components or marketing
          content.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="themes-title">
        <div className={styles.sectionHeading}>
          <h2 id="themes-title">Section themes</h2>
          <p>One palette. Contextual semantic roles.</p>
        </div>
        <div className={styles.themes}>
          <ThemeSpecimen theme="light" />
          <ThemeSpecimen theme="dark" />
        </div>
        <p className="mt-6 text-small text-muted-foreground">
          Contrast restriction: light-theme link and success text on
          surface-muted measure 4.20:1. Use those roles on background or
          surface; mineral surfaces use foreground text.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="palette-title">
        <div className={styles.sectionHeading}>
          <h2 id="palette-title">Primitive palette</h2>
          <p>Source values live only in tokens.css.</p>
        </div>
        <div className={styles.palette}>
          {primitiveNames.map((name) => (
            <figure key={name}>
              <div
                style={{ background: `var(--primitive-${name})` }}
                className={styles.primitive}
              />
              <figcaption className="font-mono text-label">{name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-small text-muted-foreground">
          Bright jade and decorative borders are not approved for normal text or
          required control boundaries on light surfaces.
        </p>
      </section>

      <section
        id="type-scale"
        className={styles.section}
        aria-labelledby="type-title"
      >
        <div className={styles.sectionHeading}>
          <h2 id="type-title">Typography</h2>
          <p>Manrope / Inter / IBM Plex Mono</p>
        </div>
        <div className={styles.typeScale}>
          {typeSpecimens.map(({ name, className, text }) => (
            <div className={styles.typeRow} key={name}>
              <code className="text-label text-muted-foreground">{name}</code>
              <p data-type={name} className={className}>
                {text}
              </p>
            </div>
          ))}
        </div>
        <div className={styles.measure}>
          <h3>Text measure & weights</h3>
          <p className="text-body-lg">
            This technical paragraph demonstrates the narrative measure. Fluid
            headings interpolate between the mobile and desktop endpoints. Body
            text remains readable, with natural wrapping and no fixed text
            heights.
          </p>
          <p className="font-heading font-normal">
            Manrope 400 · <span className="font-medium">500</span> ·{" "}
            <span className="font-semibold">600</span> ·{" "}
            <span className="font-bold">700</span>
          </p>
          <p className="font-body font-normal">
            Inter 400 · <span className="font-medium">500</span> ·{" "}
            <span className="font-semibold">600</span>
          </p>
          <p className="font-mono font-normal">
            IBM Plex Mono 400 · <span className="font-medium">500</span>
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="layout-title">
        <div className={styles.sectionHeading}>
          <h2 id="layout-title">Responsive layout</h2>
          <p>One container, adaptive columns and semantic spacing.</p>
        </div>
        <div
          className={styles.layoutGrid}
          aria-label="Responsive column specimen"
        >
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className={styles.column}>
              <span>{index + 1}</span>
            </div>
          ))}
        </div>
        <TokenValues
          names={[
            ...breakpointNames.map((name) => `breakpoint-${name}`),
            "layout-max",
            "layout-columns",
            "layout-padding",
            "layout-gutter",
            "layout-section",
          ]}
        />
      </section>

      <section className={styles.section} aria-labelledby="spacing-title">
        <div className={styles.sectionHeading}>
          <h2 id="spacing-title">Spacing scale</h2>
          <p>Primitive rhythm with semantic aliases.</p>
        </div>
        <div className={styles.spaceScale}>
          {spacingNames.map((name) => (
            <div key={name}>
              <code className="text-label">spacing-{name}</code>
              <span style={{ inlineSize: `var(--spacing-${name})` }} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="surfaces-title">
        <div className={styles.sectionHeading}>
          <h2 id="surfaces-title">Surface foundations</h2>
          <p>Radius, borders, focus separation and restrained elevation.</p>
        </div>
        <div className={styles.radiusScale}>
          {radiusNames.map((name) => (
            <div key={name}>
              <div style={{ borderRadius: `var(--radius-${name})` }} />
              <code className="text-label">{name}</code>
            </div>
          ))}
        </div>
        <div className={styles.elevations}>
          {(["none", "raised", "overlay"] as const).map((name) => (
            <div key={name} style={{ boxShadow: `var(--shadow-${name})` }}>
              <code>{name}</code>
            </div>
          ))}
        </div>
        <div className={styles.borderSamples}>
          <p style={{ borderWidth: "var(--border-hairline)" }}>
            Decorative hairline
          </p>
          <p
            style={{
              borderWidth: "var(--border-emphasis)",
              borderColor: "var(--control-border)",
            }}
          >
            Control boundary / emphasis
          </p>
        </div>
        <TokenValues names={layerNames.map((name) => `z-${name}`)} />
      </section>
    </div>
  );
}
