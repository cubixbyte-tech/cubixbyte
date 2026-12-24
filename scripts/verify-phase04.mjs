import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "playwright/test";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102",
  output = "docs/qa/phase-04";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel: "msedge",
  args: ["--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const report = {
  browser: browser.version(),
  checks: [],
  viewports: [],
  metrics: {},
};
async function check(name, fn) {
  await fn();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
async function load() {
  const res = await page.goto(`${base}/dev/motion`, {
    waitUntil: "networkidle",
  });
  assert.equal(res.status(), 200);
  await expect(page.getByTestId("visual-stage").locator("img")).toBeVisible();
  await page.waitForFunction(() =>
    [...document.querySelectorAll("img")].every(
      (img) => img.complete && img.naturalWidth > 0,
    ),
  );
}
const host = page.getByTestId("webgl-host");
try {
  await check(
    "static-first layout, mobile fallback and 200% text enlargement",
    async () => {
      for (const width of [320, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 1000 });
        await load();
        const data = await page.evaluate(() => ({
          width: innerWidth,
          scroll: document.documentElement.scrollWidth,
          canvases: document.querySelectorAll("canvas").length,
        }));
        assert.ok(data.scroll <= width);
        assert.equal(data.canvases, 0);
        assert.equal(await page.locator("main").count(), 1);
        report.viewports.push(data);
      }
      for (const width of [320, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        await load();
        await page.addStyleTag({ content: "html{font-size:200%!important}" });
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
    },
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await load();
  await check(
    "explicit enhancement, physical scene budget and assembly animation",
    async () => {
      await page
        .getByRole("button", {
          name: "Enable interactive prototype",
          exact: true,
        })
        .click();
      await expect(host.locator("canvas")).toHaveCount(1);
      await expect(host).toHaveAttribute("data-ready", "true", {
        timeout: 60000,
      });
      await page
        .getByRole("button", { name: "Assemble modules", exact: true })
        .click();
      await expect
        .poll(async () => Number(await host.getAttribute("data-progress")))
        .toBeGreaterThan(0.599);
      const metrics = await host.evaluate((el) => ({
        ...el.dataset,
        dpr: el.querySelector("canvas").width / el.clientWidth,
      }));
      assert.ok(Number(metrics.drawCalls) <= 300);
      assert.ok(Number(metrics.triangles) < 100000);
      assert.ok(metrics.dpr <= 1.5);
      report.metrics = metrics;
      await page.screenshot({ path: `${output}/assembled-prototype.png` });
    },
  );
  await check("render-on-demand idle behavior", async () => {
    const before = await host.getAttribute("data-renders");
    await page.waitForTimeout(300);
    assert.equal(await host.getAttribute("data-renders"), before);
  });
  await check(
    "native scroll-driven transform without pin spacers",
    async () => {
      await page.evaluate(() => {
        const scene = document.querySelector(
          'section[aria-label="Signature visual prototype"]',
        );
        const top = scene.getBoundingClientRect().top + scrollY;
        scrollTo(0, top + (scene.clientHeight - innerHeight) * 0.85);
      });
      await expect
        .poll(async () => Number(await host.getAttribute("data-progress")))
        .toBeGreaterThan(0.8);
      assert.equal(await page.locator(".pin-spacer").count(), 0);
      await page.screenshot({ path: `${output}/desktop-prototype.png` });
    },
  );
  await check("DOM reveal replay and offscreen rendering pause", async () => {
    await page
      .getByRole("heading", { name: "Reusable motion specimens" })
      .scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Replay reveals" }).click();
    await page.waitForFunction(() =>
      [...document.querySelectorAll("[data-motion]")]
        .filter(
          (el) =>
            el.getBoundingClientRect().top < innerHeight &&
            el.getBoundingClientRect().bottom > 0,
        )
        .every((el) => getComputedStyle(el).opacity === "1"),
    );
    await page
      .getByRole("heading", { name: "Reusable motion specimens" })
      .evaluate((el) =>
        el.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    await expect(host).toHaveAttribute("data-rendering", "paused");
    const renders = await host.getAttribute("data-renders");
    await page.waitForTimeout(300);
    assert.equal(await host.getAttribute("data-renders"), renders);
    await page.screenshot({ path: `${output}/motion-specimens.png` });
  });
  await check(
    "live reduced-motion disposes WebGL and reveals all content",
    async () => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(host.locator("canvas")).toHaveCount(0);
      await page.getByRole("button", { name: "Replay reveals" }).click();
      assert.equal(
        await page.evaluate(() => document.getAnimations().length),
        0,
      );
      assert.ok(
        await page
          .locator("[data-motion]")
          .evaluateAll((elements) =>
            elements.every(
              (el) =>
                getComputedStyle(el).opacity === "1" &&
                getComputedStyle(el).transform === "none",
            ),
          ),
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
    },
  );
  await check(
    "repeated opt-in cleanup and WebGL context-loss fallback",
    async () => {
      await page.getByTestId("visual-stage").scrollIntoViewIfNeeded();
      await expect(host).toHaveAttribute("data-ready", "true", {
        timeout: 60000,
      });
      for (let index = 0; index < 2; index++) {
        await page
          .getByRole("button", { name: "Use static fallback", exact: true })
          .click();
        await expect(host.locator("canvas")).toHaveCount(0);
        await page
          .getByRole("button", {
            name: "Enable interactive prototype",
            exact: true,
          })
          .click();
        await expect(host).toHaveAttribute("data-ready", "true", {
          timeout: 60000,
        });
      }
      await host
        .locator("canvas")
        .evaluate((canvas) =>
          canvas
            .getContext("webgl2")
            .getExtension("WEBGL_lose_context")
            .loseContext(),
        );
      await expect(host.locator("canvas")).toHaveCount(0);
      await expect(
        page.getByText("WebGL unavailable · static fallback", { exact: true }),
      ).toBeVisible();
    },
  );
  await check("reduced-motion and mobile never initialize 3D", async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await load();
    assert.equal(await page.locator("canvas").count(), 0);
    await page.screenshot({ path: `${output}/mobile-fallback.png` });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await load();
    assert.equal(await page.locator("canvas").count(), 0);
    await expect(
      page.getByText("Reduced motion · static fallback", { exact: true }),
    ).toBeVisible();
  });
  await check(
    "static fallback and text remain available without JavaScript",
    async () => {
      const nojs = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      });
      const other = await nojs.newPage();
      await other.goto(`${base}/dev/motion`);
      assert.ok(
        await other
          .getByRole("heading", {
            name: "Motion & spatial prototype",
            exact: true,
          })
          .isVisible(),
      );
      await other.waitForFunction(() => document.querySelector("img").complete);
      assert.equal(await other.locator("canvas").count(), 0);
      await nojs.close();
    },
  );
  await check("unavailable WebGL keeps the static poster", async () => {
    const noGL = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    });
    await noGL.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        if (kind.startsWith("webgl")) return null;
        return original.call(this, kind, ...args);
      };
    });
    const other = await noGL.newPage();
    await other.goto(`${base}/dev/motion`, { waitUntil: "networkidle" });
    await other
      .getByRole("button", {
        name: "Enable interactive prototype",
        exact: true,
      })
      .click();
    await expect(
      other.getByText("WebGL unavailable · static fallback", { exact: true }),
    ).toBeVisible();
    assert.equal(await other.locator("canvas").count(), 0);
    await noGL.close();
  });
  assert.deepEqual(errors, []);
  console.log("PHASE 04 BROWSER QA PASSED");
} finally {
  await writeFile(
    `${output}/results.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  await context.close();
  await browser.close();
}
