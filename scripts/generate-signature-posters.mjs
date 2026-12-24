import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch({
  channel:
    process.env.QA_BROWSER ??
    (process.platform === "win32" ? "msedge" : "chromium"),
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [name, width, height] of [
    ["desktop", 1440, 1080],
    ["mobile", 800, 1000],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    page.on("pageerror", (error) => console.log(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") console.log(message.text().slice(0, 180));
    });
    await page.goto("http://127.0.0.1:3102/dev/visual-capture", {
      waitUntil: "networkidle",
    });
    await page.locator('[data-ready="true"]').waitFor({ timeout: 60000 });
    await page.screenshot({ path: `docs/qa/phase-04/source-${name}.png` });
    await sharp(`docs/qa/phase-04/source-${name}.png`)
      .webp({ quality: 85 })
      .toFile(`public/visuals/signature-${name}.webp`);
    console.log(
      name,
      await page
        .getByTestId("capture-stage")
        .evaluate((el) => ({ ...el.dataset })),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
