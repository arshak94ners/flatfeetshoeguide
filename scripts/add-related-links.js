#!/usr/bin/env node
/*
 * Adds a "Related reviews and comparisons" block (English pages only) before
 * each page's FAQ, between <!-- related-links --> markers, so reviews,
 * comparisons, model guides and roundups all link to each other. Re-runnable.
 *
 * A page belongs to a product when the product token appears in its slug
 * (comparisons/a-vs-b, shoe-reviews/x-review, guides/is-x-good-for-flat-feet).
 * Roundup pages (best-*) are matched through the reviews they already link to.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");

const TOKENS = {
  "brooks-adrenaline-gts": ["/best-running-shoes-flat-feet/", "/guides/best-stability-running-shoes-for-flat-feet-2026/"],
  "asics-gel-kayano": ["/best-shoes-for-overpronation/", "/guides/best-max-support-shoes-for-flat-feet/"],
  "hoka-bondi": ["/best-walking-shoes-flat-feet/", "/guides/best-max-support-shoes-for-flat-feet/"],
  "saucony-guide": ["/best-running-shoes-flat-feet/", "/guides/best-stability-running-shoes-for-flat-feet-2026/"],
  "new-balance-928": ["/best-walking-shoes-flat-feet/", "/best-work-shoes-flat-feet/"],
  "new-balance-1540v4": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "mizuno-wave-horizon-7": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "saucony-tempus-2": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "altra-paradigm-7": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "brooks-launch-gts-10": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "nike-structure-25": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "on-cloudrunner-2": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "saucony-echelon-9": ["/guides/best-walking-shoes-with-arch-support-for-flat-feet/", "/best-walking-shoes-flat-feet/"],
  "skechers-go-walk-arch-fit-2": ["/guides/best-walking-shoes-with-arch-support-for-flat-feet/", "/best-walking-shoes-flat-feet/"],
  "brooks-dyad-11": ["/guides/best-walking-shoes-with-arch-support-for-flat-feet/", "/best-walking-shoes-flat-feet/"],
  "vionic-uptown": ["/best-dress-shoes-for-flat-feet/", "/best-work-shoes-flat-feet/"],
  "new-balance-990": ["/best-walking-shoes-flat-feet/", "/best-shoes-for-flat-feet/"],
  "nike-metcon": ["/best-gym-shoes-flat-feet/"],
  "asics-gel-quantum": ["/best-gym-shoes-flat-feet/", "/best-tennis-and-pickleball-shoes-for-flat-feet/"],
  "superfeet-green": ["/best-insoles-for-flat-feet/", "/guides/how-long-do-insoles-last/"],
  "powerstep-pinnacle": ["/best-insoles-for-flat-feet/", "/guides/how-long-do-insoles-last/"],
  "sof-sole": ["/best-insoles-for-flat-feet/", "/best-shoes-for-plantar-fasciitis-and-flat-feet/"],
  "birkenstock-arizona": ["/best-sandals-for-flat-feet/", "/guides/best-recovery-sandals-and-slides-for-flat-feet/"],
  "oofos-ooah": ["/best-sandals-for-flat-feet/", "/guides/best-recovery-sandals-and-slides-for-flat-feet/"],
  "skechers-work": ["/best-work-shoes-flat-feet/", "/best-shoes-for-nurses-with-flat-feet/"],
  "timberland-pro": ["/best-work-shoes-flat-feet/", "/best-boots-for-flat-feet/"],
  "hoka-arahi-9": ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "/guides/best-stability-shoe-brands-for-flat-feet/"],
  "hoka-gaviota-5": ["/guides/best-max-support-shoes-for-flat-feet/", "/guides/best-stability-running-shoes-for-flat-feet-2026/"],
  "brooks-beast-gts-24": ["/guides/best-max-support-shoes-for-flat-feet/", "/best-shoes-for-overpronation/"],
  "asics-gt-2000-14": ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "/guides/best-stability-shoe-brands-for-flat-feet/"],
  "saucony-hurricane-25": ["/guides/best-max-support-shoes-for-flat-feet/", "/guides/best-stability-running-shoes-for-flat-feet-2026/"],
  "new-balance-860-v14": ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "/best-walking-shoes-flat-feet/"],
  "mizuno-wave-inspire-22": ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "/guides/best-stability-shoe-brands-for-flat-feet/"],
  "superfeet-all-purpose-blue": ["/best-insoles-for-flat-feet/", "/guides/how-long-do-insoles-last/"],
  "hoka-ora-recovery-slide-3": ["/guides/best-recovery-sandals-and-slides-for-flat-feet/", "/best-sandals-for-flat-feet/"],
  "vionic-tide-ii": ["/guides/best-recovery-sandals-and-slides-for-flat-feet/", "/best-sandals-for-flat-feet/"],
  "ecco-helsinki-2": ["/best-dress-shoes-for-flat-feet/", "/guides/best-sandals-clogs-and-dress-shoes-for-flat-feet-2026/"],
  "brooks-cascadia": ["/guides/best-trail-running-shoes-for-flat-feet/", "/best-hiking-shoes-for-flat-feet/"],
  "hoka-speedgoat": ["/guides/best-trail-running-shoes-for-flat-feet/", "/best-hiking-shoes-for-flat-feet/"],
  "saucony-peregrine": ["/guides/best-trail-running-shoes-for-flat-feet/", "/best-hiking-shoes-for-flat-feet/"],
  "reebok-nano": ["/best-gym-shoes-flat-feet/", "/guides/best-gym-and-hiking-shoes-for-flat-feet-2026/"],
  "brooks-addiction-gts": ["/guides/best-max-support-shoes-for-flat-feet/", "/best-shoes-for-overpronation/"],
  "nike-structure": ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "/best-running-shoes-flat-feet/"],
  "adidas-powerlift": ["/guides/best-weightlifting-shoes-for-flat-feet/", "/best-gym-shoes-flat-feet/"],
  "adidas-adipower": ["/guides/best-weightlifting-shoes-for-flat-feet/", "/best-gym-shoes-flat-feet/"],
  "brooks-glycerin-gts": ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "/best-shoes-for-nurses-with-flat-feet/"],
  "brooks-ariel-gts": ["/guides/best-max-support-shoes-for-flat-feet/", "/best-shoes-for-flat-feet-women/"]
};
// Model guides that are siblings even though their slugs share no product token
// (the trail trio, Brooks max-support pair, ASICS stability pair).
const SIBLINGS = [
  ["/guides/is-brooks-cascadia-20-good-for-flat-feet/", "/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "/guides/is-saucony-peregrine-16-good-for-flat-feet/"],
  ["/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "/shoe-reviews/brooks-adrenaline-gts-review/", "/guides/is-new-balance-1540v4-good-for-flat-feet/"],
  ["/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "/guides/is-asics-gt-2000-14-good-for-flat-feet/", "/guides/is-brooks-ariel-gts-24-good-for-flat-feet/"],
  ["/guides/is-adidas-powerlift-5-good-for-flat-feet/", "/guides/is-adidas-adipower-3-good-for-flat-feet/", "/guides/is-reebok-nano-x5-good-for-flat-feet/", "/shoe-reviews/nike-metcon-review/", "/guides/best-weightlifting-shoes-for-flat-feet/"],
  ["/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "/shoe-reviews/brooks-adrenaline-gts-review/", "/guides/is-nike-structure-plus-good-for-flat-feet/"],
  ["/guides/is-brooks-ariel-gts-24-good-for-flat-feet/", "/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "/guides/is-brooks-addiction-gts-15-good-for-flat-feet/"]
];
const MORE = {
  "best-running-shoes-flat-feet": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/guides/best-trail-running-shoes-for-flat-feet/"],
  "best-shoes-for-overpronation": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/"],
  "best-shoes-for-flat-feet": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/guides/best-walking-shoes-with-arch-support-for-flat-feet/"],
  "best-shoes-for-flat-feet-men": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/guides/best-walking-shoes-with-arch-support-for-flat-feet/"],
  "best-shoes-for-flat-feet-women": ["/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "/guides/best-walking-shoes-with-arch-support-for-flat-feet/"],
  "best-shoes-for-wide-flat-feet": ["/guides/best-walking-shoes-with-arch-support-for-flat-feet/", "/guides/is-saucony-echelon-9-good-for-flat-feet/"],
  "best-shoes-for-seniors-with-flat-feet": ["/guides/best-walking-shoes-with-arch-support-for-flat-feet/"],
  "best-walking-shoes-flat-feet": ["/guides/best-walking-shoes-with-arch-support-for-flat-feet/"],
  "best-work-shoes-flat-feet": ["/guides/best-slip-resistant-work-shoes-for-flat-feet/"],
  "best-shoes-for-nurses-with-flat-feet": ["/guides/best-slip-resistant-work-shoes-for-flat-feet/"],
  "best-hiking-shoes-for-flat-feet": ["/guides/best-trail-running-shoes-for-flat-feet/", "/guides/best-gym-and-hiking-shoes-for-flat-feet-2026/"],
  "best-gym-shoes-flat-feet": ["/guides/best-gym-and-hiking-shoes-for-flat-feet-2026/", "/guides/best-weightlifting-shoes-for-flat-feet/"],
  "best-sandals-for-flat-feet": ["/guides/best-sandals-clogs-and-dress-shoes-for-flat-feet-2026/"],
  "best-dress-shoes-for-flat-feet": ["/guides/best-sandals-clogs-and-dress-shoes-for-flat-feet-2026/", "/guides/vionic-uptown-loafer-for-flat-feet/"],
  "best-insoles-for-flat-feet": ["/guides/best-insoles-foot-care-and-socks-for-flat-feet-2026/"],
  "best-foot-care-tools-for-flat-feet": ["/guides/best-insoles-foot-care-and-socks-for-flat-feet-2026/"],
  "best-compression-socks-for-flat-feet": ["/guides/best-insoles-foot-care-and-socks-for-flat-feet-2026/"],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["/guides/best-insoles-foot-care-and-socks-for-flat-feet-2026/"]
};
// Longest tokens first so "new-balance-860-v14" never matches a shorter one.
const ORDER = Object.keys(TOKENS).sort((a, b) => b.length - a.length);

const read = (rel) => fs.readFileSync(path.join(ROOT, rel, "index.html"), "utf8");
const dirs = (d) => fs.readdirSync(path.join(ROOT, d)).filter((n) => fs.existsSync(path.join(ROOT, d, n, "index.html")));
const decode = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&mdash;/g, "—").replace(/&rsquo;/g, "’").replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const h1 = (rel) => { const m = read(rel).match(/<h1[^>]*>([\s\S]*?)<\/h1>/); return m ? decode(m[1]) : rel; };
const tokensOf = (slug) => ORDER.filter((t) => slug.includes(t));

// Pool of linkable pages with their product tokens.
const pool = [];
for (const n of dirs("shoe-reviews")) pool.push({ href: `/shoe-reviews/${n}/`, kind: 0, tokens: tokensOf(n) });
for (const n of dirs("guides").filter((n) => n.startsWith("is-"))) pool.push({ href: `/guides/${n}/`, kind: 1, tokens: tokensOf(n) });
for (const n of dirs("comparisons")) pool.push({ href: `/comparisons/${n}/`, kind: 2, tokens: tokensOf(n) });
const titles = {};
for (const p of pool) titles[p.href] = h1(p.href.replace(/^\/|\/$/g, ""));

const LABEL = { 0: "Review", 1: "Guide", 2: "Comparison" };
const MARK = /\n?[ \t]*<!-- related-links -->[\s\S]*?<!-- \/related-links -->\n?/;

function block(links, roundups) {
  const li = (href, text, kind) => `          <li><a href="${href}">${esc(text)}</a>${kind ? ` <span class="muted">(${kind})</span>` : ""}</li>`;
  const items = [
    ...links.map((p) => li(p.href, titles[p.href], LABEL[p.kind])),
    ...roundups.map((r) => li(r, h1(r.replace(/^\/|\/$/g, "")), "Roundup"))
  ];
  return `        <!-- related-links -->
        <h2 id="related">Related reviews and comparisons</h2>
        <ul>
${items.join("\n")}
        </ul>
        <p>Not sure which shoe fits your feet? Take the <a href="/shoe-finder/">Shoe Finder quiz</a> or use the <a href="/compare/">compare tool</a>.</p>
        <!-- /related-links -->
`;
}

function inject(rel, links, roundups) {
  const file = path.join(ROOT, rel, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const crlf = html.includes("\r\n");
  if (crlf) html = html.replace(/\r\n/g, "\n");
  html = html.replace(MARK, "\n");
  if (!links.length && !roundups.length) return false;
  const m = html.match(/^([ \t]*)<h2( id="faq")?>Frequently asked questions<\/h2>/m);
  if (!m) return false;
  // Keep exactly one blank line before the block, so reruns don't add blank lines.
  html = html.replace(/\n(?:[ \t]*\n)+(?=[ \t]*<h2( id="faq")?>Frequently asked questions<\/h2>)/, "\n\n");
  html = html.replace(m[0], block(links, roundups) + "\n" + m[0]);
  fs.writeFileSync(file, crlf ? html.replace(/\n/g, "\r\n") : html);
  return true;
}

const existing = (hrefs) => hrefs.filter((h) => fs.existsSync(path.join(ROOT, h.replace(/^\//, ""), "index.html")));
let n = 0;

// 1. reviews, comparisons and model guides: siblings sharing a product.
for (const p of pool.filter((p) => p.kind !== 0 || true)) {
  if (!p.tokens.length && !SIBLINGS.some((g) => g.includes(p.href))) continue;
  const rel = p.href.replace(/^\/|\/$/g, "");
  const group = SIBLINGS.find((g) => g.includes(p.href)) || [];
  const sibs = pool.filter((q) => q.href !== p.href && (q.tokens.some((t) => p.tokens.includes(t)) || group.includes(q.href)));
  sibs.sort((a, b) => {
    const shared = (x) => x.tokens.filter((t) => p.tokens.includes(t)).length;
    return shared(b) - shared(a) || a.kind - b.kind;
  });
  // A comparison should also reach the other side's pages, so take the best 6.
  const links = sibs.slice(0, 6);
  const roundups = existing([...new Set(p.tokens.flatMap((t) => TOKENS[t]))]).slice(0, 2);
  if (inject(rel, links, roundups)) n++;
}

// 2. roundups: reviewed products they already mention -> comparisons and model guides.
for (const dir of fs.readdirSync(ROOT).filter((d) => d.startsWith("best-") && fs.existsSync(path.join(ROOT, d, "index.html")))) {
  const html = read(dir).replace(/\r\n/g, "\n").replace(MARK, "\n");
  const mentioned = ORDER.filter((t) => new RegExp(`href="/(shoe-reviews/[^"]*${t}[^"]*|comparisons/[^"]*${t}[^"]*)"`).test(html));
  const linked = new Set([...html.matchAll(/href="(\/[^"]+)"/g)].map((m) => m[1]));
  const cand = pool.filter((q) => q.kind > 0 && q.tokens.some((t) => mentioned.includes(t)) && !linked.has(q.href));
  const links = cand.slice(0, 6);
  if (inject(dir, links, existing(MORE[dir] || []).filter((h) => !linked.has(h)))) n++;
}
console.log(`related-links block written on ${n} pages`);
