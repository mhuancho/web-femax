import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(path.join(os.tmpdir(), "femax-browser-qa", "package.json"));
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const results = [];
fs.mkdirSync(".astro/qa", { recursive: true });
for (const width of [390, 768, 1440]) {
  await page.setViewportSize({ width, height: 960 });
  for (const route of [
    "/",
    "/productos/apis",
    "/productos/crm",
    "/productos/pse",
    "/legal/crm/terminos-y-condiciones",
    "/legal/apis/privacidad",
  ]) {
    const response = await page.goto("http://127.0.0.1:4321" + route);
    assert.equal(response.status(), 200, route);
    await page.evaluate(() => document.fonts.ready);
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `${route}: overflow at ${width}`,
    );
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    results.push({
      route,
      width,
      violations: audit.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    });
  }
  fs.writeFileSync(".astro/qa/results.json", JSON.stringify({ results, errors }, null, 2));
  await page.goto("http://127.0.0.1:4321/");
  if (width === 1440) {
    const summary = page
      .locator('nav[aria-label="Navegación principal"] summary')
      .filter({ hasText: "Productos" });
    await summary.focus();
    await page.keyboard.press("Enter");
    await page.waitForFunction(
      (el) => el.getAttribute("aria-expanded") === "true",
      await summary.elementHandle(),
    );
    await page.keyboard.press("Tab");
    assert((await page.locator(":focus").textContent()).includes("Todos los productos"));
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      (el) => el.getAttribute("aria-expanded") === "false",
      await summary.elementHandle(),
    );
  } else {
    await page.locator("[data-mobile] > summary").click();
    const summary = page
      .locator('nav[aria-label="Navegación móvil"] summary')
      .filter({ hasText: "Productos" });
    await summary.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    assert.equal(await summary.getAttribute("aria-expanded"), "false");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("[data-mobile]").getAttribute("open"), null);
  }
  await page.screenshot({ path: ".astro/qa/home-" + width + ".png", fullPage: true });
}
await page.goto("http://127.0.0.1:4321/productos/apis");
await page.locator("#documents").fill("50");
await page.locator("#successes").fill("40");
assert((await page.locator("output").textContent()).includes("40 tokens"));
await page.locator("#documents").fill("20");
assert((await page.locator("output").textContent()).includes("20 tokens"));
await page.locator("#successes").fill("0");
assert((await page.locator("output").textContent()).includes("0 tokens"));
await page.emulateMedia({ reducedMotion: "reduce" });
assert.equal(await page.locator("html").evaluate((el) => getComputedStyle(el).scrollBehavior), "auto");
await page.goto("http://127.0.0.1:4321/");
await page.keyboard.press("Tab");
assert.equal(await page.locator(":focus").textContent(), "Saltar al contenido principal");
await page.keyboard.press("Enter");
assert.equal(await page.locator(":focus").getAttribute("id"), "contenido");
await page.goto("http://127.0.0.1:4321/legal/crm/terminos-y-condiciones");
await page.locator('[data-legal-toc] a[href="#s8"]').click();
await page.waitForFunction(
  () => document.querySelector('[data-legal-toc] a[href="#s8"]')?.getAttribute("aria-current") === "location",
);
let portal;
try {
  const response = await page.request.get("https://apis-femax.duckdns.org/login", { timeout: 10000 });
  portal = { status: response.status(), url: response.url() };
} catch (error) {
  portal = { verified: false, reason: error.message.split("\n")[0] };
}
fs.writeFileSync(".astro/qa/results.json", JSON.stringify({ results, errors, portal }, null, 2));
console.log(
  JSON.stringify(
    {
      pages: results.length,
      accessibilityViolations: results.filter((r) => r.violations.length),
      errors,
      portal,
    },
    null,
    2,
  ),
);
await browser.close();
assert.equal(errors.length, 0);
assert.equal(results.filter((r) => r.violations.length).length, 0);
