import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102",
  production = process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100",
  output = process.env.QA_OUTPUT ?? "docs/qa/phase-05b/hero-regression";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel:
    process.env.QA_BROWSER ??
    (process.platform === "win32" ? "msedge" : "chromium"),
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const report = {
  browser: browser.version(),
  checks: [],
  layouts: [],
  contrast: [],
  performance: {},
  skipped: [],
};
async function check(name, callback) {
  if (
    process.env.QA_SKIP_PERFORMANCE === "1" &&
    /cold-cache|throttled/i.test(name)
  ) {
    report.skipped.push({
      name,
      reason: "Owner deferred performance optimization for Phase 05C",
    });
    return;
  }
  await callback();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
async function load() {
  const response = await page.goto(`${base}/dev/home`, {
    waitUntil: "networkidle",
  });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
}
const hero = page.getByTestId("home-hero");
const headline = "Build better products. Run smarter businesses.";
const supporting =
  "We bring software engineering, AI, design and digital growth together to turn business challenges into opportunities.";
try {
  await check(
    "exact owner hero copy, one main/h1, safe preview destinations",
    async () => {
      await load();
      assert.equal(await page.locator("main").count(), 1);
      assert.equal(await page.locator("main > section").count(), 1);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(
        (await hero.innerText()).replace(/\s+/g, " ").trim(),
        `${headline} ${supporting} Request a consultation Explore our expertise`,
      );
      assert.equal(
        await hero
          .getByRole("link", { name: "Request a consultation", exact: true })
          .getAttribute("href"),
        "/dev/shell?route=contact",
      );
      assert.equal(
        await hero
          .getByRole("link", { name: "Explore our expertise", exact: true })
          .getAttribute("href"),
        "#expertise",
      );
      assert.equal(await hero.locator("canvas,video,form,input").count(), 0);
    },
  );
  await check("responsive composition from 320 to 1920px", async () => {
    for (const width of [
      320, 360, 390, 480, 640, 768, 1023, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 1000 });
      await load();
      const layout = await hero.evaluate((el) => ({
        width: innerWidth,
        scroll: document.documentElement.scrollWidth,
        heroHeight: el.getBoundingClientRect().height,
        titleSize: getComputedStyle(el.querySelector("h1")).fontSize,
        controls: [...el.querySelectorAll("a")].map((a) => ({
          name: a.textContent.trim(),
          x: a.getBoundingClientRect().x,
          right: a.getBoundingClientRect().right,
          height: a.getBoundingClientRect().height,
        })),
      }));
      assert.ok(layout.scroll <= width, JSON.stringify(layout));
      for (const control of layout.controls) {
        assert.ok(control.x >= 0 && control.right <= width + 1);
        assert.ok(control.height >= 44);
      }
      report.layouts.push(layout);
    }
  });
  await check(
    "200% text enlargement preserves content and actions",
    async () => {
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        await load();
        await page.addStyleTag({ content: "html{font-size:200%!important}" });
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await expect(
          hero.getByRole("link", {
            name: "Request a consultation",
            exact: true,
          }),
        ).toBeVisible();
        await expect(
          hero.getByRole("link", {
            name: "Explore our expertise",
            exact: true,
          }),
        ).toBeVisible();
      }
    },
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await load();
  await check("actual Manrope and Inter glyph rendering", async () => {
    const session = await page.context().newCDPSession(page);
    await session.send("DOM.enable");
    await session.send("CSS.enable");
    const { root } = await session.send("DOM.getDocument");
    for (const [selector, family] of [
      ['[data-testid="home-hero"] h1', "Manrope"],
      ['[data-testid="home-hero"] p', "Inter"],
    ]) {
      const { nodeId } = await session.send("DOM.querySelector", {
        nodeId: root.nodeId,
        selector,
      });
      const { fonts } = await session.send("CSS.getPlatformFontsForNode", {
        nodeId,
      });
      assert.ok(
        fonts.some(
          (font) =>
            font.familyName.includes(family) &&
            font.isCustomFont &&
            font.glyphCount > 0,
        ),
      );
    }
    await session.detach();
  });
  await check(
    "keyboard skip, CTA order/focus, destination inspection and Home preview",
    async () => {
      await page.keyboard.press("Tab");
      await expect(page.locator(":focus")).toHaveText("Skip to content");
      await page.keyboard.press("Enter");
      assert.equal(
        await page.locator(":focus").getAttribute("id"),
        "main-content",
      );
      const primary = hero.getByRole("link", {
          name: "Request a consultation",
          exact: true,
        }),
        secondary = hero.getByRole("link", {
          name: "Explore our expertise",
          exact: true,
        });
      await primary.focus();
      await page.keyboard.press("Tab");
      await expect(secondary).toBeFocused();
      assert.equal(
        await secondary.evaluate((el) => getComputedStyle(el).outlineWidth),
        "2px",
      );
      await page.keyboard.press("Enter");
      await page.waitForURL(/#expertise$/);
      await expect(page.getByTestId("services-preview")).toBeFocused();
      await load();
      await primary.click();
      await page.waitForURL(/route=contact/);
      await expect(page.getByTestId("canonical")).toHaveText("/contact");
      assert.equal(await page.locator("main form").count(), 0);
      await page
        .getByRole("link", { name: "CubixByte — Home", exact: true })
        .first()
        .click();
      await page.waitForURL("**/dev/home");
      await expect(hero).toBeVisible();
    },
  );
  await check(
    "contrast across actual text and all decorative palette surfaces",
    async () => {
      report.contrast = await hero.evaluate((el) => {
        const canvas = document.createElement("canvas"),
          ctx = canvas.getContext("2d");
        function rgb(color) {
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, 1, 1);
          return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
        }
        function lum(values) {
          const c = values.map((value) => {
            const n = value / 255;
            return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
          });
          return c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
        }
        function ratio(a, b) {
          const x = lum(rgb(a)),
            y = lum(rgb(b));
          return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
        }
        const result = [];
        const css = getComputedStyle(el);
        for (const role of [
          "background",
          "surface",
          "surface-muted",
          "brand-accent",
        ]) {
          const probe = document.createElement("span");
          probe.style.background = `var(--${role})`;
          el.append(probe);
          result.push({
            pair: `headline/foreground on ${role}`,
            ratio: ratio(
              getComputedStyle(el.querySelector("h1")).color,
              getComputedStyle(probe).backgroundColor,
            ),
          });
          probe.remove();
        }
        const primary = el.querySelector("a");
        result.push({
          pair: "primary text",
          ratio: ratio(
            getComputedStyle(primary).color,
            getComputedStyle(primary).backgroundColor,
          ),
        });
        result.push({
          pair: "supporting text",
          ratio: ratio(
            getComputedStyle(el.querySelector("p")).color,
            css.backgroundColor,
          ),
        });
        result.push({
          pair: "secondary text",
          ratio: ratio(
            getComputedStyle(el.querySelectorAll("a")[1]).color,
            css.backgroundColor,
          ),
        });
        return result;
      });
      assert.ok(
        report.contrast.every((result) => result.ratio >= 4.5),
        JSON.stringify(report.contrast),
      );
    },
  );
  await check(
    "decorative artwork can be absent without changing text layout",
    async () => {
      const before = await hero.locator("h1").boundingBox();
      await page
        .getByTestId("hero-artwork")
        .locator("img")
        .evaluate((img) => img.remove());
      assert.deepEqual(await hero.locator("h1").boundingBox(), before);
      await expect(
        hero.getByRole("link", { name: "Request a consultation", exact: true }),
      ).toBeVisible();
      await load();
    },
  );
  await check("reduced-motion and no-JavaScript complete layout", async () => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await load();
    assert.equal(await page.locator("canvas").count(), 0);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    assert.ok(
      await hero
        .locator("[data-motion]")
        .evaluateAll((elements) =>
          elements.every(
            (el) =>
              getComputedStyle(el).opacity === "1" &&
              getComputedStyle(el).transform === "none",
          ),
        ),
    );
    const nojs = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const other = await nojs.newPage();
    await other.goto(`${base}/dev/home`, { waitUntil: "load" });
    await expect(
      other.getByRole("heading", { name: headline, exact: true }),
    ).toBeVisible();
    await expect(
      other.getByRole("link", { name: "Request a consultation", exact: true }),
    ).toBeVisible();
    assert.equal(await other.locator("canvas").count(), 0);
    await nojs.close();
    await page.emulateMedia({ reducedMotion: "no-preference" });
  });
  await check(
    "cold-cache 6x CPU / throttled network: readable SSR and zero WebGL",
    async () => {
      const slowContext = await browser.newContext({
        viewport: { width: 390, height: 844 },
      });
      await slowContext.addInitScript(() => {
        window.heroPerformance = { cls: 0, lcp: 0, webgl: 0 };
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            if (!entry.hadRecentInput)
              window.heroPerformance.cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            window.heroPerformance.lcp = entry.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
          if (kind.includes("webgl")) window.heroPerformance.webgl++;
          return original.call(this, kind, ...args);
        };
      });
      const slow = await slowContext.newPage();
      const cdp = await slowContext.newCDPSession(slow);
      await cdp.send("Network.enable");
      await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 200000,
        uploadThroughput: 93750,
        connectionType: "cellular3g",
      });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 6 });
      await slow.goto(`${base}/dev/home`, {
        waitUntil: "domcontentloaded",
        timeout: 120000,
      });
      await expect(
        slow.getByRole("heading", { name: headline, exact: true }),
      ).toBeVisible({ timeout: 60000 });
      await slow.evaluate(() => document.fonts.ready);
      await slow.waitForTimeout(1200);
      report.performance = await slow.evaluate(() => ({
        ...window.heroPerformance,
        fcp:
          performance.getEntriesByName("first-contentful-paint")[0]
            ?.startTime ?? null,
        canvases: document.querySelectorAll("canvas").length,
        scroll: document.documentElement.scrollWidth,
        width: innerWidth,
        scriptBytes: performance
          .getEntriesByType("resource")
          .filter((entry) => entry.initiatorType === "script")
          .reduce((sum, entry) => sum + entry.transferSize, 0),
      }));
      assert.equal(report.performance.webgl, 0);
      assert.equal(report.performance.canvases, 0);
      assert.ok(report.performance.scroll <= report.performance.width);
      await slow.screenshot({ path: `${output}/mobile-throttled.png` });
      await slowContext.close();
    },
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await load();
  await page.screenshot({ path: `${output}/desktop-hero.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await load();
  await page.screenshot({ path: `${output}/mobile-hero.png` });
  await page.screenshot({
    path: `${output}/mobile-page.png`,
    fullPage: true,
    style: '[data-testid="selected-work"] img { visibility:hidden!important; }',
  });
  await check("production isolation and unpublished destinations", async () => {
    const root = await fetch(production);
    assert.equal(root.status, 200);
    const html = await root.text();
    assert.ok(!html.includes("Build better products."));
    assert.ok(!html.includes("<nav"));
    for (const path of ["/dev/home", "/services", "/contact"])
      assert.equal((await fetch(production + path)).status, 404, path);
  });
  assert.deepEqual(errors, []);
  console.log("PHASE 05A QA PASSED");
} finally {
  await writeFile(
    `${output}/results.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  await browser.close();
}
