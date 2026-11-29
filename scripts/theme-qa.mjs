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
const results = [];
fs.mkdirSync(".astro/qa", { recursive: true });
for (const width of [390, 768, 1440]) {
  await page.setViewportSize({ width, height: 960 });
  for (const route of ["/", "/productos/apis", "/legal/apis/privacidad"]) {
    await page.goto("http://127.0.0.1:4321" + route);
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "Overflow " + route + " " + width,
    );
    if (width < 1024) await page.locator("[data-mobile]>summary").click();
    const nav = page.locator(
      width < 1024 ? 'nav[aria-label="Navegación móvil"]' : 'nav[aria-label="Navegación principal"]',
    );
    const trigger = nav.locator("[data-menu]>summary").filter({ hasText: "Productos" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.waitForFunction(
      (el) => el.getAttribute("aria-expanded") === "true",
      await trigger.elementHandle(),
    );
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    results.push({
      width,
      route,
      violations: audit.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    });
    await page.screenshot({
      path:
        ".astro/qa/menu-" +
        width +
        "-" +
        (route === "/" ? "home" : route.includes("productos") ? "product" : "legal") +
        ".png",
    });
    await page.keyboard.press("Escape");
    assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  }
}
await page.goto("http://127.0.0.1:4321/productos/apis");
const surface = page.locator("section[data-spotlight]").first();
await surface.hover({ position: { x: 100, y: 150 } });
await page.waitForFunction(() =>
  document.querySelector("section[data-spotlight]")?.getAttribute("style")?.includes("--spot-x"),
);
assert.equal(
  await page.locator(".whatsapp").evaluate((el) => getComputedStyle(el).animationName),
  "whatsapp-heartbeat",
);
await page.emulateMedia({ reducedMotion: "reduce" });
assert.equal(await page.locator(".whatsapp").evaluate((el) => getComputedStyle(el).animationName), "none");
await surface.hover({ position: { x: 200, y: 150 } });
assert.equal(await surface.evaluate((el) => el.style.getPropertyValue("--spot-x")), "");
console.log(
  JSON.stringify(
    {
      results,
      errors,
      spotlight: "Seguimiento y movimiento reducido verificados",
      whatsapp: "Pulso y movimiento reducido verificados",
    },
    null,
    2,
  ),
);
await browser.close();
assert.equal(errors.length, 0);
assert(results.every((r) => r.violations.length === 0));
