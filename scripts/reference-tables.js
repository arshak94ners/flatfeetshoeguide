/*
 * Size and width tables for the pages in scripts/reference-pages-data.js.
 * The numbers are computed here, from the same rules the calculators use, so a
 * table and its calculator can never disagree.
 *
 * Width (Brannock-style). US men's size = 3 x foot length (in) - 22. A men's
 * medium (D) foot is 37.5% as wide as it is long, and each width letter is
 * 3/16 in (Lemelson Center, MIT, on the Brannock Device). Together these
 * reproduce the 2bigfeet.com width chart exactly (e.g. men's 14 = 12 in long,
 * D 4 1/2 in, 2E 4 7/8 in). Women's: size = 3 x length - 20.5 (US women's =
 * US men's + 1.5, as on our size chart) and medium (B) sits at the same 37.5%
 * proportion, which matches published women's charts (size 8 B about 3.5 in).
 *
 * Kids: foot lengths from Nike's published kids' chart (nike.com/size-fit/
 * kids-footwear, read 2026-12-10), converted to cm here.
 */
"use strict";

const STEP = 3 / 16; // inches per width letter
const mm = (inches) => Math.round(inches * 25.4);
const cm = (inches) => (inches * 2.54).toFixed(1);
const fmtSize = (s) => String(s);

const L = {
  en: { in: "in", mm: "mm", cm: "cm" },
  ru: { in: "дюйм.", mm: "мм", cm: "см" }
};

function cell(inches, lang) {
  return `${inches.toFixed(2)} ${L[lang].in}<br><span class="muted">${mm(inches)} ${L[lang].mm}</span>`;
}

function table(head, rows) {
  return `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
${rows.map((r) => `              <tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`;
}

const range = (from, to, step) => {
  const out = [];
  for (let s = from; s <= to + 1e-9; s += step) out.push(Math.round(s * 10) / 10);
  return out;
};

// Men's: B (narrow), D (medium), 2E (wide), 4E (extra wide).
function mensWidthTable(lang, head) {
  const sizes = [...range(6, 13, 0.5), 14, 15];
  return table(head, sizes.map((s) => {
    const len = (s + 22) / 3;
    const d = 0.375 * len;
    return [`<strong>${fmtSize(s)}</strong>`, `${len.toFixed(2)} ${L[lang].in}<br><span class="muted">${cm(len)} ${L[lang].cm}</span>`, cell(d - 2 * STEP, lang), cell(d, lang), cell(d + 2 * STEP, lang), cell(d + 4 * STEP, lang)];
  }));
}

// Women's: 2A (narrow), B (medium), D (wide), 2E (extra wide).
function womensWidthTable(lang, head) {
  const sizes = range(5, 12, 0.5);
  return table(head, sizes.map((s) => {
    const len = (s + 20.5) / 3;
    const b = 0.375 * len;
    return [`<strong>${fmtSize(s)}</strong>`, `${len.toFixed(2)} ${L[lang].in}<br><span class="muted">${cm(len)} ${L[lang].cm}</span>`, cell(b - 2 * STEP, lang), cell(b, lang), cell(b + 2 * STEP, lang), cell(b + 4 * STEP, lang)];
  }));
}

// [US kids, UK, EU, foot length in inches] from Nike's chart.
const KIDS = {
  toddler: [["1C", "0.5", "16", 3 + 9 / 16], ["2C", "1.5", "17", 3 + 15 / 16], ["3C", "2.5", "18.5", 4 + 4 / 16], ["4C", "3.5", "19.5", 4 + 9 / 16], ["5C", "4.5", "21", 4 + 15 / 16], ["6C", "5.5", "22", 5 + 4 / 16], ["7C", "6.5", "23.5", 5 + 9 / 16], ["8C", "7.5", "25", 5 + 15 / 16], ["9C", "8.5", "26", 6 + 4 / 16], ["10C", "9.5", "27", 6 + 9 / 16]],
  little: [["10.5C", "10", "27.5", 6 + 12 / 16], ["11C", "10.5", "28", 6 + 15 / 16], ["11.5C", "11", "28.5", 7 + 1 / 16], ["12C", "11.5", "29.5", 7 + 4 / 16], ["12.5C", "12", "30", 7 + 7 / 16], ["13C", "12.5", "31", 7 + 9 / 16], ["13.5C", "13", "31.5", 7 + 12 / 16], ["1Y", "13.5", "32", 7 + 15 / 16], ["1.5Y", "1", "33", 8 + 1 / 16], ["2Y", "1.5", "33.5", 8 + 4 / 16], ["2.5Y", "2", "34", 8 + 7 / 16], ["3Y", "2.5", "35", 8 + 9 / 16]],
  big: [["3.5Y", "3", "35.5", 8 + 12 / 16], ["4Y", "3.5", "36", 8 + 13 / 16], ["4.5Y", "4", "36.5", 8 + 15 / 16], ["5Y", "4.5", "37.5", 9 + 2 / 16], ["5.5Y", "5", "38", 9 + 4 / 16], ["6Y", "5.5", "38.5", 9 + 6 / 16], ["6.5Y", "6", "39", 9 + 9 / 16], ["7Y", "6", "40", 9 + 11 / 16]]
};

function kidsTable(group, lang, head) {
  return table(head, KIDS[group].map(([us, uk, eu, len]) => [`<strong>${us}</strong>`, uk, eu, `${len.toFixed(2)} ${L[lang].in}`, `${cm(len)} ${L[lang].cm}`]));
}

// [US women's, US men's, UK, EU]: men's = women's - 1.5; UK and EU as on
// /shoe-size-conversion-chart/ (UK = US men's - 1).
const WM = [
  [5, 3.5, "2.5", "35"], [5.5, 4, "3", "35&ndash;36"], [6, 4.5, "3.5", "36"], [6.5, 5, "4", "37"], [7, 5.5, "4.5", "37&ndash;38"],
  [7.5, 6, "5", "38"], [8, 6.5, "5.5", "39"], [8.5, 7, "6", "39&ndash;40"], [9, 7.5, "6.5", "40"], [9.5, 8, "7", "41"],
  [10, 8.5, "7.5", "42"], [10.5, 9, "8", "42"], [11, 9.5, "8.5", "43"], [11.5, 10, "9", "43"], [12, 10.5, "9.5", "44"],
  [12.5, 11, "10", "45"], [13, 11.5, "10.5", "45"]
];

function womensToMensTable(lang, head) {
  return table(head, WM.map(([w, m, uk, eu]) => [`<strong>${w}</strong>`, `<strong>${m}</strong>`, uk, eu]));
}

module.exports = { mensWidthTable, womensWidthTable, kidsTable, womensToMensTable, table };
