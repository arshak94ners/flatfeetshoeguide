#!/usr/bin/env node
/*
 * Puts the products added on 2026-12-17 (batch 4) on existing hand-written pages where they fit:
 * a short, page-specific "more picks" strip (photo, label, buy button, and a link to the product's
 * guide) before the related-links block / FAQ. Strings per language live in scripts/batch4-picks-i18n/
 * (en.js plus one file per translation); a translated page gets its block only if it exists.
 * Re-runnable: each block sits between <!-- picks:batchN --> markers and is rewritten in place.
 * Batch 5 (added later on 2026-12-17) works the same way from scripts/batch5-picks-i18n/; its block
 * goes right after the batch-4 one when a page has both.
 *
 *   node scripts/add-batch4-picks.js        then run add-related-links.js and build.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { pickList } = require("./shop-components");
const { NEW_PRODUCTS } = require("./new-products");

const ROOT = path.resolve(__dirname, "..");
const GUIDE = {
  eccoHelsinki2PlainToe: "/guides/is-ecco-helsinki-2-good-for-flat-feet/", eccoHelsinki2BikeToe: "/guides/is-ecco-helsinki-2-good-for-flat-feet/", eccoHelsinki2ApronToe: "/guides/is-ecco-helsinki-2-good-for-flat-feet/",
  brooksCascadia20: "/guides/is-brooks-cascadia-20-good-for-flat-feet/", brooksCascadia19: "/guides/is-brooks-cascadia-20-good-for-flat-feet/",
  hokaSpeedgoat7: "/guides/is-hoka-speedgoat-7-good-for-flat-feet/",
  sauconyPeregrine16: "/guides/is-saucony-peregrine-16-good-for-flat-feet/", sauconyPeregrine12: "/guides/is-saucony-peregrine-16-good-for-flat-feet/",
  reebokNanoX5: "/guides/is-reebok-nano-x5-good-for-flat-feet/", reebokNanoGym: "/guides/is-reebok-nano-x5-good-for-flat-feet/",
  brooksAddictionGts15: "/guides/is-brooks-addiction-gts-15-good-for-flat-feet/",
  asicsKayano31Women: "/guides/is-asics-gel-kayano-31-good-for-flat-feet/"
};
const exists = (rel) => fs.existsSync(path.join(ROOT, rel, "index.html"));
// "/x/" -> "/ru/x/" when that translation exists, else the English page.
const localize = (lang, href) => {
  if (lang === "en" || !href.startsWith("/") || /^\/(hy|kk|ru|uk|uz|zh)\//.test(href)) return href;
  return exists(`${lang}${href}`.replace(/\/$/, "")) ? `/${lang}${href}` : href;
};
const localizeHtml = (lang, html) => html.replace(/href="(\/[^"]*)"/g, (m, h) => `href="${localize(lang, h)}"`);

let n = 0;
for (const batch of ["batch4", "batch5"]) {
const DIR = path.join(__dirname, `${batch}-picks-i18n`);
if (!fs.existsSync(DIR)) continue;
const MARK = new RegExp(`\\n?[ \\t]*<!-- picks:${batch} -->[\\s\\S]*?<!-- \\/picks:${batch} -->\\n?`);
const HEADING_ID = batch === "batch4" ? "more-picks" : "more-picks-2";
for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith(".js")).sort()) {
  const lang = file.slice(0, -3);
  const { PAGES, UI } = require(path.join(DIR, file));
  for (const [rel, [h2, intro, ids]] of Object.entries(PAGES)) {
    const target = lang === "en" ? rel : `${lang}/${rel}`;
    if (!exists(target)) continue;
    const htmlFile = path.join(ROOT, target, "index.html");
    let html = fs.readFileSync(htmlFile, "utf8");
    const crlf = html.includes("\r\n");
    if (crlf) html = html.replace(/\r\n/g, "\n");
    html = html.replace(MARK, "\n\n");
    // Keep one blank line before each block, so reruns don't pile up blank lines.
    html = html.replace(/\n(?:[ \t]*\n)+(?=[ \t]*<!-- (?:picks:batch\d+|related-links) -->)/g, "\n\n");
    const picks = ids.map(([id, label]) => {
      const p = NEW_PRODUCTS[id];
      if (!p) throw new Error(`${file}: unknown product ${id}`);
      return { href: p.href, img: p.img, name: p.name, brand: p.brand, label, more: localize(lang, GUIDE[id] || p.guide), cta: UI.cta, newTab: `<span class="visually-hidden">${UI.newTab}</span>` };
    });
    const block = `        <!-- picks:${batch} -->
        <h2 id="${HEADING_ID}">${h2}</h2>
        <p>${localizeHtml(lang, intro)}</p>
        <p class="shop-note">${UI.note}</p>
        ${pickList(picks)}
        <!-- /picks:${batch} -->
`;
    // Before the related-links block if there is one, else before the heading of the FAQ.
    let at = html.search(/^[ \t]*<!-- related-links -->/m);
    if (at < 0) {
      const faq = html.indexOf('class="faq-item"');
      const h2At = faq < 0 ? -1 : html.lastIndexOf("<h2", faq);
      if (h2At < 0) throw new Error(`${target}: no related-links block or FAQ to insert before`);
      at = html.lastIndexOf("\n", h2At) + 1;
    }
    html = html.slice(0, at).replace(/\n+$/, "\n\n") + block + "\n" + html.slice(at).replace(/^\n+/, "");
    fs.writeFileSync(htmlFile, crlf ? html.replace(/\n/g, "\r\n") : html);
    n++;
  }
}
}
console.log(`batch picks written on ${n} page blocks`);
