import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import { chromium } from "playwright";
import { expect } from "playwright/test";
import { projects, PROJECT_IDS } from "../src/content/projects.ts";
const base = process.env.QA_BASE_URL ?? "http://localhost:3000",
  prod = process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100",
  out = "docs/qa/phase-05d";
await mkdir(out + "/screenshots", { recursive: true });
const manifest = JSON.parse(
  await readFile("src/config/work-screenshots.generated.json", "utf8"),
).assets;
const b = await chromium.launch({ channel: "msedge" }),
  p = await b.newPage({ viewport: { width: 1440, height: 1100 } }),
  errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const s = p.getByTestId("selected-work");
const report = {
  checks: [],
  layouts: [],
  assets: [],
  contrast: [],
  assetClearance: "Development-only; public use pending owner clearance",
  performance: "Deferred; no timing investigation run",
};
async function load() {
  await p.goto(base + "/dev/home", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await s.scrollIntoViewIfNeeded();
  await s
    .locator("img")
    .evaluateAll((images) =>
      Promise.all(images.map((image) => image.decode())),
    );
}
async function check(name, fn) {
  await fn();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
try {
  await check(
    "authentic originals and fifteen optimized variants retained privately",
    async () => {
      assert.deepEqual(PROJECT_IDS, ["unblok", "safawells", "seyloq"]);
      assert.equal(Object.keys(manifest).length, 5);
      const privatePaths = [];
      for (const [id, asset] of Object.entries(manifest)) {
        const original = `assets/private-work/originals/${id}.png`,
          source = await readFile(original);
        assert.equal(
          createHash("sha256").update(source).digest("hex"),
          asset.originalSha256,
        );
        privatePaths.push(original);
        for (const variant of asset.variants) {
          const file = `assets/private-work/optimized/${id}-${variant.width}.webp`,
            meta = await sharp(file).metadata();
          assert.equal(meta.width, variant.width);
          assert.equal(meta.height, variant.height);
          assert.ok(
            Math.abs(meta.width / meta.height - asset.width / asset.height) <
              0.02,
          );
          privatePaths.push(file);
        }
        report.assets.push({
          id,
          width: asset.width,
          height: asset.height,
          variantCount: asset.variants.length,
          clearance: "pending",
        });
      }
      assert.equal(
        execFileSync(
          "git",
          ["ls-files", "assets/private-work", "docs/qa/phase-05d/screenshots"],
          { encoding: "utf8" },
        ).trim(),
        "",
      );
      const ignored = execFileSync("git", ["check-ignore", "--stdin"], {
        input: privatePaths.join("\n") + "\n",
        encoding: "utf8",
      })
        .trim()
        .split("\n");
      assert.equal(ignored.length, privatePaths.length);
    },
  );
  await check(
    "exact approved project copy, four displayed screenshot identities and four ordered sections",
    async () => {
      await load();
      await expect(s.getByRole("heading", { level: 2 })).toHaveText(
        "Ideas made real.",
      );
      await expect(
        s.getByRole("link", { name: "Explore our work.", exact: true }),
      ).toHaveAttribute("href", "/dev/shell?route=work");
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
        "business-objectives",
      );
      assert.equal(await s.locator("article").count(), 3);
      assert.equal(await s.locator("img").count(), 4);
      assert.equal(await s.locator("canvas,video,form").count(), 0);
      const expected = [
        [
          "Unblok",
          "Productivity SaaS",
          "Making blockers and dependencies visible so teams can keep work moving.",
        ],
        [
          "Safawells",
          "TravelTech",
          "Simplifying travel discovery and booking through AI-assisted search.",
        ],
        [
          "Seyloq",
          "Communication",
          "Bringing messaging, community and everyday collaboration into one experience.",
        ],
      ];
      for (const [i, project] of projects.entries()) {
        const card = s.locator(`[data-project-id="${project.id}"]`);
        await expect(card.getByRole("heading", { level: 3 })).toHaveText(
          expected[i][0],
        );
        const paragraphs = await card.locator("p").allTextContents();
        assert.deepEqual(paragraphs, expected[i].slice(1));
        await expect(card).toHaveAttribute(
          "data-case-study",
          "/work/" + project.slug,
        );
        assert.equal(await card.locator("a,button").count(), 0);
        assert.equal(
          await card.locator("img").count(),
          project.screenshots.length,
        );
        await expect(card).toHaveAttribute(
          "data-variant",
          i === 0 ? "featured" : "compact",
        );
      }
      assert.deepEqual(
        await s
          .locator("img")
          .evaluateAll((images) =>
            images.map((image) => image.dataset.screenshotId),
          ),
        projects.flatMap((p) => [...p.screenshots]),
      );
    },
  );
  await check(
    "development media allowlist, no-store delivery and image-proxy denial",
    async () => {
      for (const [id, asset] of Object.entries(manifest)) {
        for (const variant of asset.variants) {
          const r = await fetch(
            `${base}/dev/work-assets/${id}/${variant.width}`,
          );
          assert.equal(r.status, 200);
          assert.ok(r.headers.get("content-type").includes("image/webp"));
          assert.ok(r.headers.get("cache-control").includes("no-store"));
          assert.equal(r.headers.get("x-content-type-options"), "nosniff");
        }
        const proxy = await fetch(
          base +
            "/_next/image?url=" +
            encodeURIComponent(`/dev/work-assets/${id}/480`) +
            "&w=640&q=75",
        );
        assert.notEqual(proxy.status, 200);
      }
      for (const path of [
        "/dev/work-assets/unknown/480",
        "/dev/work-assets/unblok-issues/1",
        "/dev/work-assets/unblok-issues/480.webp",
        "/dev/work-assets/%2e%2e%2foriginals/480",
        "/assets/private-work/originals/unblok-issues.png",
      ])
        assert.notEqual((await fetch(base + path)).status, 200, path);
    },
  );
  await check(
    "responsive composition 320–1920 with featured-left compact-right desktop layout",
    async () => {
      for (const width of [
        320, 360, 390, 480, 640, 768, 1023, 1024, 1280, 1440, 1920, 390, 1440,
      ]) {
        await p.setViewportSize({ width, height: 1100 });
        await load();
        const layout = await s.evaluate((e) => ({
          width: innerWidth,
          scroll: document.documentElement.scrollWidth,
          height: e.getBoundingClientRect().height,
          projects: [...e.querySelectorAll("article")].map((a) => {
            const r = a.getBoundingClientRect();
            return {
              id: a.dataset.projectId,
              left: r.left,
              right: r.right,
              top: r.top,
              bottom: r.bottom,
            };
          }),
          images: [...e.querySelectorAll("img")].map((img) => ({
            id: img.dataset.screenshotId,
            width: img.getBoundingClientRect().width,
            loaded: img.complete && img.naturalWidth > 0,
          })),
        }));
        assert.ok(layout.scroll <= width, JSON.stringify(layout));
        for (const project of layout.projects)
          assert.ok(project.left >= 0 && project.right <= width + 1);
        assert.ok(layout.images.every((i) => i.loaded && i.width > 0));
        if (width >= 1024) {
          assert.ok(layout.projects[0].left < layout.projects[1].left);
          assert.equal(layout.projects[1].left, layout.projects[2].left);
          assert.ok(layout.projects[1].top < layout.projects[2].top);
        }
        if (width === 1440) assert.ok(layout.height < 1100);
        report.layouts.push(layout);
      }
    },
  );
  await check(
    "200% text enlargement reflows captions and grows section naturally",
    async () => {
      for (const width of [320, 390, 768, 1440]) {
        await p.setViewportSize({ width, height: 1000 });
        await load();
        const initial = await s.evaluate(
          (e) => e.getBoundingClientRect().height,
        );
        await p.addStyleTag({ content: "html{font-size:200%!important}" });
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        for (const project of projects)
          await expect(
            s.getByRole("heading", { name: project.title, exact: true }),
          ).toBeVisible();
        assert.ok(
          (await s.evaluate((e) => e.getBoundingClientRect().height)) > initial,
        );
      }
    },
  );
  await check(
    "real image alternatives, safe keyboard CTA, unpublished case inactivity and contrast",
    async () => {
      await p.setViewportSize({ width: 1440, height: 1100 });
      await load();
      assert.ok(
        await s
          .locator("img")
          .evaluateAll((images) =>
            images.every(
              (image) => image.alt.length > 0 && image.loading === "lazy",
            ),
          ),
      );
      const link = s.getByRole("link", {
        name: "Explore our work.",
        exact: true,
      });
      await link.focus();
      assert.equal(
        await link.evaluate((e) => getComputedStyle(e).outlineWidth),
        "2px",
      );
      await p.keyboard.press("Enter");
      await p.waitForURL(/route=work/);
      await expect(p.getByTestId("canonical")).toHaveText("/work");
      await p.waitForLoadState("networkidle");
      await p.goBack({ waitUntil: "networkidle" });
      await expect(s).toBeVisible();
      const values = await s.evaluate((e) => {
        const ctx = document.createElement("canvas").getContext("2d");
        const rgb = (color) => {
          ctx.fillStyle = color;
          ctx.fillRect(0, 0, 1, 1);
          return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
        };
        const bg = rgb(getComputedStyle(e).backgroundColor);
        return [...e.querySelectorAll("h2,h3,p,a")].map((n) => ({
          text: n.textContent.trim(),
          fg: rgb(getComputedStyle(n).color),
          bg,
        }));
      });
      const lum = (rgb) =>
        rgb
          .map((n) => n / 255)
          .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
          .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
      for (const v of values) {
        const a = lum(v.fg),
          c = lum(v.bg),
          ratio = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
        assert.ok(ratio >= 4.5);
        report.contrast.push({ text: v.text, ratio });
      }
      assert.equal(await s.locator("article a").count(), 0);
    },
  );
  await check(
    "reduced motion, hover without fake links and complete no-JavaScript view",
    async () => {
      await p.emulateMedia({ reducedMotion: "reduce" });
      await load();
      assert.equal(
        await s
          .locator("img")
          .first()
          .evaluate((e) => getComputedStyle(e).transitionDuration),
        "0s",
      );
      await s.locator("img").first().hover();
      assert.equal(
        await s
          .locator("img")
          .first()
          .evaluate((e) => getComputedStyle(e).transform),
        "none",
      );
      assert.ok(
        await s
          .locator("[data-motion]")
          .evaluateAll((nodes) =>
            nodes.every((n) => getComputedStyle(n).clipPath === "none"),
          ),
      );
      const c = await b.newContext({
          javaScriptEnabled: false,
          viewport: { width: 390, height: 844 },
        }),
        q = await c.newPage();
      await q.goto(base + "/dev/home");
      const section = q.getByTestId("selected-work");
      await section.scrollIntoViewIfNeeded();
      for (const project of projects)
        await expect(
          section.getByRole("heading", { name: project.title, exact: true }),
        ).toBeVisible();
      await section
        .locator("img")
        .evaluateAll((images) =>
          Promise.all(images.map((img) => img.decode())),
        );
      assert.equal(await section.locator("img").count(), 4);
      await expect(
        section.getByRole("link", { name: "Explore our work.", exact: true }),
      ).toBeVisible();
      await c.close();
    },
  );
  await check("private desktop tablet mobile review screenshots", async () => {
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const [name, width, height] of [
      ["desktop", 1440, 1100],
      ["tablet", 768, 1024],
      ["mobile", 390, 844],
    ]) {
      await p.setViewportSize({ width, height });
      await load();
      await s.screenshot({
        path: `${out}/screenshots/${name}.png`,
        style:
          'header[data-theme],a[href="#main-content"]{visibility:hidden!important}',
      });
    }
    assert.ok(
      execFileSync(
        "git",
        ["check-ignore", "docs/qa/phase-05d/screenshots/desktop.png"],
        { encoding: "utf8" },
      ).trim(),
    );
  });
  await check(
    "production blocks all pending-clearance screenshots, optimizer access and unpublished case pages",
    async () => {
      const r = await fetch(prod),
        html = await r.text();
      assert.equal(r.status, 200);
      assert.equal((html.match(/<main/g) || []).length, 1);
      assert.ok(!html.includes("Ideas made real."));
      for (const path of [
        "/dev/home",
        "/work",
        ...projects.map((p) => "/work/" + p.slug),
      ])
        assert.equal((await fetch(prod + path)).status, 404, path);
      for (const [id, asset] of Object.entries(manifest)) {
        for (const variant of asset.variants)
          assert.equal(
            (await fetch(`${prod}/dev/work-assets/${id}/${variant.width}`))
              .status,
            404,
          );
        assert.equal(
          (await fetch(prod + `/assets/private-work/originals/${id}.png`))
            .status,
          404,
        );
        const proxy = await fetch(
          prod +
            "/_next/image?url=" +
            encodeURIComponent(`/dev/work-assets/${id}/480`) +
            "&w=640&q=75",
        );
        assert.notEqual(proxy.status, 200);
      }
    },
  );
  assert.deepEqual(errors, []);
  console.log("PHASE 05D FUNCTIONAL QA PASSED");
} finally {
  await writeFile(
    out + "/results.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  await b.close();
}
