/*
 * Batch 14 (English), 2026-12-23: size charts for Birkenstock, Crocs, Japanese,
 * EU half and youth sizes, two comparisons, then thirteen more pages (Brooks Ghost,
 * Hoka Clifton, New Balance, Birkenstock, Crocs, Skechers, On, Converse and
 * Vans, soccer cleats, safety boots, arch support pain, the military, ski boots). The copy is in scripts/content/*.md;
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
  "birkenstock-boston": { name: "Birkenstock Boston", asin: "B000JIICQM", img: drawing("slipper", "clog") },
  "hoka-gaviota-5-m": { name: "Hoka Gaviota 5 (Men's)", asin: "B0FWT71W84", img: drawing("running", "running shoe") },
  "hoka-gaviota-5-w": { name: "Hoka Gaviota 5 (Women's)", asin: "B0HS8ZSM7G", img: drawing("running", "running shoe") },
  "hoka-ora-slide-3": { name: "Hoka Ora Recovery Slide 3", asin: "B0BLHFG13H", img: drawing("sandal", "sandal") },
  // Same link as on /shoe-reviews/hoka-bondi-review/.
  "hoka-bondi": { name: "Hoka Bondi", href: "https://www.amazon.com/Hoka-Bondi-Sneaker-Black-White/dp/B0D5GCZYVJ?linkCode=ll2&tag=flatfeetshoeg-20&linkId=154e623ea0a5e8ea2442f31050983005&language=en_US&ref_=as_li_ss_tl", img: drawing("running", "running shoe") },
  "nb-860v14-m": { name: "New Balance 860 v14 (Men's)", asin: "B0DJV4KJRB", img: drawing("running", "running shoe") },
  "brooks-ghost-m": { name: "Brooks Ghost 18 (Men's)", asin: "B0FP7W6F4Z", img: drawing("running", "running shoe") },
  "brooks-ghost-w": { name: "Brooks Ghost 18 (Women's)", asin: "B0FP79KY1S", img: drawing("running", "running shoe") },
  "hoka-clifton-m": { name: "Hoka Clifton 10 (Men's)", asin: "B0D5FNNH7X", img: drawing("running", "running shoe") },
  "hoka-clifton-w": { name: "Hoka Clifton 10 (Women's)", asin: "B0D5FXLFPY", img: drawing("running", "running shoe") },
  "crocs-inmotion": { name: "Crocs InMotion Clog (LiteRide foam)", asin: "B0FPS9SRZ2", img: drawing("stand", "clog") },
  "skechers-go-walk-m": { name: "Skechers GO WALK Arch Fit 2.0 (Men's)", asin: "B0CH3SNMHM", img: drawing("walk", "walking shoe") },
  "skechers-go-walk-w": { name: "Skechers GO WALK Arch Fit 2.0 (Women's)", asin: "B0CNPGMK7Z", img: drawing("walk", "walking shoe") },
  "skechers-arch-fit-m": { name: "Skechers Arch Fit 2.0 Look Ahead (Men's)", asin: "B0CFCBTJQK", img: drawing("walk", "walking shoe") },
  "skechers-arch-fit-w": { name: "Skechers Arch Fit 2.0 Easy Chic (Women's)", asin: "B0CLYP47RN", img: drawing("walk", "walking shoe") },
  "skechers-work-relaxed-fit": { name: "Skechers Work Relaxed Fit Cessnock (Men's)", asin: "B07FBRFCRJ", img: drawing("walk", "walking shoe") },
  "on-cloudrunner-2": { name: "On Cloudrunner 2 (Men's)", asin: "B0DCT1PDCY", img: drawing("running", "running shoe") },
  "on-cloudflyer-m": { name: "On Cloudflyer 5 (Men's)", asin: "B0CN92FL5N", img: drawing("running", "running shoe") },
  "on-cloudflyer-w": { name: "On Cloudflyer 5 (Women's)", asin: "B0G6BNVY2T", img: drawing("running", "running shoe") },
  "on-cloud-6-m": { name: "On Cloud 6 (Men's)", asin: "B0D31T6766", img: drawing("running", "running shoe") },
  "on-cloud-6-w": { name: "On Cloud 6 (Women's)", asin: "B0D31WHL35", img: drawing("running", "running shoe") },
  "taos-star": { name: "Taos Star (Women's)", asin: "B0141TMV48", img: drawing("walk", "sneaker") },
  "superfeet-all-purpose-blue": { name: "Superfeet All-Purpose Support Medium Arch (Blue)", asin: "B0011YC2J6", img: drawing("insole", "insole") },
  "nb-442-team-fg": { name: "New Balance 442 V2 Team FG", asin: "B096NBQCX7", img: drawing("court", "sports shoe") },
  "nb-442-turf": { name: "New Balance 442 V2 Team TF (Turf)", asin: "B096N9DVPP", img: drawing("court", "sports shoe") },
  "nb-tekela-team-fg": { name: "New Balance Tekela Team Low Laced FG V5", asin: "B0FXN1Z41X", img: drawing("court", "sports shoe") },
  // Same link as on /shoe-reviews/timberland-pro-composite-toe-review/.
  "timberland-pro-composite-toe": { name: "Timberland PRO Composite Toe", href: "https://www.amazon.com/Timberland-PRO-Composite-Waterproof-Black-2024/dp/B0CJZXPYTL?linkCode=ll2&tag=flatfeetshoeg-20&linkId=9b70333a6609624dbac3ae8c3432671a&language=en_US&ref_=as_li_ss_tl", img: drawing("safety", "safety boot") },
  "keen-flint-2-m": { name: "KEEN Utility Flint 2 Low Steel Toe (Men's)", asin: "B0F45SD515", img: drawing("safety", "safety boot") },
  "keen-flint-2-w": { name: "KEEN Utility Flint 2 Low Steel Toe (Women's)", asin: "B07VGT5D71", img: drawing("safety", "safety boot") },
  "belleville-tr501": { name: "Belleville TR501 AMRAP Boot (Men's)", asin: "B08GNX69LH", img: drawing("boot", "boot") },
  "superfeet-winter-thin": { name: "Superfeet Winter Thin Support", asin: "B0BH581GB1", img: drawing("insole", "insole") },
  "smartwool-ski-w": { name: "Smartwool Ski Zero Cushion Socks (Women's)", asin: "B0B4F8KP1V", img: drawing("sock", "sock") },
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
const GUIDE = { crumbs: [{ name: "Guides", path: "guides/" }], eyebrow: "Guide" };
const RT = "https://www.rtings.com/running-shoes/tools/compare/";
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
  },
  {
    ...VS, path: "comparisons/brooks-ghost-vs-brooks-adrenaline-gts", content: "brooks-ghost-vs-adrenaline-gts", crumbName: "Brooks Ghost vs. Adrenaline GTS",
    title: "Brooks Ghost vs Adrenaline GTS for Flat Feet: Which One?",
    description: "Brooks Ghost vs Adrenaline GTS for flat feet: the GuideRails difference, heel drop, weight and widths, and a quick test to see which one you need.",
    h1: "Brooks Ghost vs Brooks Adrenaline GTS for Flat Feet",
    sources: [["https://www.brooksrunning.com/en_us/blog/gear-stories/adrenaline-ghost-comparison.html", "Brooks: Adrenaline GTS and Ghost compared"], ["https://www.brooksrunning.com/en_us/mens/shoes/road-running-shoes/adrenaline-gts-26/110509.html", "Brooks: Adrenaline GTS 26"], ["https://www.brooksrunning.com/en_us/featured/shoes-in-widths/", "Brooks: shoes available in widths"], [RT + "brooks-ghost-17-vs-brooks-adrenaline-gts-25/81057/115172", "RTINGS: Ghost 17 vs. Adrenaline GTS 25"], [RT + "brooks-ghost-18-vs-brooks-adrenaline-gts-25/123434/115172", "RTINGS: Ghost 18 vs. Adrenaline GTS 25"], [RT + "brooks-adrenaline-gts-26-vs-brooks-adrenaline-gts-25/157240/115172", "RTINGS: Adrenaline GTS 26 vs. GTS 25"]]
  },
  {
    ...VS, path: "comparisons/hoka-bondi-vs-hoka-clifton", content: "hoka-bondi-vs-clifton", crumbName: "Hoka Bondi vs. Hoka Clifton",
    title: "Hoka Bondi vs Clifton for Flat Feet: Honest Comparison",
    description: "Hoka Bondi vs Clifton for flat feet: weight, drop and stability compared. Neither is a stability shoe, so see when to choose the Arahi or Gaviota.",
    h1: "Hoka Bondi vs Hoka Clifton for Flat Feet",
    sources: [[RT + "hoka-bondi-9-hoka-clifton-10/81068/81070", "RTINGS: Bondi 9 vs. Clifton 10"], [RT + "hoka-clifton-9-vs-hoka-clifton-10/56768/81070", "RTINGS: Clifton 9 vs. Clifton 10"], ["https://www.fleetfeet.com/blog/hoka-bondi-versus-hoka-clifton", "Fleet Feet: Hoka Bondi versus Hoka Clifton"]]
  },
  {
    crumbs: [], eyebrow: "Brand guide", path: "best-new-balance-shoes-for-flat-feet", content: "new-balance-for-flat-feet", crumbName: "New Balance Shoes for Flat Feet",
    title: "Best New Balance Shoes for Flat Feet: 860, 928, 1540 & 574",
    description: "Which New Balance shoes work for flat feet? A clear yes, maybe or no for the 860, 928, 1540, 880, 1080, 990, 574, 9060 and 530, with width advice.",
    h1: "New Balance Shoes for Flat Feet: Which Numbers Work?",
    sources: [["https://www.newbalance.co.uk/running-advice/equipment/guides/best-running-shoes-for-flat-feet/", "New Balance: best running shoes for flat feet"], ["https://www.newbalance.com/faqs/product-sizing/", "New Balance: product sizing"], ["https://www.newbalance.com/pd/928v3/MW928BR3-B-12.html", "New Balance: 928v3"], ["https://www.fleetfeet.com/blog/new-balance-880-versus-new-balance-860", "Fleet Feet: New Balance 880 versus 860"]]
  },
  {
    ...GUIDE, path: "guides/are-birkenstocks-good-for-flat-feet", content: "are-birkenstocks-good-for-flat-feet", crumbName: "Are Birkenstocks Good for Flat Feet?",
    title: "Are Birkenstocks Good for Flat Feet? Yes, With 2 Limits",
    description: "Birkenstocks can suit flexible flat feet because the footbed has a firm arch and deep heel cup. See who should avoid them and which styles to try.",
    h1: "Are Birkenstocks Good for Flat Feet?",
    sources: [["https://www.today.com/shop/best-birkenstocks-t262601", "TODAY: podiatrist comments on Birkenstocks"], ["https://www.michiganfootdoctors.com/birkenstocks-for-flat-feet-podiatrist/", "Michigan Foot Doctors: Birkenstocks for flat feet"], ["https://www.birkenstock.com/us/us-service-fittingguide.html", "Birkenstock: fit and size guide"], ["https://www.birkenstock.com/gb/blog/birkenstock-soft-footbed-vs-regular/", "Birkenstock: soft footbed vs. regular footbed"]]
  },
  {
    ...GUIDE, path: "guides/are-crocs-good-for-flat-feet", content: "are-crocs-good-for-flat-feet", crumbName: "Are Crocs Good for Flat Feet?",
    title: "Are Crocs Good for Flat Feet? What Podiatrists Say",
    description: "Crocs are fine for short wear with flat feet, but podiatrists warn about weak arch support and heel hold. See the best uses, styles and alternatives.",
    h1: "Are Crocs Good for Flat Feet?",
    sources: [["https://www.healthline.com/health/are-crocs-bad-for-your-feet", "Healthline: are Crocs bad for your feet?"], ["https://www.aol.com/im-podiatrist-one-thing-wish-232500022.html", "AOL (Parade): podiatrists on Crocs"], ["https://www.sheknows.com/health-and-wellness/articles/2483921/podiatrists-crocs-foot-pain/", "SheKnows: do podiatrists hate your Crocs?"], ["https://www.npr.org/2024/10/10/nx-s1-5148628/are-crocs-bad-for-kids-feet", "NPR: are Crocs bad for kids' feet?"]]
  },
  {
    ...GUIDE, path: "guides/are-skechers-good-for-flat-feet", content: "are-skechers-good-for-flat-feet", crumbName: "Are Skechers Good for Flat Feet?",
    title: "Are Skechers Good for Flat Feet? Arch Fit vs Relaxed Fit",
    description: "Some Skechers suit flat feet and many do not. See what Arch Fit, Relaxed Fit, Wide Fit and Memory Foam really mean, and which line to choose.",
    h1: "Are Skechers Good for Flat Feet?",
    sources: [["https://www.skechers.com/stories/the-comfort-lab/skechers-wide-fit-shoes-explained.html", "Skechers: guide to Wide and Extra Wide fits"], ["https://customercare.skechers.com/HelpCenter/s/article/Wide-and-Extra-Wide-Width", "Skechers help center: wide and extra wide"], ["https://www.skechers.com/stories/comfort-technology/arch-fit-explained-all-day-comfort.html", "Skechers: Arch Fit explained"]]
  },
  {
    ...GUIDE, path: "guides/are-on-clouds-good-for-flat-feet", content: "are-on-clouds-good-for-flat-feet", crumbName: "Are On Clouds Good for Flat Feet?",
    title: "Are On Clouds Good for Flat Feet? Model-by-Model Answer",
    description: "Are On Cloud shoes good for flat feet? Some are. See how the Cloud 6, Cloudmonster, Cloudrunner and Cloudflyer compare for support, width and use.",
    h1: "Are On Cloud Shoes Good for Flat Feet?",
    sources: [["https://www.fleetfeet.com/blog/on-cloudrunner-2-review", "Fleet Feet: On Cloudrunner 2 review"], ["https://runrepeat.com/on-cloudrunner", "RunRepeat: On Cloudrunner"], ["https://runrepeat.com/on-cloudflyer-5", "RunRepeat: On Cloudflyer 5"], ["https://www.on.com/en-us/shop/shoes/cloudrunner", "On: the Cloudrunner"]]
  },
  {
    ...GUIDE, path: "guides/are-converse-and-vans-good-for-flat-feet", content: "are-converse-and-vans-good-for-flat-feet", crumbName: "Are Converse and Vans Good for Flat Feet?",
    title: "Are Converse and Vans Good for Flat Feet? Fixes & Swaps",
    description: "Converse and Vans have flat soles and little arch support. See when they are fine for flat feet, which insoles fit, and similar-looking alternatives.",
    h1: "Are Converse and Vans Good for Flat Feet?",
    sources: [["https://www.michiganfootdoctors.com/foot-pain-from-converse-shoes/", "Michigan Foot Doctors: foot pain from Converse shoes"], ["https://www.michiganfootdoctors.com/foot-pain-from-vans-shoes/", "Michigan Foot Doctors: foot pain from Vans shoes"], ["https://taosfootwear.com/pages/sneaker-footbed", "Taos: sneaker footbed"]]
  },
  {
    crumbs: [], eyebrow: "Best shoes", path: "best-soccer-cleats-for-flat-feet", content: "best-soccer-cleats-for-flat-feet", crumbName: "Best Soccer Cleats for Flat Feet",
    title: "Best Soccer Cleats for Flat Feet: Wide & Orthotic-Friendly",
    description: "How to choose soccer cleats for flat feet: width, removable insoles, stud type and heel hold, plus cleats that come in wide sizes for adults and kids.",
    h1: "Best Soccer Cleats for Flat Feet",
    itemList: ["New Balance 442 V2 Team FG", "New Balance 442 V2 Team TF (Turf)", "New Balance Tekela Team Low Laced FG V5"],
    sources: [["https://www.zappos.com/product/review/9599037", "Zappos: buyer reviews of the 442 V2 Team FG"], ["https://www.zappos.com/product/review/9599039", "Zappos: buyer reviews of the 442 V2 Team TF"], ["https://www.newbalance.com/pd/442-v2-team-fg/MS42FWT2-D-09.html", "New Balance: 442 V2 Team FG"], ["https://www.newbalance.com/pd/tekela-team-low-laced-fg-v5/ST3FV5-50389.html", "New Balance: Tekela Team Low Laced FG V5"]]
  },
  {
    crumbs: [], eyebrow: "Best shoes", path: "best-steel-toe-boots-for-flat-feet", content: "best-steel-toe-boots-for-flat-feet", crumbName: "Best Steel Toe Boots for Flat Feet",
    title: "Best Steel Toe & Safety Boots for Flat Feet (2027 Guide)",
    description: "Steel or composite toe boots for flat feet: what to check for arch support, width and orthotics, plus safety-toe picks for concrete and long shifts.",
    h1: "Best Steel Toe and Safety Boots for Flat Feet",
    itemList: ["Timberland PRO Composite Toe", "KEEN Utility Flint 2 Low Steel Toe (Men's)", "KEEN Utility Flint 2 Low Steel Toe (Women's)"],
    sources: [["https://bruntworkwear.com/blogs/the-brunt-blog/best-work-boots-for-flat-feet", "BRUNT: work boots for flat feet"], ["https://www.keenfootwear.com/collections/womens-steel-toe", "KEEN: women's steel toe work shoes"], ["https://www.scheels.com/p/mens-keen-utility-flint-ii-steel-toe-work-shoes/871209-1023268", "Scheels: KEEN Utility Flint II steel toe"]]
  },
  {
    ...GUIDE, path: "guides/why-do-arch-supports-hurt", content: "why-do-arch-supports-hurt", crumbName: "Why Do Arch Supports Hurt?",
    title: "Why Do Arch Supports Hurt My Flat Feet? 7 Causes & Fixes",
    description: "Arch supports hurting your flat feet? It may be normal break-in, the wrong height or the wrong shoe. Find your cause by where it hurts, then fix it.",
    h1: "Why Do Arch Supports Hurt My Flat Feet?",
    sources: [["https://powerstep.com/blogs/news/solutions-to-common-questions-about-insoles", "PowerStep: common questions about insoles"], ["https://www.sutterhealth.org/health/orthotics", "Sutter Health: why you may need orthotics"], ["https://treadlabs.com/blogs/insoles-reach-your-stride/why-do-insoles-hurt-my-feet", "Tread Labs: why do insoles hurt my feet?"]]
  },
  {
    // On hold: noindex and unlinked until paragraphs 6.18.c.(5), 1.2.e and 2.4.b are read in the official PDF.
    ...GUIDE, noindex: true, path: "guides/flat-feet-and-the-military", content: "flat-feet-and-the-military", crumbName: "Flat Feet and the Military",
    title: "Can You Join the Military With Flat Feet? Rules & Boots",
    description: "Flat feet alone do not automatically keep you out of the US military. See the exact wording of the medical standard, how waivers work, and boot tips.",
    h1: "Can You Join the Military With Flat Feet?",
    sources: [["https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/613003_vol1.PDF", "Department of War Instruction 6130.03, Volume 1"], ["https://health.mil/About-MHS/OASDHA/HSPO/Accessions-and-Medical-Standards", "Health.mil: accessions and medical standards"]]
  },
  {
    ...GUIDE, path: "guides/ski-boots-for-flat-feet", content: "ski-boots-for-flat-feet", crumbName: "Ski Boots for Flat Feet",
    title: "Ski Boots for Flat Feet: Stop the Pain & Choose a Fit",
    description: "Ski boots hurt flat feet when the foot collapses inside a hard shell. Learn how to choose width, when a footbed helps and what a bootfitter can do.",
    h1: "Ski Boots for Flat Feet: How to Get a Fit That Doesn't Hurt",
    sources: [["https://www.skimag.com/gear/foot-411-the-basics/?scope=anon", "SKI Magazine: foot basics"], ["https://www.evo.com/guides/how-to-choose-ski-snowboard-footbeds-insoles", "evo: how to choose footbeds and insoles"], ["https://theskimonster.com/blogs/posts/ski-boot-fitting-why-do-your-ski-boots-hurt", "The Ski Monster: why do your ski boots hurt?"], ["https://superfeet.com/products/winter-thin-support", "Superfeet: Winter Thin Support"]]
  }
];

const amp = (s) => s.replace(/&/g, "&amp;");
const batch = DEFS.map((d) => d.path);
const PAGES = DEFS.map(({ content, ...d }) => ({
  lang: "en", date: DATE, ...d, title: amp(d.title), description: amp(d.description),
  ...mdPage(fs.readFileSync(path.join(__dirname, "content", content + ".md"), "utf8").replace(/\r\n/g, "\n"), { batch, buy: BUY, widgets: WIDGETS, rowIds: ROW_IDS })
}));

module.exports = { PAGES };
