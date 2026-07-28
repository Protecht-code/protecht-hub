/**
 * Static site sanity check — files exist, key strings present, no gmail public contact.
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  "index.html",
  "shop.html",
  "custom.html",
  "who-we-are.html",
  "contact.html",
];
const required = [
  "styles.css",
  "site.js",
  "robots.txt",
  "sitemap.xml",
  "assets/images/protecht-pair-24.jpg",
  "assets/images/protecht-pair-12.jpg",
];

let fails = 0;
function ok(msg) {
  console.log("OK  ", msg);
}
function bad(msg) {
  console.error("FAIL", msg);
  fails++;
}

for (const f of [...pages, ...required]) {
  const p = join(root, f);
  if (existsSync(p)) ok(`exists ${f}`);
  else bad(`missing ${f}`);
}

const mustContain = [
  "sales@protechthoist.com",
  "Web IT Solutions LLC",
  "810) 666-1565",
  "Protecht",
];
const mustNot = ["webe.protecht@gmail.com", "Protect Manufacturing"];

for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  for (const s of mustContain) {
    if (!html.includes(s)) bad(`${page} missing "${s}"`);
  }
  for (const s of mustNot) {
    if (html.includes(s)) bad(`${page} still has "${s}"`);
  }
  if (!html.includes('href="styles.css"')) bad(`${page} missing styles.css link`);
}

// eBay live item IDs on shop
const shop = readFileSync(join(root, "shop.html"), "utf8");
for (const id of ["147245180357", "147245197743", "147467017898", "147467025208"]) {
  if (shop.includes(id)) ok(`shop has eBay ${id}`);
  else bad(`shop missing eBay ${id}`);
}

const imgs = readdirSync(join(root, "assets/images"));
ok(`images: ${imgs.length} files`);

if (fails) {
  console.error(`\n${fails} check(s) failed`);
  process.exit(1);
}
console.log("\nAll checks passed.");
