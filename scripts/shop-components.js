/*
 * Shared affiliate-link markup for the generated roundups
 * (gen-buying-guides.js) and the blocks add-shop-blocks.js injects into
 * hand-written pages, so every "top picks" strip looks and behaves the same.
 */
"use strict";

const NEW_TAB = '<span class="visually-hidden"> (opens in a new tab)</span>';
const REL = 'rel="sponsored nofollow noopener" target="_blank"';

// Attribute-safe: turns bare & into &amp; without double-escaping.
function escAmp(s) {
  return s.replace(/&(?!(?:amp|lt|gt|quot|#\d+|[a-z]+);)/g, "&amp;");
}

// Products without a photo get the same original illustration the Shoe
// Finder uses for them (assets/js/finder-catalog.js, "illus":1), matched
// by Amazon ASIN, instead of a plain brand-name tile.
const ILLUS = (() => {
  const fs = require("fs"), path = require("path"), vm = require("vm");
  const ctx = {};
  const src = fs.readFileSync(path.join(__dirname, "..", "assets/js/finder-catalog.js"), "utf8");
  vm.runInNewContext(src.replace(/^var FFSG_CATALOG/m, "this.FFSG_CATALOG"), ctx);
  const map = {};
  for (const p of ctx.FFSG_CATALOG || []) {
    if (!p.img || !p.href) continue;
    map[p.href] = p.img;
    const m = /\/dp\/([A-Z0-9]{10})/.exec(p.href);
    if (m) map[m[1]] = p.img;
  }
  return map;
})();
const illustrationFor = (href) => {
  if (!href) return undefined;
  const plain = href.replace(/&amp;/g, "&");
  const m = /\/dp\/([A-Z0-9]{10})/.exec(plain);
  return ILLUS[plain] || (m && ILLUS[m[1]]) || undefined;
};

/*
 * One compact pick: photo, label, name and a buy button.
 *   href   Amazon affiliate URL      img   product photo path
 *   name   product name (HTML ok)    label short "best for" line
 *   more   optional on-site link for the name (an #anchor or a review URL)
 *   brand  shown on a tile instead of the photo when there is no img
 *   cta, newTab  button text and its screen-reader suffix (translated pages)
 */
function pickCard({ href, img, name, label, more, brand, cta = "Check Price", newTab = NEW_TAB }) {
  const url = escAmp(href);
  const title = more ? `<a href="${more}">${name}</a>` : name;
  const pic = img || illustrationFor(href);
  const visual = pic
    ? `<img src="${pic}" alt="" width="240" height="160" loading="lazy">`
    : `<span class="pick-mono">${brand}</span>`;
  return `<li class="pick-card">
          <a class="pick-img" href="${url}" ${REL} tabindex="-1" aria-hidden="true">${visual}</a>
          <div class="pick-body">
            <span class="pick-label">${label}</span>
            <p class="pick-name">${title}</p>
            <a class="btn btn-primary btn-sm" href="${url}" ${REL}>${cta}${newTab}</a>
          </div>
        </li>`;
}

function pickList(picks, { ranked = false } = {}) {
  const tag = ranked ? "ol" : "ul";
  return `<${tag} class="top-picks">
        ${picks.map(pickCard).join("\n        ")}
      </${tag}>`;
}

module.exports = { NEW_TAB, REL, escAmp, pickCard, pickList };
