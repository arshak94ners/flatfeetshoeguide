/*
 * English strings for the batch-5 strips of scripts/add-batch4-picks.js (products added later on
 * 2026-12-17). Same shape as scripts/batch4-picks-i18n/en.js; translations live beside this file.
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const LIFT = a("/guides/best-weightlifting-shoes-for-flat-feet/", "best weightlifting shoes for flat feet");
const STAB = a("/guides/best-stability-running-shoes-for-flat-feet-2026/", "stability running shoes roundup");

const PAGES = {
  "best-gym-shoes-flat-feet": ["Squatting heavy? A real lifting shoe",
    `For heavy squats, a dedicated lifting shoe gives flat feet a firm platform and a raised heel. The Powerlift 5 is the good-value choice; the Adipower 3 is built for Olympic lifts. Compare them in our ${LIFT}.`,
    [["adidasPowerlift5", "Best value: squats and strength"], ["adidasAdipower3", "Olympic lifting and deep squats"]]],
  "shoe-reviews/nike-metcon-review": ["Lifting more than you run?",
    `The Metcon is a cross-trainer. If most of your sessions are heavy squats, a lifting shoe with a raised heel may suit you better. See ${a("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 vs. Adipower 3")}.`,
    [["adidasPowerlift5", "adidas Powerlift 5"], ["adidasAdipower3", "adidas Adipower 3"]]],
  "shoe-reviews/asics-gel-quantum-review": ["For heavy lifting days",
    `The Gel-Quantum is a cushioned trainer, which is not ideal under a heavy bar. For squats, a firm lifting shoe is more stable; see our ${LIFT}.`,
    [["adidasPowerlift5", "Value lifting shoe"], ["adidasAdipower3", "Premium lifting shoe"]]],
  "best-running-shoes-flat-feet": ["Want more cushioning with your support?",
    `Three plush stability shoes: Brooks' and Nike's most cushioned stability models, and Brooks' max-support shoe for women. See our ${STAB}.`,
    [["brooksGlycerinGts23", "Softest Brooks stability (men's)"], ["nikeStructurePlus", "Nike's most cushioned stability (men's)"], ["brooksArielGts24", "Max support (women's)"]]],
  "best-shoes-for-overpronation": ["Cushioned stability for overpronation",
    `If you overpronate mildly to moderately and want a soft ride, the Glycerin GTS 23 and Structure Plus give gentle support with lots of cushioning. Women who overpronate heavily should look at the Brooks Ariel GTS 24.`,
    [["brooksGlycerinGts23", "Gentle support, max cushion (men's)"], ["nikeStructurePlus", "Gentle support, extra-wide option (men's)"], ["brooksArielGts24", "Max support (women's)"]]],
  "best-shoes-for-flat-feet": ["New: cushioned stability and lifting shoes",
    "Our latest additions, each with a full guide: two plush stability shoes, a max-support shoe for women and a good-value lifting shoe.",
    [["brooksGlycerinGts23", "Cushioned stability (men's)"], ["nikeStructurePlus", "Cushioned stability (men's)"], ["brooksArielGts24", "Max support (women's)"], ["adidasPowerlift5", "Lifting"]]],
  "best-shoes-for-flat-feet-men": ["More men's picks: cushion and lifting",
    `Two soft stability shoes for long runs and long days, and a lifting shoe for the gym. Compare the runners in ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")}.`,
    [["brooksGlycerinGts23", "Max cushion with GuideRails"], ["nikeStructurePlus", "Extra-wide option"], ["adidasPowerlift5", "Gym and lifting"]]],
  "best-shoes-for-flat-feet-women": ["For heavy overpronation: Brooks Ariel GTS 24",
    `Brooks' most supportive women's shoe, sold in wide and extra wide. Not sure? Read ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")}.`,
    [["brooksArielGts24", "Max support, wide sizes"]]],
  "best-shoes-for-nurses-with-flat-feet": ["The newer Glycerin GTS",
    `The Glycerin GTS 23 is a newer version of the Glycerin GTS above, with Brooks' DNA Tuned foam and the same GuideRails support. For women who need more support, the Ariel GTS 24 comes in wide sizes. Full answer: ${a("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "is the Glycerin GTS 23 good for flat feet?")}`,
    [["brooksGlycerinGts23", "Soft and supportive (men's)"], ["brooksArielGts24", "Max support (women's)"]]],
  "best-walking-shoes-flat-feet": ["Plush, supportive walking shoes",
    "Long walks on pavement are easier in a soft stability shoe. These two pair gentle support with deep cushioning.",
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23 (men's)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"]]],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["Soft landings with support",
    `Heel pain often eases in a shoe that cushions the heel and limits overpronation. The Glycerin GTS 23 and Structure Plus do both. See ${a("/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/", "flat feet vs. plantar fasciitis vs. overpronation")}.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"], ["nikeStructurePlus", "Nike Structure Plus"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Want the Adrenaline with more cushioning?",
    `The Glycerin GTS 23 uses the same GuideRails with softer, deeper cushioning. See ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")}.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Need more support than the Kayano?",
    `For women whose arches collapse heavily, the Brooks Ariel GTS 24 adds firmer support and wide sizes. See ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")}.`,
    [["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"]]]
};

const UI = {
  cta: "Check Price", newTab: " (opens in a new tab)",
  note: `Affiliate links: if you buy through them, I may earn a commission at no extra cost to you. See the <a href="/affiliate-disclosure/">affiliate disclosure</a>.`
};
module.exports = { PAGES, UI };
