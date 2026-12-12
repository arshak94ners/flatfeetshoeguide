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
        html: `        <p>The <strong>Arizona</strong> relies on its footbed: a raised arch area, a deep heel cup and a firm base. Two straps let you tighten it across the forefoot and instep so the foot stays seated on the arch instead of sliding forward. Many people with flat feet find the contour pushy at first, so give it time before judging. A very high, rigid arch can also feel uncomfortable on a flexible, fully collapsed foot.</p>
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
        <p>The most structured shoe in this list, built for moderate to severe overpronation. Read the <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano review</a>.</p>`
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
      ids: [["hokaArahi9", "Hoka Arahi 9 (men's)"], ["hokaGaviota5Men", "Hoka Gaviota 5 Men's"], ["hokaGaviota5Women", "Hoka Gaviota 5 Women's"], ["brooksAdrenaline", "Brooks Adrenaline GTS"], ["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"], ["asicsGt2000Men", "ASICS GT-2000 14 Men's"], ["asicsGt2000Women", "ASICS GT-2000 14 Women's"], ["mizunoInspire22Men", "Mizuno Wave Inspire 22 Men's"], ["mizunoInspire22Women", "Mizuno Wave Inspire 22 Women's"], ["nb860v14", "New Balance 860 v14 (men's)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 Men's"], ["sauconyHurricane25Women", "Saucony Hurricane 25 Women's"], ["asicsGelKayano", "ASICS Gel-Kayano"]],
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
    description: "Max-support shoes for severe flat feet and heavier runners: Brooks Beast and Ariel GTS 24, Hoka Gaviota 5, Saucony Hurricane 25, Kayano and Bondi.",
    eyebrow: "Flat Feet Academy",
    h1: "Best Max-Support Shoes for Severe Flat Feet and Heavier Runners",
    lede: "If your arches collapse heavily or you're a heavier runner, you want a wide base, a structured heel and a firm inner side. The Brooks Beast GTS 24 (men's) and Ariel GTS 24 (women's) are built for this. The Hoka Gaviota 5, Saucony Hurricane 25 and ASICS Gel-Kayano are good alternatives, and the Hoka Bondi suits walking and standing.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Most support:</strong> Brooks Beast GTS 24 (men's) or Ariel GTS 24 (women's).</li>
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
        <h3>Hoka Gaviota 5</h3>
        <p>A high-cushion stability shoe with Hoka's H-Frame. It tends to feel softer than the Beast. Available in men's and women's versions.</p>
        <h3>Saucony Hurricane 25</h3>
        <p>A cushioned stability shoe aimed at runners who want plush foam with medial support. Men's and women's versions are available.</p>
        <h3>ASICS Gel-Kayano</h3>
        <p>A long-standing structured stability shoe. Read the <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano review</a> and the <a href="/comparisons/asics-gel-kayano-vs-hoka-bondi/">Gel-Kayano vs. Hoka Bondi</a> comparison.</p>
        <h3>Hoka Bondi</h3>
        <p>Not a stability shoe in the strict sense, but its very wide, tall platform feels stable and is a favorite for people who spend long hours on hard floors. See the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi review</a>.</p>
        <p>For lighter stability options, go back to <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">best stability running shoes for flat feet</a>.</p>`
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
      ids: [["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"], ["hokaGaviota5Men", "Hoka Gaviota 5 Men's"], ["hokaGaviota5Women", "Hoka Gaviota 5 Women's"], ["sauconyHurricane25Men", "Saucony Hurricane 25 Men's"], ["sauconyHurricane25Women", "Saucony Hurricane 25 Women's"], ["asicsGelKayano", "ASICS Gel-Kayano"], ["hokaBondi", "Hoka Bondi"]],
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
        html: `        <p>Recovery sandals are for the hours when you are not exercising. A flat foot still needs some arch contour and a bit of heel hold when relaxed, otherwise the arch can tire. Softer foam helps after hard impact, but a very soft slide with no shape can leave the arch with nothing to rest on.</p>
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
        <p>Traditional medial-post stability, as in the 860 v14, with Fresh Foam X cushioning. New Balance often offers several widths. See the <a href="/shoe-reviews/new-balance-928-review/">928</a> and <a href="/shoe-reviews/new-balance-990-review/">990</a> reviews, and <a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">860 v14 vs. Adrenaline GTS</a>.</p>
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

module.exports = { PAGES };
