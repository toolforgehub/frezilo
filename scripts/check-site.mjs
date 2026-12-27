import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const fail = [];
const pass = (message) => console.log("✓ " + message);
const htmlFiles = readdirSync(root).filter((name) =>
  name.endsWith(".html") && !/^google[a-f0-9]+\.html$/i.test(name)
);
const toolPages = [
  "image-compressor.html", "image-resizer.html", "percentage-calculator.html",
  "age-calculator.html", "unit-converter.html", "password-generator.html",
  "word-counter.html", "character-counter.html", "case-converter.html",
  "text-cleaner.html", "json-formatter.html", "slug-generator.html",
  "qr-code-generator.html", "image-cropper.html", "emi-calculator.html",
  "typing-speed-test.html", "color-palette-generator.html", "csv-json-converter.html",
  "pdf-merger.html", "pdf-splitter.html",
];
const guidePages = [
  "qr-code-guide.html", "image-cropping-guide.html",
  "csv-json-guide.html", "emi-calculator-guide.html", "pdf-merge-split-guide.html",
];

function check(condition, message) {
  if (condition) pass(message);
  else fail.push(message);
}

function resolveLocalPath(urlPath) {
  const relative = decodeURIComponent(urlPath.replace(/^\//, ""));
  let target = path.join(root, relative);
  // Cloudflare Pages maps /page.html to /page and serves the HTML file at the clean URL.
  if (!existsSync(target) && !path.extname(relative) && existsSync(target + ".html")) {
    target += ".html";
  }
  return target;
}

for (const file of htmlFiles) {
  const html = readFileSync(path.join(root, file), "utf8");
  check(/<title>[^<]+<\/title>/i.test(html), file + ": title tag");
  check(/<meta\s+name="description"\s+content="[^"]+"/i.test(html), file + ": meta description");
  check(/<meta\s+name="viewport"/i.test(html), file + ": responsive viewport");
  check(/<h1\b/i.test(html), file + ": one or more H1 headings");

  if (file !== "404.html") {
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    const canonicalPath = file === "index.html" ? "" : file.replace(/\.html$/i, "");
    check(canonical === "https://frezilo.pages.dev/" + canonicalPath, file + ": canonical URL");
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
    check(existsSync(resolveLocalPath(urlPath)), file + ": local asset/link " + urlPath);
  }
}

const homepage = readFileSync(path.join(root, "index.html"), "utf8");
for (const tool of toolPages) {
  const cleanPath = tool.replace(/\.html$/i, "");
  check(homepage.includes('href="/' + cleanPath + '"'), "homepage links to " + cleanPath);
}

for (const file of guidePages) {
  const canonicalPath = file.replace(/\.html$/i, "");
  check(homepage.includes('href="/' + canonicalPath + '"'), "homepage links to guide " + canonicalPath);
  const guide = readFileSync(path.join(root, file), "utf8");
  check(guide.includes('"@type":"Article"'), file + ": Article structured data");
  check(guide.includes("Try the matching free tool"), file + ": links to matching tool");
}

const sitemap = readFileSync(path.join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/frezilo\.pages\.dev\/[^<]*)<\/loc>/g)].map((m) => m[1]);
check(sitemap.includes("<urlset") && sitemap.includes("</urlset>"), "valid sitemap wrapper");
check(sitemapUrls.length === new Set(sitemapUrls).size, "sitemap has no duplicate URLs");
for (const url of sitemapUrls) {
  const pathname = new URL(url).pathname;
  const target = pathname === "/" ? path.join(root, "index.html") : resolveLocalPath(pathname);
  check(existsSync(target), "sitemap target exists: " + pathname);
}
check(sitemapUrls.includes("https://frezilo.pages.dev/"), "homepage included in sitemap");
check(guidePages.every((file) => sitemapUrls.includes("https://frezilo.pages.dev/" + file.replace(/\.html$/i, ""))), "all five guides included in sitemap");
check(
  toolPages.every((file) => sitemapUrls.includes("https://frezilo.pages.dev/" + file.replace(/\.html$/i, ""))),
  "all 20 tool pages included in sitemap"
);

const robots = readFileSync(path.join(root, "robots.txt"), "utf8");
check(robots.includes("Sitemap: https://frezilo.pages.dev/sitemap.xml"), "robots.txt references sitemap");
check(existsSync(path.join(root, "style.css")), "shared stylesheet exists");
check(existsSync(path.join(root, "favicon.svg")), "SVG favicon exists");
check(existsSync(path.join(root, "favicon-96.png")), "96px PNG favicon exists");
check(existsSync(path.join(root, "qrcode-generator.js")), "local QR code library exists");
check(existsSync(path.join(root, "THIRD_PARTY_NOTICES.md")), "third-party license notice exists");
check(existsSync(path.join(root, "pdf-lib.min.js")), "local PDF processing library exists");

const verificationFile = "google32aba6cf38a72642.html";
if (existsSync(path.join(root, verificationFile))) {
  const content = readFileSync(path.join(root, verificationFile), "utf8").trim();
  check(content === "google-site-verification: " + verificationFile, "Google Search Console verification file remains intact");
}

for (const file of toolPages) {
  const html = readFileSync(path.join(root, file), "utf8");
  check(html.includes("Frequently asked questions"), file + ": FAQ content");
  check(html.includes("Practical guide"), file + ": explanatory guide content");
  check(html.includes("Related FreeZilo tools"), file + ": related internal links");
}

if (fail.length) {
  console.error("\nSite checks failed (" + fail.length + "):");
  for (const item of fail) console.error("✗ " + item);
  process.exitCode = 1;
} else {
  console.log("\nAll FreeZilo site checks passed.");
}
