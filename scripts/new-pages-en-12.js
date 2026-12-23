/*
 * Batch 12 (English), 2026-12-23: size charts for Birkenstock, Crocs, Japanese,
 * EU half and youth sizes, plus two comparisons. The copy is in scripts/content/*.md;
 * this file holds the page settings, products and calculators. Research-based:
 * the author has not worn or tested these products.
 *
 *   node scripts/gen-reference-pages.js birkenstock-size-chart   (one page)
 *   node scripts/check-new-pages.js                              (checks, run after build.js)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { mdPage } = require("./md-page");
const DATE = "2026-12-23";

// Product pictures. Only photos with an open license, from Wikimedia Commons, each
// showing the named product; everything else gets the site's own drawing.
// The license needs the credit line and the note that the photo was changed.
const BY_SA = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const PHOTOS = {
  arizona: { src: "/assets/images/products/birkenstock-arizona-cc.webp", alt: "Blue Birkenstock Arizona two-strap sandal, side view", by: "Karldmartini", source: "https://commons.wikimedia.org/w/index.php?curid=109289261", ...BY_SA },
  adrenaline: { src: "/assets/images/products/brooks-adrenaline-gts-18-cc.webp", alt: "Brooks Adrenaline GTS 18 running shoe on a store shelf", note: "Older GTS 18 shown.", by: "JSFarman", source: "https://commons.wikimedia.org/w/index.php?curid=72159627", ...BY_SA },
  crocs: { src: "/assets/images/products/crocs-clogs-cc.webp", alt: "Pair of dark Crocs clogs on a wooden floor", note: "Crocs clogs; the style on the listing may differ.", by: "Skyeyemx", source: "https://commons.wikimedia.org/wiki/File:Crocs-synthetic-clogs.jpg", ...BY_SA }
};
const drawing = (file, what) => ({ src: `/assets/images/finder/${file}.svg`, alt: "", note: `Drawing of a ${what}, not the product.`.replace("a insole", "an insole") });

// No ASIN or href: the button stays hidden. Add one only for a listing the owner has confirmed.
const BUY = {
  "birkenstock-arizona": { name: "Birkenstock Arizona", asin: "B000W0GWYQ", img: PHOTOS.arizona },
  "crocs-classic-clog": { name: "Crocs Classic Clog", asin: "B0014C0LUC", img: PHOTOS.crocs },
  "nb-928": { name: "New Balance 928", asin: "B01MXNYU7O", img: drawing("walk", "walking shoe") },
  "nb-1540v4-m": { name: "New Balance 1540v4 (Men's)", asin: "B0CLB9FYZ5", img: drawing("running", "running shoe") },
  "nb-1540v4-w": { name: "New Balance 1540v4 (Women's)", asin: "B0CLBDXRJG", img: drawing("running", "running shoe") },
  "brooks-adrenaline-gts": { name: "Brooks Adrenaline GTS", asin: "B0DM37CZS8", img: PHOTOS.adrenaline },
  "hoka-arahi-9-m": { name: "Hoka Arahi 9 (Men's)", asin: "B0FXFJYJBH", img: drawing("running", "running shoe") },
  // Same link as on /shoe-reviews/oofos-ooahh-review/.
  "oofos-ooahh": { name: "OOFOS OOahh", href: "https://www.amazon.com/OOFOS-Unisex-Ooahh-Slide-Sandal/dp/B00BRC4L14?linkCode=ll2&tag=flatfeetshoeg-20&linkId=1a9d9cebda9ba05c16969a587b084c31&language=en_US&ref_=as_li_ss_tl", img: drawing("sandal", "sandal") },
  "powerstep-pinnacle": { name: "PowerStep Pinnacle", asin: "B000KPKMU8", img: drawing("insole", "insole") },
  "powerstep-pinnacle-plus-met": { name: "PowerStep Pinnacle Plus Met", asin: "B00WIY97S2", img: drawing("insole", "insole") },
  "powerstep-original": { name: "PowerStep Original" },
  "powerstep-pinnacle-wide": { name: "PowerStep Pinnacle Wide" }
};

// Calculators: markup here, behavior in assets/js/size-tools.js.
const number = (id, label, ph, required = true) => `          <div class="calc-field">
            <label for="${id}">${label}</label>
            <input type="number" id="${id}" name="${id}" step="any" min="0" inputmode="decimal" placeholder="${ph}"${required ? " required" : ""}>
          </div>`;
const select = (id, label, options) => `          <div class="calc-field">
            <label for="${id}">${label}</label>
            <select id="${id}" name="${id}">
${options.map(([v, t]) => `              <option value="${v}">${t}</option>`).join("\n")}
            </select>
          </div>`;
const calculator = (id, button, fields) => `      </div>
      <div class="calculator">
        <form id="${id}" class="calc-form calc-form-wide">
${fields.join("\n")}
          <div class="calc-field">
            <button class="btn btn-primary btn-block" type="submit">${button}</button>
          </div>
        </form>
        <div id="${id}-result" class="calc-result" aria-live="polite" hidden></div>
      </div>
      <div class="article-body">`;
const WIDGETS = {
  birkenstock: calculator("birkenstock-calculator", "Find my size", [
    number("bk-length", "Foot length", "e.g. 268"),
    select("bk-unit", "Length unit", [["mm", "Millimeters"], ["cm", "Centimeters"], ["in", "Inches"]]),
    number("bk-width", "Foot width in mm (optional)", "e.g. 98", false)
  ]),
  jp: calculator("jp-converter", "Convert", [
    number("jp-value", "Size", "e.g. 27"),
    select("jp-direction", "Direction", [["jp", "JP to US"], ["us", "US to JP"]]),
    select("jp-sex", "US sizing", [["m", "Men's"], ["w", "Women's"]])
  ]),
  youth: calculator("youth-converter", "Convert", [
    number("yw-value", "Size", "e.g. 5"),
    select("yw-direction", "Direction", [["y", "Youth to women's"], ["w", "Women's to youth"]]),
    select("yw-brand", "Brand", [["most", "Most brands"], ["adidas", "adidas"], ["crocs", "Crocs"]])
  ])
};

// "38.5" -> eu-38-5, "42 2/3" -> eu-42-2-3, so a search result can link to one size.
const euId = (cell) => "eu-" + cell.replace(/<[^>]+>/g, "").replace(/[^0-9]+/g, "-");
const ROW_IDS = { "eu-half-sizes-to-us-chart": euId, "adidas-sizes-with-thirds-42-2-3-43-1-3-and-others": euId };

const TOOL = { crumbs: [{ name: "Shoe Size Chart", path: "shoe-size-conversion-chart/" }], eyebrow: "Sizing tool" };
const VS = { crumbs: [{ name: "Comparisons", path: "comparisons/" }], eyebrow: "Comparison" };
const SCRIPT = "/assets/js/size-tools.js";
const NIKE = [["https://www.nike.com/bg/size-fit/mens-footwear", "Nike: men's footwear size chart"], ["https://www.nike.com/bg/size-fit/womens-footwear", "Nike: women's footwear size chart"]];
const ADIDAS = ["https://www.marathonsports.com/size-guide/25801", "Marathon Sports: adidas shoe size chart"];
const ASICS = ["https://www.asics.com/vn/en-vn/shoe-size-guide", "ASICS: shoe size guide"];
const CROCS_RETAIL = ["https://www.bergfreunde.eu/crocs-size-chart/", "Bergfreunde: Crocs size chart"];

const DEFS = [
  {
    ...TOOL, path: "birkenstock-size-chart", content: "birkenstock-size-chart", script: SCRIPT, crumbName: "Birkenstock Size Chart",
    title: "Birkenstock Size Chart: EU to US, mm & Narrow vs Regular",
    description: "Birkenstock size chart with US men's and women's sizes, foot length in mm, and measured width for Narrow and Regular, plus fit tips for flat feet.",
    h1: "Birkenstock Size Chart: EU, US, Length and Width in mm",
    sources: [["https://www.birkenstock.com/ca/fit-guide-size-chart.html", "Birkenstock: sizes and measurements in mm"], ["https://www.birkenstock.com/us/us-service-fittingguide.html", "Birkenstock: fit and size guide"]]
  },
  {
    ...TOOL, path: "crocs-size-chart", content: "crocs-size-chart", crumbName: "Crocs Size Chart",
    title: "Crocs Size Chart: Men's, Women's & Kids' Sizes in CM",
    description: "Crocs size chart for men, women and kids with EU, UK and cm. Crocs have no half sizes, so see which way to round and how Roomy and Relaxed fits differ.",
    h1: "Crocs Size Chart for Men, Women and Kids",
    sources: [["https://www.crocs.com/size-chart.html", "Crocs: size chart"], ["https://crocs.com.my/pages/size-chart", "Crocs Malaysia: adult and kids' size charts"], CROCS_RETAIL]
  },
  {
    ...TOOL, path: "japanese-shoe-size-to-us", content: "japanese-shoe-size-to-us", script: SCRIPT, crumbName: "Japanese Shoe Size to US",
    title: "Japanese Shoe Size to US: JP (cm) Conversion Chart",
    description: "Convert Japanese shoe sizes to US men's, US women's and EU. JP sizes are in cm. Includes a simple rule, a full chart and the differences between brands.",
    h1: "Japanese Shoe Size to US, EU and Women's Sizes",
    sources: [...NIKE, ADIDAS, ASICS]
  },
  {
    ...TOOL, path: "eu-half-shoe-sizes-to-us", content: "eu-half-shoe-sizes", crumbName: "EU Half Shoe Sizes to US",
    title: "EU Half Shoe Sizes to US: 37.5, 38.5, 40.5, 42.5 & More",
    description: "What is EU 38.5, 40.5 or 42.5 in US sizes? See every EU half size in Nike and ASICS, plus how adidas thirds like 42 2/3 convert to US.",
    h1: "EU Half Shoe Sizes in US Men's and Women's",
    sources: [...NIKE, ASICS, ADIDAS]
  },
  {
    ...TOOL, path: "youth-to-womens-shoe-size", content: "youth-to-womens-shoe-size", script: SCRIPT, crumbName: "Youth to Women's Shoe Size",
    title: "Youth to Women's Shoe Size: Big Kids' Conversion Chart",
    description: "Convert youth (Y) shoe sizes to women's: 5Y is about a women's 6.5. See the full chart, why adidas and Crocs differ, and when kids' shoes are a bad swap.",
    h1: "Youth to Women's Shoe Size Conversion",
    sources: [NIKE[1], ["https://www.adidas.co.uk/help/size_charts/kids-shoes", "adidas: kids' shoe size chart"], CROCS_RETAIL]
  },
  {
    ...VS, path: "comparisons/new-balance-928-vs-new-balance-1540", content: "new-balance-928-vs-1540", crumbName: "New Balance 928 vs. 1540",
    title: "New Balance 928 vs 1540: Which Is Better for Flat Feet?",
    description: "New Balance 928v3 vs 1540v4 for flat feet. Both use a rollbar for control, but one is a leather walking shoe and the other is built for running.",
    h1: "New Balance 928 vs 1540 for Flat Feet",
    sources: [["https://www.newbalance.com/pd/928v3/MW928V3-19761.html", "New Balance: 928v3"], ["https://www.newbalance.com/pd/fresh-foam-x-1540-v4-made-in-usa/M1540V4-41745.html", "New Balance: Fresh Foam X 1540v4"], ["https://www.fleetfeet.com/products/womens-new-balance-928-v3-leather-walking?sku=WW928-1B-WB3", "Fleet Feet: New Balance 928v3"]]
  },
  {
    ...VS, path: "comparisons/powerstep-original-vs-pinnacle", content: "powerstep-original-vs-pinnacle", crumbName: "PowerStep Original vs. Pinnacle",
    title: "PowerStep Original vs Pinnacle: Which Insole Fits You?",
    description: "PowerStep Original vs Pinnacle: same arch shape, different thickness. See which insole fits tight shoes, sneakers, wide feet and flat feet.",
    h1: "PowerStep Original vs Pinnacle for Flat Feet",
    sources: [["https://powerstep.com/products/original-insoles", "PowerStep: Original insoles"], ["https://powerstep.com/products/pinnacle-insoles", "PowerStep: Pinnacle insoles"], ["https://powerstep.com/products/pinnacle-plus-met-insoles", "PowerStep: Pinnacle Plus Met insoles"], ["https://powerstep.com/blogs/news/solutions-to-common-questions-about-insoles", "PowerStep: solutions to common questions about insoles"]]
  }
];

const amp = (s) => s.replace(/&/g, "&amp;");
const batch = DEFS.map((d) => d.path);
const PAGES = DEFS.map(({ content, ...d }) => ({
  lang: "en", date: DATE, ...d, title: amp(d.title), description: amp(d.description),
  ...mdPage(fs.readFileSync(path.join(__dirname, "content", content + ".md"), "utf8").replace(/\r\n/g, "\n"), { batch, buy: BUY, widgets: WIDGETS, rowIds: ROW_IDS })
}));

module.exports = { PAGES };
