import { chromium } from "playwright";
import { expect } from "playwright/test";
import { mkdir } from "node:fs/promises";
const output = "docs/qa/phase-04";
await mkdir(`${output}/recording`, { recursive: true });
const browser = await chromium.launch({
  channel:
    process.env.QA_BROWSER ??
    (process.platform === "win32" ? "msedge" : "chromium"),
  args: ["--enable-unsafe-swiftshader"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  recordVideo: {
    dir: `${output}/recording`,
    size: { width: 1440, height: 1000 },
  },
});
const page = await context.newPage();
try {
  await page.goto(
    `${process.env.QA_BASE_URL ?? "http://127.0.0.1:3102"}/dev/motion`,
    { waitUntil: "networkidle" },
  );
  await page
    .getByRole("button", { name: "Enable interactive prototype", exact: true })
    .click();
  const host = page.getByTestId("webgl-host");
  await expect(host).toHaveAttribute("data-ready", "true", { timeout: 60000 });
  const bounds = await page
    .locator('section[aria-label="Signature visual prototype"]')
    .evaluate((el) => ({
      top: el.getBoundingClientRect().top + scrollY,
      span: el.clientHeight - innerHeight,
    }));
  await page.evaluate((top) => scrollTo(0, top), bounds.top);
  await page.waitForTimeout(500);
  await page
    .getByRole("button", { name: "Assemble modules", exact: true })
    .click();
  await expect
    .poll(async () => Number(await host.getAttribute("data-progress")))
    .toBeGreaterThan(0.599);
  await page.waitForTimeout(500);
  for (let step = 1; step <= 24; step++) {
    await page.evaluate(({ top, span, p }) => scrollTo(0, top + span * p), {
      ...bounds,
      p: (step / 24) * 0.95,
    });
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(600);
  for (let step = 24; step >= 0; step--) {
    await page.evaluate(({ top, span, p }) => scrollTo(0, top + span * p), {
      ...bounds,
      p: (step / 24) * 0.95,
    });
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(400);
  await page
    .getByRole("heading", { name: "Reusable motion specimens" })
    .scrollIntoViewIfNeeded();
  await page
    .getByRole("button", { name: "Replay reveals", exact: true })
    .click();
  await page.waitForTimeout(1300);
} finally {
  const video = page.video();
  await context.close();
  await video.saveAs(`${output}/motion-demo.webm`);
  await browser.close();
}
console.log("Saved focused motion demonstration.");
