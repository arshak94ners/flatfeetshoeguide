/*
 * Batch 12: one page per US women's size (5-12), "women's X in men's", in
 * every site language. Text per language lives in scripts/w2m-i18n.js.
 * Built from Bing Webmaster Tools data (Sep-Dec 2026): queries such as
 * "7.5 us women to men size" (position 3), "women's 7.5 in men's",
 * "10.5 women's to men's", "womens size 9 in mens" and "convert womens size
 * 6.5 to mens" all landed on the general /womens-to-mens-shoe-size-conversion/
 * page. Numbers are that page's chart (men's = women's - 1.5, UK and EU from
 * /shoe-size-conversion-chart/), so every page agrees with both charts.
 */
"use strict";

const { table } = require("./reference-tables");
const T = require("./w2m-i18n");
const DATE = "2026-12-22";
const LANGS = ["en", "ru", "uk", "hy", "kk", "uz", "hi", "ka", "pt-br", "tr", "zh"];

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

function page(w, lang) {
  const t = T[lang];
  const [m, uk, eu] = DATA[w];
  const b = band(w);
  const v = { w, m, m1: Number(m) + 1, uk, eu: nd(eu), euT: eu, cm: nd(cmFor(eu)), cmT: cmFor(eu), inch: nd(inchFor(eu)) };
  const lenCell = (e) => `${nd(cmFor(e))} ${t.cmU}`;
  const main = [[w, m, uk, nd(eu), `${lenCell(eu)} (${nd(inchFor(eu))} ${t.inU})`].map((x) => `<strong>${x}</strong>`)];
  const neigh = Object.keys(DATA).map(Number).sort((a, c) => a - c).filter((s) => Math.abs(s - w) <= 1).map((s) => {
    const [a, c, e] = DATA[s];
    const first = s === w ? `<strong>${s}</strong>` : SIZES.includes(s) ? `<a href="${href(s)}">${s}</a>` : String(s);
    const x = (val) => (s === w ? `<strong>${val}</strong>` : val);
    return [first, x(a), x(c), x(nd(e)), x(lenCell(e))];
  });

  const bandSection = {
    small: { h2: t.smallH2(v), html: `${P(t.smallP1(v))}\n${P(t.smallP2(v))}` },
    mid: { h2: t.midH2(v), html: `${P(t.midIntro(v))}\n${UL(t.midLi)}\n${P(t.midTrade)}` },
    large: { h2: t.largeH2(v), html: `${P(t.largeP(v))}\n${UL(t.largeLi)}` }
  }[b];

  const sections = [
    { id: "answer", h2: t.answerH2(v), html: `${table(t.cols, main)}\n${P(t.answerP(v) + (eu.includes("–") ? t.range : ""))}\n${P(t.brandNote)}` },
    { id: "nearby", h2: t.nearbyH2, html: `${table(t.cols, neigh)}\n${P(t.nearbyP)}` },
    { id: "why", ...bandSection },
    { id: "check", h2: t.checkH2, html: `${UL(t.checkLi(v))}\n${P(t.disclaimer)}` }
  ];

  const lab = (model, sex) => `${model} (${t[sex]})`;
  const MEN = [["brooksBeastGts24", lab("Brooks Beast GTS 24", "men")], ["hokaGaviota5Men", lab("HOKA Gaviota 5", "men")], ["asicsGt2000Men", lab("ASICS GT-2000 14", "men")]];
  const WOMEN = [["brooksArielGts24", lab("Brooks Ariel GTS 24", "women")], ["hokaGaviota5Women", lab("HOKA Gaviota 5", "women")], ["asicsGt2000Women", lab("ASICS GT-2000 14", "women")]];
  const INSOLE = ["superfeetBlue", "Superfeet Blue"];
  const ids = b === "small" ? [...WOMEN, INSOLE] : [...MEN, WOMEN[0], INSOLE];
  const pre = lang === "en" ? "" : `${lang}/`;

  return {
    lang,
    path: `${pre}guides/womens-${slug(w)}-in-mens-shoe-size`,
    crumbs: t.guides ? [{ name: t.guides, path: `${pre}guides/` }] : [],
    crumbName: t.crumb(v),
    date: DATE,
    title: t.title(v),
    description: t.desc(v),
    eyebrow: t.eyebrow,
    h1: t.h1(v),
    lede: t.lede(v),
    sections,
    jump: b === "small" ? t.jumpSmall(v) : t.jumpOther(v),
    shop: {
      h2: b === "small" ? t.shopSmall(v) : t.shopOther(v),
      ids,
      all: ["/best-shoes-for-wide-flat-feet/", t.all]
    },
    faq: t.faq(v).map(([q, a]) => ({ q, a }))
  };
}

const PAGES = LANGS.flatMap((lang) => SIZES.map((w) => page(w, lang)));
module.exports = { PAGES, SIZES, LANGS, href };
