/*
 * New English pages (batch 4) built by scripts/gen-reference-pages.js.
 * Research-based: none of the shoes here were wear-tested by the author.
 */
"use strict";

const { table } = require("./reference-tables");
const DATE = "2026-12-12";

const NOTE = (what) => `        <p class="muted">Research-based: ${what} Everything here comes from the manufacturers' descriptions and the general behavior of each model line. Models change yearly, so this applies to this version; check current widths and sizes on the listing. This is general information, not medical advice.</p>`;

const PAGES = [
  {
    lang: "en",
    path: "comparisons/vionic-tide-ii-vs-birkenstock-arizona",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "Vionic Tide II vs. Birkenstock Arizona",
    date: DATE,
    title: "Vionic Tide II vs. Birkenstock Arizona for Flat Feet",
    description: "Toe-post or two-strap? How the women's Vionic Tide II and Birkenstock Arizona compare for flat feet: support, fit, break-in and who should buy which.",
    eyebrow: "Comparison",
    h1: "Vionic Tide II vs. Birkenstock Arizona: Which Sandal Is Better for Flat Feet?",
    lede: "Both sandals have a contoured footbed, but they hold your foot differently. The Vionic Tide II is a women's toe-post sandal with an orthotic-style footbed. The Birkenstock Arizona is a two-strap sandal with a deep cork-latex footbed. If you dislike a strap between your toes, the Arizona is the easier fit; if you want a lighter, more flexible sandal, try the Tide II.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Birkenstock Arizona</strong> if you want a firm, structured footbed, adjustable straps, and a sandal that molds to your foot over time.</li>
          <li><strong>Choose the Vionic Tide II</strong> if you prefer a toe-post (flip-flop style) sandal but want arch support in it, and you want something lighter and more flexible. It is a women's style.</li>
          <li>Neither replaces a supportive shoe for long walks. For all-day wear, see <a href="/best-sandals-for-flat-feet/">best sandals for flat feet</a>.</li>
        </ul>
${NOTE("I'm describing both sandals from what the brands say about them, and I haven't worn either one.")}`
      },
      {
        id: "table", h2: "Side by side",
        html: `${table(["", "Vionic Tide II", "Birkenstock Arizona"], [
          ["Style", "Toe-post sandal", "Two-strap sandal"],
          ["Footbed", "Contoured, orthotic-style", "<strong>Deeper, firmer cork-latex footbed</strong>"],
          ["Foot hold", "Toe post", "<strong>Two adjustable buckle straps</strong>"],
          ["Weight and flex", "<strong>Lighter, more flexible</strong>", "Heavier, firmer"],
          ["Break-in", "<strong>Usually short</strong>", "Longer, the footbed molds over weeks"],
          ["Sizing", "Women's only", "<strong>Men's and women's, regular and narrow widths</strong>"],
          ["Best for", "Casual days, travel, around the house", "Errands, light walking, warm-weather days"]
        ])}`
      },
      {
        id: "support", h2: "How each one supports a flat foot",
        html: `        <p>The <strong>Arizona</strong> relies on its footbed: a raised arch area, a deep heel cup and a firm base. Two straps let you tighten it across the forefoot and instep so the foot stays seated on the arch instead of sliding forward. Many people with flat feet find the contour pushy at first, so give it time before judging. A very high, rigid arch can also feel uncomfortable on a flexible, fully collapsed foot. <a href="/guides/are-birkenstocks-good-for-flat-feet/">Our Birkenstock guide for flat feet</a> has a quick check for your foot type.</p>
        <p>The <strong>Tide II</strong> is built around a toe post. That style keeps the foot in place by gripping with the toes, which some people find tiring and some with big-toe or forefoot pain avoid altogether. The footbed has arch support and a heel cup, which makes it a step up from a flat flip-flop. It is generally less structured than the Arizona.</p>
        <p>If you aren't sure whether you need a firmer or gentler arch, our <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> guide explains the trade-off.</p>`
      },
      {
        id: "fit", h2: "Fit, straps and daily comfort",
        html: `        <ul>
          <li><strong>Straps:</strong> the Arizona's buckles let you adjust for swelling or a wider forefoot. The Tide II has no strap adjustment, so it depends on the toe post being comfortable for you.</li>
          <li><strong>Width:</strong> flat feet are often wider. The Arizona is offered in more than one width, so check what the listing shows. See our <a href="/shoe-width-chart/">shoe width chart</a> and <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a>.</li>
          <li><strong>Break-in:</strong> expect the Arizona to feel firm and slightly odd at first. The Tide II usually feels comfortable sooner.</li>
          <li><strong>Walking distance:</strong> both are fine for short trips. Neither has the heel and midfoot control of a sneaker, so don't plan a long day of sightseeing in either.</li>
        </ul>
        <p>Full review of the Arizona: <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona</a>. A softer option: <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a>. More recovery picks: <a href="/guides/best-recovery-sandals-and-slides-for-flat-feet/">best recovery sandals and slides</a>.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `${table(["If you...", "Pick"], [
          ["Dislike anything between your toes", "<strong>Birkenstock Arizona</strong>"],
          ["Want a sandal you can tighten or loosen", "<strong>Birkenstock Arizona</strong>"],
          ["Want a lighter, flexible sandal with some arch support", "<strong>Vionic Tide II</strong>"],
          ["Need men's sizing", "<strong>Birkenstock Arizona</strong>"],
          ["Want a quick break-in", "<strong>Vionic Tide II</strong>"],
          ["Need the firmest support", "<strong>Birkenstock Arizona</strong>"]
        ])}`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["vionicTide2", "Vionic Tide II (women's)"], ["birkenstockArizona", "Birkenstock Arizona"]],
      all: ["/best-sandals-for-flat-feet/", "See every pick in Best Sandals for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is the Vionic Tide II or Birkenstock Arizona better for flat feet?", a: "For firmer, more structured arch support and strap adjustment, the Birkenstock Arizona. For a lighter toe-post sandal with arch support and a quicker break-in, the Vionic Tide II." },
      { q: "Is the Vionic Tide II a women's sandal only?", a: "Yes, the Tide II is sold as a women's sandal. The Arizona comes in both men's and women's sizing." },
      { q: "Do I need to break in the Birkenstock Arizona?", a: "Usually yes. The cork-latex footbed is firm at first and molds to your foot over weeks. Start with a few hours a day." },
      { q: "Can I walk long distances in either sandal?", a: "Not ideally. Both suit short walks and casual days. For long walks, a supportive shoe is a better choice. See our guide to <a href=\"/best-walking-shoes-flat-feet/\">walking shoes for flat feet</a>." }
    ]
  },

  {
    lang: "en",
    path: "guides/best-stability-running-shoes-for-flat-feet-2026",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Best Stability Running Shoes for Flat Feet (2026)",
    date: DATE,
    title: "Best Stability Running Shoes for Flat Feet (2026)",
    description: "Stability running shoes for flat feet in 2026: Hoka Arahi 9 and Gaviota 5, Brooks Beast and Ariel GTS 24, Mizuno Wave Inspire 22, ASICS GT-2000 14 and more.",
    eyebrow: "Flat Feet Academy",
    h1: "Best Stability Running Shoes for Flat Feet (2026)",
    lede: "For most runners with flat feet who overpronate, a stability shoe is the right starting point. For a lighter, more modern feel, start with the Hoka Arahi 9. For more cushioning with support, the Hoka Gaviota 5 or Saucony Hurricane 25. For traditional guidance, the Brooks Adrenaline GTS or ASICS GT-2000 14. Only the Adrenaline GTS has been worn by me.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Best all-rounder:</strong> <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a>, the one shoe here I've actually run in.</li>
          <li><strong>Lightest feel:</strong> Hoka Arahi 9.</li>
          <li><strong>Softest ride with support:</strong> Hoka Gaviota 5 and Saucony Hurricane 25.</li>
          <li><strong>Most structured:</strong> Brooks Beast / Ariel GTS 24 and <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>.</li>
          <li><strong>Firmer, traditional stability:</strong> ASICS GT-2000 14, Mizuno Wave Inspire 22 and New Balance 860 v14.</li>
        </ul>
${NOTE("apart from the Adrenaline GTS, I haven't worn these shoes.")}`
      },
      {
        id: "table", h2: "The shoes at a glance",
        html: `${table(["Shoe", "Support approach", "Feel", "Best for"], [
          ["Hoka Arahi 9", "J-Frame firmer foam on the inside", "<strong>Light, responsive</strong>", "Mild to moderate overpronation, daily miles"],
          ["Hoka Gaviota 5", "H-Frame, wide base", "Plush, high cushioning", "Long runs, heavier runners"],
          ["Brooks Adrenaline GTS", "GuideRails", "Balanced", "Most flat-footed runners"],
          ["Brooks Beast / Ariel GTS 24", "GuideRails, wide base", "Firm, protective", "Heavier runners, severe flat feet"],
          ["ASICS GT-2000 14", "Guidance structure", "Moderate", "Daily training"],
          ["Mizuno Wave Inspire 22", "Wave plate", "<strong>Firmer, springy</strong>", "Runners who like a firm ride"],
          ["New Balance 860 v14", "Medial post", "Moderate, familiar", "Daily training, wider fits"],
          ["Saucony Hurricane 25", "Medial support, plush foam", "Soft, cushioned", "Long runs, cushioning lovers"],
          ["ASICS Gel-Kayano", "Structured guidance", "Firm, supportive", "Moderate to severe overpronation"]
        ])}`
      },
      {
        id: "picks", h2: "The picks, one by one",
        html: `        <h3>Hoka Arahi 9 (men's link)</h3>
        <p>Hoka's lighter stability shoe, using a firmer inner-side foam section (J-Frame) in place of a rigid plastic post. It tends to feel more modern and less corrective than traditional stability shoes. A good place to start for mild to moderate overpronation. The linked model is the men's version.</p>
        <h3>Hoka Gaviota 5 (men's and women's)</h3>
        <p>A more cushioned stability option using Hoka's H-Frame, a supportive structure around the heel. Pick it if you want a plush, protective shoe for long runs.</p>
        <h3>Brooks Adrenaline GTS</h3>
        <p>The one I've worn. It uses GuideRails to limit excess inward roll without feeling stiff, and it's my default recommendation for flat feet. Read the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">full review</a>.</p>
        <h3>Brooks Beast GTS 24 (men's) and Ariel GTS 24 (women's)</h3>
        <p>Brooks' maximum-support stability shoes: a wide base, GuideRails, and a more structured feel, aimed at heavier runners and people with severe flat feet. See the <a href="/guides/best-max-support-shoes-for-flat-feet/">max-support guide</a>.</p>
        <h3>ASICS GT-2000 14 (men's and women's)</h3>
        <p>The everyday stability shoe in ASICS' line, with a guidance structure meant to keep the foot tracking straight. A step down in structure from the Gel-Kayano, and often easier to live with.</p>
        <h3>Mizuno Wave Inspire 22 (men's and women's)</h3>
        <p>Mizuno's stability shoe built around its Wave plate. It usually feels firmer and springier than Hoka or Saucony options. Try it if you like a more connected ride.</p>
        <h3>New Balance 860 v14 (men's link)</h3>
        <p>A classic medial-post stability shoe with Fresh Foam X cushioning. Check the listing for width options, since New Balance often offers several. The linked model is the men's version.</p>
        <h3>Saucony Hurricane 25 (men's and women's)</h3>
        <p>Saucony's cushioned stability shoe with medial support and a soft foam. A good fit if you want support without a firm ride. The <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> is the lighter option from the same brand.</p>
        <h3>ASICS Gel-Kayano</h3>
        <p>The most structured shoe in this list, built for moderate to severe overpronation. Read the <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano review</a>. Women looking for value should check the <a href="/guides/is-asics-gel-kayano-31-good-for-flat-feet/">Gel-Kayano 31</a>: no longer the newest Kayano, so often cheaper, with ASICS' softer 4D Guidance support.</p>
        <h3>Brooks Addiction GTS 15</h3>
        <p>Brooks' max-support shoe, with GuideRails, a broad firm base and wide and extra-wide sizes. Pick it over the Adrenaline when your arches collapse fully. See <a href="/guides/is-brooks-addiction-gts-15-good-for-flat-feet/">is the Brooks Addiction GTS 15 good for flat feet?</a></p>`
      },
      {
        id: "choose", h2: "How to choose between them",
        html: `        <ol>
          <li><strong>How much do you overpronate?</strong> Mild: Arahi 9 or GT-2000 14. Moderate: Adrenaline GTS, Wave Inspire 22 or 860 v14. Severe: Beast / Ariel GTS 24 or Gel-Kayano.</li>
          <li><strong>How much cushioning do you want?</strong> More: Gaviota 5 or Hurricane 25. Less: Wave Inspire 22 or GT-2000 14.</li>
          <li><strong>What width do you need?</strong> Flat feet are often wider. Check the listing for wide options and use the <a href="/shoe-width-chart/">shoe width chart</a>.</li>
          <li><strong>Do you need an insole too?</strong> If your arch still aches, try <a href="/shoe-reviews/superfeet-green-review/">Superfeet Green</a> or see <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a>.</li>
        </ol>
        <p>Not sure whether you need stability at all? Read <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> and <a href="/guides/running-with-flat-feet/">running with flat feet</a>. For a ranked list across the site, see <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a>, or compare brands in <a href="/guides/best-stability-shoe-brands-for-flat-feet/">best stability shoe brands</a>.</p>`
      },
      {
        id: "compare", h2: "Head-to-head comparisons",
        html: `        <ul>
          <li><a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Hoka Arahi 9 vs. Brooks Adrenaline GTS</a></li>
          <li><a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Hoka Arahi 9 vs. Hoka Gaviota 5</a></li>
          <li><a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5 vs. Brooks Beast GTS 24</a></li>
          <li><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS vs. ASICS GT-2000 14</a></li>
          <li><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 vs. Saucony Hurricane 25</a></li>
          <li><a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Mizuno Wave Inspire 22 vs. ASICS GT-2000 14</a></li>
        </ul>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["hokaArahi9", "Hoka Arahi 9 (men's)"], ["hokaGaviota5Men", "Hoka Gaviota 5 Men's"], ["hokaGaviota5Women", "Hoka Gaviota 5 Women's"], ["brooksAdrenaline", "Brooks Adrenaline GTS"], ["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"], ["asicsGt2000Men", "ASICS GT-2000 14 Men's"], ["asicsGt2000Women", "ASICS GT-2000 14 Women's"], ["mizunoInspire22Men", "Mizuno Wave Inspire 22 Men's"], ["mizunoInspire22Women", "Mizuno Wave Inspire 22 Women's"], ["nb860v14", "New Balance 860 v14 (men's)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 Men's"], ["sauconyHurricane25Women", "Saucony Hurricane 25 Women's"], ["asicsGelKayano", "ASICS Gel-Kayano"], ["asicsKayano31Women", "ASICS Gel-Kayano 31 (women's)"], ["brooksAddictionGts15", "Brooks Addiction GTS 15 (men's)"]],
      all: ["/best-running-shoes-flat-feet/", "See every pick in Best Running Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What is the best stability running shoe for flat feet?", a: "For most people, the Brooks Adrenaline GTS, the only shoe here I've worn. If you want something lighter, try the Hoka Arahi 9. For more cushioning, the Gaviota 5 or Hurricane 25." },
      { q: "Do all flat-footed runners need a stability shoe?", a: "No. Stability shoes help most when flat feet come with overpronation. Some runners with flat feet do fine in neutral shoes with a supportive insole." },
      { q: "Which stability shoe has the most cushioning?", a: "The Hoka Gaviota 5 and Saucony Hurricane 25 are the most cushioned options on this list, according to the manufacturers' descriptions." },
      { q: "Which is best for severe flat feet?", a: "The Brooks Beast GTS 24 (men's) or Ariel GTS 24 (women's), or the ASICS Gel-Kayano, which are the most structured shoes here." },
      { q: "Have you tested all of these?", a: "No. I've only worn the Adrenaline GTS. The rest are research-based, so check current fit and width details on the listing before buying." }
    ]
  },

  {
    lang: "en",
    path: "guides/best-max-support-shoes-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Best Max-Support Shoes for Flat Feet",
    date: DATE,
    title: "Best Max-Support Shoes for Severe Flat Feet",
    description: "Max-support shoes for severe flat feet and heavier runners: Brooks Beast, Ariel and Addiction GTS, Hoka Gaviota 5, Saucony Hurricane 25, Kayano and Bondi.",
    eyebrow: "Flat Feet Academy",
    h1: "Best Max-Support Shoes for Severe Flat Feet and Heavier Runners",
    lede: "If your arches collapse heavily or you're a heavier runner, you want a wide base, a structured heel and a firm inner side. The Brooks Beast GTS 24 (men's) and Ariel GTS 24 (women's) are built for this. The Hoka Gaviota 5, Saucony Hurricane 25 and ASICS Gel-Kayano are good alternatives, and the Hoka Bondi suits walking and standing.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Most support:</strong> Brooks Beast GTS 24 (men's) or Ariel GTS 24 (women's).</li>
          <li><strong>Max support in wide and extra-wide:</strong> <a href="/guides/is-brooks-addiction-gts-15-good-for-flat-feet/">Brooks Addiction GTS 15</a>.</li>
          <li><strong>Softer max support:</strong> Hoka Gaviota 5 or Saucony Hurricane 25.</li>
          <li><strong>Firm, structured feel:</strong> <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>.</li>
          <li><strong>Maximum cushioning for walking and standing:</strong> <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>.</li>
        </ul>
${NOTE("these shoes are described from the manufacturers' information, and I haven't worn them.")}`
      },
      {
        id: "table", h2: "Max-support picks compared",
        html: `${table(["Shoe", "How it supports", "Feel", "Best for"], [
          ["Brooks Beast / Ariel GTS 24", "<strong>Wide base plus GuideRails</strong>", "Firm, protective", "Severe flat feet, heavier runners"],
          ["<a href=\"/guides/is-brooks-addiction-gts-15-good-for-flat-feet/\">Brooks Addiction GTS 15</a>", "GuideRails, broad firm base", "Firm, steady", "Heavy overpronation, walking, wide feet"],
          ["Hoka Gaviota 5", "H-Frame, wide platform", "Plush", "Long runs with support"],
          ["Saucony Hurricane 25", "Medial support, wide base", "Soft, cushioned", "Cushioning plus support"],
          ["ASICS Gel-Kayano", "Structured guidance", "Firm", "Moderate to severe overpronation"],
          ["Hoka Bondi", "Very wide platform, no dedicated stability system", "<strong>Most cushioned</strong>", "Walking, standing on hard floors"]
        ])}`
      },
      {
        id: "what", h2: "What \"max support\" actually means",
        html: `        <p>It is not a single feature. In practice, max-support shoes share four traits: a wide platform that resists tipping, a firm heel area that holds the back of the foot, a stiffer or denser inner side of the midsole to slow inward roll, and enough cushioning to keep the ride from feeling harsh. Brands get there differently: guide rails at Brooks, a frame structure at Hoka, medial foam at Saucony.</p>
        <p>The risk is overdoing it. If your flat feet are mild and flexible, a max-support shoe can feel overly stiff. Read <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> first, and see <a href="/best-shoes-for-overpronation/">best shoes for overpronation</a>.</p>`
      },
      {
        id: "picks", h2: "The picks",
        html: `        <h3>Brooks Beast GTS 24 and Ariel GTS 24</h3>
        <p>The Beast is Brooks' men's max-support model and the Ariel is the women's. Both use GuideRails and a broad base. They are built for runners who need more control than the standard <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a>, which I've worn and is a gentler shoe. Check the listing for wide options.</p>
        <h3>Brooks Addiction GTS 15</h3>
        <p>Brooks' other max-support shoe, and a long-time favorite for walking and standing all day as well as easy runs. GuideRails and a broad, firm base limit inward roll, and it usually comes in wide and extra-wide. Full answer: <a href="/guides/is-brooks-addiction-gts-15-good-for-flat-feet/">is the Brooks Addiction GTS 15 good for flat feet?</a></p>
        <h3>Hoka Gaviota 5</h3>
        <p>A high-cushion stability shoe with Hoka's H-Frame. It tends to feel softer than the Beast. Available in men's and women's versions.</p>
        <h3>Saucony Hurricane 25</h3>
        <p>A cushioned stability shoe aimed at runners who want plush foam with medial support. Men's and women's versions are available.</p>
        <h3>ASICS Gel-Kayano</h3>
        <p>A long-standing structured stability shoe. Read the <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano review</a>, our <a href="/guides/is-asics-gel-kayano-31-good-for-flat-feet/">Gel-Kayano 31 guide</a> (women's link, often discounted) and the <a href="/comparisons/asics-gel-kayano-vs-hoka-bondi/">Gel-Kayano vs. Hoka Bondi</a> comparison.</p>
        <h3>Hoka Bondi</h3>
        <p>Not a stability shoe in the strict sense, but its very wide, tall platform feels stable and is a favorite for people who spend long hours on hard floors. See the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi review</a>.</p>
        <p>For lighter stability options, go back to <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">best stability running shoes for flat feet</a>. New Balance also makes two rollbar shoes; <a href="/comparisons/new-balance-928-vs-new-balance-1540/">how the 928 and 1540 compare</a> covers both.</p>`
      },
      {
        id: "tips", h2: "Fit tips for heavier or wider feet",
        html: `        <ul>
          <li><strong>Size by width first.</strong> A wider foot often needs a wide option more than a longer size. See the <a href="/shoe-width-chart/">shoe width chart</a> and <a href="/best-shoes-for-wide-flat-feet/">wide flat feet picks</a>.</li>
          <li><strong>Replace them on time.</strong> Heavier runners compress midsoles faster. When the foam feels flat or the shoe leans, it is time for a new pair.</li>
          <li><strong>Add an insole only if needed.</strong> Try the shoe on its own first. If you still need more, see <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a> and <a href="/guides/how-long-do-insoles-last/">how long insoles last</a>.</li>
          <li><strong>Get checked for persistent pain.</strong> If your feet or knees keep hurting, see a podiatrist rather than relying on shoes alone.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"], ["hokaGaviota5Men", "Hoka Gaviota 5 Men's"], ["hokaGaviota5Women", "Hoka Gaviota 5 Women's"], ["sauconyHurricane25Men", "Saucony Hurricane 25 Men's"], ["sauconyHurricane25Women", "Saucony Hurricane 25 Women's"], ["brooksAddictionGts15", "Brooks Addiction GTS 15 (men's)"], ["asicsGelKayano", "ASICS Gel-Kayano"], ["asicsKayano31Women", "ASICS Gel-Kayano 31 (women's)"], ["hokaBondi", "Hoka Bondi"]],
      all: ["/best-shoes-for-overpronation/", "See every pick in Best Shoes for Overpronation &rarr;"]
    },
    faq: [
      { q: "What is the best shoe for severe flat feet?", a: "A max-support stability shoe such as the Brooks Beast GTS 24 (men's) or Ariel GTS 24 (women's), or the ASICS Gel-Kayano. Fit and width matter as much as the model." },
      { q: "Are max-support shoes good for heavier runners?", a: "Often, yes. A wide base, firm heel and strong inner-side support help control motion. Heavier runners should also replace them sooner." },
      { q: "Is the Hoka Bondi a stability shoe?", a: "Not strictly. It has no dedicated stability system, but its wide platform feels stable. It is better for walking and standing than for correcting overpronation." },
      { q: "Can max-support shoes be too much?", a: "Yes. With mild, flexible flat feet, a very structured shoe can feel stiff. A lighter stability shoe like the Adrenaline GTS may be more comfortable." },
      { q: "Have you worn all of these?", a: "No, this page is research-based. Check current widths and sizes on the listing." }
    ]
  },

  {
    lang: "en",
    path: "guides/best-recovery-sandals-and-slides-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Best Recovery Sandals and Slides for Flat Feet",
    date: DATE,
    title: "Best Recovery Sandals and Slides for Flat Feet",
    description: "Recovery sandals and slides for flat feet: Hoka Ora Slide 3, OOFOS OOahh, Vionic Tide II and Birkenstock Arizona compared by support and fit.",
    eyebrow: "Flat Feet Academy",
    h1: "Best Recovery Sandals and Slides for Flat Feet",
    lede: "After a run or a long day on your feet, a recovery slide with some arch shape feels better than a flat flip-flop. The Hoka Ora Recovery Slide 3 and OOFOS OOahh are the soft, cushioned picks. The Birkenstock Arizona and Vionic Tide II are firmer and more structured. None are for long walks.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Softest recovery:</strong> <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a>.</li>
          <li><strong>Recovery with a rocker shape:</strong> Hoka Ora Recovery Slide 3.</li>
          <li><strong>Most structured arch:</strong> <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona</a>.</li>
          <li><strong>Women's toe-post option:</strong> Vionic Tide II.</li>
        </ul>
${NOTE("these sandals are described from the manufacturers' information, and I haven't worn them.")}`
      },
      {
        id: "table", h2: "Compared at a glance",
        html: `${table(["Sandal", "Style", "Feel", "Arch support"], [
          ["Hoka Ora Recovery Slide 3", "Slide", "<strong>Soft, rockered</strong>", "Moderate, soft shape"],
          ["OOFOS OOahh", "Slide", "<strong>Very soft, absorbs impact</strong>", "Gentle, contoured"],
          ["Vionic Tide II", "Toe-post (women's)", "Light, flexible", "Moderate, orthotic-style"],
          ["Birkenstock Arizona", "Two-strap", "Firm", "<strong>Highest, deep footbed</strong>"]
        ])}`
      },
      {
        id: "what", h2: "What recovery footwear should do",
        html: `        <p>Recovery sandals are for the hours when you are not exercising. A flat foot still needs some arch contour and a bit of heel hold when relaxed, otherwise the arch can tire. Softer foam helps after hard impact, but a very soft slide with no shape can leave the arch with nothing to rest on. That is also the usual worry with <a href="/guides/are-crocs-good-for-flat-feet/">Crocs for flat feet</a>.</p>
        <p>Look for a contoured footbed, a heel that is not flat, a slide or strap that actually holds your foot, and enough width. For the trade-off between soft and supportive, read <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a>.</p>`
      },
      {
        id: "picks", h2: "The picks",
        html: `        <h3>Hoka Ora Recovery Slide 3</h3>
        <p>A cushioned slide with a rockered shape that rolls you forward. A good first recovery slide if you already like Hoka's feel. Check the listing for sizing.</p>
        <h3>OOFOS OOahh</h3>
        <p>A very soft slide made from OOFOS' proprietary foam, designed to absorb impact. Many people with sore feet like it. Read the <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh review</a>.</p>
        <h3>Vionic Tide II</h3>
        <p>A women's toe-post sandal with a contoured footbed. Compare it directly in <a href="/comparisons/vionic-tide-ii-vs-birkenstock-arizona/">Vionic Tide II vs. Birkenstock Arizona</a>.</p>
        <h3>Birkenstock Arizona</h3>
        <p>The firmest and most structured of the four, with adjustable straps. It takes a while to break in. See the <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona review</a>.</p>
        <p>To compare the two slides directly, see <a href="/comparisons/hoka-ora-recovery-slide-3-vs-oofos-ooahh/">Hoka Ora Recovery Slide 3 vs. OOFOS OOahh</a>.</p>`
      },
      {
        id: "tips", h2: "How to use them",
        html: `        <ul>
          <li>Wear them around the house, after workouts and on short errands, not on long walks.</li>
          <li>Slides have no heel strap, so toes may grip. If that tires you, choose a strap style like the Arizona.</li>
          <li>If your feet still ache, add a supportive shoe for daily wear: <a href="/best-walking-shoes-flat-feet/">walking shoes for flat feet</a>, or more <a href="/best-sandals-for-flat-feet/">sandals for flat feet</a>.</li>
          <li>If you have heel or arch pain, see our <a href="/guides/how-to-choose-shoes-for-flat-feet/">checklist for choosing shoes</a> and talk to a professional.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["hokaOraSlide3", "Hoka Ora Recovery Slide 3"], ["oofosOoahh", "OOFOS OOahh"], ["vionicTide2", "Vionic Tide II (women's)"], ["birkenstockArizona", "Birkenstock Arizona"]],
      all: ["/best-sandals-for-flat-feet/", "See every pick in Best Sandals for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What is the best recovery slide for flat feet?", a: "The OOFOS OOahh for softness or the Hoka Ora Recovery Slide 3 for a rockered feel. If you want more arch structure, the Birkenstock Arizona." },
      { q: "Are recovery slides good for flat feet?", a: "They can be, if they have some arch contour and fit well. Flat, thin flip-flops are the ones to avoid." },
      { q: "Can I walk long distances in recovery slides?", a: "Not recommended. They are designed for short wear and recovery. Use a supportive shoe for long walks." },
      { q: "Is the Vionic Tide II available for men?", a: "The Tide II here is a women's sandal. Men can look at the Birkenstock Arizona, which comes in men's sizing." },
      { q: "Have you worn these?", a: "No. This page is research-based. Check current sizing on the listing." }
    ]
  },

  {
    lang: "en",
    path: "guides/best-stability-shoe-brands-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Best Stability Shoe Brands for Flat Feet",
    date: DATE,
    title: "Best Stability Shoe Brands for Flat Feet Compared",
    description: "How Hoka, Brooks, ASICS, Saucony, New Balance and Mizuno approach stability, and which brand suits which flat foot: cushioning, structure, fit and widths.",
    eyebrow: "Flat Feet Academy",
    h1: "Best Stability Shoe Brands for Flat Feet: Hoka, Brooks, ASICS, Saucony, New Balance, Mizuno",
    lede: "Each major brand handles overpronation differently: Brooks guides, ASICS structures, Hoka builds a frame, Saucony softens, New Balance uses a classic post, and Mizuno uses a plate. For a safe starting point, try Brooks. For a soft ride, Hoka or Saucony. For a firm one, ASICS or Mizuno.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Easiest starting point:</strong> Brooks (GuideRails).</li>
          <li><strong>Softest ride:</strong> Hoka and Saucony.</li>
          <li><strong>Most structured:</strong> ASICS.</li>
          <li><strong>Firm and springy:</strong> Mizuno.</li>
          <li><strong>Best for a classic fit and wider options:</strong> New Balance.</li>
        </ul>
${NOTE("I've only worn Brooks. The other brands are described from their own information and the general behavior of each line.")}`
      },
      {
        id: "table", h2: "The six brands at a glance",
        html: `${table(["Brand", "Stability approach", "Feel", "Suits"], [
          ["Brooks", "<strong>GuideRails</strong>, limits excess motion at the heel and knee", "Balanced", "Most flat-footed runners and walkers"],
          ["ASICS", "Guidance structure, firm inner side", "Firm, structured", "Moderate to severe overpronation"],
          ["Hoka", "J-Frame and H-Frame, wide base", "Soft, light", "Long runs, cushioning lovers"],
          ["Saucony", "Medial support, PWRRUN-family foam", "Soft, cushioned", "Support without a firm ride"],
          ["New Balance", "Medial post with Fresh Foam X", "Moderate", "Wider feet, familiar fit"],
          ["Mizuno", "Wave plate", "Firm, springy", "Runners who like a connected feel"]
        ])}`
      },
      {
        id: "brands", h2: "How each brand approaches stability",
        html: `        <h3>Brooks</h3>
        <p>GuideRails are side supports that limit excess movement of the heel and knee, rather than stiffening the arch. The <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a> is the standard model, with the Beast (men's) and Ariel (women's) GTS 24 as the max-support option. Check the listing for wide widths.</p>
        <h3>ASICS</h3>
        <p>Uses guidance structures and firmer inner-side materials. The GT-2000 14 is the everyday model; the <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano</a> is the most structured. See <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Adrenaline GTS vs. GT-2000 14</a>.</p>
        <h3>Hoka</h3>
        <p>The Arahi 9 uses a J-Frame for a lighter stability feel, and the Gaviota 5 uses an H-Frame for more cushioned support. Hoka's tall, wide soles feel stable but can take adjusting. The <a href="/shoe-reviews/hoka-bondi-review/">Bondi</a> is a maximum-cushion shoe without a stability system. See <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 vs. Gaviota 5</a>.</p>
        <h3>Saucony</h3>
        <p>The Hurricane 25 is cushioned stability with medial support, and the <a href="/shoe-reviews/saucony-guide-review/">Guide</a> is the lighter option. See <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">GT-2000 14 vs. Hurricane 25</a>.</p>
        <h3>New Balance</h3>
        <p>Traditional medial-post stability, as in the 860 v14, with Fresh Foam X cushioning. New Balance often offers several widths. See the <a href="/shoe-reviews/new-balance-928-review/">928</a> and <a href="/shoe-reviews/new-balance-990-review/">990</a> reviews, and <a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">860 v14 vs. Adrenaline GTS</a>. For the whole range, see <a href="/best-new-balance-shoes-for-flat-feet/">which New Balance models suit flat feet</a>.</p>
        <h3>Mizuno</h3>
        <p>The Wave Inspire 22 uses a Wave plate for stability and a firmer, springier feel. See <a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Wave Inspire 22 vs. GT-2000 14</a>.</p>`
      },
      {
        id: "pick", h2: "Which brand should you try first?",
        html: `${table(["If you...", "Try"], [
          ["Want the safest first stability shoe", "<strong>Brooks</strong>"],
          ["Need a lot of structure", "<strong>ASICS</strong> or Brooks Beast / Ariel"],
          ["Want soft, light stability", "<strong>Hoka</strong> or <strong>Saucony</strong>"],
          ["Have wide feet and want options", "<strong>New Balance</strong> or Brooks"],
          ["Like a firm, responsive ride", "<strong>Mizuno</strong>"]
        ])}
        <p>Fit varies by brand and model, so try on, or use a retailer with easy returns. Check the <a href="/shoe-width-chart/">shoe width chart</a>, and use the <a href="/shoe-finder/">shoe finder</a> to narrow it down. For the full list, see <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">best stability running shoes for flat feet</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["brooksAdrenaline", "Brooks Adrenaline GTS"], ["asicsGt2000Men", "ASICS GT-2000 14 Men's"], ["asicsGt2000Women", "ASICS GT-2000 14 Women's"], ["hokaArahi9", "Hoka Arahi 9 (men's)"], ["hokaGaviota5Men", "Hoka Gaviota 5 Men's"], ["hokaGaviota5Women", "Hoka Gaviota 5 Women's"], ["sauconyHurricane25Men", "Saucony Hurricane 25 Men's"], ["sauconyHurricane25Women", "Saucony Hurricane 25 Women's"], ["nb860v14", "New Balance 860 v14 (men's)"], ["mizunoInspire22Men", "Mizuno Wave Inspire 22 Men's"], ["mizunoInspire22Women", "Mizuno Wave Inspire 22 Women's"]],
      all: ["/best-running-shoes-flat-feet/", "See every pick in Best Running Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Which brand is best for flat feet?", a: "Brooks is the easiest starting point, with ASICS for more structure and Hoka or Saucony for softer support. The right brand depends on your fit and cushioning preference." },
      { q: "Which brand has the softest stability shoes?", a: "Hoka and Saucony, based on their descriptions of the Gaviota 5 and Hurricane 25." },
      { q: "Which brand is best for wide flat feet?", a: "New Balance and Brooks commonly offer several widths. Check each listing for current options." },
      { q: "Are stability shoes right for everyone with flat feet?", a: "No. They help most when flat feet come with overpronation. See our guide to stability vs. neutral vs. motion control." },
      { q: "Have you worn all six brands?", a: "No. I've only worn Brooks. The rest is research-based." }
    ]
  }
];

/* ---------- Added sections and FAQ (expansion pass) ---------- */
const EXTRA = {
  "comparisons/vionic-tide-ii-vs-birkenstock-arizona": {
    sections: [
      {
        id: "breakin", h2: "Breaking in a contoured footbed",
        html: `        <p>A sandal with real arch shape asks something of your foot. If you have flat feet, the arch area presses into tissue that is not used to being supported, and that can feel like a bump or a bruise on day one. This is common with any contoured footbed and is not by itself a sign the sandal is wrong for you. It is, however, a reason to ease in instead of wearing a new pair all day on a trip.</p>
        <p>A sensible pattern is an hour or two indoors, then a short errand, then a half day over the following week or two. The Arizona's cork-latex footbed is firm and gradually takes on the shape of your foot, so it rewards patience. The Tide II is generally described as quicker to feel comfortable, but its toe post can irritate the web between the big toe and second toe if you wear it for long stretches right away. Whichever you choose, stop and rest if the arch area burns or the toe post rubs, rather than pushing through.</p>
        <p>If the contour still feels like it is jabbing the middle of your foot after a few weeks, the footbed may simply be too high for your arch, and a softer option such as the <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a> may suit you better. Our <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> guide covers how to tell the difference between healthy adjustment and a poor match.</p>`
      },
      {
        id: "foot-types", h2: "Mild, severe, wide and narrow feet",
        html: `        <h3>Mild or flexible flat feet</h3>
        <p>If your arch appears when you rise onto your toes, you may be comfortable in either sandal, and the choice becomes mostly about how you like your foot held. Many people in this group prefer the lighter, more flexible feel of a toe-post style.</p>
        <h3>Severe or rigid flat feet</h3>
        <p>With a fully collapsed arch, a deep, firm footbed can feel intense, yet a very soft, shapeless sole gives the arch nothing to rest on. Most people land somewhere between, and the Arizona's adjustable straps help keep a heavier or lower-arched foot from sliding off the contour. If you have pain, swelling or stiffness, sandals are not a treatment, so read <a href="/guides/how-to-tell-if-you-have-flat-feet/">how to tell if you have flat feet</a> and consider seeing a professional.</p>
        <h3>Wide or narrow feet</h3>
        <p>A wide forefoot tends to spill over the edge of a footbed, which defeats the support. Strap adjustment and a width option are the practical advantages of the Arizona here. The Tide II has no strap to loosen, and width choices vary, so check the listing carefully. Our <a href="/shoe-width-chart/">shoe width chart</a> helps you work out where you sit.</p>
        <h3>Men and women</h3>
        <p>The Tide II is a women's style, so men should look at the Arizona, which is offered in both men's and women's sizing. Women with narrower heels should check whether the narrow option of the Arizona is available in their size.</p>`
      },
      {
        id: "outdoor", h2: "Indoor, outdoor and warm-weather use",
        html: `        <p>Both sandals are made for casual, mostly dry use. They work well around the house, on short walks, at the beach club, and on travel days where you take shoes on and off at security. Neither is a hiking sandal, and neither is meant for uneven trails, steep hills or long hours on pavement.</p>
        <p>Footbed materials matter for wet conditions. A cork-based footbed can darken, soften and wear faster if it is soaked repeatedly, so if you will be around pools or rain, keep that in mind and let the sandal dry naturally, away from direct heat. Foam-style footbeds generally tolerate water more easily but can compress with time. Check the care guidance from each brand before you buy and before you clean them.</p>
        <p>Barefoot wear also changes things. Without socks, sweat can make a toe post slippery and make straps rub. A sandal that feels fine on a cool day can feel different in summer heat, which is another reason to try them at the time of day your feet are usually largest.</p>`
      },
      {
        id: "ankle", h2: "Heel, ankle and balance caution",
        html: `        <p>An open sandal gives much less control over the back of the foot than a sneaker. The Tide II has no heel counter the way a running shoe does, and the Arizona's straps cross the forefoot and midfoot rather than lock the heel. For someone whose ankle rolls inward as the arch drops, that can mean the sandal does little to stop the movement that causes tiredness.</p>
        <p>If you notice your ankles wobbling, your toes clawing to keep the sandal on, or aching in the shin or knee after a day in sandals, that is a signal to return to a closed, supportive shoe. See <a href="/best-walking-shoes-flat-feet/">walking shoes for flat feet</a> for options that control the heel properly, and <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a> if you are unsure how your foot moves.</p>`
      },
      {
        id: "checklist", h2: "Buying checklist and common mistakes",
        html: `        <ol>
          <li>Measure both feet in the afternoon and fit to the larger one.</li>
          <li>Check that your heel sits inside the heel cup and your toes do not hang over the front.</li>
          <li>Confirm the arch contour lines up with your own arch rather than sitting ahead of or behind it.</li>
          <li>Look at the return policy, because contoured sandals sometimes only reveal a poor fit after a few days of home use.</li>
          <li>Decide how much time you really spend on your feet, and keep a closed shoe for the long days.</li>
        </ol>
        <p>The usual mistakes are buying a size that is too short because the sandal looks roomy, expecting a firm footbed to feel comfortable immediately, wearing them as your only shoe, and ignoring a toe post that bothers you. Rotating footwear also helps. See <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a>, and add an <a href="/best-insoles-for-flat-feet/">insole</a> in your closed shoes if you need extra help there.</p>
        <p>For more choices, compare the rest of our <a href="/best-sandals-for-flat-feet/">sandal picks</a> or use the <a href="/shoe-finder/">shoe finder</a>.</p>`
      }
    ],
    faq: [
      { q: "Which is better for wide flat feet, the Tide II or the Arizona?", a: "The Arizona is usually the safer choice because its straps adjust and it is offered in more than one width. Check the listing for current options, and see our shoe width chart." },
      { q: "Will either sandal fix my flat feet?", a: "No. Sandals can make rest time more comfortable, but they do not change the structure of your foot. Persistent pain is worth discussing with a professional." },
      { q: "How long should I wear a new contoured sandal at first?", a: "Start with an hour or two around the house and build up over one to two weeks. Stop if the arch or toe post becomes sore." }
    ]
  },

  "guides/best-stability-running-shoes-for-flat-feet-2026": {
    sections: [
      {
        id: "how-chosen", h2: "How these shoes were chosen",
        html: `        <p>This list is built from what each manufacturer says about its shoe and from the broad character of each model line over several versions. I picked shoes that use a recognizable stability system, come from brands that are widely available, and cover the range from light and responsive to plush and firm. I did not run in most of them, so the list is a research guide to help you narrow the field, not a ranking from lab or road testing. There are no scores here because I would have had to invent them.</p>
        <p>What I looked for was practical: a clear way of limiting inward roll, a heel that holds the back of the foot, a midsole that does not collapse sideways, and enough width options that flat, often wider feet have somewhere to go. Because models change every year, treat the names as this version, and check the listing for what is current.</p>`
      },
      {
        id: "situations", h2: "Picks by situation",
        html: `        <h3>Mild versus severe flat feet</h3>
        <p>If your arch drops only a little and your foot is flexible, a lighter stability shoe such as the Hoka Arahi 9 or ASICS GT-2000 14 is often enough. If the arch is fully collapsed or your ankles roll in noticeably, start from the Brooks Beast or Ariel GTS 24 or the ASICS Gel-Kayano. Not sure which group you are in? Read <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a>.</p>
        <h3>Heavier runners</h3>
        <p>More body weight means the midsole works harder and wears sooner. A wide base and firm inner side help, which points to the Beast or Ariel, the Gaviota 5 and the Hurricane 25. See also our <a href="/guides/best-max-support-shoes-for-flat-feet/">max-support shoes guide</a>.</p>
        <h3>Wide feet</h3>
        <p>Flat feet frequently go with a wider forefoot. New Balance and Brooks commonly offer several widths, but offerings vary by model and year, so confirm on the listing. Our <a href="/best-shoes-for-wide-flat-feet/">wide flat feet picks</a> and <a href="/shoe-width-chart/">width chart</a> go deeper.</p>
        <h3>Men versus women</h3>
        <p>Women's models are not just smaller sizes; they usually use a different last and sometimes slightly different cushioning. That is why the Brooks line has a separate women's Ariel, and why men and women have separate links above. Use the right one rather than sizing across.</p>
        <h3>Budget versus premium</h3>
        <p>I cannot quote reliable prices, since they change often. As a general rule, the everyday workhorse models (Adrenaline GTS, GT-2000 14, 860 v14, Wave Inspire 22) are the brands' core lines, while the most structured or most cushioned models tend to sit higher. Look at last year's version if the current one is out of reach, and compare in <a href="/comparisons/">our comparisons</a>.</p>`
      },
      {
        id: "checklist", h2: "Buying checklist",
        html: `        <ol>
          <li>Try shoes late in the day, when feet are at their largest, and wear the socks you run in.</li>
          <li>Leave about a thumb's width at the front, and make sure the heel does not slip.</li>
          <li>Check that the widest part of the shoe matches the widest part of your foot, not just that the toes fit.</li>
          <li>Stand on one leg for a moment: the shoe should stay level instead of tilting inward.</li>
          <li>Jog in the store or around your home on a clean floor if the retailer allows returns.</li>
          <li>Confirm the return policy before you wear them outside.</li>
        </ol>`
      },
      {
        id: "break-in", h2: "Break-in, rotation and replacement",
        html: `        <p>A good stability shoe should feel acceptable on the first run, but give a firmer model a few easy outings before you judge it. Start with short runs on flat ground. Mixing two different pairs, one lighter and one more supportive, can spread the load and let foam recover between runs. Our <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation guide</a> explains how and when to retire a pair.</p>
        <p>Signs a shoe has done its job and should go: the midsole creases deeply, the outsole is worn on one side, the shoe leans when placed on a table, or your old aches return. If you are building mileage, <a href="/guides/running-with-flat-feet/">running with flat feet</a> covers pacing and strengthening.</p>`
      },
      {
        id: "mistakes", h2: "Mistakes to avoid",
        html: `        <ul>
          <li>Choosing the most structured shoe by default. More support is not always better, and a stiff shoe on a flexible foot can feel awkward.</li>
          <li>Buying on brand loyalty alone. A model that suited you in an earlier version may fit differently now.</li>
          <li>Ignoring width. A shoe that is too narrow undoes the stability design.</li>
          <li>Keeping shoes too long because the upper still looks good.</li>
          <li>Treating shoes as a cure. If pain persists, see a professional; this is general information, not medical advice.</li>
        </ul>
        <p>If you want to compare stability against other categories, <a href="/best-shoes-for-flat-feet/">best shoes for flat feet</a> and <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a> are good next steps.</p>`
      }
    ],
    faq: [
      { q: "Which stability shoe is best for wide flat feet?", a: "Look first at brands that commonly offer several widths, such as New Balance and Brooks, and confirm what is available for each model on the listing." },
      { q: "How long do stability running shoes last?", a: "Often a few hundred miles, depending on your weight, surface and the shoe. Replace sooner if the midsole feels flat or the shoe leans. See our shoe lifespan and rotation guide." },
      { q: "Should I add an insole to a stability shoe?", a: "Try the shoe alone first. If your arch still aches, a supportive insole may help, but it can change the fit, so retest the shoe with it in." }
    ]
  },

  "guides/best-max-support-shoes-for-flat-feet": {
    sections: [
      {
        id: "how-chosen", h2: "What to look for in a max-support shoe",
        html: `        <p>There is no standard for "max support", so this page uses a simple screen. A shoe has to be described by its maker as a stability or high-support model, or have a wide, stable platform. It should have a firm, defined heel area. And it needs some cushioning, because a harsh shoe gets left in the closet. I have not worn these shoes, so I describe the approach each brand takes and avoid scores, weights or measurements I cannot verify.</p>
        <p>When you look at a listing, read the brand's own wording on the midsole, the heel and the width options. A genuine max-support shoe usually says something about a broad base or a supportive frame, while a plush neutral shoe will talk mostly about softness.</p>`
      },
      {
        id: "situations", h2: "Picks by situation",
        html: `        <h3>Severe versus moderate flat feet</h3>
        <p>For a fully collapsed arch with visible inward ankle roll, the Brooks Beast or Ariel GTS 24 is the most direct answer. For moderate cases, the Gaviota 5 or Hurricane 25 give support with a softer ride, and the standard <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a> may be enough.</p>
        <h3>Heavier runners</h3>
        <p>The shoes here lean on a wide platform and firmer inner structure, which is what heavier runners tend to need. The tradeoff is weight: these are not the lightest shoes, and they may feel less lively at faster paces.</p>
        <h3>Wide feet</h3>
        <p>Wider feet are common in this group. Check each listing for wide and extra-wide options, and use the <a href="/shoe-width-chart/">width chart</a> to confirm your width. If one brand does not offer what you need, try another model from our <a href="/best-shoes-for-wide-flat-feet/">wide flat feet guide</a>.</p>
        <h3>Men versus women</h3>
        <p>Brooks, Hoka and Saucony make separate men's and women's models, so use the one that matches your fit. The Beast is the men's max-support shoe and the Ariel is its women's counterpart.</p>
        <h3>Budget versus premium</h3>
        <p>Without quoting prices, the max-support and top-cushioned shoes generally sit toward the higher end of each brand's range. If cost matters, consider a core stability shoe plus a proper <a href="/best-insoles-for-flat-feet/">insole</a>, or last year's version of a model.</p>`
      },
      {
        id: "walking", h2: "Using max-support shoes for work and walking",
        html: `        <p>These shoes are not only for running. Nurses, teachers, retail staff and others who stand for hours often choose shoes with a wide base and thick midsole. A running stability shoe can work well for that, but check that the outsole grips the floors you work on and that the shoe is allowed by your workplace.</p>
        <p>The Hoka Bondi is the extreme end of this idea: very cushioned and wide, but without a dedicated stability system. If your day is mostly standing, it may be more comfortable than a firmer stability shoe. If you also roll inward, pair a stability shoe with the right insole instead. For more, see <a href="/best-walking-shoes-flat-feet/">walking shoes for flat feet</a>.</p>`
      },
      {
        id: "breakin", h2: "Break-in and rotation",
        html: `        <p>Firm, structured shoes can feel stiff for the first outings. Wear them for short walks or easy runs first, and expect the midsole to feel a little more forgiving over a couple of weeks. If the feeling is pressure on the arch or the inside of the ankle rather than ordinary stiffness, the shoe may be too corrective for you.</p>
        <p>Heavier wearers and people who use the same shoe daily should rotate between two pairs when possible. Foam needs time to recover between uses, and alternating pairs helps spread wear. Our <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> guide gives practical rules for when to replace.</p>`
      },
      {
        id: "mistakes", h2: "Mistakes to avoid",
        html: `        <ul>
          <li>Choosing max support for mild flat feet. Start lighter and move up only if you need to.</li>
          <li>Buying a length that fits but a width that squeezes. Width is usually the bigger issue.</li>
          <li>Assuming soft means supportive. A very soft shoe can give less control, not more.</li>
          <li>Wearing the shoes past their useful life because they still look fine.</li>
          <li>Skipping the return policy check. Structured shoes can feel wrong only after a few outings.</li>
        </ul>
        <p>If you are comparing categories, <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> explains why and <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a> gives a full checklist. This is general information, not medical advice.</p>`
      }
    ],
    faq: [
      { q: "Which max-support shoe is best for wide feet?", a: "Check which models list wide or extra-wide sizes right now. Brooks is a common place to start, but availability changes by version and size." },
      { q: "Are max-support shoes good for standing all day?", a: "They can be, because of the wide base and cushioning. For long hours on hard floors, the Hoka Bondi is another option, and rotating shoes helps." },
      { q: "Should I wear an insole with a max-support shoe?", a: "Often not at first. Try the shoe alone, and add an insole only if you still feel arch discomfort. It may need a half size more room." }
    ]
  },

  "guides/best-recovery-sandals-and-slides-for-flat-feet": {
    sections: [
      {
        id: "fit", h2: "Getting the fit right",
        html: `        <p>Sizing is the first thing people get wrong with slides. Because there is no lace and often no heel strap, the sandal must be right for your foot or it will slip, and your toes will grip to keep it on. That gripping tires the muscles under the arch, which defeats the point of recovery wear.</p>
        <p>Measure your foot in the afternoon, follow the brand's size chart, and read any note on whether it runs large or small. If you are between sizes, think about which way the footbed will fit: your heel should sit in the cupped area and your arch should line up with the raised portion, not the middle of the foot. If your foot is wide, check how the slide band sits across the top. Use our <a href="/shoe-width-chart/">shoe width chart</a> if you are not sure, and see <a href="/best-shoes-for-wide-flat-feet/">wide flat feet picks</a>.</p>`
      },
      {
        id: "contour", h2: "Arch contour and break-in",
        html: `        <p>A footbed with real shape can feel odd at first if your arches are low. Soft slides such as the OOahh and Ora tend to feel gentler and may need little break-in. A firmer footbed such as the Arizona asks for patience, since cork-latex molds slowly. Wear a new pair for short periods at first, and increase gradually.</p>
        <p>The shape also tends to change with use. Foam can soften or compress in places, which matters for a flat foot because the support you bought may lessen. If the footbed looks worn where your heel or arch rests, it is time to replace it. See <a href="/guides/how-long-do-insoles-last/">how long insoles last</a> for general signs of worn support, and <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> for rotating pairs.</p>`
      },
      {
        id: "where", h2: "Indoor, outdoor and post-workout use",
        html: `        <p>Recovery slides are most useful in the hour after a run or gym session, when the feet are tired and warm. Slip them on in the locker room, around the house, or on short trips to the car. They also help when you work from home on hard floors, where a thin sock and bare tile feel punishing.</p>
        <p>Outdoors, check the sole. Soft foam outsoles wear faster on rough pavement and can be slippery when wet, so use care near pools and showers. The Arizona is better suited to light outdoor use than a foam slide, but a long city walk still calls for a closed shoe.</p>
        <p>Right after a hard effort, many people reach for the softest option, and that is reasonable. On other days, when you are simply standing around, the shapely, firmer footbeds support the arch better. Having one of each is a practical approach for some people.</p>`
      },
      {
        id: "not-enough", h2: "When slides are not enough",
        html: `        <p>A slide is one part of foot care, not a fix. If your feet hurt every day, if you feel pain in the heel or along the arch in the morning, or if swelling and numbness show up, shoes alone will not solve it. Read <a href="/guides/how-to-tell-if-you-have-flat-feet/">how to tell if you have flat feet</a> and consider seeing a podiatrist.</p>
        <p>For the rest of your day, a supportive closed shoe does the heavy work. Pair recovery sandals with <a href="/best-walking-shoes-flat-feet/">walking shoes for flat feet</a> or a stability model from our <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">stability running shoes guide</a>.</p>`
      },
      {
        id: "caution", h2: "Heel and ankle caution, and common mistakes",
        html: `        <p>Slides and toe-post sandals give little control over the heel and ankle. If your foot rolls inward, you may notice your ankle wobbling on stairs or uneven ground. Avoid long walks, hills, and driving in slides when the sole is loose, and take care on wet floors.</p>
        <ul>
          <li>Choosing a sandal that is too short because it feels cushioned.</li>
          <li>Wearing flat, unshaped flip-flops as a recovery shoe.</li>
          <li>Using slides for yard work or sport.</li>
          <li>Keeping a flattened pair long past its useful life.</li>
          <li>Ignoring discomfort at the toe post or strap.</li>
        </ul>
        <p>For more options, use the <a href="/shoe-finder/">shoe finder</a> or browse <a href="/best-sandals-for-flat-feet/">best sandals for flat feet</a>.</p>`
      }
    ],
    faq: [
      { q: "Is it better to choose a soft slide or a firm one for recovery?", a: "Soft slides feel good right after hard impact. Firmer, shaped footbeds support the arch better for longer wear. Many people like to own one of each." },
      { q: "Can I wear recovery slides all day?", a: "It is not recommended. They have limited heel and ankle control. Use them for rest periods and short trips, and wear a supportive shoe for long days." },
      { q: "How do I know a slide fits properly?", a: "Your heel should sit in the cup, your arch should rest on the raised area, and your toes should not grip. Check the width across the top as well." }
    ]
  },

  "guides/best-stability-shoe-brands-for-flat-feet": {
    sections: [
      {
        id: "philosophy", h2: "Each brand's philosophy, who it suits and widths",
        html: `        <h3>Brooks</h3>
        <p>Brooks tries to work with the body's natural motion, limiting only the excess. That makes it forgiving for people who find traditional posts uncomfortable. It suits a wide range of flat-footed runners and walkers, and it is known for offering multiple widths across many models, though you should check the specific listing.</p>
        <h3>ASICS</h3>
        <p>ASICS leans toward a structured, guided feel, with firmer materials along the inner side of the shoe. It suits people who want clearly noticeable support, and often those with moderate to more significant overpronation. Width options exist for many models, but they vary, so check the version you want.</p>
        <h3>Hoka</h3>
        <p>Hoka starts from a tall, cushioned platform and adds stability with a frame rather than a hard post. It suits people who want a softer, lighter-feeling shoe with some support, and long-distance walkers or runners. Some models come in more than one width, though not all.</p>
        <h3>Saucony</h3>
        <p>Saucony pairs medial support with its cushioned foam family, aiming for support that does not feel harsh. It suits people who dislike firm shoes but still need guidance. Check widths on the specific model.</p>
        <h3>New Balance</h3>
        <p>New Balance is the brand most associated with offering a range of widths, which is helpful because flat feet are often broad. Its stability shoes use a familiar medial post and a comfortable, conventional fit. It suits wider feet and people who prefer a classic feel.</p>
        <h3>Mizuno</h3>
        <p>Mizuno uses a Wave plate that gives a firmer, more connected, springy ride. It suits runners who like to feel the ground and do not want a marshmallow cushion. Availability of widths can be more limited, so verify.</p>`
      },
      {
        id: "try-safely", h2: "How to try a new brand safely",
        html: `        <p>Switching brands is where many people run into trouble. Fit and feel differ even between models from the same brand, so treat a new brand as a trial, not a commitment. On is not in this list because most of its shoes are neutral; <a href="/guides/are-on-clouds-good-for-flat-feet/">our On Cloud guide</a> covers the exceptions.</p>
        <ol>
          <li>Buy from a retailer with a clear return policy and keep the tags and packaging until you are sure.</li>
          <li>Try the shoes indoors on a clean floor first, wearing the socks you use for the activity.</li>
          <li>Walk or run short distances for the first week and watch for arch pressure, rubbing, or ankle roll.</li>
          <li>Rotate with your old shoes during the transition instead of switching overnight.</li>
          <li>If something hurts rather than just feeling new, stop and return them.</li>
        </ol>
        <p>Read <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> for guidance on mixing pairs, and the <a href="/shoe-finder/">shoe finder</a> to narrow candidates.</p>`
      },
      {
        id: "situations", h2: "Which brand for which situation",
        html: `        <h3>Mild versus severe flat feet</h3>
        <p>Mild or flexible feet often do well with lighter-feeling stability such as Hoka Arahi or Brooks Adrenaline. Severe flat feet may need a more structured option: ASICS Gel-Kayano or the Brooks Beast and Ariel.</p>
        <h3>Heavier runners</h3>
        <p>Brooks max-support models, Hoka Gaviota and Saucony Hurricane combine a wide base and cushioning. See <a href="/guides/best-max-support-shoes-for-flat-feet/">best max-support shoes</a>.</p>
        <h3>Wide feet</h3>
        <p>Start with New Balance and Brooks, then check others. Our <a href="/best-shoes-for-wide-flat-feet/">wide flat feet guide</a> and <a href="/shoe-width-chart/">width chart</a> help.</p>
        <h3>Men versus women</h3>
        <p>Every brand here makes separate women's models, with a different fit and sometimes different cushioning. Use the women's model, not a smaller men's size.</p>
        <h3>Budget versus premium</h3>
        <p>Core models from each brand usually offer the best balance of cost and support, while the most cushioned or structured models tend to cost more. I cannot quote current prices, so compare on the listing and consider last year's model.</p>`
      },
      {
        id: "checklist", h2: "Brand-agnostic buying checklist and mistakes",
        html: `        <ul>
          <li>Shop late in the day and wear your usual socks.</li>
          <li>Check width, not only length, and use the <a href="/shoe-width-chart/">width chart</a>.</li>
          <li>Make sure the heel is held and the shoe does not tilt inward when you stand.</li>
          <li>Read the return policy.</li>
          <li>Plan a rotation and replacement schedule.</li>
        </ul>
        <p>Common mistakes: picking a brand because a friend loves it, assuming all models from one brand feel the same, choosing a firm shoe when you prefer soft, and keeping worn shoes. If you are unsure whether you even need stability, read <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> and <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a>. For specific lists, see <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a> and <a href="/best-shoes-for-overpronation/">best shoes for overpronation</a>. This is general information, not medical advice.</p>`
      }
    ],
    faq: [
      { q: "Is it okay to switch brands if my current shoes work?", a: "Only if you have a reason, such as a discontinued model, a change in fit, or pain. If you do switch, transition gradually and keep a return option." },
      { q: "Do all models from one brand feel alike?", a: "No. Models in the same brand can differ a lot in cushioning, firmness and fit, so judge the shoe, not just the logo." },
      { q: "Which brand is easiest for a first stability shoe?", a: "Brooks is a common starting point because the support is gentle and widths are often offered. Your own fit still matters most." }
    ]
  }
};

for (const p of PAGES) {
  const x = EXTRA[p.path];
  if (x) { p.sections.push(...x.sections); p.faq.push(...x.faq); }
}

const EXTRA2 = {
  "guides/best-recovery-sandals-and-slides-for-flat-feet": [
    {
      id: "choosing", h2: "Choosing by how you live",
      html: `        <p>The best recovery sandal depends less on the model than on the moment you will use it. If you mostly need something to step into after training, a soft, easy slide wins, because you will put it on and off many times a day. If you spend evenings on your feet cooking or tidying, a shaped, firmer footbed will probably serve you better, since a squashy sole gives the arch less to lean on over a couple of hours.</p>
        <p>Think about floors too. Hard tile and wood punish a flat foot more than carpet does, and a thicker, more cushioned slide is worth having where the floor is unforgiving. Households with stairs or slippery bathrooms should lean toward a strap style, which stays on the foot better than a slide.</p>
        <p>Finally, consider whether you share the sandals with a long travel day. Airports and hotels tempt people to wear slides far longer than planned. If that is you, pack a closed supportive shoe as well, and keep the slides for the room and the pool.</p>`
    },
    {
      id: "care", h2: "Care, cleaning and when to replace",
      html: `        <p>Foam slides collect sweat, and a damp sandal left in a gym bag will smell and break down faster. Rinse with mild soap and water when the manufacturer allows it, and let the sandals dry in the shade. Avoid hot cars and radiators, which can warp foam and change the shape of the footbed. Cork-based sandals have their own care instructions, so follow the brand's guidance and do not soak them.</p>
        <p>Replace a pair when the heel area is visibly compressed, when the footbed no longer holds its shape, or when you feel your foot sitting flatter than it used to. A recovery shoe that has flattened gives you comfort only in name.</p>`
    }
  ],
  "guides/best-stability-shoe-brands-for-flat-feet": [
    {
      id: "limits", h2: "What brand comparisons cannot tell you",
      html: `        <p>A brand summary is a map, not the territory. Every company redesigns its shoes regularly, sometimes keeping the name while changing the foam, the shape of the heel or the way the upper fits. A shoe that was a favorite two versions ago may now feel different, and the reverse is also true. That is why this page describes tendencies and avoids ranking brands against each other with scores.</p>
        <p>Your own foot matters more than the logo. Two people with flat feet can need very different shoes: one has a flexible arch that only drops when loaded, the other has a stiff, collapsed arch with a wide forefoot. Weight, running style, injury history and even the surfaces you use all change what feels right.</p>
        <p>Use brand knowledge to shortlist two or three models, then let fit decide. If nothing feels right after a fair trial, or pain continues, a visit to a podiatrist or a specialist running store will tell you more than any list. This is general information, not medical advice.</p>`
    }
  ]
};
for (const p of PAGES) {
  const x = EXTRA2[p.path];
  if (x) p.sections.push(...x);
}

module.exports = { PAGES };
