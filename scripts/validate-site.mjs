import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { parse } from "parse5";
const files = fs.readdirSync("dist", { recursive: true }).filter((f) => f.endsWith(".html"));
const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
function all(node, fn, result = []) {
  if (fn(node)) result.push(node);
  for (const child of node.childNodes || []) all(child, fn, result);
  return result;
}
const cache = new Map(
  files.map((f) => [path.resolve("dist", f), parse(fs.readFileSync(path.join("dist", f), "utf8"))]),
);
const failures = [];
let checked = 0;
for (const [file, tree] of cache) {
  const alias = file.includes(`${path.sep}femax-`);
  if (!alias) {
    assert.equal(all(tree, (n) => n.tagName === "h1").length, 1, `${file}: one h1`);
    assert.equal(all(tree, (n) => n.tagName === "main").length, 1, `${file}: one main`);
  }
  for (const node of all(tree, (n) => n.tagName === "a" || n.tagName === "img" || n.tagName === "link")) {
    const href = attr(node, node.tagName === "img" ? "src" : "href");
    if (!href || /^(https?:|mailto:|tel:|data:)/.test(href)) continue;
    const url = new URL(
      href,
      "https://local.test/" + path.relative(path.resolve("dist"), file).replaceAll(path.sep, "/"),
    );
    let target = path.resolve("dist", "." + decodeURIComponent(url.pathname));
    if (!path.extname(target)) target = path.join(target, "index.html");
    if (url.pathname === "/") target = path.resolve("dist/index.html");
    checked++;
    if (!fs.existsSync(target)) {
      failures.push(`${path.relative("dist", file)}: ${href}`);
      continue;
    }
    if (url.hash && cache.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!all(cache.get(target), (n) => attr(n, "id") === id).length)
        failures.push(`${path.relative("dist", file)} missing fragment ${href}`);
    }
  }
}
assert.deepEqual(failures, [], "Broken local links/assets");
const api = fs.readFileSync("dist/productos/apis/index.html", "utf8");
assert(api.includes("apis-femax.duckdns.org/login"));
assert(api.includes("data-token-simulator"));
assert(api.includes("vehiculares: próximamente"));
const pse = fs.readFileSync("dist/productos/pse/index.html", "utf8");
assert(pse.includes("Próximamente"));
assert(!pse.includes("2027"));
const yapago = fs.readFileSync("dist/productos/yapago/index.html", "utf8");
assert(yapago.includes("YapaGo"));
assert(yapago.includes("aviso por voz"));
const audit = ".astro/crm-original-text.json";
if (fs.existsSync(audit)) {
  const tree = cache.get(path.resolve("dist/terminos-y-condiciones/index.html"));
  const text = (n) => (n.nodeName === "#text" ? n.value : (n.childNodes || []).map(text).join(" "));
  for (const section of JSON.parse(fs.readFileSync(audit, "utf8"))) {
    const node = all(tree, (n) => attr(n, "id") === section.id)[0];
    assert(node, section.id);
    assert.equal(
      text(node).replace(/\s+/g, " ").trim(),
      section.text,
      `Original CRM section ${section.id} changed`,
    );
  }
  console.log("CRM: las 17 secciones mantienen exactamente su texto original normalizado.");
}
console.log(`${files.length} páginas HTML; ${checked} enlaces y recursos locales comprobados.`);
