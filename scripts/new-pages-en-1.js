/*
 * New English comparison pages (batch 2026-12-12), loaded by scripts/gen-reference-pages.js.
 * Research-based: built from manufacturer descriptions and general model-line behavior.
 * Only the Brooks Adrenaline GTS has a first-hand review on this site.
 */
"use strict";

const { table } = require("./reference-tables");

const DATE = "2026-12-12";
const CRUMBS = [{ name: "Comparisons", path: "comparisons/" }];
const ALL = ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"];

const PAGES = [
  /* 1 ------------------------------------------------------------------ */
  {
    lang: "en",
    path: "comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts",
    crumbs: CRUMBS,
    crumbName: "Hoka Arahi 9 vs. Brooks Adrenaline GTS",
    date: DATE,
    title: "Hoka Arahi 9 vs. Brooks Adrenaline GTS for Flat Feet",
    description: "Hoka Arahi 9 or Brooks Adrenaline GTS for flat feet? A research-based look at J-Frame vs. GuideRails support, cushioning feel, fit and who should buy which.",
    eyebrow: "Comparison",
    h1: "Hoka Arahi 9 vs. Brooks Adrenaline GTS: Which Is Better for Flat Feet?",
    lede: "Both are mainstream stability running shoes aimed at people whose arches collapse inward. The Brooks Adrenaline GTS is the safer all-rounder with a more traditional, guided feel. The Hoka Arahi 9 is the pick if you want a softer, more rockered ride with a firm support frame on the inner side. Neither is a bad choice for flat feet; the difference is feel.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Brooks Adrenaline GTS</strong> if you want the most proven, predictable stability shoe, plenty of width options, and one pair for running, walking and standing.</li>
          <li><strong>Choose the Hoka Arahi 9</strong> if you like Hoka's cushioned, rolling ride but still need medial support, and your foot fits Hoka's shape.</li>
          <li><strong>Unsure?</strong> Start with the Adrenaline GTS. It is the one we have reviewed first-hand: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">read the full review</a>.</li>
        </ul>
        <p class="muted">Transparency note: this is a research-based comparison. It is built from the manufacturers' descriptions and the general behavior of each model line. I haven't worn the Arahi 9. The Adrenaline GTS has its own hands-on review linked above, but this year's version isn't what that review covers, so check current details on the listing.</p>`
      },
      {
        id: "table", h2: "Side by side",
        html: `        <p>Qualitative comparison only; exact weights, drops and stack heights change between versions, so confirm them on the product page.</p>
${table(["", "Hoka Arahi 9", "Brooks Adrenaline GTS"], [
  ["<strong>Category</strong>", "Stability running shoe", "Stability running shoe"],
  ["<strong>Support approach</strong>", "J-Frame: a firm structure that wraps the inner heel and midfoot", "GuideRails: side supports that limit excess inward roll"],
  ["<strong>Feel underfoot</strong>", "<strong>Softer and more rockered</strong>", "Balanced, a little firmer and more traditional"],
  ["<strong>Stability character</strong>", "Firm frame inside a cushioned platform", "<strong>Guides the whole leg rather than propping the arch</strong>"],
  ["<strong>Width options</strong>", "Offered in more than one width; check availability", "<strong>Historically one of the broadest width ranges</strong>; check availability"],
  ["<strong>First-hand review here</strong>", "No", "<strong>Yes</strong> (earlier version)"]
])}
        <p>Bold marks the cell that looks stronger for flat feet in that row, based on the descriptions above.</p>`
      },
      {
        id: "support", h2: "Support: J-Frame vs. GuideRails",
        html: `        <p>The two shoes solve overpronation in different ways. Hoka's <strong>J-Frame</strong> is a firmer piece of foam shaped like a "J" that runs along the inside of the heel and arch, so the soft midsole around it has something rigid to lean against. The result is a plush shoe that still resists collapsing inward.</p>
        <p>Brooks' <strong>GuideRails</strong> work differently. Instead of pushing up on the arch, they sit beside the heel and limit how far the foot can slide sideways. Your foot stays in a more natural path, and a neutral-moving foot isn't interfered with. Many flat-footed runners find that less intrusive, because it doesn't feel like a ramp under the arch. If you want to understand the categories, read our guide to <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a>.</p>`
      },
      {
        id: "feel", h2: "Cushioning and ride",
        html: `        <p>Hoka shoes generally sit on a taller, softer midsole with a rocker shape that rolls you forward, and the Arahi line follows that pattern while staying lighter than Hoka's maximalist stability option. If you want a softer landing, the Arahi is the more likely to deliver it.</p>
        <p>The Adrenaline GTS is a moderately cushioned shoe. It's softer than firm older stability shoes but lower and more grounded than a Hoka. For how it holds up over months, see the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS review</a>. Whether softer or more grounded is better is mostly personal, though a very soft platform can feel less secure on uneven ground. See <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> for how to weigh the two.</p>`
      },
      {
        id: "fit", h2: "Fit and width",
        html: `        <p>Brooks' fit is typically medium-volume with a slightly accommodating toe box, and the range has long been known for offering several widths. Hoka stability shoes tend to hold the midfoot snugly with a roomy-but-structured front. Because flat feet are often wider and flatter, confirm the width options for both on the listing and use our <a href="/shoe-width-chart/">shoe width chart</a> and <a href="/best-shoes-for-wide-flat-feet/">wide flat-feet picks</a> if you sit between sizes. If you rely on custom or heavy orthotics, check the removable insole in each shoe too; see <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a>.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `${table(["If you...", "Lean toward"], [
  ["Want the most predictable, widely recommended stability shoe", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Prefer a softer, rolling ride with firm inner support", "<strong>Hoka Arahi 9</strong>"],
  ["Need a wider fit or several width choices", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Run mostly short and medium distances at an easy pace", "Either"],
  ["Stand or walk all day", "Either; try both for comfort"]
])}
        <p>If neither feels right, our <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a> and <a href="/best-shoes-for-overpronation/">overpronation picks</a> list more options, and <a href="/shoe-finder/">the shoe finder</a> narrows them down by your needs. For more head-to-heads, browse <a href="/comparisons/">all comparisons</a>, or see <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 vs. Gaviota 5</a>, <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Arahi 9 vs. Hurricane 25</a> and <a href="/guides/is-hoka-arahi-9-good-for-flat-feet/">is the Arahi 9 good for flat feet?</a></p>`
      },
      {
        id: "notes", h2: "Buying notes",
        html: `        <p>Models change yearly. This page compares this version of each shoe; if a newer one has launched, the same logic applies, but check what changed. Whichever you pick, give a new stability shoe a week of shorter wear before long runs, and replace running shoes before the foam is flat. Persistent arch, heel or knee pain deserves a visit to a podiatrist; this page is general information, not medical advice. If you aren't sure you have flat feet at all, start with <a href="/guides/how-to-tell-if-you-have-flat-feet/">how to tell if you have flat feet</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["hokaArahi9", "Hoka Arahi 9 (men's)"], ["brooksAdrenaline", "Brooks Adrenaline GTS"]],
      all: ALL
    },
    faq: [
      { q: "Is the Hoka Arahi 9 or Brooks Adrenaline GTS better for flat feet?", a: "Both are stability shoes designed for overpronation. The Adrenaline GTS is the more proven, versatile choice with more width options; the Arahi 9 suits people who want a softer, rockered Hoka ride with firm medial support." },
      { q: "Is the Hoka Arahi 9 a stability shoe?", a: "Yes. Hoka positions the Arahi as its lightweight stability shoe, using a firm J-Frame structure along the inside of the foot to limit inward roll." },
      { q: "Which is softer, the Arahi 9 or the Adrenaline GTS?", a: "Hoka shoes generally feel softer and more rockered, so the Arahi is likely the plusher of the two. Individual feel varies, so try both if you can." },
      { q: "Do Hoka and Brooks stability shoes work with orthotics?", a: "Both brands generally use removable insoles, so many people swap in custom or over-the-counter orthotics. Check the listing and ask your podiatrist about your specific insert." },
      { q: "Have you worn the Hoka Arahi 9?", a: "No. This comparison is research-based, built from the manufacturer's descriptions and how the model line generally behaves. The Brooks Adrenaline GTS has a separate first-hand review on this site." }
    ]
  },

  /* 2 ------------------------------------------------------------------ */
  {
    lang: "en",
    path: "comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24",
    crumbs: CRUMBS,
    crumbName: "Hoka Gaviota 5 vs. Brooks Beast GTS 24",
    date: DATE,
    title: "Hoka Gaviota 5 vs. Brooks Beast/Ariel GTS 24 Flat Feet",
    description: "Hoka Gaviota 5 vs. Brooks Beast GTS 24 (men's) and Ariel GTS 24 (women's): the two max-support stability shoes for heavy overpronation and flat feet, compared.",
    eyebrow: "Comparison",
    h1: "Hoka Gaviota 5 vs. Brooks Beast GTS 24 (Ariel for Women): Max Support Compared",
    lede: "These are the two shoes to look at when a regular stability shoe doesn't feel like enough. The Hoka Gaviota 5 gives you a very cushioned, framed platform. The Brooks Beast GTS 24 (men's) and Ariel GTS 24 (women's) give you a broad, firm, structured ride built for bigger or heavily overpronating feet. Pick the Gaviota for plush support, the Beast or Ariel for a more planted, structured feel.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Hoka Gaviota 5</strong> if you want the highest level of Hoka support with lots of cushioning, available in both men's and women's versions.</li>
          <li><strong>Choose the Brooks Beast GTS 24 (men's) or Ariel GTS 24 (women's)</strong> if you want a firmer, wider, more structured shoe that's built for a lot of pronation control.</li>
          <li><strong>Check first</strong> that you need this much shoe. Many flat-footed people do better in a regular stability shoe such as the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a>.</li>
        </ul>
        <p class="muted">Transparency note: this is research-based. It draws on the manufacturers' descriptions and the general behavior of each model line. I haven't worn the Gaviota 5, Beast GTS 24 or Ariel GTS 24, so I'm describing character and design, not personal wear experience.</p>`
      },
      {
        id: "table", h2: "At a glance",
        html: `${table(["", "Hoka Gaviota 5", "Brooks Beast / Ariel GTS 24"], [
  ["<strong>Who it's for</strong>", "Overpronators wanting max cushioning with support", "Heavier or heavily overpronating feet wanting maximum structure"],
  ["<strong>Models</strong>", "Men's and women's Gaviota 5", "Beast GTS 24 (men's), Ariel GTS 24 (women's)"],
  ["<strong>Support approach</strong>", "H-Frame: a firm structure that cradles the heel and arch", "GuideRails plus a broad, structured platform"],
  ["<strong>Ride</strong>", "<strong>Plusher and more rockered</strong>", "Firmer, more planted and traditional"],
  ["<strong>Stability feel</strong>", "Wide base, supportive frame", "<strong>Most structured and controlling of the two</strong>"],
  ["<strong>Width choices</strong>", "Check listing", "<strong>Brooks is known for broad width ranges</strong>; check listing"]
])}
        <p>Bold marks the stronger fit for that trait, based on the descriptions above. Weights, drops and stack heights vary by version, so check them on the listing.</p>`
      },
      {
        id: "support", h2: "Support: H-Frame vs. GuideRails",
        html: `        <p>The Gaviota's <strong>H-Frame</strong> is a firm structure that cups the heel and extends along the arch, giving the soft foam above a stiffer skeleton to rest on. Hoka positions it as its most supportive shoe for runners who need help controlling inward roll, wrapped in a deep layer of cushioning.</p>
        <p>The Beast and Ariel rely on Brooks' <strong>GuideRails</strong> (the "GTS" in the name means Go-To Support) and a broad, firm platform. Where the Gaviota feels like a cushioned cradle, the Beast and Ariel tend to feel like a stable foundation. That broader base makes them popular with larger runners and with people whose feet roll in a lot. For background on pronation, read <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a>.</p>`
      },
      {
        id: "ride", h2: "Ride, weight and daily use",
        html: `        <p>Max-support shoes are rarely light. Expect all three to feel substantial. The Gaviota's soft foam and rocker usually make it easier to roll through; the Beast and Ariel are more about steadiness than speed. Both approaches work for walking, work shifts, and easy running. See <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a> if daily wear matters more than running, and <a href="/guides/best-max-support-shoes-for-flat-feet/">our max-support guide</a> for more options.</p>`
      },
      {
        id: "fit", h2: "Fit, width and orthotics",
        html: `        <p>High-support shoes are often bought by people who also need extra room, so confirm width options for your exact model, since they differ between men's and women's versions and change by year. Use the <a href="/shoe-width-chart/">shoe width chart</a> and our <a href="/best-shoes-for-wide-flat-feet/">wide flat-feet picks</a>. If you use a prescription orthotic, check that the removable insole leaves enough depth; our <a href="/best-insoles-for-flat-feet/">insole guide</a> covers aftermarket options.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `${table(["If you...", "Lean toward"], [
  ["Want the softest, most cushioned supportive shoe", "<strong>Hoka Gaviota 5</strong>"],
  ["Want the firmest, most controlling platform", "<strong>Brooks Beast / Ariel GTS 24</strong>"],
  ["Are a heavier runner or walker needing a broad base", "<strong>Brooks Beast / Ariel GTS 24</strong>"],
  ["Have joint sensitivity and want a plush landing", "<strong>Hoka Gaviota 5</strong>"],
  ["Have only mild overpronation", "A regular stability shoe such as the Adrenaline GTS"]
])}
        <p>Related reading: <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">is the Beast GTS 24 good for flat feet?</a>, <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 vs. Gaviota 5</a>, the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi review</a> for a neutral max-cushion alternative, and <a href="/comparisons/">all comparisons</a>.</p>`
      },
      {
        id: "notes", h2: "Buying notes",
        html: `        <p>Models change yearly, so this page covers this version of each shoe. Try on in the afternoon when feet are slightly swollen, leave a thumb's width at the toe, and walk on a hard floor if you can. This is general information, not medical advice; see a podiatrist if you have persistent pain. Not sure whether you need max support? <a href="/guides/how-to-choose-shoes-for-flat-feet/">How to choose shoes for flat feet</a> walks through the decision.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [
        ["hokaGaviota5Men", "Hoka Gaviota 5 (men's)"],
        ["hokaGaviota5Women", "Hoka Gaviota 5 (women's)"],
        ["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"],
        ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"]
      ],
      all: ALL
    },
    faq: [
      { q: "Is the Brooks Ariel the women's version of the Beast?", a: "Yes. Brooks' max-support stability shoe is the Beast GTS 24 for men and the Ariel GTS 24 for women." },
      { q: "Which is better for severe overpronation, Gaviota 5 or Beast GTS 24?", a: "Both are designed for it. The Beast and Ariel feel firmer and more structured; the Gaviota 5 is plusher. Choose by the feel you can tolerate for hours." },
      { q: "Is the Hoka Gaviota 5 a stability shoe?", a: "Yes. It is Hoka's most supportive stability model, using an H-Frame structure with generous cushioning." },
      { q: "Do I need a max-support shoe for flat feet?", a: "Not always. Many people with flat feet do well in a standard stability shoe. Max support is worth trying when a regular stability shoe still lets your arch collapse or your joints ache." },
      { q: "Have you tested these shoes?", a: "No. This is a research-based comparison from manufacturer descriptions and general model-line behavior. I haven't worn them." }
    ]
  },

  /* 3 ------------------------------------------------------------------ */
  {
    lang: "en",
    path: "comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14",
    crumbs: CRUMBS,
    crumbName: "Brooks Adrenaline GTS vs. ASICS GT-2000 14",
    date: DATE,
    title: "Brooks Adrenaline GTS vs. ASICS GT-2000 14: Flat Feet",
    description: "Brooks Adrenaline GTS vs. ASICS GT-2000 14 for flat feet: two classic daily stability trainers compared on support style, feel, fit and who each suits best.",
    eyebrow: "Comparison",
    h1: "Brooks Adrenaline GTS vs. ASICS GT-2000 14: Which Is Better for Flat Feet?",
    lede: "These are the two stability trainers most often put side by side, and for good reason: both are everyday shoes with moderate cushioning and built-in help against inward roll. The Adrenaline GTS guides the foot with side rails and tends to suit more people on width. The GT-2000 14 uses ASICS' own support structure and usually feels a bit firmer and more precise.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Brooks Adrenaline GTS</strong> if you value a forgiving, middle-of-the-road feel and the broadest choice of widths. It is also the one with a hands-on review here: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS review</a>.</li>
          <li><strong>Choose the ASICS GT-2000 14</strong> if you prefer a slightly firmer, more precise stability ride, or if ASICS' fit (for example, the Kayano and Gel line) already works for your foot.</li>
          <li>For most people with flat feet, the better shoe is whichever one fits your foot shape without pressure points.</li>
        </ul>
        <p class="muted">Transparency note: this comparison is research-based, built from the manufacturers' descriptions and general behavior of the model lines. I haven't worn the GT-2000 14. The Adrenaline GTS review on this site covers an earlier version, so confirm current specifications on the listing.</p>`
      },
      {
        id: "table", h2: "Head to head",
        html: `${table(["", "Brooks Adrenaline GTS", "ASICS GT-2000 14"], [
  ["<strong>Category</strong>", "Daily stability trainer", "Daily stability trainer"],
  ["<strong>Support approach</strong>", "GuideRails side supports", "ASICS guidance structure through the midfoot"],
  ["<strong>Feel</strong>", "Softer, more forgiving", "<strong>Slightly firmer, more precise</strong>"],
  ["<strong>Width choices</strong>", "<strong>Typically several</strong>; check listing", "Typically standard and wide; check listing"],
  ["<strong>Versatility</strong>", "<strong>Run, walk, stand</strong>", "Run, walk, stand"],
  ["<strong>Hands-on review here</strong>", "<strong>Yes (earlier version)</strong>", "No"]
])}
        <p>Bold shows the likelier advantage in that row. These are tendencies based on how the lines are described, not measurements.</p>`
      },
      {
        id: "support", h2: "How each one supports a flat foot",
        html: `        <p>The <strong>Adrenaline GTS</strong>'s GuideRails keep the heel and knee from drifting inward by limiting side-to-side movement, rather than lifting the arch. People who dislike a hard feeling under the arch tend to like that.</p>
        <p>ASICS builds guidance into the midsole with a firmer structure on the inner side, a design lineage that also shows up in the <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano</a>. In general that gives the GT-2000 a more noticeable, slightly more corrective sensation than the Adrenaline, which some flat-footed wearers prefer for feeling "held." For a primer on the types, see <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a>.</p>`
      },
      {
        id: "fit", h2: "Fit, width and sizing",
        html: `        <p>Neither shoe fits every foot. Brooks is often described as a slightly roomier, more accommodating fit, while ASICS tends to feel a little more snug and structured through the midfoot. If your arch is low and your foot is wide, check wide options for each and use the <a href="/shoe-width-chart/">width chart</a>. Our <a href="/best-shoes-for-wide-flat-feet/">wide flat-feet guide</a> lists alternatives. Both brands usually have removable insoles, so see <a href="/best-insoles-for-flat-feet/">insoles for flat feet</a> if you use inserts.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `${table(["If you...", "Lean toward"], [
  ["Want a forgiving, balanced stability shoe", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Like a firmer, more structured midfoot", "<strong>ASICS GT-2000 14</strong>"],
  ["Need to check several width options", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Already wear ASICS and like the fit", "<strong>ASICS GT-2000 14</strong>"],
  ["Mainly walk or stand at work", "Either; comfort and fit decide"]
])}
        <p>Want more? See the <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a>, the <a href="/guides/is-asics-gt-2000-14-good-for-flat-feet/">GT-2000 14 flat-feet guide</a>, the matchups <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">GT-2000 14 vs. Hurricane 25</a> and <a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Wave Inspire 22 vs. GT-2000 14</a>, and <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">best stability running shoes for 2026</a>.</p>`
      },
      {
        id: "notes", h2: "Buying notes",
        html: `        <p>Both shoes are updated yearly, so details can change between versions. Rotate between two pairs if you walk or run daily, and replace running shoes when the midsole feels flat. If you have persistent pain, a podiatrist can say whether you need more than a stability shoe. This page is general information, not medical advice. For the bigger picture on picking shoes, see <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [
        ["brooksAdrenaline", "Brooks Adrenaline GTS"],
        ["asicsGt2000Men", "ASICS GT-2000 14 (men's)"],
        ["asicsGt2000Women", "ASICS GT-2000 14 (women's)"]
      ],
      all: ALL
    },
    faq: [
      { q: "Is the Brooks Adrenaline GTS or ASICS GT-2000 14 better for flat feet?", a: "Both are daily stability trainers suited to flat feet. The Adrenaline GTS usually feels more forgiving and offers more widths; the GT-2000 14 tends to feel firmer and more structured. Fit usually decides." },
      { q: "Is the ASICS GT-2000 14 a stability shoe?", a: "Yes. The GT-2000 is ASICS' mainstream stability trainer, with a guidance structure meant to limit inward roll." },
      { q: "Can I walk all day in either shoe?", a: "Many people do. Both have moderate cushioning and support, so they work for walking and standing as well as running. Try them for a week of shorter wear first." },
      { q: "Which has more width options?", a: "Brooks has historically offered a broad range of widths, but both brands change their ranges. Check the current listing for your size." },
      { q: "Have you worn the GT-2000 14?", a: "No. This comparison is research-based. The Adrenaline GTS has a separate first-hand review, but the GT-2000 14 was not wear-tested." }
    ]
  },

  /* 4 ------------------------------------------------------------------ */
  {
    lang: "en",
    path: "comparisons/asics-gt-2000-14-vs-saucony-hurricane-25",
    crumbs: CRUMBS,
    crumbName: "ASICS GT-2000 14 vs. Saucony Hurricane 25",
    date: DATE,
    title: "ASICS GT-2000 14 vs. Saucony Hurricane 25 for Flat Feet",
    description: "ASICS GT-2000 14 or Saucony Hurricane 25 for flat feet? Mainstream stability vs. a plusher, more cushioned stability shoe, compared by support, feel and fit.",
    eyebrow: "Comparison",
    h1: "ASICS GT-2000 14 vs. Saucony Hurricane 25: Which Is Better for Flat Feet?",
    lede: "The GT-2000 14 is a mainstream, moderately cushioned stability trainer. The Saucony Hurricane 25 is the plusher option, built around a softer cushioning foam with medial support. If you want steady, no-nonsense guidance, lean ASICS. If you want a cushioned feel while still resisting inward roll, lean Saucony.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the ASICS GT-2000 14</strong> if you want a balanced, slightly firmer stability shoe for everyday running, walking and work.</li>
          <li><strong>Choose the Saucony Hurricane 25</strong> if you want more softness underfoot and are happy to trade some firmness for comfort.</li>
        </ul>
        <p class="muted">Transparency note: this is research-based. I've built it from the manufacturers' descriptions and how each model line generally behaves; I haven't worn the GT-2000 14 or Hurricane 25. The Saucony family is represented on this site by the <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide review</a>, which is a different model.</p>`
      },
      {
        id: "table", h2: "Side by side",
        html: `${table(["", "ASICS GT-2000 14", "Saucony Hurricane 25"], [
  ["<strong>Category</strong>", "Mainstream stability trainer", "Cushioned stability trainer"],
  ["<strong>Support approach</strong>", "ASICS guidance structure", "Medial support built into a soft PWRRUN-family foam"],
  ["<strong>Feel</strong>", "<strong>Balanced, a bit firmer</strong>", "Softer, more cushioned"],
  ["<strong>Best use</strong>", "Daily running and walking", "Longer easy miles, days on your feet"],
  ["<strong>Width choices</strong>", "Check listing", "Check listing"],
  ["<strong>Men's and women's</strong>", "Both available", "Both available"]
])}
        <p>These are general tendencies, not measurements. Check weights, drops and stack heights on the product page for this version.</p>`
      },
      {
        id: "support", h2: "Two ways to stay stable",
        html: `        <p>ASICS positions the GT-2000 as its dependable daily stability shoe: a structured midfoot that discourages the arch from collapsing, under a moderate layer of cushioning. It's the shoe in the lineup that sits between the cushioned <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano</a> and neutral trainers.</p>
        <p>Saucony's Hurricane is the brand's most cushioned stability shoe. It pairs a soft, springy foam with medial support to resist inward roll. The Hurricane tends to feel less like a structured brace and more like a soft shoe that quietly keeps you aligned. Which approach is better depends on whether you want to feel the support or forget about it. Read <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> for more on that tradeoff.</p>`
      },
      {
        id: "fit", h2: "Fit and daily comfort",
        html: `        <p>Saucony tends to have a roomy-to-accommodating toe box and a plush heel; ASICS often feels more snug through the midfoot. Flat feet can be wider and flatter, so check widths on the listing before ordering, and use the <a href="/shoe-width-chart/">width chart</a> to pick a size. For all-day standing, a softer shoe may feel better by hour eight but can feel less stable on uneven ground. If you use inserts, see <a href="/best-insoles-for-flat-feet/">best insoles</a>.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `${table(["If you...", "Lean toward"], [
  ["Want firm, dependable guidance", "<strong>ASICS GT-2000 14</strong>"],
  ["Want a cushioned stability shoe for longer, easier miles", "<strong>Saucony Hurricane 25</strong>"],
  ["Have sore joints and want a softer landing", "<strong>Saucony Hurricane 25</strong>"],
  ["Prefer a more precise, structured midfoot", "<strong>ASICS GT-2000 14</strong>"],
  ["Are choosing a work shoe for long shifts", "Try both; comfort decides"]
])}
        <p>More to read: <a href="/guides/is-saucony-hurricane-25-good-for-flat-feet/">is the Hurricane 25 good for flat feet?</a>, <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Arahi 9 vs. Hurricane 25</a>, <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Adrenaline GTS vs. GT-2000 14</a>, <a href="/best-shoes-for-overpronation/">best shoes for overpronation</a>, and <a href="/comparisons/">all comparisons</a>.</p>`
      },
      {
        id: "notes", h2: "Buying notes",
        html: `        <p>Models are updated often, so this page speaks to this version of each shoe. Break new shoes in gradually, and see <a href="/guides/running-with-flat-feet/">running with flat feet</a> for how to build mileage. If symptoms continue, speak to a podiatrist. This page is general information, not medical advice. Unsure which category you need? Try <a href="/shoe-finder/">the shoe finder</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [
        ["asicsGt2000Men", "ASICS GT-2000 14 (men's)"],
        ["asicsGt2000Women", "ASICS GT-2000 14 (women's)"],
        ["sauconyHurricane25Men", "Saucony Hurricane 25 (men's)"],
        ["sauconyHurricane25Women", "Saucony Hurricane 25 (women's)"]
      ],
      all: ALL
    },
    faq: [
      { q: "Is the ASICS GT-2000 14 or Saucony Hurricane 25 better for flat feet?", a: "Both are stability shoes that suit flat feet. The GT-2000 14 feels more balanced and structured; the Hurricane 25 feels softer and more cushioned. Pick by how much softness you want." },
      { q: "Is the Saucony Hurricane a stability shoe?", a: "Yes. It's Saucony's cushioned stability shoe, with medial support to limit inward roll." },
      { q: "Which is more cushioned?", a: "The Hurricane 25 is generally the plusher shoe, while the GT-2000 14 is a more moderate, slightly firmer ride." },
      { q: "Are both available in men's and women's versions?", a: "Yes, both are made in men's and women's models. Check the listing for the width options available in your size." },
      { q: "Have you worn them?", a: "No. This is a research-based comparison from manufacturer descriptions and general model-line behavior." }
    ]
  },

  /* 5 ------------------------------------------------------------------ */
  {
    lang: "en",
    path: "comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts",
    crumbs: CRUMBS,
    crumbName: "New Balance 860 v14 vs. Brooks Adrenaline GTS",
    date: DATE,
    title: "New Balance 860 v14 vs. Brooks Adrenaline GTS Flat Feet",
    description: "New Balance 860 v14 vs. Brooks Adrenaline GTS for flat feet: medial post vs. GuideRails stability, cushioning feel, width choices and who should buy which.",
    eyebrow: "Comparison",
    h1: "New Balance 860 v14 vs. Brooks Adrenaline GTS: Which Is Better for Flat Feet?",
    lede: "New Balance is known for width options and the Brooks Adrenaline GTS for guided stability; here they meet in the same category. The 860 v14 uses a medial post with Fresh Foam X cushioning for a structured, supportive feel. The Adrenaline GTS uses GuideRails and generally feels a little more forgiving. Wide-footed buyers should look hard at both.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the New Balance 860 v14</strong> if width and a more traditional, post-supported stability feel matter most.</li>
          <li><strong>Choose the Brooks Adrenaline GTS</strong> if you want a flexible all-rounder for running, walking and standing, with a first-hand review to read: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS review</a>.</li>
        </ul>
        <p class="muted">Transparency note: this is a research-based comparison, built from the manufacturers' descriptions and general behavior of each model line. I haven't worn the 860 v14. The Adrenaline GTS review on this site covers an earlier version. For New Balance in the walking and daily wear category, see our <a href="/shoe-reviews/new-balance-928-review/">928 review</a> and <a href="/shoe-reviews/new-balance-990-review/">990 review</a>.</p>`
      },
      {
        id: "table", h2: "Head to head",
        html: `${table(["", "New Balance 860 v14", "Brooks Adrenaline GTS"], [
  ["<strong>Category</strong>", "Stability running shoe", "Stability running shoe"],
  ["<strong>Support approach</strong>", "Medial post with Fresh Foam X cushioning", "GuideRails side supports"],
  ["<strong>Feel</strong>", "<strong>More structured, traditional</strong>", "Smoother, more forgiving"],
  ["<strong>Width choices</strong>", "<strong>New Balance is known for multiple widths</strong>; check listing", "Typically several; check listing"],
  ["<strong>Linked models</strong>", "Men's model linked below", "Single model linked below"],
  ["<strong>Hands-on review here</strong>", "No", "<strong>Yes (earlier version)</strong>"]
])}
        <p>Bold marks the likely stronger side in that row, based on descriptions. Specs such as weight and drop change by version, so check the listing.</p>`
      },
      {
        id: "support", h2: "Medial post vs. GuideRails",
        html: `        <p>A <strong>medial post</strong> is a denser piece of foam on the inner side of the midsole. It props up the arch side of the foot and slows inward roll. This is the older, more direct approach, and it gives a noticeable feeling of being held. The 860 line has long been New Balance's classic stability shoe, and the v14 keeps that identity alongside Fresh Foam X cushioning.</p>
        <p><strong>GuideRails</strong> don't push up under the arch. They limit how far the heel and knee can wander sideways, which tends to feel less intrusive. People who have had hot spots or arch pressure from posted shoes sometimes prefer it. For a clear breakdown, read <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> and <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a>.</p>`
      },
      {
        id: "fit", h2: "Fit and width",
        html: `        <p>Width is New Balance's calling card, with ranges that have often gone beyond standard and wide. Brooks is also strong here. Because flat feet are frequently wide, check what each listing offers in your size before comparing anything else, and see the <a href="/shoe-width-chart/">shoe width chart</a> and <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a>. If you wear a custom orthotic, check how deep the removable insole is; <a href="/best-insoles-for-flat-feet/">insole picks</a> are there if you only need a replacement.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `${table(["If you...", "Lean toward"], [
  ["Want a firmer, post-style stability feel", "<strong>New Balance 860 v14</strong>"],
  ["Want a smoother, more forgiving feel", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Need the widest choice of widths", "Check both; New Balance is a strong candidate"],
  ["Mostly walk or stand at work", "Either; try for comfort"],
  ["Want a hands-on review before buying", "<strong>Brooks Adrenaline GTS</strong>"]
])}
        <p>Related: <a href="/guides/is-new-balance-860-v14-good-for-flat-feet/">is the 860 v14 good for flat feet?</a>, <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a>, <a href="/best-running-shoes-flat-feet/">best running shoes</a>, <a href="/guides/best-stability-shoe-brands-for-flat-feet/">best stability shoe brands</a>, and <a href="/comparisons/">all comparisons</a>.</p>`
      },
      {
        id: "notes", h2: "Buying notes",
        html: `        <p>Both shoes are revised yearly, so this page is about this version only. Shop in the afternoon, wear your usual socks, and walk around on a hard floor. Replace running shoes before the foam flattens. For ongoing pain, see a podiatrist; this page is general information, not medical advice. If you're still deciding on the whole approach, read <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["nb860v14", "New Balance 860 v14 (men's)"], ["brooksAdrenaline", "Brooks Adrenaline GTS"]],
      all: ALL
    },
    faq: [
      { q: "Is the New Balance 860 v14 or Brooks Adrenaline GTS better for flat feet?", a: "Both are stability shoes for overpronation. The 860 v14 has a more structured, medial-post feel and New Balance's width reputation; the Adrenaline GTS feels smoother and more forgiving. Fit decides." },
      { q: "Is the New Balance 860 a stability shoe?", a: "Yes. The 860 is New Balance's classic stability running shoe, using a medial post and Fresh Foam X cushioning." },
      { q: "Which is better for wide feet?", a: "Both brands are known for width options, with New Balance especially so. Check the current listing for the widths offered in your size." },
      { q: "Can I use my own orthotics in these shoes?", a: "Both generally have removable insoles that can be swapped for orthotics. Check the listing and ask your podiatrist." },
      { q: "Have you worn the 860 v14?", a: "No. This is research-based, drawn from manufacturer descriptions and how the 860 line generally behaves." }
    ]
  }
];

module.exports = { PAGES };
