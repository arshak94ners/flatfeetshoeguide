/*
 * Batch 7 (English): two pages for the products the owner added on 2026-12-12 (later):
 * the New Balance 990 in Reflection/Marblehead (amzn.to/49nTo7N, ASIN B0CJB2RT5L) and the
 * Vionic Uptown Loafer (amzn.to/4tVCmHt, ASIN B0GNB9B5ZD). Research-based, not wear-tested.
 */
"use strict";

const DATE = "2026-12-12";
const P = (s) => `        <p>${s}</p>`;
const UL = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const NOTE = (what) => `        <p class="muted">Research-based: ${what} Models and colors change, so check the current listing for width, size and materials before you order.</p>`;

const PAGES = [
  {
    lang: "en",
    path: "guides/vionic-uptown-loafer-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Vionic Uptown Loafer for flat feet",
    date: DATE,
    title: "Vionic Uptown Loafer for Flat Feet: Is It Supportive Enough?",
    description: "The Vionic Uptown women's loafer for flat feet: built-in orthotic footbed, deep heel cup, 1.1 in heel and removable insole. Who it suits and what to check.",
    eyebrow: "Dress shoes",
    h1: "Vionic Uptown Loafer for Flat Feet: Is It Supportive Enough?",
    lede: "Most loafers are flat, thin and give your arch nothing. The Vionic Uptown is a women's leather loafer that adds a built-in orthotic footbed and a deep heel cup, which is why it keeps coming up for people with flat feet who need something smarter than a sneaker. Here is what it offers, who it suits and what to check before you buy.",
    sections: [
      {
        id: "specs", h2: "What the Vionic Uptown Loafer offers",
        html: `${P("These are the features Vionic lists for the shoe. We have not wear-tested it, so this is a read of the design, not a long-term review.")}
${UL([
          "<strong>Built-in orthotic footbed (VIO MOTION):</strong> a contoured footbed that supports the arch instead of leaving it flat.",
          "<strong>Deep heel cup:</strong> holds the heel in place, which helps limit the inward roll that many flat feet show.",
          "<strong>Heel height of about 1.1 inches:</strong> a small lift that is still comfortable for a work day.",
          "<strong>Removable EVA insole:</strong> lets you swap in your own orthotic if you need more correction.",
          "<strong>Leather upper:</strong> softens with wear and looks professional."
        ])}`
      },
      {
        id: "why", h2: "Why a loafer needs more than looks for flat feet",
        html: `${P("A loafer has no laces, so nothing locks your midfoot in place. That is why the footbed and the heel cup matter more here than in a lace-up shoe. A flat loafer lets the arch collapse with every step, and the foot slides inside the shoe. A shaped footbed and a firm heel counter do the work the laces cannot.")}
${P("For the wider picture on dress shoes, see <a href=\"/best-dress-shoes-for-flat-feet/\">best dress shoes for flat feet</a>, where the Uptown sits next to other supportive options.")}`
      },
      {
        id: "who", h2: "Who it suits, and who should look elsewhere",
        html: `${UL([
          "<strong>Good fit:</strong> mild to moderate flat feet, office or business-casual days, and anyone who wants arch shape built into a dressy shoe.",
          "<strong>Use your own orthotic:</strong> if a podiatrist prescribed custom orthotics, remove the stock insole and test the fit with yours. A removable insole makes this possible.",
          "<strong>Look elsewhere:</strong> if you need a very wide fit, or you are on your feet for 10 hours or more, a lace-up stability shoe or a work shoe will usually support you better. See <a href=\"/best-work-shoes-flat-feet/\">work shoes for flat feet</a>."
        ])}`
      },
      {
        id: "fit", h2: "Fit tips before you order",
        html: `${UL([
          "Measure your foot first with our <a href=\"/guides/how-to-measure-your-feet/\">measuring guide</a> and compare it with the <a href=\"/shoe-size-conversion-chart/\">size chart</a>.",
          "Try the shoe on in the evening, when feet are at their largest, and walk on a hard floor for a few minutes.",
          "If the heel slips, the shoe is likely too big. If the arch feels like it presses too hard, wear it for short periods for the first few days.",
          "Leather loafers soften, so a snug fit at first is normal, but toes should never be cramped."
        ])}
${NOTE("this page is based on the maker's listed features, not on wearing the shoe.")}`
      }
    ],
    shop: {
      h2: "Check the current price and sizes",
      ids: [["vionicUptownLoafer", "Vionic Uptown Loafer (women's)"], ["vionicTide2", "Vionic Tide II sandal"], ["superfeetBlue", "Superfeet Blue insoles"]],
      all: ["/best-dress-shoes-for-flat-feet/", "See more dress shoes &rarr;"]
    },
    faq: [
      { q: "Is the Vionic Uptown Loafer good for flat feet?", a: "It has a built-in orthotic footbed and a deep heel cup, which most loafers lack, so it is a reasonable choice for mild to moderate flat feet. It is not a substitute for a stability shoe on long days." },
      { q: "Can I use my own orthotics in it?", a: "The EVA insole is removable, so you can try your own. Check the fit with your orthotic in before you commit to wearing it all day." },
      { q: "How high is the heel?", a: "About 1.1 inches, a modest lift that most people find comfortable." },
      { q: "Is it available for men?", a: "This listing is the women's loafer. For men's dress options, see our <a href=\"/best-dress-shoes-for-flat-feet/\">dress shoes guide</a>." }
    ]
  },

  {
    lang: "en",
    path: "guides/new-balance-990-sizing-widths-colors",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "New Balance 990 sizing, widths and colors",
    date: DATE,
    title: "New Balance 990 for Flat Feet: Widths, Sizing and Colors",
    description: "Choosing a New Balance 990 for flat feet: how to pick the width and size, plus the grey Reflection/Marblehead colorway and how it compares with the 928.",
    eyebrow: "Sizing guide",
    h1: "New Balance 990 for Flat Feet: Widths, Sizing and Colors",
    lede: "The New Balance 990 is one of the most popular stable everyday sneakers for flat feet, partly because it comes in a wide range of widths. This guide helps you choose the width and size, and points to the grey Reflection/Marblehead colorway as well as the version in our main review.",
    sections: [
      {
        id: "why", h2: "Why people with flat feet look at the 990",
        html: `${P("The 990 line is a stable, cushioned sneaker with a firm heel and a supportive midsole. The feature that matters most for flat feet is the width range: New Balance offers the 990 from narrow to extra wide, so you can fit the shoe to your foot rather than squeezing into a standard width. Flat feet are often broader because the arch has dropped and the foot spreads out.")}
${P("Read our full <a href=\"/shoe-reviews/new-balance-990-review/\">New Balance 990 review</a> for how it performs, or the comparison with the <a href=\"/compare/\">928 and other shoes</a>. Not set on the 990? <a href=\"/best-new-balance-shoes-for-flat-feet/\">Our New Balance guide for flat feet</a> covers nine models.")}`
      },
      {
        id: "width", h2: "How to choose the width",
        html: `${UL([
          "Measure the widest part of your foot with our <a href=\"/shoe-width-chart/\">shoe width chart</a>.",
          "If the standard width squeezes the sides of your foot or the little toe, move up one width.",
          "If you use a thick insole such as the <a href=\"/best-insoles-for-flat-feet/\">Superfeet</a>, a wider width gives it room.",
          "Check the width label on the listing: widths are written as letters such as D, 2E and 4E for men, and B, D and 2E for women."
        ])}`
      },
      {
        id: "size", h2: "How to choose the size",
        html: `${P("Start from your measured foot length and add about a thumb's width in front of the longest toe. Use the <a href=\"/shoe-size-conversion-chart/\">size conversion chart</a> if you are moving between US, UK and EU sizes. New Balance sizing is generally true to size, but read the newest reviews on the listing for notes on fit.")}`
      },
      {
        id: "colors", h2: "The Reflection/Marblehead colorway",
        html: `${P("Besides the pair in our review, the 990 is sold in a grey Reflection/Marblehead colorway. The colorway is a style choice, so it should not change how the shoe supports your foot, but sizes and widths can differ between listings, so check them on the page before ordering.")}
${NOTE("this guide is based on the brand's listings and general fit patterns, and the colorway pair was not tested by the author.")}`
      }
    ],
    shop: {
      h2: "Check current prices and widths",
      ids: [["newBalance990", "New Balance 990 (our review pair)"], ["nb990Marblehead", "Same 990, another colorway"], ["newBalance928", "New Balance 928 (walking)"], ["superfeetBlue", "Superfeet Blue insoles"]],
      all: ["/best-shoes-for-wide-flat-feet/", "See more wide-fit picks &rarr;"]
    },
    faq: [
      { q: "Does the New Balance 990 come in wide sizes?", a: "Yes. It is offered from narrow to extra wide, which is one of the main reasons it is popular for flat feet." },
      { q: "Does the color change the support?", a: "No. Color is cosmetic, but check size and width on each listing because availability differs." },
      { q: "Should I size up in the 990?", a: "New Balance runs close to true to size. Go up a half size or choose a wider width if you use a thick insole." },
      { q: "Is the 990 or the 928 better for walking?", a: "The 928 is built for walking and is often easier to find in wide widths; the 990 is a more stylish everyday sneaker. See our comparison page." }
    ]
  }
];

module.exports = { PAGES };
