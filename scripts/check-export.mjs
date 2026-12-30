import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../out");
const canonical = "https://lior.harav.fans/";
const portrait = "lior.webp";
const read = (file) => readFileSync(join(root, file), "utf8");

function page(file) {
  const html = read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const tag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
  assert(tag.includes('lang="he"') && tag.includes('dir="rtl"'), file);
  assert.doesNotMatch(
    html,
    /<iframe\b|\shreflang=|media\.harav\.fans|example\.com|lorem ipsum/i,
    file,
  );
  if (file === "index.html")
    assert(html.includes('rel="canonical" href="' + canonical + '"'), file);
  else
    assert.match(
      html,
      /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i,
      file,
    );
  const body = html.split(/<body\b[^>]*>/i)[1] ?? "";
  assert(body.replace(/<[^>]*>/g, "").includes("הרב דוב ליאור"), file);
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const path = new URL(url, canonical).pathname;
    assert(existsSync(join(root, path)), file + ": missing " + path);
  }
  return body;
}

assert.deepEqual(readdirSync(join(root, "figures")), [portrait]);
assert(read("robots.txt").includes("Sitemap: " + canonical + "sitemap.xml"));
assert(read("sitemap.xml").includes("<loc>" + canonical + "</loc>"));
assert(!existsSync(join(root, "en")));
const body = page("index.html");
assert(body.includes('class="rk site" dir="rtl" data-theme="hebron"'));
assert(body.includes('href="/figures/' + portrait + '"'));
for (const [, image] of body.matchAll(/\/figures\/([\w.-]+)/g))
  assert.equal(image, portrait);
const main = body.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
assert(main, "Missing main content");
for (const expected of [
  'class="scene"',
  'class="sanctuary"',
  'class="promised-land"',
  'class="hebron-point"',
  'class="hebron-beam"',
  'class="farewell"',
  'viewBox="0 0 1440 260"',
])
  assert(main.includes(expected), "Missing illustration: " + expected);
assert.match(main, /class="scene-link sun-switch"/);
assert.match(body, /<h1>.*דוב ליאור<\/h1>/);
assert.match(body, /aria-label="תאורת לילה"/);
assert.doesNotMatch(
  body,
  /<dialog\b|<nav\b|<input\b|<article\b|<blockquote\b|<h2\b|class="(?:arch|volumes|subjects|goodbye)"/,
);
for (const [, target] of body.matchAll(/<a\b[^>]*href="#([^"]+)"/g)) {
  assert(body.includes('id="' + target + '"'), "Broken link to #" + target);
}

// The catalog must not be in the client chunks or RSC payload either.
const unpublished = [
  /נהר פרת|נהר מצרים|על יישוב הארץ|הארץ המובטחת/,
  /שיעורים לפרשות|מתוך מכתב הפרידה|פרשת תולדות/,
  /land-settlement|shabbat-breakfast|lost-property/,
  /youtube\.com\/watch|yeshiva\.org\.il\/(?:ask|midrash)|www\.srugim\.co\.il|www\.rabanim\.org/,
];
for (const file of readdirSync(root, { recursive: true })) {
  if (/\.(?:html|txt|js|json|rsc|map|css|svg|xml)$/.test(file)) {
    const contents = read(file);
    for (const pattern of unpublished)
      assert.doesNotMatch(contents, pattern, "Unpublished content in " + file);
  }
}

const cover = page("cover/index.html");
assert.match(cover, /<main class="rk spread" dir="rtl">\s*<a class="cover" /);
assert.equal(cover.match(/<a\b/g)?.length, 1);
assert(cover.includes('href="' + canonical + '"'));
assert(cover.includes('class="cover-art"'));
assert(cover.includes('class="hills"'));
assert.doesNotMatch(cover, /<button\b|<input\b|\/figures\//);
console.log("Verified " + canonical + " and its directory cover.");
