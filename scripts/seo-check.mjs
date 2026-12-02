#!/usr/bin/env node
/**
 * Post-build SEO and indexing check.
 *
 * Usage:
 *   npm run build
 *   npm run start
 *   npm run seo:check
 *
 * Optional environment variables:
 *   SITE_URL         Base URL to crawl (default: http://localhost:3000)
 *   EXPECTED_ORIGIN  Canonical origin every page should use
 *                    (default: origin of the first sitemap URL)
 */

const base = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const failures = [];
const warnings = [];

function fail(message) {
  failures.push(message);
}

function warn(message) {
  warnings.push(message);
}

function decode(value = "") {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function match(html, regex) {
  const result = html.match(regex);
  return result ? decode(result[1].trim()) : "";
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchPage(path) {
  const response = await fetch(`${base}${path}`, { redirect: "manual" });
  const html = await response.text();
  return { response, html };
}

const requiredPaths = [
  "/",
  "/services",
  "/work",
  "/about",
  "/contact",
  "/insights",
  "/privacy",
  "/terms"
];

const sitemapResponse = await fetch(`${base}/sitemap.xml`);
if (!sitemapResponse.ok) {
  fail(`/sitemap.xml returned ${sitemapResponse.status}`);
}

const sitemapXml = await sitemapResponse.text();
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (sitemapUrls.length === 0) {
  fail("/sitemap.xml contains no URLs");
}

let canonicalOrigin = process.env.EXPECTED_ORIGIN?.replace(/\/$/, "") || "";
if (!canonicalOrigin && sitemapUrls.length > 0) {
  canonicalOrigin = new URL(sitemapUrls[0]).origin;
}

const paths = sitemapUrls.map((value) => {
  const url = new URL(value);
  if (url.origin !== canonicalOrigin) {
    fail(`sitemap URL uses ${url.origin}, expected ${canonicalOrigin}: ${value}`);
  }
  return url.pathname;
});

for (const required of requiredPaths) {
  if (!paths.includes(required)) {
    fail(`sitemap is missing required page ${required}`);
  }
}

const titles = new Map();
const descriptions = new Map();
const internalLinks = new Map();
let checkedPages = 0;

for (const path of paths) {
  const { response, html } = await fetchPage(path);

  if (response.status !== 200) {
    fail(`${path} returned ${response.status}`);
    continue;
  }

  checkedPages += 1;

  const lang = match(html, /<html[^>]*\blang="([^"]+)"/i);
  if (!lang) fail(`${path} is missing an html lang attribute`);

  const title = match(html, /<title>([^<]*)<\/title>/i);
  const description = match(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = match(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const robots = match(html, /<meta\s+name="robots"\s+content="([^"]*)"/i);
  const ogImage = match(html, /<meta\s+property="og:image"\s+content="([^"]*)"/i);
  const twitterCard = match(html, /<meta\s+name="twitter:card"\s+content="([^"]*)"/i);
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  if (!title) fail(`${path} has no title`);
  if (!description) fail(`${path} has no meta description`);
  if (!canonical) fail(`${path} has no canonical URL`);
  if (!ogImage) fail(`${path} has no og:image`);
  if (!twitterCard) fail(`${path} has no twitter:card`);
  if (!robots.includes("index")) fail(`${path} is not indexable (${robots || "no robots meta"})`);
  if (h1Count !== 1) fail(`${path} has ${h1Count} H1 elements, expected 1`);

  if (title) {
    if (titles.has(title)) fail(`${path} duplicates the title used by ${titles.get(title)}`);
    else titles.set(title, path);
    if (title.length < 30 || title.length > 65) {
      warn(`${path} title is ${title.length} characters: ${title}`);
    }
  }

  if (description) {
    if (descriptions.has(description)) {
      fail(`${path} duplicates the description used by ${descriptions.get(description)}`);
    } else {
      descriptions.set(description, path);
    }
    if (description.length < 110 || description.length > 165) {
      warn(`${path} description is ${description.length} characters`);
    }
  }

  if (canonical) {
    const expected = `${canonicalOrigin}${path === "/" ? "" : path}`;
    if (canonical !== expected) {
      fail(`${path} canonical is ${canonical}, expected ${expected}`);
    }
  }

  const jsonLdBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLdBlocks.length === 0) fail(`${path} has no JSON-LD structured data`);
  for (const [, json] of jsonLdBlocks) {
    try {
      JSON.parse(json);
    } catch {
      fail(`${path} contains invalid JSON-LD`);
    }
  }

  const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const missingAlt = imageTags.filter((tag) => !/\balt=/.test(tag));
  if (missingAlt.length > 0) fail(`${path} has ${missingAlt.length} image(s) without alt text`);

  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const decoded = decode(href);
    if (!decoded || decoded.startsWith("#")) continue;
    if (/^(mailto:|tel:|sms:|javascript:)/i.test(decoded)) continue;

    let url;
    try {
      url = new URL(decoded, base);
    } catch {
      fail(`${path} contains an invalid link: ${decoded}`);
      continue;
    }

    const internal =
      url.origin === new URL(base).origin || url.origin === canonicalOrigin;
    if (!internal) continue;
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_next/")) continue;

    const target = url.pathname || "/";
    if (target === path) continue;

    if (!internalLinks.has(target)) internalLinks.set(target, path);
  }
}

for (const [target, source] of internalLinks) {
  if (paths.includes(target)) continue;

  const response = await fetch(`${base}${target}`, { redirect: "manual" });
  if (response.status >= 300 && response.status < 400) {
    const location = response.headers.get("location") || "";
    warn(`${source} links to ${target}, which redirects (${response.status}) to ${location}`);
  } else if (response.status !== 200) {
    fail(`${source} links to ${target}, which returned ${response.status}`);
  }
}

const robotsResponse = await fetch(`${base}/robots.txt`);
if (!robotsResponse.ok) {
  fail(`/robots.txt returned ${robotsResponse.status}`);
} else {
  const robots = await robotsResponse.text();
  if (/^Disallow:\s*\/\s*$/m.test(robots)) fail("/robots.txt blocks the entire site");
  if (!robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`)) {
    fail(`/robots.txt does not declare ${canonicalOrigin}/sitemap.xml`);
  }
}

const notFoundPath = `/seo-check-missing-${Date.now()}`;
const notFoundResponse = await fetch(`${base}${notFoundPath}`);
const notFoundHtml = await notFoundResponse.text();
if (notFoundResponse.status !== 404) {
  fail(`Missing pages should return 404, got ${notFoundResponse.status}`);
}
if (!/noindex/i.test(notFoundHtml)) {
  fail("404 page is missing a noindex directive");
}
if (/rel="canonical"/i.test(notFoundHtml)) {
  fail("404 page should not declare a canonical URL");
}

console.log("SEO check");
console.log(`  base: ${base}`);
console.log(`  canonical origin: ${canonicalOrigin}`);
console.log(`  sitemap URLs: ${sitemapUrls.length}`);
console.log(`  pages checked: ${checkedPages}`);
console.log(`  unique internal links checked: ${internalLinks.size}`);
console.log(`  titles: ${titles.size}`);
console.log(`  descriptions: ${descriptions.size}`);

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length})`);
  for (const message of warnings) console.log(`  - ${message}`);
}

if (failures.length > 0) {
  console.error(`\nFailures (${failures.length})`);
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}

console.log("\nAll SEO checks passed.");
