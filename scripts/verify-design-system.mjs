import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102";
const output = "docs/qa/phase-02";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel:
    process.env.QA_BROWSER ??
    (process.platform === "win32" ? "msedge" : "chromium"),
});
const report = {
  browser: browser.version(),
  viewports: [],
  contrast: [],
  fonts: [],
  checks: [],
};
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  const productionBase =
    process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100";
  const rootResponse = await fetch(productionBase);
  const previewResponse = await fetch(`${productionBase}/dev/design-system`);
  assert.equal(rootResponse.status, 200);
  assert.ok(
    (await rootResponse.text()).includes(
      "CubixByte \u2014 Development scaffold",
    ),
  );
  assert.equal(previewResponse.status, 404);
  assert.ok(
    !(await previewResponse.text()).includes("Temporary technical specimens"),
  );
  report.checks.push({
    name: "production scaffold 200 / preview 404 without preview content",
    pass: true,
  });

  const response = await page.goto(`${base}/dev/design-system`, {
    waitUntil: "networkidle",
  });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("main").count(), 1);

  const utilities = await page.evaluate(() => {
    const probe = document.createElement("div");
    probe.className =
      "z-overlay border-emphasis max-w-content rounded-media shadow-raised";
    document.body.append(probe);
    const css = getComputedStyle(probe);
    const result = {
      zIndex: css.zIndex,
      border: css.borderTopWidth,
      maxWidth: css.maxWidth,
      radius: css.borderRadius,
      shadow: css.boxShadow,
    };
    probe.remove();
    return result;
  });
  assert.equal(utilities.zIndex, "50");
  assert.equal(utilities.border, "2px");
  assert.equal(utilities.maxWidth, "1440px");
  assert.equal(utilities.radius, "12px");
  assert.ok(utilities.shadow.includes("8px 24px"));
  report.checks.push({
    name: "compiled Tailwind layer, border, layout, radius and shadow utilities",
    ...utilities,
  });

  for (const width of [320, 390, 480, 767, 768, 1023, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    const result = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      const title = getComputedStyle(
        document.querySelector('[data-type="display"]'),
      );
      return {
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        display: parseFloat(title.fontSize),
        columns: Number(root.getPropertyValue("--layout-columns")),
        padding: root.getPropertyValue("--layout-padding").trim(),
        gutter: root.getPropertyValue("--layout-gutter").trim(),
        section: root.getPropertyValue("--layout-section").trim(),
        overflowing: [...document.querySelectorAll("main *")]
          .filter(
            (el) =>
              el.getBoundingClientRect().right > innerWidth + 1 ||
              el.getBoundingClientRect().left < -1,
          )
          .map((el) => el.tagName),
        types: [...document.querySelectorAll("[data-type]")].map((el) => ({
          token: el.dataset.type,
          px: parseFloat(getComputedStyle(el).fontSize),
          lineHeight: getComputedStyle(el).lineHeight,
          weight: getComputedStyle(el).fontWeight,
        })),
      };
    });
    assert.ok(result.scrollWidth <= width, `horizontal overflow at ${width}`);
    assert.deepEqual(result.overflowing, [], `element clipping at ${width}`);
    assert.equal(result.columns, width < 768 ? 4 : width < 1024 ? 8 : 12);
    assert.ok(
      Math.abs(
        result.display -
          Math.min(96, Math.max(48, 48 + ((width - 390) * 48) / 1050)),
      ) < 0.05,
    );
    const approved = {
      display: [48, 96, 600, 1.05],
      h1: [40, 72, 600, 1.08],
      h2: [32, 56, 600, 1.12],
      h3: [28, 40, 600, 1.15],
      h4: [22, 28, 600, 1.2],
      h5: [18, 22, 500, 1.25],
      "body-lg": [18, 20, 400, 1.6],
      body: [16, 16, 400, 1.6],
      small: [14, 14, 400, 1.5],
      label: [12, 12, 500, 1.4],
    };
    for (const type of result.types) {
      const [min, max, weight, leading] = approved[type.token];
      const target = Math.min(
        max,
        Math.max(min, min + ((width - 390) * (max - min)) / 1050),
      );
      assert.ok(
        Math.abs(type.px - target) < 0.05,
        `${type.token} size at ${width}`,
      );
      assert.equal(Number(type.weight), weight);
      assert.ok(
        Math.abs(parseFloat(type.lineHeight) - type.px * leading) < 0.05,
      );
    }
    report.viewports.push(result);
  }

  // Test rem endpoints under text enlargement, not just a smaller viewport.
  for (const width of [320, 640]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
    const zoom = await page.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
      body: parseFloat(getComputedStyle(document.body).fontSize),
    }));
    assert.ok(
      zoom.scroll <= zoom.width,
      `200% text enlargement overflow at ${width}`,
    );
    assert.equal(zoom.body, 32);
    report.checks.push({
      name: `200% text enlargement / ${width}px reflow`,
      ...zoom,
    });
    await page.reload({ waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
  }

  const cdp = await page.context().newCDPSession(page);
  await cdp.send("DOM.enable");
  await cdp.send("CSS.enable");
  const { root } = await cdp.send("DOM.getDocument");
  for (const [token, family] of [
    ["display", "Manrope"],
    ["body", "Inter"],
    ["label", "IBM Plex Mono"],
  ]) {
    const { nodeId } = await cdp.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector: `[data-type="${token}"]`,
    });
    const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
    assert.ok(
      fonts.some(
        (font) =>
          font.familyName
            .toLowerCase()
            .replaceAll(" ", "")
            .includes(family.toLowerCase().replaceAll(" ", "")) &&
          font.isCustomFont &&
          font.glyphCount > 0,
      ),
      `${family} not actually rendered: ${JSON.stringify(fonts)}`,
    );
    report.fonts.push({ token, fonts });
  }

  report.contrast = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    function color(scope, role) {
      const probe = document.createElement("span");
      probe.style.color = `var(--${role})`;
      scope.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
    }
    function luminance(rgb) {
      const linear = rgb.map((value) => {
        const v = value / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
    }
    function ratio(a, b) {
      const x = luminance(a),
        y = luminance(b);
      return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    }
    const results = [];
    for (const theme of ["light", "dark"]) {
      const scope = document.querySelector(`section[data-theme="${theme}"]`);
      const text = [
        "foreground",
        "muted-foreground",
        "link",
        "link-hover",
        "success",
        "warning",
        "danger",
        "info",
      ];
      for (const surface of ["background", "surface", "surface-muted"]) {
        for (const role of text) {
          const value = ratio(color(scope, role), color(scope, surface));
          results.push({
            theme,
            foreground: role,
            background: surface,
            ratio: +value.toFixed(3),
            threshold: 4.5,
            pass: value >= 4.5,
            usage:
              surface === "surface-muted" &&
              !["foreground", "muted-foreground"].includes(role)
                ? "restricted: inspect before use"
                : "required",
          });
        }
        for (const role of ["control-border", "focus-ring"]) {
          const value = ratio(color(scope, role), color(scope, surface));
          results.push({
            theme,
            foreground: role,
            background: surface,
            ratio: +value.toFixed(3),
            threshold: 3,
            pass: value >= 3,
            usage: "required",
          });
        }
      }
      for (const state of ["primary", "primary-hover", "primary-pressed"]) {
        const value = ratio(
          color(scope, "primary-foreground"),
          color(scope, state),
        );
        results.push({
          theme,
          foreground: "primary-foreground",
          background: state,
          ratio: +value.toFixed(3),
          threshold: 4.5,
          pass: value >= 4.5,
          usage: "required",
        });
      }
    }
    return results;
  });
  assert.deepEqual(
    report.contrast.filter(
      (entry) => entry.usage === "required" && !entry.pass,
    ),
    [],
    "required contrast pair failed",
  );

  assert.deepEqual(
    report.contrast
      .filter((entry) => !entry.pass)
      .map(({ theme, foreground, background }) => ({
        theme,
        foreground,
        background,
      })),
    ["link", "success"].map((foreground) => ({
      theme: "light",
      foreground,
      background: "surface-muted",
    })),
    "unexpected contrast restriction; update the design review before allowing new failures",
  );

  const inherited = await page.evaluate(() => {
    const nested = document.querySelector(
      '[data-theme="dark"] [data-theme="light"]',
    );
    const root = getComputedStyle(document.documentElement);
    const style = getComputedStyle(nested);
    return [
      "--background",
      "--foreground",
      "--muted",
      "--ring",
      "--destructive",
    ].every(
      (name) =>
        root.getPropertyValue(name).trim() ===
        style.getPropertyValue(name).trim(),
    );
  });
  assert.equal(inherited, true, "nested light theme aliases failed");
  report.checks.push({
    name: "nested light-in-dark semantic aliases",
    pass: inherited,
  });

  await page.keyboard.press("Tab");
  assert.equal(
    await page.locator(":focus").textContent(),
    "Inspect typography",
  );
  const focus = await page.locator(":focus").evaluate((el) => {
    const css = getComputedStyle(el);
    return {
      style: css.outlineStyle,
      width: css.outlineWidth,
      offset: css.outlineOffset,
      color: css.outlineColor,
    };
  });
  assert.equal(focus.style, "solid");
  assert.equal(focus.width, "2px");
  assert.equal(focus.offset, "2px");
  await page.keyboard.press("Enter");
  assert.ok(page.url().endsWith("#type-scale"));
  report.checks.push({
    name: "keyboard link and separated focus ring",
    ...focus,
  });

  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  const motion = await page.evaluate(() => ({
    animations: document.getAnimations().length,
    scheme: getComputedStyle(document.documentElement).colorScheme,
  }));
  assert.equal(motion.animations, 0);
  assert.equal(motion.scheme, "light");
  report.checks.push({
    name: "reduced motion / default light under dark OS preference",
    ...motion,
  });
  await page.emulateMedia({
    reducedMotion: "no-preference",
    colorScheme: "light",
  });

  const remoteFonts = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((entry) => /fonts\.(googleapis|gstatic)\.com/.test(entry.name))
      .map((entry) => entry.name),
  );
  assert.deepEqual(remoteFonts, []);
  assert.deepEqual(errors, []);
  report.checks.push({
    name: "no browser-side Google font requests or page errors",
    pass: true,
  });

  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto(`${base}/dev/design-system`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${output}/desktop-full.png`, fullPage: true });
  await page
    .locator('section[aria-labelledby="themes-title"]')
    .screenshot({ path: `${output}/desktop-themes.png` });
  await page
    .locator("#type-scale")
    .screenshot({ path: `${output}/desktop-typography.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/dev/design-system`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${output}/mobile-full.png`, fullPage: true });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${output}/mobile-preview.png` });
  await page
    .locator('section[data-theme="dark"]')
    .screenshot({ path: `${output}/mobile-dark.png` });

  // Check the CSS source for duplicated primitive literals outside its owner.
  const { glob } = await import("node:fs/promises");
  for await (const path of glob("src/**/*.{css,ts,tsx}")) {
    if (path.replaceAll("\\", "/") === "src/styles/tokens.css") continue;
    assert.ok(
      !/#[0-9a-fA-F]{6}\b/.test(await readFile(path, "utf8")),
      `raw color outside tokens.css: ${path}`,
    );
  }
  report.checks.push({ name: "primitive color ownership", pass: true });
  console.log(
    `PASS: ${report.viewports.length} viewports, ${report.contrast.length} contrast pairs, ${report.fonts.length} rendered font families, keyboard, theme inheritance, reduced motion, 200% text reflow and screenshots.`,
  );
  console.log(
    "Restricted pairs:",
    report.contrast.filter((entry) => !entry.pass),
  );
} finally {
  await writeFile(
    `${output}/results.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  await browser.close();
}
