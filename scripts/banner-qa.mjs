import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(path.join(os.tmpdir(), "femax-browser-qa", "package.json"));
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
fs.mkdirSync(".astro/qa", { recursive: true });
const audits = [];
for (const width of [360, 390, 768, 1024, 1440]) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto("http://127.0.0.1:4321/");
  await page.evaluate(() => {
    document
      .getAnimations()
      .filter((a) => a.effect?.getTiming().iterations !== Infinity)
      .forEach((a) => a.finish());
  });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Overflow " + width);
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  audits.push({
    width,
    violations: audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
  });
  await page.screenshot({ path: ".astro/qa/banner-" + width + ".png" });
  if (width === 390 || width === 1440) {
    const directory = "assets/banners/femax-ecosystem";
    fs.mkdirSync(directory, { recursive: true });
    const exportStyle = await page.addStyleTag({ content: "header,.whatsapp{visibility:hidden!important}" });
    const png = await page.locator("[data-banner]").screenshot();
    await exportStyle.evaluate((element) => element.remove());
    const filename = "dark-ecosystem-" + png.readUInt32BE(16) + "x" + png.readUInt32BE(20) + ".png";
    fs.writeFileSync(path.join(directory, filename), png);
  }
  const selects = page.locator("[data-banner-select]");
  await selects.nth(1).click();
  assert.equal(await selects.nth(1).getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("[data-panel]").nth(1).getAttribute("aria-hidden"), "false");
  assert(
    await page
      .locator("[data-panel]")
      .nth(0)
      .evaluate((el) => el.inert),
  );
  await selects.nth(2).focus();
  await page.keyboard.press("Enter");
  assert.equal(await selects.nth(2).getAttribute("aria-pressed"), "true");
}
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto("http://127.0.0.1:4321/");
assert.equal(await page.locator("[data-banner-pause]").getAttribute("aria-pressed"), "true");
await page.emulateMedia({ reducedMotion: "no-preference" });
await page.clock.install();
await page.goto("http://127.0.0.1:4321/");
await page.mouse.move(0, 0);
await page.clock.runFor(8500);
assert.equal(await page.locator("[data-banner-select]").nth(1).getAttribute("aria-pressed"), "true");
await page.locator("[data-banner-pause]").click();
await page.clock.runFor(16000);
assert.equal(await page.locator("[data-banner-select]").nth(1).getAttribute("aria-pressed"), "true");
console.log(
  JSON.stringify(
    { audits, errors, controls: "manual, teclado, reproducción, pausa y movimiento reducido verificados" },
    null,
    2,
  ),
);
await browser.close();
assert.equal(errors.length, 0);
assert(audits.every((a) => a.violations.length === 0));
