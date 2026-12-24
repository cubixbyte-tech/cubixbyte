import assert from "node:assert/strict";
import { expect } from "playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3102";
const production = process.env.QA_PRODUCTION_URL ?? "http://127.0.0.1:3100";
const output = "docs/qa/phase-03";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel:
    process.env.QA_BROWSER ??
    (process.platform === "win32" ? "msedge" : "chromium"),
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const report = {
  filter: process.env.QA_FILTER ?? "all",
  browser: browser.version(),
  checks: [],
  layouts: [],
  contrast: [],
};
async function check(name, fn) {
  if (process.env.QA_FILTER && !new RegExp(process.env.QA_FILTER).test(name))
    return;
  await fn();
  report.checks.push({ name, pass: true });
  console.log("PASS", name);
}
async function load(path = "/dev/shell") {
  const response = await page.goto(base + path, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
}
async function noOverflow() {
  const info = await page.evaluate(() => ({
    width: innerWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  assert.ok(info.scroll <= info.width, JSON.stringify(info));
  return info;
}
async function openMobile() {
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  return page.getByRole("dialog", { name: "Menu", exact: true });
}
try {
  await check(
    "production preview isolation and unpublished navigation",
    async () => {
      const root = await fetch(production);
      assert.equal(root.status, 200);
      const html = await root.text();
      assert.ok(!html.includes("<nav"));
      assert.equal((html.match(/<main/g) || []).length, 1);
      for (const path of [
        "/dev/ui",
        "/dev/shell",
        "/dev/design-system",
        "/services",
        "/contact",
        "/work",
      ]) {
        const response = await fetch(production + path);
        assert.equal(response.status, 404, path);
      }
    },
  );
  await load();
  await check(
    "23 canonical routes, five categories, stable IDs and publication gates",
    async () => {
      const data = JSON.parse(
        await page.locator("#route-contracts").textContent(),
      );
      assert.equal(data.routes.length, 23);
      assert.equal(data.categories.length, 5);
      assert.equal(data.patterns.length, 8);
      assert.equal(new Set(data.routes.map((r) => r.id)).size, 23);
      assert.equal(new Set(data.routes.map((r) => r.canonical)).size, 23);
      assert.equal(
        data.routes.filter((r) => r.template === "ServiceDetail").length,
        13,
      );
      assert.ok(data.routes.every((r) => r.status !== "published"));
      assert.deepEqual(
        data.categories.map((c) => c.anchor),
        ["engineering", "intelligence", "design", "growth", "delivery"],
      );
      for (const link of await page
        .locator("a[href]")
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute("href")),
        )) {
        assert.ok(link.startsWith("/dev/") || link === "#main-content", link);
      }
    },
  );
  await check("responsive shell and menu at six specified widths", async () => {
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      await load();
      const layout = await noOverflow();
      layout.presentation = (await page
        .getByRole("button", { name: "Menu", exact: true })
        .isVisible())
        ? "mobile"
        : "desktop";
      assert.equal(await page.locator("main").count(), 1);
      if (layout.presentation === "mobile") {
        const drawer = await openMobile();
        assert.ok(await drawer.isVisible());
        await noOverflow();
        await page.keyboard.press("Escape");
      } else {
        await page
          .getByRole("button", { name: "Services", exact: true })
          .click();
        const panel = page.getByRole("dialog", { name: "Services navigation" });
        assert.equal(await panel.getByRole("link").count(), 14);
        assert.equal(await panel.locator("[data-service-column]").count(), 3);
        assert.deepEqual(
          await panel
            .locator("[data-service-column]")
            .evaluateAll((columns) =>
              columns.map(
                (column) => column.querySelectorAll("section").length,
              ),
            ),
          [1, 2, 2],
        );
        const rect = await panel.boundingBox();
        assert.ok(rect.x >= 0 && rect.x + rect.width <= width + 1);
        await page.keyboard.press("Escape");
      }
      report.layouts.push(layout);
    }
  });
  await check("200% text enlargement at 320, 390, 768 and 1440", async () => {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await load();
      await page.addStyleTag({ content: "html{font-size:200%!important}" });
      await page.waitForFunction(
        () =>
          document
            .querySelector("header [data-desktop]")
            ?.getAttribute("data-desktop") === "false",
      );
      await noOverflow();
      const drawer = await openMobile();
      await noOverflow();
      assert.ok(
        await drawer
          .getByRole("link", { name: "Start a project", exact: true })
          .isVisible(),
      );
      await page.keyboard.press("Escape");
    }
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await load();
  await check("skip link focuses the single main", async () => {
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").textContent(), "Skip to content");
    await page.keyboard.press("Enter");
    assert.equal(
      await page.locator(":focus").getAttribute("id"),
      "main-content",
    );
  });
  await check(
    "desktop keyboard, outside click, Escape, navigation close and active descendant",
    async () => {
      const trigger = page.getByRole("button", {
        name: "Services",
        exact: true,
      });
      await trigger.focus();
      await page.keyboard.press("Enter");
      const panel = page.getByRole("dialog", { name: "Services navigation" });
      assert.ok(await panel.isVisible());
      assert.notEqual(
        await page.evaluate(() => getComputedStyle(document.body).overflow),
        "hidden",
      );
      await page.keyboard.press("Tab");
      assert.ok(
        await panel.evaluate((el) => el.contains(document.activeElement)),
      );
      await page.keyboard.press("Escape");
      assert.equal(await trigger.getAttribute("aria-expanded"), "false");
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
      await trigger.click();
      await page.mouse.click(8, 500);
      assert.equal(await trigger.getAttribute("aria-expanded"), "false");
      await trigger.click();
      await panel
        .getByRole("link", { name: "Cloud & DevOps", exact: true })
        .click();
      await page.waitForURL(/route=service/);
      assert.equal(
        await page.getByTestId("canonical").textContent(),
        "/services/cloud-devops",
      );
      assert.equal(await trigger.getAttribute("aria-expanded"), "false");
      assert.equal(await trigger.getAttribute("data-active"), "true");
      assert.equal(await trigger.getAttribute("aria-current"), null);
      await trigger.click();
      await page.goBack({ waitUntil: "networkidle" });
      await expect(
        page.getByRole("button", { name: "Services", exact: true }),
      ).toHaveAttribute("aria-expanded", "false");
    },
  );
  await load();
  await page.getByRole("button", { name: "Services", exact: true }).click();
  await page.screenshot({
    path: `${output}/desktop-mega-menu.png`,
    fullPage: true,
  });
  await page.keyboard.press("Escape");
  await page.screenshot({
    path: `${output}/desktop-shell.png`,
    fullPage: true,
  });
  await load("/dev/shell?theme=dark");
  await page.getByRole("button", { name: "Services", exact: true }).click();
  assert.equal(
    await page
      .getByRole("dialog", { name: "Services navigation" })
      .getAttribute("data-theme"),
    "dark",
  );
  await page.screenshot({
    path: `${output}/desktop-inverse.png`,
    fullPage: true,
  });
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  await load();
  await check(
    "mobile focus trap, nested services, scroll lock and restoration",
    async () => {
      await page.evaluate(() => scrollTo(0, 180));
      const before = await page.evaluate(() => scrollY);
      const drawer = await openMobile();
      assert.equal(
        await page.evaluate(() => getComputedStyle(document.body).overflow),
        "hidden",
      );
      for (let count = 0; count < 20; count++) {
        await page.keyboard.press("Tab");
        assert.ok(
          await drawer.evaluate((el) => el.contains(document.activeElement)),
        );
      }
      await drawer
        .getByRole("button", { name: "Services", exact: true })
        .click();
      await drawer
        .getByRole("button", { name: "Engineering & Platforms", exact: true })
        .click();
      assert.ok(
        await drawer
          .getByRole("link", { name: "Cloud & DevOps", exact: true })
          .isVisible(),
      );
      await page.screenshot({ path: `${output}/mobile-menu.png` });
      await page.keyboard.press("Escape");
      assert.ok(
        await page
          .getByRole("button", { name: "Menu", exact: true })
          .evaluate((el) => el === document.activeElement),
      );
      assert.notEqual(
        await page.evaluate(() => getComputedStyle(document.body).overflow),
        "hidden",
      );
      assert.equal(await page.evaluate(() => scrollY), before);
    },
  );
  await check(
    "mobile navigation closes after a planned destination",
    async () => {
      const drawer = await openMobile();
      await drawer
        .getByRole("link", { name: "Start a project", exact: true })
        .click();
      await page.waitForURL(/route=contact/);
      assert.equal(await page.getByRole("dialog").count(), 0);
      assert.equal(
        await page.getByTestId("canonical").textContent(),
        "/contact",
      );
    },
  );
  await check("responsive drawer cleanup when desktop fits", async () => {
    await openMobile();
    await page.setViewportSize({ width: 1920, height: 1000 });
    await page.waitForFunction(
      () =>
        document
          .querySelector("header [data-desktop]")
          ?.getAttribute("data-desktop") === "true",
    );
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.notEqual(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
      "hidden",
    );
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await load();
  await page.screenshot({ path: `${output}/mobile-shell.png`, fullPage: true });
  await load("/dev/ui");
  await check("UI layouts and text enlargement", async () => {
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      await noOverflow();
    }
    await page.setViewportSize({ width: 320, height: 1000 });
    await page.addStyleTag({ content: "html{font-size:200%!important}" });
    await noOverflow();
    await load("/dev/ui");
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  const light = page.locator('main [data-theme="light"]').first(),
    dark = page.locator('main [data-theme="dark"]').first();
  await check(
    "primitive selection, tabs, disclosure and native field semantics",
    async () => {
      const box = light.getByRole("checkbox", {
        name: "Checkbox specimen",
        exact: true,
      });
      await box.focus();
      await page.keyboard.press("Space");
      assert.equal(await box.getAttribute("aria-checked"), "true");
      const radio = light.getByRole("radio", {
        name: "Radio one",
        exact: true,
      });
      await radio.focus();
      await page.keyboard.down("ArrowRight");
      await expect(
        light.getByRole("radio", { name: "Radio two", exact: true }),
      ).toHaveAttribute("aria-checked", "true");
      await page.keyboard.up("ArrowRight");
      await light.getByRole("tab", { name: "First", exact: true }).focus();
      await page.keyboard.press("ArrowRight");
      await expect(
        light.getByRole("tab", { name: "Second", exact: true }),
      ).toHaveAttribute("aria-selected", "true");
      await light
        .getByRole("button", { name: "Accordion specimen", exact: true })
        .click();
      assert.ok(
        await light
          .getByText("Technical content is visible while expanded.")
          .isVisible(),
      );
      assert.ok(
        await light
          .getByRole("button", { name: "Loading", exact: true })
          .isDisabled(),
      );
      assert.equal(
        await light
          .getByRole("button", { name: "Loading", exact: true })
          .getAttribute("aria-busy"),
        "true",
      );
      assert.ok(
        await light.getByLabel("Disabled input", { exact: true }).isDisabled(),
      );
      assert.equal(
        await light
          .getByLabel("Invalid input", { exact: true })
          .getAttribute("aria-invalid"),
        "true",
      );
    },
  );
  await check("Select keyboard and section-aware portal", async () => {
    const trigger = dark.getByRole("combobox", {
      name: "Select specimen",
      exact: true,
    });
    await trigger.focus();
    await page.keyboard.press("Space");
    const list = page.getByRole("listbox");
    assert.equal(await list.getAttribute("data-theme"), "dark");
    await expect(
      list.getByRole("option", { name: "Option one", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(
      list.getByRole("option", { name: "Option two", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(trigger).toContainText("Option two");
    await trigger.focus();
    await page.keyboard.press("Space");
    await page.keyboard.press("Escape");
    assert.ok(await trigger.evaluate((el) => el === document.activeElement));
  });
  await check(
    "Dialog and Sheet theme, focus containment, Escape and restoration",
    async () => {
      for (const [triggerName, title] of [
        ["Open dialog", "Dialog specimen"],
        ["Open sheet", "Sheet specimen"],
      ]) {
        const trigger = dark.getByRole("button", {
          name: triggerName,
          exact: true,
        });
        await trigger.click();
        const modal = page.getByRole("dialog", { name: title, exact: true });
        assert.equal(await modal.getAttribute("data-theme"), "dark");
        for (let n = 0; n < 8; n++) {
          await page.keyboard.press("Tab");
          assert.ok(
            await modal.evaluate((el) => el.contains(document.activeElement)),
          );
        }
        await page.keyboard.press("Escape");
        assert.ok(
          await trigger.evaluate((el) => el === document.activeElement),
        );
      }
    },
  );
  await check("Tooltip and Toast keyboard feedback", async () => {
    await dark
      .getByRole("button", { name: "Large", exact: true })
      .scrollIntoViewIfNeeded();
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
    await dark.getByRole("button", { name: "Large", exact: true }).focus();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tooltip")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toHaveCount(0);
    await dark
      .getByRole("button", { name: "Show notification", exact: true })
      .click();
    assert.ok(
      await page
        .getByText("Specimen notification", { exact: true })
        .isVisible(),
    );
    await page
      .getByRole("button", { name: "Dismiss notification", exact: true })
      .click();
    assert.equal(
      await page.getByText("Specimen notification", { exact: true }).count(),
      0,
    );
  });
  await check(
    "rendered semantic contrast, including button hover and pressed states",
    async () => {
      async function sample(locator, name) {
        const colors = await locator.evaluate((el) => {
          const canvas = document.createElement("canvas"),
            ctx = canvas.getContext("2d");
          function rgb(color) {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            return [...ctx.getImageData(0, 0, 1, 1).data];
          }
          const css = getComputedStyle(el);
          let bg = rgb(css.backgroundColor),
            node = el.parentElement;
          while (bg[3] < 255 && node) {
            const parent = rgb(getComputedStyle(node).backgroundColor);
            const a = bg[3] / 255,
              b = parent[3] / 255;
            const alpha = a + b * (1 - a);
            bg = [0, 1, 2]
              .map((i) =>
                alpha ? (bg[i] * a + parent[i] * b * (1 - a)) / alpha : 0,
              )
              .concat(alpha * 255);
            node = node.parentElement;
          }
          function lum(c) {
            const s = c.slice(0, 3).map((v) => {
              const x = v / 255;
              return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
            });
            return s[0] * 0.2126 + s[1] * 0.7152 + s[2] * 0.0722;
          }
          const a = lum(rgb(css.color)),
            b = lum(bg);
          return {
            ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
            color: css.color,
            background: css.backgroundColor,
          };
        });
        report.contrast.push({ name, ...colors });
        assert.ok(colors.ratio >= 4.5, `${name}: ${colors.ratio}`);
      }
      for (const [theme, scope] of [
        ["light", light],
        ["dark", dark],
      ]) {
        for (const name of [
          "primary",
          "secondary",
          "outline",
          "ghost",
          "danger",
        ]) {
          const button = scope.getByRole("button", { name, exact: true });
          await sample(button, `${theme}/${name}/default`);
          await button.hover();
          await sample(button, `${theme}/${name}/hover`);
          await page.mouse.down();
          await sample(button, `${theme}/${name}/pressed`);
          await page.mouse.up();
        }
        for (const tone of ["neutral", "success", "warning", "danger", "info"])
          await sample(
            scope
              .locator("span")
              .filter({ hasText: new RegExp(`^${tone}$`) })
              .last(),
            `${theme}/badge/${tone}`,
          );
      }
    },
  );
  await check("reduced motion and runtime errors", async () => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    assert.deepEqual(errors, []);
  });
  await page.screenshot({ path: `${output}/desktop-ui.png`, fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: `${output}/mobile-ui.png`, fullPage: true });
  console.log("PHASE 03 QA PASSED");
} finally {
  await writeFile(
    `${output}/results.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  await browser.close();
}
