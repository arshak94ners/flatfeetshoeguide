#!/usr/bin/env node
/*
 * Checks that every Amazon product link on the English pages is in the Shoe Finder
 * catalog (assets/js/finder-catalog.js) with the exact same URL, and that every
 * catalog product can actually be returned by at least one quiz path.
 * Usage: node scripts/check-finder-coverage.js
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const skip = new Set([".git", "node_modules", ".claude", ".idea", "layout", "scripts", "assets", "hy", "ka", "kk", "ru", "uk", "uz", "zh"]);

const ctx = { window: {}, document: { addEventListener() {} } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets/js/finder-catalog.js"), "utf8") + "\nthis.C = FFSG_CATALOG;", ctx);
vm.runInContext(fs.readFileSync(path.join(root, "assets/js/shoe-finder.js"), "utf8"), ctx);
const catalog = ctx.C, finder = ctx.window.FFSG_FINDER;

const hrefs = new Set();
(function walk(d, top) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (top && skip.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, false);
    else if (e.name.endsWith(".html")) {
      const html = fs.readFileSync(p, "utf8");
      for (const m of html.matchAll(/<a\b[^>]*href="(https?:\/\/(?:www\.)?amazon\.com\/[^"]*tag=flatfeetshoeg-20[^"]*)"[^>]*>/g)) hrefs.add(m[1].replace(/&amp;/g, "&"));
    }
  }
})(root, true);

const inCatalog = new Set(catalog.map(p => p.href));
const missing = [...hrefs].filter(h => !inCatalog.has(h));
const stale = [...inCatalog].filter(h => !hrefs.has(h));

// Reachability: walk every quiz path (activity x sub x severity x width x budget) and collect results.
const reached = new Set();
const opts = { sev: ["mild", "moderate", "severe", undefined], wid: ["standard", "wide", undefined], bud: ["affordable", "mid", "premium"] };
for (const c of finder.CATEGORIES) for (const s of (c.subs || [{ value: undefined }]))
  for (const sev of opts.sev) for (const wid of opts.wid) for (const bud of opts.bud)
    finder.rank({ activity: c.value, sub: s.value, severity: sev, width: wid, budget: bud }).forEach(g => g.variants.forEach(p => reached.add(p.id)));
const unreachable = catalog.filter(p => !reached.has(p.id));

console.log(`Amazon affiliate links on English pages: ${hrefs.size}`);
console.log(`Finder catalog products: ${catalog.length}, reachable from the quiz: ${reached.size}`);
if (missing.length) console.log("NOT IN CATALOG:\n  " + missing.join("\n  "));
if (stale.length) console.log("IN CATALOG BUT NOT ON ANY PAGE:\n  " + stale.join("\n  "));
if (unreachable.length) console.log("UNREACHABLE:\n  " + unreachable.map(p => p.name).join("\n  "));
process.exit(missing.length || unreachable.length ? 1 : 0);
