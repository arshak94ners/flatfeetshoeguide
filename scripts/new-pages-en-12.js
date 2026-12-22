/*
 * Batch 12: one page per US women's size (5-12), "women's X in men's".
 * Built from Bing Webmaster Tools data (Sep-Dec 2026): queries such as
 * "7.5 us women to men size" (position 3), "women's 7.5 in men's",
 * "10.5 women's to men's", "womens size 9 in mens" and "convert womens size
 * 6.5 to mens" all landed on the general /womens-to-mens-shoe-size-conversion/
 * page. Numbers are that page's chart (men's = women's - 1.5, UK and EU from
 * /shoe-size-conversion-chart/), so every page agrees with both charts.
 */
"use strict";

const { table } = require("./reference-tables");
const DATE = "2026-12-22";

// US women's -> [US men's, UK, EU]  (rows of /womens-to-mens-shoe-size-conversion/)
const DATA = {
  5: ["3.5", "2.5", "35"], 5.5: ["4", "3", "35–36"], 6: ["4.5", "3.5", "36"], 6.5: ["5", "4", "37"],
  7: ["5.5", "4.5", "37–38"], 7.5: ["6", "5", "38"], 8: ["6.5", "5.5", "39"], 8.5: ["7", "6", "39–40"],
  9: ["7.5", "6.5", "40"], 9.5: ["8", "7", "41"], 10: ["8.5", "7.5", "42"], 10.5: ["9", "8", "42"],
  11: ["9.5", "8.5", "43"], 11.5: ["10", "9", "43"], 12: ["10.5", "9.5", "44"], 12.5: ["11", "10", "45"], 13: ["11.5", "10.5", "45"]
};
// Foot length (cm) for each EU size, from the main chart.
const CM = { 35: 22.5, 36: 23, 37: 23.5, 38: 24.5, 39: 25, 40: 25.5, 41: 26.5, 42: 27, 43: 27.5, 44: 28.5, 45: 29 };
const SIZES = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12];

const slug = (w) => String(w).replace(".", "-");
const href = (w) => `/guides/womens-${slug(w)}-in-mens-shoe-size/`;
const cmFor = (eu) => eu.split("–").map((e) => CM[e]).join("–");
const inchFor = (eu) => eu.split("–").map((e) => (CM[e] / 2.54).toFixed(1)).join("–");
const nd = (s) => s.replace("–", "&ndash;");
const P = (s) => `        <p>${s}</p>`;
const UL = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;

function band(w) { return w <= 6.5 ? "small" : w <= 10 ? "mid" : "large"; }

function page(w) {
  const [m, uk, eu] = DATA[w];
  const cm = cmFor(eu), inch = inchFor(eu), b = band(w);
  const mNum = Number(m);
  const cols = ["US women's", "US men's", "UK", "EU", "Foot length"];
  const main = [[`<strong>${w}</strong>`, `<strong>${m}</strong>`, `<strong>${uk}</strong>`, `<strong>${nd(eu)}</strong>`, `<strong>${nd(cm)} cm (${nd(inch)} in)</strong>`]];
  const neigh = Object.keys(DATA).map(Number).sort((a, c) => a - c).filter((s) => Math.abs(s - w) <= 1).map((s) => {
    const [a, c, e] = DATA[s];
    const first = s === w ? `<strong>${s}</strong>` : SIZES.includes(s) ? `<a href="${href(s)}">${s}</a>` : String(s);
    const x = (v) => (s === w ? `<strong>${v}</strong>` : v);
    return [first, x(a), x(c), x(nd(e)), x(`${nd(cmFor(e))} cm`)];
  });

  const bandSection = {
    small: { h2: `Can you buy a men's ${m}?`, html:
`${P(`Often not in adult sizes. Many men's lines start at US 6 or 7, so a men's ${m} is usually sold as a ${mNum <= 7 ? `big-kids' (youth) size ${m}Y, which is the same length` : "size near the bottom of the range"}. Kids' shoes are built for lighter bodies and tend to have less structure, so for a supportive shoe with flat feet a women's model in your size is usually the better place to start.`)}
${P(`Exceptions are unisex styles sold in EU sizes, such as clogs and sandals, where EU ${nd(eu)} is the same for everyone. See the <a href="/kids-shoe-size-chart/">kids' shoe size chart</a> if you are comparing youth sizes.`)}` },
    mid: { h2: `Why women with a ${w} switch to men's shoes`, html:
`${P(`Women's ${w} sits in the middle of both ranges, so you can buy most men's models in a ${m}. The usual reasons to switch:`)}
${UL([
  `<strong>Width.</strong> A men's medium (D) is cut wider than a women's medium (B), and men's lines more often come in 2E and 4E. With wide or flat feet that extra room is often what you are after. See the <a href="/shoe-width-chart/">shoe width chart</a>.`,
  `<strong>Volume.</strong> Men's lasts tend to have more space over the top of the foot, which helps if you wear a thick insole or orthotic.`,
  `<strong>Choice.</strong> Some stability and work shoes come in more colors or widths in men's sizing.`
])}
${P(`The trade-off is the heel: men's shoes can slip on a narrower heel. A heel-lock lacing pattern usually fixes it; see <a href="/guides/how-to-lace-shoes-for-flat-feet/">how to lace shoes for flat feet</a>.`)}` },
    large: { h2: `Big women's sizes: why men's ${m} is easier to find`, html:
`${P(`Many women's lines stop at 11 or 12, and the larger sizes sell out first. Men's ${m} is in the busiest part of the men's range, so you will usually find more models, colors and widths in stock.`)}
${UL([
  `A men's medium (D) is wider than a women's medium (B). If your foot is narrow, the men's version may feel loose; if it is wide or flat, it often fits better.`,
  `Men's stability shoes come in 2E and 4E more often than women's, which helps if you need both length and width.`,
  `Try the shoe with your insole or orthotic in, since large sizes leave more room for error in length.`
])}` }
  }[b];

  const sections = [
    { id: "answer", h2: `Women's ${w} in men's, UK and EU`, html:
`${table(cols, main)}
${P(`The rule in US sizing is to subtract 1.5: women's ${w} &minus; 1.5 = men's ${m}. UK and EU sizes don't change between men's and women's on most charts, so women's ${w} is UK ${uk} and EU ${nd(eu)} either way.${eu.includes("–") ? ` EU shows two numbers because brands round this length to either size.` : ""}`)}
${P(`Some brands, especially sneakers sold as unisex, use a difference of 1 or 2 instead of 1.5. If a listing shows both men's and women's sizes, trust the listing.`)}` },
    { id: "nearby", h2: `Nearby sizes`, html: `${table(cols, neigh)}
${P(`Half a US size is about 4 mm of foot length. The full table is on <a href="/womens-to-mens-shoe-size-conversion/">women's to men's shoe size conversion</a>, and every system side by side is on the <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>.`)}` },
    { id: "why", ...bandSection },
    { id: "check", h2: "Check the fit before you order", html:
`${UL([
  `Measure your foot in the evening, standing, heel to longest toe. A women's ${w} usually fits a foot of about ${nd(cm)} cm; the <a href="/foot-length-to-shoe-size/">foot length to shoe size calculator</a> does the rest.`,
  `Leave about a thumb's width (1 to 1.5 cm) in front of your longest toe.`,
  `If you wear an insole, take out the shoe's own insole and try yours in its place. If that feels tight, go up half a size or try a wide width rather than a full size up.`,
  `Order from a store with free returns when you switch between men's and women's for the first time.`
])}
${P("Sizes are conversions; brands and models differ. This is general information, not medical advice.")}` }
  ];

  const faq = [
    { q: `What is a women's ${w} in men's shoes?`, a: `A men's ${m} in US sizing. Subtract 1.5 from the women's size.` },
    { q: `Is women's ${w} the same as men's ${mNum + 1}?`, a: `Not quite. Most brands use a 1.5 difference, so women's ${w} is men's ${m}. A few unisex sneakers use a 1-size difference; check the listing.` },
    { q: `What is women's ${w} in UK and EU sizes?`, a: `UK ${uk} and EU ${eu}. UK and EU numbers are usually the same for men and women.` },
    { q: "Do men's shoes fit wider than women's?", a: "Yes. A men's medium (D) is cut wider than a women's medium (B), and men's lasts usually have more volume. That helps with wide or flat feet, but the heel can slip if yours is narrow." }
  ];

  const MEN = [["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["hokaGaviota5Men", "HOKA Gaviota 5 (men's)"], ["asicsGt2000Men", "ASICS GT-2000 14 (men's)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 (men's)"]];
  const WOMEN = [["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"], ["hokaGaviota5Women", "HOKA Gaviota 5 (women's)"], ["asicsGt2000Women", "ASICS GT-2000 14 (women's)"]];
  const ids = b === "small" ? [...WOMEN, ["superfeetBlue", "Superfeet Blue insoles"]] : [...MEN.slice(0, 3), WOMEN[0], ["superfeetBlue", "Superfeet Blue insoles"]];

  return {
    lang: "en",
    path: `guides/womens-${slug(w)}-in-mens-shoe-size`,
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: `Women's ${w} in men's`,
    date: DATE,
    title: `Women's ${w} in Men's Shoe Size: Men's ${m} (US, UK, EU)`,
    description: `A women's ${w} is a men's ${m} in US sizing (subtract 1.5), UK ${uk} and EU ${eu}, for a foot about ${cm} cm long. Plus width and fit tips for flat feet.`,
    eyebrow: "Size guide",
    h1: `Women's ${w} in Men's Shoe Size`,
    lede: `A women's ${w} is a men's ${m} in US sizing. In UK sizing it is a ${uk} and in EU sizing ${nd(eu)}, for a foot about ${nd(cm)} cm (${nd(inch)} in) long. The length matches; the width doesn't, because a men's shoe of the same length is cut wider.`,
    sections,
    jump: b === "small" ? `Looking for supportive shoes around women's ${w}? Jump to picks &darr;` : `Switching to men's ${m}? Jump to supportive picks &darr;`,
    shop: {
      h2: b === "small" ? `Supportive shoes around women's ${w}` : `Supportive picks in men's ${m} and women's ${w}`,
      ids,
      all: ["/best-shoes-for-wide-flat-feet/", "Best shoes for wide flat feet &rarr;"]
    },
    faq
  };
}

const PAGES = SIZES.map(page);
module.exports = { PAGES, SIZES, href };
