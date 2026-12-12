/*
 * Applies full-length translations produced by scripts/expand-translations.js.
 * For every translated page that has a cached translation in scripts/translations-cache/<lang>/<slug>.json,
 * the cached text replaces the short hand-written text (title, description, h1, lede, sections, faq,
 * shop heading), while everything structural (path, crumbs, shop product ids, eyebrow) stays as it was.
 * Pages without a cache file are left untouched, so this is always safe to run.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const CACHE = path.join(__dirname, "translations-cache");

function slugOf(p) { return p.replace(/^[a-z]{2}\//, "").replace(/\//g, "__"); }

module.exports = function apply(PAGES) {
  if (!fs.existsSync(CACHE)) return 0;
  let n = 0;
  for (const page of PAGES) {
    if (page.lang === "en") continue;
    const f = path.join(CACHE, page.lang, slugOf(page.path) + ".json");
    if (!fs.existsSync(f)) continue;
    const t = JSON.parse(fs.readFileSync(f, "utf8"));
    page.title = t.title; page.description = t.description; page.h1 = t.h1; page.lede = t.lede;
    page.sections = t.sections;
    page.faq = t.faq;
    if (page.shop) { page.shop = { ...page.shop, h2: t.shopH2 || page.shop.h2 }; if (t.shopAllLabel && page.shop.all) page.shop.all = [page.shop.all[0], t.shopAllLabel]; }
    n++;
  }
  return n;
};
module.exports.slugOf = slugOf;
