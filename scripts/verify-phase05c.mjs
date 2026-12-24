import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import {
  businessObjectives,
  BUSINESS_OBJECTIVE_IDS,
} from "../src/content/business-objectives.ts";
import { services } from "../src/content/services.ts";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102",
  prod = process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100",
  out = process.env.QA_OUTPUT ?? "docs/qa/phase-05c";
await mkdir(out, { recursive: true });
const b = await chromium.launch({ channel: "msedge" }),
  p = await b.newPage({ viewport: { width: 1440, height: 1100 } }),
  errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const s = p.getByTestId("business-objectives"),
  radios = s.getByRole("radio"),
  active = s.locator("[data-objective]:not([hidden])");
const report = {
  browser: b.version(),
  checks: [],
  layouts: [],
  contrast: [],
  performance: "Deferred by owner; no performance investigation run",
};
async function load() {
  await p.goto(base + "/dev/home", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
}
async function check(name, fn) {
  await fn();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
async function choose(index) {
  await radios.nth(index).click();
  await expect(radios.nth(index)).toHaveAttribute("aria-checked", "true");
  await expect(active.locator("h3")).toHaveText(
    businessObjectives[index].headline,
  );
  await expect(active.locator("p")).toHaveText(
    businessObjectives[index].description,
  );
  await expect(s.locator("[data-selected-path]")).toHaveAttribute(
    "data-selected-path",
    businessObjectives[index].id,
  );
}
const canonical = (id) => "/services/" + services.find((s) => s.id === id).slug;
try {
  await check(
    "approved copy, five stable IDs and section follows expertise before approved SelectedWork",
    async () => {
      await load();
      await expect(s.getByRole("heading", { level: 2 })).toHaveText(
        "What are you looking to achieve?",
      );
      await expect(s.locator("header p")).toHaveText(
        "Start with your business goal. We'll connect it with the right expertise.",
      );
      assert.deepEqual(BUSINESS_OBJECTIVE_IDS, [
        "launch-product",
        "modernize-systems",
        "automate-operations",
        "grow-presence",
        "extend-team",
      ]);
      assert.deepEqual(
        businessObjectives.map((o) => o.serviceIds),
        [
          ["ux", "custom-software", "saas"],
          ["custom-software", "cloud", "consulting"],
          ["ai", "custom-software", "consulting"],
          ["seo", "marketing", "branding", "web"],
          ["augmentation"],
        ],
      );
      assert.equal(await p.locator("main").count(), 1);
      assert.equal(await p.locator("h1").count(), 1);
      assert.equal(
        await p.locator("main > section, main > div > section").count(),
        4,
      );
      assert.equal(
        await s.evaluate(
          (e) =>
            e.parentElement.previousElementSibling.querySelector("section")
              .dataset.testid,
        ),
        "services-preview",
      );
      await expect(radios.first()).toHaveAttribute("aria-checked", "true");
      assert.equal(await s.locator("img,canvas,video,form").count(), 0);
    },
  );
  await check(
    "all five recommendations reuse canonical services and retain contact context safely",
    async () => {
      for (let i = 0; i < 5; i++) {
        await choose(i);
        await expect(radios.nth(i)).toHaveText(businessObjectives[i].label);
        assert.equal(
          await active.locator("li").count(),
          businessObjectives[i].serviceIds.length,
        );
        for (const id of businessObjectives[i].serviceIds) {
          const record = services.find((s) => s.id === id),
            link = active.getByRole("link", {
              name: record.title,
              exact: true,
            });
          await expect(link).toHaveAttribute("data-canonical", canonical(id));
          await expect(link).toHaveAttribute(
            "href",
            "/dev/shell?route=" + encodeURIComponent("service:" + id),
          );
        }
        const cta = active.getByRole("link", {
          name: "Discuss this objective",
          exact: true,
        });
        await expect(cta).toHaveAttribute("href", "/dev/shell?route=contact");
        await expect(cta).toHaveAttribute(
          "data-objective-id",
          businessObjectives[i].id,
        );
        assert.equal(
          await s.locator("[data-objective]:not([hidden])").count(),
          1,
        );
      }
      await active
        .getByRole("link", { name: "Discuss this objective", exact: true })
        .click();
      await p.waitForURL(/route=contact/);
      await expect(p.getByTestId("canonical")).toHaveText("/contact");
      assert.equal(await p.locator("main form").count(), 0);
      await p.waitForLoadState("networkidle");
      await p.goBack({ waitUntil: "networkidle" });
      await expect(s).toBeVisible();
      await choose(0);
      await active
        .getByRole("link", { name: "UI/UX Design", exact: true })
        .click();
      await p.waitForURL(/route=service/);
      await expect(p.getByTestId("canonical")).toHaveText(canonical("ux"));
    },
  );
  await check(
    "radio keyboard selection, wrapping, visible focus and recommendation tab stop",
    async () => {
      await load();
      await radios.first().focus();
      assert.equal(
        await radios.first().evaluate((e) => getComputedStyle(e).outlineWidth),
        "2px",
      );
      async function arrow(key, index) {
        await p.keyboard.down(key);
        await expect(radios.nth(index)).toBeFocused();
        await expect(radios.nth(index)).toHaveAttribute("aria-checked", "true");
        await p.keyboard.up(key);
      }
      await arrow("ArrowRight", 1);
      await arrow("ArrowDown", 2);
      await expect(active.locator("h3")).toHaveText(
        businessObjectives[2].headline,
      );
      await arrow("ArrowLeft", 1);
      await p.keyboard.press("Home");
      await expect(radios.first()).toBeFocused();
      await p.keyboard.press("Space");
      await expect(radios.first()).toHaveAttribute("aria-checked", "true");
      await arrow("ArrowLeft", 4);
      await p.keyboard.press("Tab");
      await expect(active).toBeFocused();
      await p.keyboard.press("Tab");
      await expect(active.getByRole("link").first()).toBeFocused();
      for (let i = 0; i < 5; i++) {
        const control = radios.nth(i);
        const target = await control.getAttribute("aria-controls");
        assert.ok(await s.locator("#" + target).count());
      }
      assert.ok(
        await s.locator("[role=radiogroup]").getAttribute("aria-labelledby"),
      );
    },
  );
  await check(
    "responsive mobile tablet desktop and resize-back across all objective states",
    async () => {
      for (const width of [
        320, 360, 390, 480, 640, 768, 1023, 1024, 1280, 1440, 1920, 390, 1440,
      ]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        for (let i = 0; i < 5; i++) {
          await choose(i);
          await expect(
            active.getByRole("link", {
              name: "Discuss this objective",
              exact: true,
            }),
          ).toBeVisible();
          const d = await s.evaluate((e) => ({
            width: innerWidth,
            scroll: document.documentElement.scrollWidth,
            controls: [...e.querySelectorAll("[role=radio]")].map((n) => ({
              left: n.getBoundingClientRect().left,
              right: n.getBoundingClientRect().right,
              height: n.getBoundingClientRect().height,
            })),
          }));
          assert.ok(d.scroll <= width);
          for (const c of d.controls)
            assert.ok(c.left >= 0 && c.right <= width + 1 && c.height >= 44);
          if (i === 0) report.layouts.push(d);
        }
      }
    },
  );
  await check(
    "200% text enlargement preserves all goals, recommendations and action targets",
    async () => {
      for (const width of [320, 390, 768, 1440]) {
        await p.setViewportSize({ width, height: 1100 });
        await load();
        await p.addStyleTag({ content: "html{font-size:200%!important}" });
        for (let i = 0; i < 5; i++) {
          await choose(i);
          assert.ok(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          );
          await expect(
            active.getByRole("link", {
              name: "Discuss this objective",
              exact: true,
            }),
          ).toBeVisible();
        }
      }
    },
  );
  await check(
    "mineral foreground/control contrast plus actual focus and hover states",
    async () => {
      await p.setViewportSize({ width: 1440, height: 1100 });
      await load();
      await p.emulateMedia({ reducedMotion: "reduce" });
      const bg = await s
        .locator("[role=radiogroup]")
        .evaluate((e) =>
          getComputedStyle(e).getPropertyValue("--surface-muted"),
        );
      function lum(rgb) {
        return rgb
          .map((v) => v / 255)
          .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
          .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
      }
      function ratio(a, b) {
        const x = lum(a),
          y = lum(b);
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      }
      for (const item of [
        radios.first(),
        radios.nth(1),
        active.locator("h3"),
        active.locator("p"),
        active.getByRole("link").first(),
        active.getByRole("link").last(),
      ]) {
        const colors = await item.evaluate((e, bg) => {
          const c = getComputedStyle(e),
            ctx = document.createElement("canvas").getContext("2d");
          const rgb = (color) => {
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
          };
          const back =
            c.backgroundColor === "rgba(0, 0, 0, 0)" ? bg : c.backgroundColor;
          return {
            text: e.textContent,
            fg: rgb(c.color),
            bg: rgb(back),
            border: rgb(c.borderColor),
            focus: rgb(c.getPropertyValue("--focus-ring")),
            workspace: rgb(bg),
          };
        }, bg);
        const contrast = ratio(colors.fg, colors.bg);
        assert.ok(contrast >= 4.5, JSON.stringify(colors));
        report.contrast.push({ text: colors.text, ratio: contrast });
        if (
          (await item.getAttribute("role")) === "radio" &&
          (await item.getAttribute("aria-checked")) === "false"
        )
          assert.ok(ratio(colors.border, colors.bg) >= 3);
        assert.ok(ratio(colors.focus, colors.workspace) >= 3);
      }
      await radios.nth(1).hover();
      await expect(radios.nth(1)).toHaveAttribute("aria-checked", "false");
      await radios.first().focus();
      assert.equal(
        await radios.first().evaluate((e) => getComputedStyle(e).outlineWidth),
        "2px",
      );
      assert.equal(
        await active
          .getByRole("link")
          .first()
          .evaluate((e) => getComputedStyle(e).color),
        await active.locator("h3").evaluate((e) => getComputedStyle(e).color),
      );
    },
  );
  await check(
    "reduced-motion live changes and complete static no-JavaScript recommendations",
    async () => {
      await load();
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await choose(1);
      await p.emulateMedia({ reducedMotion: "reduce" });
      await choose(3);
      await expect(s.locator("[data-selected-path]")).toHaveAttribute(
        "data-reduced",
        "true",
      );
      assert.equal(
        await s
          .locator("svg[data-selected-path] path[data-active=true]")
          .evaluate((e) => getComputedStyle(e).transitionDuration),
        "0s",
      );
      assert.ok(
        await active
          .locator("[data-motion]")
          .evaluateAll((nodes) =>
            nodes.every(
              (e) =>
                getComputedStyle(e).opacity === "1" &&
                getComputedStyle(e).transform === "none",
            ),
          ),
      );
      const c = await b.newContext({
          javaScriptEnabled: false,
          viewport: { width: 390, height: 844 },
        }),
        q = await c.newPage();
      await q.goto(base + "/dev/home");
      const section = q.getByTestId("business-objectives");
      for (const o of businessObjectives) {
        await expect(
          section.getByRole("heading", { name: o.headline, exact: true }),
        ).toBeVisible();
        await expect(
          section.getByText(o.description, { exact: true }),
        ).toBeVisible();
      }
      assert.equal(
        await section
          .getByRole("link", { name: "Discuss this objective", exact: true })
          .count(),
        5,
      );
      assert.equal(await section.locator("form,canvas,video").count(), 0);
      await c.close();
    },
  );
  await check("touch selection works without mandatory hover", async () => {
    const c = await b.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      }),
      q = await c.newPage();
    await q.goto(base + "/dev/home", { waitUntil: "networkidle" });
    const section = q.getByTestId("business-objectives");
    await section
      .getByRole("radio", { name: "Grow my digital presence", exact: true })
      .tap();
    await expect(
      section.locator("[data-objective]:not([hidden]) h3"),
    ).toHaveText("Reach the right people.");
    await c.close();
  });
  await check(
    "desktop tablet mobile screenshots and production publication isolation",
    async () => {
      await p.emulateMedia({ reducedMotion: "reduce" });
      for (const [name, width, height] of [
        ["desktop", 1440, 1100],
        ["tablet", 768, 1024],
        ["mobile", 390, 844],
      ]) {
        await p.setViewportSize({ width, height });
        await load();
        await s.screenshot({
          path: `${out}/${name}.png`,
          style:
            'header[data-theme],a[href="#main-content"]{visibility:hidden!important}',
        });
      }
      const root = await fetch(prod),
        html = await root.text();
      assert.equal(root.status, 200);
      assert.ok(!html.includes("What are you"));
      for (const path of [
        "/dev/home",
        "/services",
        "/contact",
        ...services.map((s) => "/services/" + s.slug),
      ])
        assert.equal((await fetch(prod + path)).status, 404, path);
    },
  );
  assert.deepEqual(errors, []);
  console.log("PHASE 05C FUNCTIONAL QA PASSED");
} finally {
  await writeFile(
    out + "/results.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  await b.close();
}
