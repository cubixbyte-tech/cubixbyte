import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import sharp from "sharp";
import { services, serviceCategories } from "../src/content/services.ts";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102",
  prod = process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100",
  out = process.env.QA_OUTPUT ?? "docs/qa/phase-05b-refinement";
await mkdir(out, { recursive: true });
const b = await chromium.launch({ channel: "msedge" }),
  p = await b.newPage({ viewport: { width: 1440, height: 1000 } }),
  errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const section = p.getByTestId("services-preview"),
  tabs = section.getByRole("tab"),
  active = section.locator("[role=tabpanel]:not([hidden])");
const headlines = [
  "Build what comes next.",
  "Make complexity work for you.",
  "Make every interaction matter.",
  "Be found. Be chosen.",
  "Extend what's possible.",
];
const report = {
  checks: [],
  layouts: [],
  assets: [],
  contrast: [],
  performance: {},
};
async function load() {
  await p.goto(base + "/dev/home", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
}
async function check(name, fn) {
  if (process.env.QA_FILTER && !new RegExp(process.env.QA_FILTER).test(name))
    return;
  await fn();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
async function select(index) {
  await tabs.nth(index).click();
  await expect(tabs.nth(index)).toHaveAttribute("aria-selected", "true");
  await expect(active.locator("h3")).toHaveText(headlines[index]);
  for (const s of services.filter(
    (s) => s.categoryId === serviceCategories[index].id,
  )) {
    const link = active.getByRole("link", { name: s.title, exact: true });
    await expect(link).toHaveAttribute("data-canonical", "/services/" + s.slug);
    await expect(link).toHaveAttribute(
      "href",
      "/dev/shell?route=" + encodeURIComponent("service:" + s.id),
    );
  }
}
try {
  await check(
    "supplied original preserved; transparent responsive assets are valid",
    async () => {
      const original = await readFile(
          "C:/Users/youna/Downloads/Jade and porcelain interlocking sculpture.png",
        ),
        copy = await readFile("assets/originals/signature-jade.png");
      assert.equal(
        createHash("sha256").update(original).digest("hex"),
        createHash("sha256").update(copy).digest("hex"),
      );
      for (const width of [480, 768, 1024, 1312]) {
        const path = `public/images/expertise/signature-jade-${width}.webp`,
          bytes = await readFile(path),
          meta = await sharp(bytes).metadata(),
          stats = await sharp(bytes).stats();
        assert.equal(meta.width, width);
        assert.ok(meta.hasAlpha);
        assert.ok(stats.channels[3].min === 0 && stats.channels[3].max === 255);
        report.assets.push({
          width,
          height: meta.height,
          bytes: bytes.length,
          alpha: true,
        });
      }
    },
  );
  await check(
    "default engineering and five contextual capabilities retain all thirteen canonical services",
    async () => {
      await load();
      assert.equal(await p.locator("main").count(), 1);
      assert.equal(await p.locator("h1").count(), 1);
      assert.equal(await section.locator("img").count(), 1);
      await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
      await expect(active.locator("h3")).toHaveText(headlines[0]);
      for (let i = 0; i < 5; i++) await select(i);
      assert.equal(await section.locator("li").count(), 13);
      assert.equal(await section.locator("canvas,video").count(), 0);
    },
  );
  await check(
    "native anchor, roving ArrowUp/Down, Home/End, Tab panel focus and safe navigation",
    async () => {
      await load();
      await p
        .getByRole("link", { name: "Explore our expertise", exact: true })
        .focus();
      await p.keyboard.press("Enter");
      await expect(section).toBeFocused();
      await p.keyboard.press("Tab");
      await expect(tabs.first()).toBeFocused();
      await p.keyboard.press("ArrowDown");
      await expect(tabs.nth(1)).toBeFocused();
      await expect(active.locator("h3")).toHaveText(headlines[1]);
      await p.keyboard.press("End");
      await expect(tabs.last()).toBeFocused();
      await p.keyboard.press("Home");
      await expect(tabs.first()).toBeFocused();
      await p.keyboard.press("ArrowUp");
      await expect(tabs.last()).toBeFocused();
      await p.keyboard.press("Tab");
      await expect(active).toBeFocused();
      await p.keyboard.press("Tab");
      await expect(active.getByRole("link").first()).toBeFocused();
      assert.equal(
        await active
          .getByRole("link")
          .first()
          .evaluate((e) => getComputedStyle(e).outlineWidth),
        "2px",
      );
      await p.keyboard.press("Enter");
      await p.waitForURL(/route=service/);
      await expect(p.getByTestId("canonical")).toHaveText(
        "/services/staff-augmentation",
      );
      await p.waitForLoadState("networkidle");
      await p.goBack({ waitUntil: "networkidle" });
      await p.waitForURL(/dev\/home/);
      await expect(section).toBeVisible();
    },
  );
  await check(
    "320–1920 responsive layout and resizing retain every selector and selected service",
    async () => {
      for (const width of [
        320, 360, 390, 480, 640, 768, 1024, 1280, 1440, 1920, 390, 1440,
      ]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        for (let i = 0; i < 5; i++) await select(i);
        const data = await section.evaluate((e) => ({
          width: innerWidth,
          scroll: document.documentElement.scrollWidth,
          height: e.getBoundingClientRect().height,
          controls: [...e.querySelectorAll("[role=tab]")].map((n) => ({
            left: n.getBoundingClientRect().left,
            right: n.getBoundingClientRect().right,
            height: n.getBoundingClientRect().height,
          })),
        }));
        assert.ok(data.scroll <= width);
        for (const c of data.controls)
          assert.ok(c.left >= 0 && c.right <= width + 1 && c.height >= 44);
        report.layouts.push(data);
      }
    },
  );
  await check(
    "200% text enlargement preserves all category states and focus",
    async () => {
      for (const width of [320, 390, 768, 1440]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        await p.addStyleTag({ content: "html{font-size:200%!important}" });
        for (let i = 0; i < 5; i++) {
          await select(i);
          assert.ok(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          );
          await expect(
            active.getByRole("link", {
              name: "Explore all services",
              exact: true,
            }),
          ).toBeVisible();
        }
      }
    },
  );
  await check(
    "dark semantic contrast, selected/hover/focus and static reduced motion",
    async () => {
      await load();
      await p.emulateMedia({ reducedMotion: "reduce" });
      await select(0);
      for (const locator of [
        section.locator("h2"),
        tabs.first(),
        tabs.nth(1),
        active.locator("h3"),
        active.locator("p"),
        active.getByRole("link").first(),
        active.getByRole("link").last(),
      ]) {
        const colors = await locator.evaluate((e) => {
          const ctx = document.createElement("canvas").getContext("2d");
          const rgb = (color) => {
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
          };
          const css = getComputedStyle(e);
          const own = css.backgroundColor;
          return {
            fg: rgb(css.color),
            bg: rgb(
              own === "rgba(0, 0, 0, 0)"
                ? getComputedStyle(document.querySelector("#expertise"))
                    .backgroundColor
                : own,
            ),
            text: e.textContent,
          };
        });
        const lum = (rgb) =>
            rgb
              .map((v) => v / 255)
              .map((s) =>
                s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4,
              )
              .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0),
          a = lum(colors.fg),
          c = lum(colors.bg),
          ratio = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
        assert.ok(ratio >= 4.5, JSON.stringify(colors));
        report.contrast.push({ text: colors.text, ratio });
      }
      const src = await section.locator("img").getAttribute("src");
      for (let i = 0; i < 5; i++) await select(i);
      assert.equal(await section.locator("img").getAttribute("src"), src);
      assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await select(0);
      await p.emulateMedia({ reducedMotion: "reduce" });
      assert.ok(
        await active
          .locator("[data-motion]")
          .evaluateAll((ns) =>
            ns.every((n) => getComputedStyle(n).opacity === "1"),
          ),
      );
    },
  );
  await check(
    "actual selector/service hover and keyboard focus colors",
    async () => {
      await load();
      for (const item of [tabs.nth(1), active.getByRole("link").first()]) {
        await item.hover();
        const match = await item.evaluate((e) => {
          const css = getComputedStyle(e),
            ctx = document.createElement("canvas").getContext("2d");
          ctx.fillStyle = css.color;
          const actual = ctx.fillStyle;
          ctx.fillStyle = css.getPropertyValue("--link-hover");
          return actual === ctx.fillStyle;
        });
        assert.ok(match);
      }
      await tabs.first().focus();
      assert.equal(
        await tabs.first().evaluate((e) => getComputedStyle(e).outlineWidth),
        "2px",
      );
      assert.ok(
        await tabs.first().evaluate((e) => {
          const css = getComputedStyle(e),
            ctx = document.createElement("canvas").getContext("2d");
          ctx.fillStyle = css.outlineColor;
          const actual = ctx.fillStyle;
          ctx.fillStyle = css.getPropertyValue("--focus-ring");
          return actual === ctx.fillStyle;
        }),
      );
    },
  );
  await check("no-JavaScript complete content and native anchor", async () => {
    const c = await b.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      }),
      q = await c.newPage();
    await q.goto(base + "/dev/home");
    for (const s of services)
      await expect(
        q
          .getByTestId("services-preview")
          .getByRole("link", { name: s.title, exact: true }),
      ).toBeVisible();
    await q
      .getByRole("link", { name: "Explore our expertise", exact: true })
      .click();
    assert.ok(q.url().endsWith("#expertise"));
    await c.close();
  });
  await check("touch capability selection", async () => {
    const c = await b.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      }),
      q = await c.newPage();
    await q.goto(base + "/dev/home", { waitUntil: "networkidle" });
    const s = q.getByTestId("services-preview");
    await s.getByRole("tab", { name: "Digital Growth", exact: true }).tap();
    await expect(s.locator("[role=tabpanel]:not([hidden]) h3")).toHaveText(
      headlines[3],
    );
    await c.close();
  });
  await check("cold-cache throttled asset loading and zero WebGL", async () => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    await c.addInitScript(() => {
      window.qa = { cls: 0, webgl: 0 };
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          if (!e.hadRecentInput) window.qa.cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        if (kind.includes("webgl")) window.qa.webgl++;
        return get.call(this, kind, ...args);
      };
    });
    const q = await c.newPage(),
      cdp = await c.newCDPSession(q);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: 200000,
      uploadThroughput: 93750,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 6 });
    await q.goto(base + "/dev/home", {
      waitUntil: "domcontentloaded",
      timeout: 120000,
    });
    await q.getByTestId("services-preview").scrollIntoViewIfNeeded();
    await q.locator("#expertise img").evaluate((img) => img.decode());
    await expect(q.locator("#expertise [role=tab]").first()).toBeVisible();
    report.performance = await q.evaluate(() => ({
      ...window.qa,
      asset: document.querySelector("#expertise img").currentSrc,
      resources: performance
        .getEntriesByType("resource")
        .filter((r) => r.name.includes("signature-jade"))
        .map((r) => ({
          url: r.name,
          bytes: r.transferSize,
          duration: r.duration,
        })),
      canvases: document.querySelectorAll("canvas").length,
    }));
    assert.equal(report.performance.webgl, 0);
    assert.equal(report.performance.canvases, 0);
    await c.close();
  });
  await check(
    "desktop tablet mobile screenshots and absent-artwork content fallback",
    async () => {
      await p.emulateMedia({ reducedMotion: "reduce" });
      for (const [name, width, height] of [
        ["desktop", 1440, 1000],
        ["tablet", 768, 1024],
        ["mobile", 390, 844],
      ]) {
        await p.setViewportSize({ width, height });
        await load();
        await section.locator("img").evaluate((img) => img.decode());
        await section.screenshot({
          path: `${out}/${name}.png`,
          style:
            'header[data-theme],a[href="#main-content"]{visibility:hidden!important}',
        });
      }
      await section.locator("img").evaluate((img) => img.remove());
      await expect(active.locator("h3")).toBeVisible();
      await expect(tabs.first()).toBeVisible();
    },
  );
  await check(
    "production isolation and canonical publication safeguards",
    async () => {
      assert.equal((await fetch(prod)).status, 200);
      assert.ok(
        !(await (await fetch(prod)).text()).includes("Connected expertise."),
      );
      for (const path of [
        "/dev/home",
        "/services",
        "/contact",
        ...services.map((s) => "/services/" + s.slug),
      ])
        assert.equal((await fetch(prod + path)).status, 404);
    },
  );
  assert.deepEqual(errors, []);
  console.log("REFINEMENT QA PASSED");
} finally {
  await writeFile(
    out + "/results.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  await b.close();
}
