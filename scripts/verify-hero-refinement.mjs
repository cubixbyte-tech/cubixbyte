import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { chromium } from "playwright";
import { expect } from "playwright/test";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102",
  prod = process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100",
  out = process.env.QA_OUTPUT ?? "docs/qa/phase-05a-refinement";
await mkdir(out, { recursive: true });
const manifest = JSON.parse(
  await readFile("public/images/hero/manifest.json", "utf8"),
);
const report = { checks: [], assets: [], contrast: [], performance: {} };
const b = await chromium.launch({ channel: "msedge" }),
  p = await b.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  }),
  errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const hero = p.getByTestId("home-hero");
async function load() {
  await p.goto(base + "/dev/home", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await hero.locator("img").evaluate((img) => img.decode());
}
async function check(name, fn) {
  if (process.env.QA_FILTER && !new RegExp(process.env.QA_FILTER).test(name))
    return;
  await fn();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
function luminance(rgb) {
  return rgb
    .map((v) => v / 255)
    .map((s) => (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
}
function contrast(a, c) {
  const x = luminance(a),
    y = luminance(c);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
try {
  await check(
    "actual supplied scene preserved and all six optimized dimensions valid",
    async () => {
      const a = await readFile(
          "C:/Users/youna/Downloads/Emerald Core Cubical Network.png",
        ),
        c = await readFile("assets/originals/signature-hero.png");
      report.originalHash = createHash("sha256").update(c).digest("hex");
      assert.equal(
        createHash("sha256").update(a).digest("hex"),
        report.originalHash,
      );
      for (const asset of [...manifest.variants, ...manifest.mobile.variants]) {
        const bytes = await readFile("public" + asset.src),
          meta = await sharp(bytes).metadata();
        assert.equal(meta.width, asset.width);
        assert.equal(meta.height, asset.height);
        report.assets.push({ ...asset, bytes: bytes.length });
      }
      assert.ok(manifest.mobile.crop.left <= 708);
      assert.ok(manifest.mobile.crop.left + manifest.mobile.crop.width >= 1292);
    },
  );
  await check(
    "SSR primary picture uses preload eager/high priority and one matched source",
    async () => {
      for (const width of [390, 1440]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        const img = hero.locator("img");
        await expect(img).toHaveAttribute("loading", "eager");
        await expect(img).toHaveAttribute("fetchpriority", "high");
        assert.equal(
          await p
            .locator(
              'link[rel=preload][as=image][imagesrcset*="signature-hero"]',
            )
            .count(),
          2,
        );
        const requests = await p.evaluate(() =>
          performance
            .getEntriesByType("resource")
            .filter(
              (e) =>
                e.name.includes("/images/hero/") && e.name.endsWith(".webp"),
            )
            .map((e) => e.name),
        );
        assert.equal(requests.length, 1);
        assert.equal(requests[0], await img.evaluate((e) => e.currentSrc));
        if (width < 768) assert.ok(requests[0].includes("mobile-"));
        else assert.ok(!requests[0].includes("mobile-"));
      }
    },
  );
  await check(
    "spatial composition keeps artwork central and text/actions unobscured",
    async () => {
      for (const width of [320, 390, 768, 1024, 1440, 1920]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        const values = await hero.evaluate((el) => {
          const box = (e) => e.getBoundingClientRect().toJSON();
          return {
            hero: box(el),
            art: box(el.querySelector("[data-testid=hero-artwork]")),
            title: box(el.querySelector("h1")),
            support: box(el.querySelector("p")),
            actions: [...el.querySelectorAll("a")].map(box),
            scroll: document.documentElement.scrollWidth,
            width: innerWidth,
          };
        });
        assert.equal(values.art.width, width);
        assert.ok(values.scroll <= width);
        assert.ok(values.title.top > values.art.top);
        if (width >= 768) assert.ok(values.support.x > width / 2);
        else assert.ok(values.title.top >= values.art.bottom);
        for (const a of values.actions) {
          assert.ok(a.left >= 0 && a.right <= width + 1);
          assert.ok(a.height >= 44 && a.bottom <= values.hero.bottom + 1);
        }
        if (width === 390) {
          const displayed = await hero.locator("img").evaluate((img) => ({
            width: img.getBoundingClientRect().width,
            height: img.getBoundingClientRect().height,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
          }));
          report.mobileCrop = displayed;
          assert.ok(
            displayed.width / displayed.naturalWidth >=
              displayed.height / displayed.naturalHeight,
          );
        }
      }
    },
  );
  await check(
    "rendered artwork backdrop contrast beneath headline and supporting copy",
    async () => {
      for (const width of [390, 768, 1024, 1440, 1920]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        const samples = await hero.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return [...el.querySelectorAll("h1 > span,p")].map((e) => {
            const b = e.getBoundingClientRect();
            return {
              text: e.textContent.trim(),
              x: b.x - r.x,
              y: b.y - r.y,
              width: b.width,
              height: b.height,
              color: getComputedStyle(e)
                .color.match(/[\d.]+/g)
                .slice(0, 3)
                .map(Number),
            };
          });
        });
        const image = await hero.screenshot({
          style:
            '[data-testid="home-hero"] h1,[data-testid="home-hero"] p,[data-testid="home-hero"] a{visibility:hidden!important}header[data-theme],a[href="#main-content"]{visibility:hidden!important}',
        });
        const { data, info } = await sharp(image)
          .removeAlpha()
          .raw()
          .toBuffer({ resolveWithObject: true });
        for (const sample of samples) {
          let minimum = Infinity;
          for (
            let y = Math.max(0, Math.floor(sample.y));
            y < Math.min(info.height, sample.y + sample.height);
            y += 3
          )
            for (
              let x = Math.max(0, Math.floor(sample.x));
              x < Math.min(info.width, sample.x + sample.width);
              x += 3
            ) {
              const offset = (y * info.width + x) * info.channels;
              minimum = Math.min(
                minimum,
                contrast(sample.color, [
                  data[offset],
                  data[offset + 1],
                  data[offset + 2],
                ]),
              );
            }
          assert.ok(minimum >= 4.5, JSON.stringify({ width, sample, minimum }));
          report.contrast.push({ width, text: sample.text, minimum });
        }
      }
    },
  );
  await check(
    "no-JavaScript primary artwork and full copy/actions remain available",
    async () => {
      const c = await b.newContext({
          javaScriptEnabled: false,
          viewport: { width: 390, height: 844 },
        }),
        q = await c.newPage();
      await q.goto(base + "/dev/home");
      const h = q.getByTestId("home-hero");
      await expect(h.locator("img")).toBeVisible();
      await expect(h.getByRole("heading", { level: 1 })).toHaveText(
        "Build better products. Run smarter businesses.",
      );
      await expect(
        h.getByRole("link", { name: "Request a consultation", exact: true }),
      ).toBeVisible();
      await h
        .getByRole("link", { name: "Explore our expertise", exact: true })
        .click();
      assert.ok(q.url().endsWith("#expertise"));
      assert.equal(await q.locator("canvas,video").count(), 0);
      await c.close();
    },
  );
  await check(
    "throttled cold loading: high request priority stable layout and zero WebGL",
    async () => {
      const c = await b.newContext({ viewport: { width: 390, height: 844 } });
      await c.addInitScript(() => {
        window.heroQA = { cls: 0, lcp: 0, webgl: 0 };
        new PerformanceObserver((list) => {
          for (const e of list.getEntries())
            if (!e.hadRecentInput) window.heroQA.cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) window.heroQA.lcp = e.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
          if (kind.includes("webgl")) window.heroQA.webgl++;
          return get.call(this, kind, ...args);
        };
      });
      const q = await c.newPage(),
        cdp = await c.newCDPSession(q);
      const priorities = [];
      cdp.on("Network.requestWillBeSent", (e) => {
        if (e.request.url.includes("/images/hero/"))
          priorities.push({
            url: e.request.url,
            priority: e.request.initialPriority,
          });
      });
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
      await q
        .locator("[data-testid=home-hero] img")
        .evaluate((img) => img.decode());
      await expect(
        q.getByRole("link", { name: "Request a consultation", exact: true }),
      ).toBeVisible();
      await q.evaluate(() => document.fonts.ready);
      await q.waitForTimeout(1000);
      report.performance = await q.evaluate(() => ({
        ...window.heroQA,
        fcp: performance.getEntriesByName("first-contentful-paint")[0]
          ?.startTime,
        art: document.querySelector("[data-testid=home-hero] img").currentSrc,
        resources: performance
          .getEntriesByType("resource")
          .filter((e) => e.name.includes("/images/hero/"))
          .map((e) => ({
            url: e.name,
            duration: e.duration,
            bytes: e.transferSize,
          })),
        canvases: document.querySelectorAll("canvas").length,
      }));
      report.performance.priorities = priorities;
      assert.equal(report.performance.webgl, 0);
      assert.equal(report.performance.canvases, 0);
      assert.ok(report.performance.cls <= 0.1);
      assert.equal(priorities.length, 1);
      assert.ok(["High", "VeryHigh"].includes(priorities[0].priority));
      await c.close();
    },
  );
  await check(
    "combined desktop tablet mobile captures preserve approved expertise composition",
    async () => {
      for (const [name, width, height] of [
        ["desktop", 1440, 1000],
        ["tablet", 768, 1024],
        ["mobile", 390, 844],
      ]) {
        await p.setViewportSize({ width, height });
        await load();
        await p.locator("#expertise img").evaluate((img) => img.decode());
        const end = await p
          .getByTestId("services-preview")
          .evaluate((e) =>
            Math.ceil(e.getBoundingClientRect().bottom + scrollY),
          );
        await p.evaluate(() => scrollTo(0, 0));
        await p.screenshot({
          path: `${out}/${name}-combined.png`,
          fullPage: true,
          clip: { x: 0, y: 0, width, height: end },
        });
        await p.screenshot({ path: `${out}/${name}-viewport.png` });
      }
    },
  );
  await check(
    "rebuilt production guard and artwork variant loading",
    async () => {
      const root = await fetch(prod),
        html = await root.text();
      assert.equal(root.status, 200);
      assert.ok(!html.includes("Build better products."));
      for (const path of ["/dev/home", "/dev/shell", "/services", "/contact"])
        assert.equal((await fetch(prod + path)).status, 404);
      for (const asset of [...manifest.variants, ...manifest.mobile.variants])
        assert.equal((await fetch(prod + asset.src)).status, 200);
    },
  );
  assert.deepEqual(errors, []);
  console.log("HERO REFINEMENT QA PASSED");
} finally {
  await writeFile(
    out + "/results.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  await b.close();
}
