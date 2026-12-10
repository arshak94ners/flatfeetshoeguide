#!/usr/bin/env node
/*
 * Tells IndexNow search engines (Bing, Yandex, Seznam, Naver...) about new or
 * changed pages. Run after a deploy is live:
 *
 *   node scripts/indexnow.js --since 2026-12-10   every sitemap URL with lastmod >= that date
 *   node scripts/indexnow.js <url> [<url> ...]     specific URLs
 *
 * The key is the 32-hex-character .txt file at the site root; IndexNow checks
 * that https://flatfeetshoeguide.com/<key>.txt returns the key.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const HOST = "flatfeetshoeguide.com";

const keyFile = fs.readdirSync(ROOT).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file at the site root");
const key = keyFile.slice(0, -4);

const args = process.argv.slice(2);
let urls;
if (args[0] === "--since") {
  const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].filter(([, , d]) => d >= args[1]).map(([, u]) => u);
} else {
  urls = args;
}
if (!urls.length) throw new Error("No URLs to submit");

fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls })
}).then(async (res) => {
  console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URLs ${await res.text()}`);
  if (!res.ok) process.exitCode = 1;
});
