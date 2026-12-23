/*
 * Head-to-head comparisons built by scripts/gen-reference-pages.js (English;
 * translations in scripts/reference-pages-i18n/<lang>-compare.js).
 *
 * Picked from Search Console (2026-12-10): product queries ("review birkenstock
 * arizona", "hoka bondi shoes review", "new balance 990 on feet", "superfeet
 * green") are where the site gets impressions. Every fact and score comes from
 * the products' reviews on this site and assets/js/products-data.js. Only the
 * Adrenaline GTS review is first-hand wear-testing; the others are research-based.
 */
"use strict";

const { DATE } = require("./reference-shared");
const { scoreTable } = require("./reference-tables");

const ROWS = ["Stability", "Cushioning", "Wide-foot fit", "Value", "Durability", "Overall"];
const SCORES_NOTE = `        <p class="muted">Scores are out of 10 and come from our full reviews, using the same method for every product (<a href="/shoe-database/">how we score</a>). The higher score in each row is in bold.</p>`;

const PAGES = [
  {
    lang: "en",
    path: "comparisons/hoka-bondi-vs-brooks-adrenaline-gts",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "Hoka Bondi vs. Brooks Adrenaline GTS",
    date: DATE,
    title: "Hoka Bondi vs. Brooks Adrenaline GTS for Flat Feet",
    description: "Max cushioning or guided stability? How the Hoka Bondi and Brooks Adrenaline GTS compare for flat feet: support, cushioning, fit, and who should buy which.",
    eyebrow: "Comparison",
    h1: "Hoka Bondi vs. Brooks Adrenaline GTS: Which Is Better for Flat Feet?",
    lede: "These two get recommended to flat-footed people more than almost any other shoes, but for different reasons. The Bondi is about cushioning on a wide, stable base. The Adrenaline GTS is about support that guides your foot. Which one you need depends on whether impact or inward roll is your bigger problem.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Brooks Adrenaline GTS</strong> if you overpronate, get arch, shin or knee aches, or want one shoe for running, walking and standing.</li>
          <li><strong>Choose the Hoka Bondi</strong> if your main problem is hard floors: long shifts on concrete or tile, sore heels and forefoot, and you want the most cushioning you can get.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("hokaBondi", "brooksAdrenaline", "en", ["", "Hoka Bondi", "Brooks Adrenaline GTS"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "support", h2: "Support: wide base vs. GuideRails",
        html: `        <p>The <strong>Adrenaline GTS</strong> uses Brooks' GuideRails system, which limits excess inward roll without a stiff, obviously corrective feel. That's what makes it the better choice for overpronation. Over four months of wear, its support held up longer than its cushioning did.</p>
        <p>The <strong>Bondi</strong> doesn't have dedicated stability features. Its stability comes from a very wide platform under a tall stack of foam, which keeps it from wobbling. That's enough for many people with flat feet, but it's softer, less targeted support than the Adrenaline. The Clifton is neutral too; see <a href="/comparisons/hoka-bondi-vs-hoka-clifton/">how the Bondi and Clifton differ</a>.</p>`
      },
      {
        id: "cushioning", h2: "Cushioning and feel",
        html: `        <p>The Bondi is one of the most cushioned shoes you can buy (9.5 out of 10 in our scoring). It's at its best absorbing the repeated impact of standing and walking on hard floors. The tall platform takes some getting used to if you're coming from low shoes.</p>
        <p>The Adrenaline is moderately cushioned (7.5): softer than a firm stability shoe, firmer than the Bondi, and lighter-feeling for running.</p>`
      },
      {
        id: "fit", h2: "Fit and widths",
        html: `        <p>The Adrenaline GTS comes in standard, wide and extra-wide, and runs true to size with a slightly roomy toe box. The Bondi comes in standard and wide. If you need extra-wide, the Adrenaline is the safer bet. Check your width with our <a href="/shoe-width-chart/">shoe width chart</a>.</p>`
      },
      {
        id: "who", h2: "Who should buy which",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead><tr><th scope="col">If you...</th><th scope="col">Pick</th></tr></thead>
            <tbody>
              <tr><td>Overpronate or have arch, shin or inner-knee pain</td><td>Brooks Adrenaline GTS</td></tr>
              <tr><td>Stand on concrete or tile all day</td><td>Hoka Bondi</td></tr>
              <tr><td>Run regularly</td><td>Brooks Adrenaline GTS</td></tr>
              <tr><td>Need extra-wide</td><td>Brooks Adrenaline GTS</td></tr>
              <tr><td>Want maximum cushioning for sore heels and forefoot</td><td>Hoka Bondi</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Many people end up with both: the Adrenaline for running and active days, the Bondi for long shifts. See the full reviews: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> and <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["brooksAdrenaline", "Guided stability"], ["hokaBondi", "Maximum cushioning"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is the Hoka Bondi or Brooks Adrenaline better for flat feet?", a: "For overpronation and arch pain, the Brooks Adrenaline GTS, because its GuideRails limit inward roll. For long days on hard floors, the Hoka Bondi, because of its maximal cushioning on a wide base." },
      { q: "Is the Hoka Bondi a stability shoe?", a: "No. It's a neutral max-cushion shoe. Its wide base makes it stable, but it has no dedicated stability features like the Adrenaline's GuideRails." },
      { q: "Which is better for standing all day?", a: "Both work. The Bondi is better on very hard floors where impact is the main issue. The Adrenaline is better if your feet roll in and ache along the arch by the end of the day." },
      { q: "Which is better for running?", a: "The Brooks Adrenaline GTS. It's lighter-feeling and built for daily running. The Bondi can be run in, but it's mostly chosen for walking and standing." }
    ]
  },

  {
    lang: "en",
    path: "comparisons/brooks-adrenaline-gts-vs-saucony-guide",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "Brooks Adrenaline GTS vs. Saucony Guide",
    date: DATE,
    title: "Brooks Adrenaline GTS vs. Saucony Guide: Flat Feet Pick",
    description: "Two popular mild-stability running shoes for flat feet compared: support, cushioning, width options, durability and price, and which one fits your feet.",
    eyebrow: "Comparison",
    h1: "Brooks Adrenaline GTS vs. Saucony Guide: Which Stability Shoe for Flat Feet?",
    lede: "Both are mild-stability running shoes that don't feel corrective. The Adrenaline GTS gives more support and more width options. The Saucony Guide is lighter-feeling and usually cheaper, which makes it a good first stability shoe.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Brooks Adrenaline GTS</strong> for more support, wide and extra-wide sizes, and a shoe that also handles walking and standing well.</li>
          <li><strong>Choose the Saucony Guide</strong> if your overpronation is mild, you have a standard-width foot, and you want a lighter, lower-cost way to try a stability shoe.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("brooksAdrenaline", "sauconyGuide", "en", ["", "Brooks Adrenaline GTS", "Saucony Guide"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "support", h2: "Support",
        html: `        <p>The <strong>Adrenaline</strong> uses GuideRails to keep excess motion in check and scores 8 out of 10 for stability. The <strong>Guide</strong> builds a supportive medial section into its PWRRUN foam instead of a separate post (6.5 for stability). It's enough for many mild cases, but not for significant arch collapse. If the Guide feels like too little, that tells you to go firmer next time.</p>`
      },
      {
        id: "fit", h2: "Fit, width and drop",
        html: `        <ul>
          <li><strong>Width:</strong> the Adrenaline comes in standard, wide and extra-wide. The Guide has a narrower width range, so check before buying if you have a wide forefoot.</li>
          <li><strong>Drop:</strong> about 12 mm on the Adrenaline, about 8 mm on the Guide. A lower drop puts a little more load on the calves and Achilles.</li>
          <li><strong>Weight:</strong> the Adrenaline is around 10.5 oz. The Guide feels lighter underfoot.</li>
        </ul>`
      },
      {
        id: "durability", h2: "Durability and value",
        html: `        <p>The Adrenaline lasted about 280 miles of mixed running and walking in our four-month wear test before the cushioning softened noticeably, in line with the usual 300 to 500 mile range. Buyer feedback says the Guide's outsole tends to wear sooner under high mileage. The Guide usually costs less, which is why it scores higher for value.</p>
        <p>Full reviews: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> and <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a>. For a firmer option, see <a href="/comparisons/saucony-guide-vs-asics-gel-kayano/">Saucony Guide vs. ASICS Gel-Kayano</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["brooksAdrenaline", "More support, more widths"], ["sauconyGuide", "Lighter, budget-friendly"]],
      all: ["/best-running-shoes-flat-feet/", "See every pick in Best Running Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is the Saucony Guide as supportive as the Brooks Adrenaline?", a: "No. Both are mild-stability shoes, but the Adrenaline's GuideRails give more support. The Guide suits mild overpronation." },
      { q: "Which is better for wide flat feet?", a: "The Brooks Adrenaline GTS, which is sold in wide and extra-wide. The Guide has a narrower width range." },
      { q: "Which lasts longer?", a: "The Adrenaline tends to hold up better under high mileage. Buyer feedback reports the Guide's outsole wearing sooner." },
      { q: "Is the Saucony Guide a good first stability shoe?", a: "Yes. Its lighter support and lower price make it a sensible way to find out how much stability you need." }
    ]
  },

  {
    lang: "en",
    path: "comparisons/new-balance-990-vs-new-balance-928",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "New Balance 990 vs. 928",
    date: DATE,
    title: "New Balance 990 vs. 928 for Flat Feet: Which to Buy?",
    description: "New Balance 990 or 928 for flat feet? A lifestyle sneaker vs. a purpose-built walking shoe: stability, cushioning, widths, looks and who should pick which.",
    eyebrow: "Comparison",
    h1: "New Balance 990 vs. 928: Which Is Better for Flat Feet?",
    lede: "Both come in narrow through extra-wide, which is why both get recommended for wide, flat feet. The difference is purpose: the 990 is a premium everyday sneaker, the 928 is a walking shoe built for stability first.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the New Balance 928</strong> for the most stability: long walks, standing at work, ankles that roll in. It looks more orthopedic.</li>
          <li><strong>Choose the New Balance 990</strong> for a stable, wide sneaker you'll wear every day and that looks like a normal lifestyle shoe.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("newBalance990", "newBalance928", "en", ["", "New Balance 990", "New Balance 928"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "stability", h2: "Stability: ENCAP vs. rollbar",
        html: `        <p>The <strong>990</strong> uses New Balance's ENCAP midsole, a firm polyurethane rim around a softer core, which gives a planted feel and reduces side-to-side rocking. It's stable for a lifestyle sneaker but has less dedicated arch support than a stability shoe.</p>
        <p>The <strong>928</strong> adds a rollbar heel stabilizer, a firm piece in the heel that resists the heel tipping inward when you land. That's why it scores 9 for stability, among the highest on the site.</p>`
      },
      {
        id: "comfort", h2: "Cushioning, looks and price",
        html: `        <ul>
          <li><strong>Cushioning:</strong> both are firm rather than plush (6.5 each). If you want soft, see the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>.</li>
          <li><strong>Looks:</strong> the 990 is a classic lifestyle sneaker. The 928 looks more clinical and comes in fewer colors.</li>
          <li><strong>Price:</strong> the 990 sits at a premium price for a sneaker. The 928 usually costs less, which is why it scores higher for value.</li>
          <li><strong>Running:</strong> neither is a running shoe. See <a href="/best-running-shoes-flat-feet/">running shoes for flat feet</a> for that.</li>
        </ul>
        <p>Full reviews: <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> and <a href="/shoe-reviews/new-balance-928-review/">New Balance 928</a>. Want the 928's control in a running shoe? Read <a href="/comparisons/new-balance-928-vs-new-balance-1540/">928 vs. 1540 for flat feet</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["newBalance928", "Maximum walking stability"], ["newBalance990", "Stable everyday sneaker"]],
      all: ["/best-walking-shoes-flat-feet/", "See every pick in Best Walking Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is the New Balance 928 or 990 better for flat feet?", a: "The 928 gives more stability thanks to its rollbar heel stabilizer. The 990 is the better everyday sneaker if you want stability and width with normal sneaker looks." },
      { q: "Do both come in wide sizes?", a: "Yes. Both are sold from narrow through extra-wide, one of the widest ranges of any mainstream shoe." },
      { q: "Can I run in the New Balance 990 or 928?", a: "Neither is a running shoe. The 990 is a lifestyle sneaker and the 928 is built for walking." },
      { q: "Which is better for standing at work?", a: "The 928, for its firm, wide base and rollbar stabilizer. If your floor is very hard, consider adding a cushioned shoe like the Hoka Bondi to your rotation." }
    ]
  },

  {
    lang: "en",
    path: "comparisons/superfeet-green-vs-sof-sole-insoles",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "Superfeet GREEN vs. Sof Sole Insoles",
    date: DATE,
    title: "Superfeet GREEN vs. Sof Sole Insoles for Flat Feet",
    description: "A rigid premium orthotic vs. a budget cushioned insole: how Superfeet GREEN and Sof Sole Plantar Fasciitis insoles compare for flat feet, and who needs which.",
    eyebrow: "Comparison",
    h1: "Superfeet GREEN vs. Sof Sole Plantar Fasciitis Insoles: Which Do You Need?",
    lede: "These two insoles solve different problems. Superfeet GREEN is a rigid shell that holds a collapsed arch in place. Sof Sole is a cushioned, gel-padded insole that softens heel and arch impact for much less money.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose Superfeet GREEN</strong> if your arch collapses noticeably, you're on your feet a lot or do high-impact activity, and you need real structure.</li>
          <li><strong>Choose Sof Sole</strong> if your flat feet are mild, your main complaint is tired, achy feet, or you want a cheap way to see if insoles help at all.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("superfeetGreen", "sofSole", "en", ["", "Superfeet GREEN", "Sof Sole"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "how", h2: "How they work",
        html: `        <p><strong>Superfeet GREEN</strong> has a rigid biomechanical shell running the full length, with a high, firm arch and a foam top layer. The shell holds the heel in a more neutral position and stops the arch collapsing. It's Superfeet's firmest, highest-arch model (9.5 for stability).</p>
        <p><strong>Sof Sole</strong> uses a foam base with gel inserts at the heel and arch and a moderate arch bump. It cushions rather than corrects (7.5 for cushioning, 5 for stability). That's the difference explained in <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a>.</p>`
      },
      {
        id: "practical", h2: "Fit, break-in and lifespan",
        html: `        <ul>
          <li><strong>Shoe room:</strong> GREEN is thick and takes up noticeable volume. Use it in place of the factory insole, in shoes with some room. Sof Sole fits more shoes.</li>
          <li><strong>Break-in:</strong> GREEN usually needs a gradual break-in. See <a href="/guides/how-to-break-in-orthotics/">how to break in orthotics</a>. Sof Sole feels comfortable right away.</li>
          <li><strong>Lifespan:</strong> GREEN's shell lasts much longer (8.5 for durability). Sof Sole's foam and gel compress sooner (5.5).</li>
          <li><strong>Price:</strong> Sof Sole costs a fraction of the price, which is why it scores 9 for value.</li>
        </ul>
        <p>Full reviews: <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> and <a href="/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/">Sof Sole</a>. Want something in between? See <a href="/comparisons/superfeet-green-vs-powerstep-pinnacle/">Superfeet GREEN vs. Powerstep Pinnacle</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["superfeetGreen", "Firm, structured support"], ["sofSole", "Budget cushioning"], ["powerstepPinnacle", "The middle ground"]],
      all: ["/best-insoles-for-flat-feet/", "See every pick in Best Insoles for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Are Superfeet GREEN better than Sof Sole for flat feet?", a: "For significant arch collapse, yes: GREEN's rigid shell gives real structural support. For mild flat feet or tired feet, Sof Sole's cushioning may be enough at a much lower price." },
      { q: "Do Sof Sole insoles help plantar fasciitis?", a: "They cushion the heel and arch and can ease symptoms, but they aren't a medical treatment. Persistent heel pain should be checked by a professional." },
      { q: "Are Superfeet GREEN too firm?", a: "They can be for mild flat feet. GREEN is Superfeet's firmest model; a semi-rigid insole like the Powerstep Pinnacle is a gentler option." },
      { q: "How long do they last?", a: "Superfeet GREEN lasts much longer thanks to its rigid shell. Sof Sole's foam and gel compress faster and need replacing more often with daily use." }
    ]
  },

  {
    lang: "en",
    path: "comparisons/hoka-bondi-vs-new-balance-990",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "Hoka Bondi vs. New Balance 990",
    date: DATE,
    title: "Hoka Bondi vs. New Balance 990: All-Day Comfort Compared",
    description: "Soft and tall or firm and wide? The Hoka Bondi and New Balance 990 compared for flat feet on long days: cushioning, stability, width range and style.",
    eyebrow: "Comparison",
    h1: "Hoka Bondi vs. New Balance 990: Which Is Better for Long Days with Flat Feet?",
    lede: "Both are popular for long days on your feet, but they feel completely different. The Bondi is tall and soft on a wide base. The 990 is firm and planted, and comes in more widths than almost any other sneaker.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Hoka Bondi</strong> if hard floors hurt and you want maximum cushioning, for example on long shifts in a hospital, shop or warehouse.</li>
          <li><strong>Choose the New Balance 990</strong> if you need a wide or extra-wide fit and prefer a firm, stable feel in a shoe that looks like a normal sneaker.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("hokaBondi", "newBalance990", "en", ["", "Hoka Bondi", "New Balance 990"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "feel", h2: "How they feel",
        html: `        <p>The <strong>Bondi</strong> has one of the tallest, softest midsoles available (9.5 for cushioning). A wide platform underneath keeps it stable, but the height takes a few days to get used to.</p>
        <p>The <strong>990</strong> has a firm dual-density ENCAP midsole (6.5 for cushioning, 7.5 for stability). It feels planted and reduces side-to-side rocking, but it's not plush.</p>`
      },
      {
        id: "fit", h2: "Width and fit",
        html: `        <p>This is the 990's big advantage: narrow through extra-wide in most releases (9.5 for wide feet). The Bondi comes in standard and wide (7.0). If you've struggled to find shoes wide enough, start with the 990, and check your size with our <a href="/shoe-width-chart/">shoe width chart</a>.</p>`
      },
      {
        id: "other", h2: "Weight, style and price",
        html: `        <ul>
          <li><strong>Weight:</strong> both are on the heavy side: the Bondi from extra foam, the 990 from its dense midsole.</li>
          <li><strong>Style:</strong> the 990 is a classic lifestyle sneaker. The Bondi looks like a chunky running shoe.</li>
          <li><strong>Price:</strong> the 990 is the more expensive of the two.</li>
          <li><strong>Arch support:</strong> neither has a dedicated stability system. Add an insole like the <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> if you need more.</li>
        </ul>
        <p>Full reviews: <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> and <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["hokaBondi", "Maximum cushioning"], ["newBalance990", "Widest size range"], ["nb990Marblehead", "Same 990, another colorway"], ["powerstepPinnacle", "Adds arch support to either"]],
      all: ["/best-shoes-for-wide-flat-feet/", "See every pick in Best Shoes for Wide Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is the Hoka Bondi or New Balance 990 better for standing all day?", a: "The Bondi if hard floors are the main problem, because of its maximal cushioning. The 990 if you need a wide fit and prefer a firmer, more planted feel." },
      { q: "Which is better for wide flat feet?", a: "The New Balance 990, which comes in narrow through extra-wide. The Bondi comes in standard and wide." },
      { q: "Is the New Balance 990 good for flat feet?", a: "It's a good everyday sneaker for wide, flat feet thanks to its stable midsole and width range, but it has less arch support than a dedicated stability shoe." },
      { q: "Do I need an insole with these shoes?", a: "Not always. If you overpronate noticeably or get arch pain, a semi-rigid insole adds the arch support neither shoe has built in." }
    ]
  },

  {
    lang: "en",
    path: "comparisons/powerstep-pinnacle-vs-sof-sole-insoles",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "Powerstep Pinnacle vs. Sof Sole Insoles",
    date: DATE,
    title: "Powerstep Pinnacle vs. Sof Sole Insoles for Flat Feet",
    description: "Semi-rigid support or budget cushioning? How the Powerstep Pinnacle and Sof Sole Plantar Fasciitis insoles compare for flat feet, and who should buy which.",
    eyebrow: "Comparison",
    h1: "Powerstep Pinnacle vs. Sof Sole Plantar Fasciitis Insoles: Which Should You Buy?",
    lede: "Both are popular first insoles for flat feet, and both cost far less than custom orthotics. The Pinnacle adds real arch structure under a cushioned top. Sof Sole is mainly cushioning, for the lowest price.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the Powerstep Pinnacle</strong> if you want noticeable arch support for everyday wear, for mild to moderate flat feet.</li>
          <li><strong>Choose Sof Sole</strong> if your flat feet are mild, your main issue is tired or sore heels, and you want the cheapest way to try an insole.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("powerstepPinnacle", "sofSole", "en", ["", "Powerstep Pinnacle", "Sof Sole"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "how", h2: "How they work",
        html: `        <p>The <strong>Pinnacle</strong> has a semi-rigid arch shell under a dual-layer cushioned top cover. It sits between a soft cushioned insole and a rigid orthotic like the <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> (7 for stability, 7 for cushioning).</p>
        <p><strong>Sof Sole</strong> uses a foam base with gel at the heel and arch and a moderate arch bump. It cushions rather than corrects (5 for stability, 7.5 for cushioning).</p>`
      },
      {
        id: "practical", h2: "Price, lifespan and fit",
        html: `        <ul>
          <li><strong>Price:</strong> Sof Sole is the cheaper of the two (9 for value vs. 8).</li>
          <li><strong>Lifespan:</strong> the Pinnacle's shell keeps its shape longer, but its soft top cover compresses over time (6.5 for durability). Sof Sole's foam and gel compress sooner (5.5). See <a href="/guides/how-long-do-insoles-last/">how long insoles last</a>.</li>
          <li><strong>Fit:</strong> both are trim-to-fit and replace your shoe's factory insole.</li>
          <li><strong>Break-in:</strong> the Pinnacle may need a few days to get used to. See <a href="/guides/how-to-break-in-orthotics/">how to break in orthotics</a>.</li>
        </ul>
        <p>Full reviews: <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> and <a href="/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/">Sof Sole</a>. Need firmer support? See <a href="/comparisons/superfeet-green-vs-powerstep-pinnacle/">Superfeet GREEN vs. Powerstep Pinnacle</a>. Pinnacle too thick for your shoe? See <a href="/comparisons/powerstep-original-vs-pinnacle/">how the PowerStep Original differs</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["powerstepPinnacle", "Semi-rigid support"], ["sofSole", "Budget cushioning"]],
      all: ["/best-insoles-for-flat-feet/", "See every pick in Best Insoles for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is Powerstep Pinnacle better than Sof Sole for flat feet?", a: "For arch support, yes: its semi-rigid shell holds the arch better. Sof Sole is mainly cushioning and suits mild flat feet or a tight budget." },
      { q: "Which is better for plantar fasciitis?", a: "Many people do better with the Pinnacle's firmer arch support, which reduces strain on the plantar fascia. Sof Sole's gel heel cushioning can ease heel pain for milder cases. Neither replaces medical care for persistent pain." },
      { q: "Which lasts longer?", a: "The Powerstep Pinnacle, thanks to its semi-rigid shell. Sof Sole's foam and gel compress faster with daily use." },
      { q: "Do I need to remove my shoe's insole?", a: "Yes, for both. They're full-length insoles designed to replace the factory insole." }
    ]
  },

  {
    lang: "en",
    path: "comparisons/asics-gel-kayano-vs-hoka-bondi",
    crumbs: [{ name: "Comparisons", path: "comparisons/" }],
    crumbName: "ASICS Gel-Kayano vs. Hoka Bondi",
    date: DATE,
    title: "ASICS Gel-Kayano vs. Hoka Bondi for Flat Feet",
    description: "Firm stability or maximum cushioning? How the ASICS Gel-Kayano and Hoka Bondi compare for flat feet: support, cushioning, fit, price and who should buy which.",
    eyebrow: "Comparison",
    h1: "ASICS Gel-Kayano vs. Hoka Bondi: Which Is Better for Flat Feet?",
    lede: "Both are premium, well-cushioned shoes, but they solve different problems. The Gel-Kayano is one of the most structured stability shoes you can buy. The Bondi is about maximum cushioning on a wide, stable base.",
    sections: [
      {
        id: "verdict", h2: "Quick verdict",
        html: `        <ul>
          <li><strong>Choose the ASICS Gel-Kayano</strong> if your arch collapses noticeably, softer stability shoes haven't been enough, or you run higher mileage.</li>
          <li><strong>Choose the Hoka Bondi</strong> if hard floors are your main problem and you want the softest, most cushioned shoe for walking and standing.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Scores side by side",
        html: `${scoreTable("asicsGelKayano", "hokaBondi", "en", ["", "ASICS Gel-Kayano", "Hoka Bondi"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "support", h2: "Support",
        html: `        <p>The <strong>Gel-Kayano</strong> uses a firmer, more traditional structure on the inner side of the midsole (9.5 for stability, among the highest on the site). It's built for moderate to severe overpronation and can feel like too much for mild, flexible flat feet.</p>
        <p>The <strong>Bondi</strong> has no dedicated stability system. A very wide platform keeps its tall stack stable (7 for stability), but the support is softer and less targeted.</p>`
      },
      {
        id: "feel", h2: "Cushioning, fit and price",
        html: `        <ul>
          <li><strong>Cushioning:</strong> both are well cushioned. The Bondi is softer (9.5 vs. 8.5).</li>
          <li><strong>Fit:</strong> the Kayano's midfoot runs a little narrow; it comes in standard and wide. The Bondi comes in standard and wide too. Check the <a href="/shoe-width-chart/">shoe width chart</a>.</li>
          <li><strong>Drop:</strong> about 10 mm on the Kayano. The Bondi is a tall-stack shoe on a wide base.</li>
          <li><strong>Price:</strong> the Kayano is the more expensive of the two.</li>
          <li><strong>Durability:</strong> the Kayano scores 8.5, the Bondi 7.5.</li>
        </ul>
        <p>Full reviews: <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> and <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>. Want something gentler than the Kayano? See <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gel-kayano/">Brooks Adrenaline GTS vs. ASICS Gel-Kayano</a>.</p>`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["asicsGelKayano", "Firm stability"], ["hokaBondi", "Maximum cushioning"]],
      all: ["/best-shoes-for-overpronation/", "See every pick in Best Shoes for Overpronation &rarr;"]
    },
    faq: [
      { q: "Is the ASICS Gel-Kayano or Hoka Bondi better for flat feet?", a: "For noticeable arch collapse and overpronation, the Gel-Kayano, which is one of the most structured stability shoes available. For long days on hard floors, the Bondi, for its maximal cushioning." },
      { q: "Is the Hoka Bondi supportive enough for overpronation?", a: "For mild cases it can be, thanks to its wide base. For moderate to severe overpronation, a stability shoe like the Gel-Kayano gives more control." },
      { q: "Which is better for running?", a: "The Gel-Kayano, especially at higher mileage. The Bondi is mostly chosen for walking and standing." },
      { q: "Is the Gel-Kayano too firm for mild flat feet?", a: "It can be. For mild, flexible flat feet, a gentler stability shoe like the Brooks Adrenaline GTS is often more comfortable." }
    ]
  }
];

module.exports = { PAGES };
