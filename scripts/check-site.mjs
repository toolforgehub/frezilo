import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const fail = [];
const pass = (message) => console.log("✓ " + message);
const htmlFiles = readdirSync(root).filter((name) => name.endsWith(".html"));
const toolPages = [
  "image-compressor.html", "image-resizer.html", "percentage-calculator.html",
  "age-calculator.html", "unit-converter.html", "password-generator.html",
  "word-counter.html", "character-counter.html", "case-converter.html",
  "text-cleaner.html", "json-formatter.html", "slug-generator.html",
];

function check(condition, message) {
  if (condition) pass(message);
  else fail.push(message);
}

for (const file of htmlFiles) {
  const html = readFileSync(path.join(root, file), "utf8");
  check(/<title>[^<]+<\/title>/i.test(html), file + ": title tag");
  check(/<meta\s+name="description"\s+content="[^"]+"/i.test(html), file + ": meta description");
  check(/<meta\s+name="viewport"/i.test(html), file + ": responsive viewport");
  check(/<h1\b/i.test(html), file + ": one or more H1 headings");
  if (file !== "404.html") {
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    const expectedPath = file === "index.html" ? "" : file.replace(/\.html$/, "");
    check(canonical === "https://frezilo.pages.dev/" + expectedPath, file + ": canonical URL");
    check(!/name="robots"\s+content="[^"]*noindex/i.test(html), file + ": indexable page");
  }
  const scriptTags = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)];
  for (const [index, match] of scriptTags.entries()) {
    if (/application\/ld\+json/i.test(match[1])) {
      try { JSON.parse(match[2]); }
      catch { fail.push(file + ": valid JSON-LD block " + (index + 1)); }
    } else if (match[2].trim()) {
      try { new vm.Script(match[2], { filename: file + ":inline-script-" + (index + 1) }); }
      catch (error) { fail.push(file + ": JavaScript syntax (" + error.message + ")"); }
    }
  }
  const links = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)/gi)].map((match) => match[1]);
  for (const urlPath of links) {
    if (urlPath === "/") continue;
    const relative = decodeURIComponent(urlPath.replace(/^\//, ""));
    const target = path.join(root, relative);
    const cleanHtmlTarget = path.join(root, relative + ".html");
    check(existsSync(target) || (!path.extname(relative) && existsSync(cleanHtmlTarget)), file + ": local asset/link " + urlPath);
  }
}

const homepage = readFileSync(path.join(root, "index.html"), "utf8");
for (const tool of toolPages) check(homepage.includes('href="/' + tool.replace(/\.html$/, "") + '"'), "homepage links to " + tool);

const sitemap = readFileSync(path.join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/frezilo\.pages\.dev\/[^<]*)<\/loc>/g)].map((m) => m[1]);
check(sitemap.includes("<urlset") && sitemap.includes("</urlset>"), "valid sitemap wrapper");
check(sitemapUrls.length === new Set(sitemapUrls).size, "sitemap has no duplicate URLs");
for (const url of sitemapUrls) {
  const pathname = new URL(url).pathname;
  const target = pathname === "/" ? "index.html" : pathname.slice(1);
  const cleanHtmlTarget = path.join(root, target + ".html");
  check(existsSync(path.join(root, target)) || (!path.extname(target) && existsSync(cleanHtmlTarget)), "sitemap target exists: " + pathname);
}
check(sitemapUrls.includes("https://frezilo.pages.dev/"), "homepage included in sitemap");
check(toolPages.every((file) => sitemapUrls.includes("https://frezilo.pages.dev/" + file.replace(/\.html$/, ""))), "all 12 tool pages included in sitemap");

const robots = readFileSync(path.join(root, "robots.txt"), "utf8");
check(robots.includes("Sitemap: https://frezilo.pages.dev/sitemap.xml"), "robots.txt references sitemap");
check(existsSync(path.join(root, "style.css")), "shared stylesheet exists");
check(existsSync(path.join(root, "favicon.svg")), "SVG favicon exists");

if (fail.length) {
  console.error("\nSite checks failed (" + fail.length + "):");
  for (const item of fail) console.error("✗ " + item);
  process.exitCode = 1;
} else {
  console.log("\nAll FreeZilo site checks passed.");
}
