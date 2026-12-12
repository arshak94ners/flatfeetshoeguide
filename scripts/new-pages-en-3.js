/*
 * Single-model Q&A guides ("Is X good for flat feet?") built by
 * scripts/gen-reference-pages.js. Research-based: none of these shoes were
 * wear-tested by the author, and no specs, prices or scores are stated.
 */
"use strict";

const { table } = require("./reference-tables");

const DATE = "2026-12-12";
const NOTE = (name) => `        <p><strong>How this page was made:</strong> this is research-based. It is built from the manufacturer's descriptions and the general behavior of the ${name} line. I haven't worn it, so nothing here is a wear-test result. Models change yearly, so everything below is about this version. Check current width and size options on the listing before you buy. This is general information, not medical advice; see a podiatrist for foot pain that doesn't settle.</p>`;
const TRY = `        <ol>
          <li>Try it late in the day, with the socks you wear for your main activity and your own insole or orthotic if you use one.</li>
          <li>Squeeze the heel counter, then twist the shoe like a towel. A supportive shoe resists both.</li>
          <li>Stand still and check that the inner edge of your arch isn't being pressed hard, and that your heel doesn't lift when you walk.</li>
          <li>Walk or jog for a few minutes. Pain in the first week of real use is a reason to return it, not to "break it in".</li>
          <li>Buy from a seller with a decent return window and keep the box.</li>
        </ol>`;

const mk = (o) => ({
  lang: "en",
  path: "guides/" + o.slug,
  crumbs: [{ name: "Guides", path: "guides/" }],
  crumbName: o.crumbName,
  date: DATE,
  title: o.title,
  description: o.description,
  eyebrow: "Flat Feet Academy",
  h1: o.h1,
  lede: o.lede,
  sections: [
    { id: "verdict", h2: "Quick verdict", html: `${o.verdict}\n${NOTE(o.name)}` },
    { id: "glance", h2: `${o.name} at a glance`, html: table(["Question", "Short answer"], o.glance) },
    ...o.body,
    { id: "alternatives", h2: "Alternatives to consider", html: o.alts },
    { id: "try", h2: "How to try it without wasting money", html: `${o.tryIntro}\n${TRY}\n${o.tryOutro}` }
  ],
  shop: o.shop,
  faq: o.faq
});

const PAGES = [
  // ---------------------------------------------------------------- Hoka Arahi 9
  mk({
    slug: "is-hoka-arahi-9-good-for-flat-feet",
    crumbName: "Is the Hoka Arahi 9 Good for Flat Feet?",
    name: "Hoka Arahi 9",
    title: "Is the Hoka Arahi 9 Good for Flat Feet? Honest Answer",
    description: "Is the Hoka Arahi 9 good for flat feet? A direct answer on its J-Frame support, who it suits, who should skip it, fit notes and alternatives.",
    h1: "Is the Hoka Arahi 9 Good for Flat Feet?",
    lede: "Yes, for most people with flat feet who overpronate mildly to moderately, the Hoka Arahi 9 is a sensible pick. It is a cushioned stability shoe that uses Hoka's J-Frame, a firmer inner structure, to limit inward roll without feeling stiff. It is a weaker choice if you need very firm, maximum correction or a wide fit.",
    verdict: `        <ul>
          <li><strong>Good for:</strong> flat feet with mild to moderate overpronation, daily running and walking, runners who want support in a lighter-feeling shoe than a traditional stability trainer.</li>
          <li><strong>Think twice if:</strong> you need the most rigid support available, you have a wide forefoot and the listing offers few widths, or you want a softer neutral ride.</li>
          <li><strong>Bottom line:</strong> a good middle-of-the-road stability shoe. If your arches ache mainly from impact rather than roll, it still works; if your ankles collapse inward a lot, step up to a firmer model.</li>
        </ul>`,
    glance: [
      ["Category", "Cushioned stability running shoe"],
      ["Support approach", "<strong>J-Frame</strong> firmer structure along the inner side and heel"],
      ["Feel", "Cushioned but guided; less plush than a max-cushion neutral"],
      ["Best activities", "Daily running, walking, light standing"],
      ["Linked model", "Men's version on the shop link below"],
      ["Widths", "Check current width options on the listing"]
    ],
    body: [
      {
        id: "support", h2: "How its support works for flat feet",
        html: `        <p>The Arahi line is Hoka's stability model. Instead of a rigid plastic post, it relies on the J-Frame: a firmer, shaped section of midsole that wraps the heel and runs along the arch side of the shoe. The idea is to slow how fast your foot rolls inward after landing, which is the motion that tires flat arches, so the shoe does gentle steering rather than forcing a position.</p>
        <p>That matters because most flat feet don't need maximum correction. Our guide to <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> explains why mild stability is usually the best starting point, and the Arahi sits right there. Hoka's tall, rockered midsoles also soften impact, which many flat-footed walkers appreciate on hard floors.</p>
        <p>What it does not do is replace an insole. The stock footbed is a general-purpose one, and if you use a custom or off-the-shelf orthotic you should swap it in and check the fit. See <a href="/best-insoles-for-flat-feet/">the best insoles for flat feet</a> for options.</p>`
      },
      {
        id: "who", h2: "Who it suits and who it doesn't",
        html: `        <h3>It suits you if</h3>
        <ul>
          <li>You have flat or low arches and your wear pattern shows mild inward roll.</li>
          <li>You want a stability shoe that doesn't feel heavy or harsh.</li>
          <li>You split time between runs and walks, or want one daily trainer.</li>
        </ul>
        <h3>Look elsewhere if</h3>
        <ul>
          <li>You are heavier or have severe overpronation and want a firmer, more structured shoe, such as the <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast GTS 24</a>.</li>
          <li>You have wide feet and can't find a width that fits. Read the <a href="/shoe-width-chart/">shoe width chart</a> and check each width listed before ordering.</li>
          <li>You want the plushest ride possible; see the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi review</a>.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Fit and sizing notes",
        html: `        <p>Hoka's cushioned shoes generally have a roomy, rounded feel through the midfoot, but the exact fit varies by version and by width. Because flat feet tend to spread under load, shop in the afternoon and measure both feet standing; our <a href="/guides/how-to-choose-shoes-for-flat-feet/">checklist for choosing shoes for flat feet</a> has the full routine. Leave about a thumb's width in front of your longest toe, and make sure the heel doesn't slip, since a loose heel undermines the J-Frame.</p>
        <p>The shop link on this page is for the men's version. If you are shopping for a women's model, search for it on the retailer and check its width options separately.</p>`
      },
      {
        id: "vs", h2: "Where it sits among stability shoes",
        html: `        <p>Compared with a classic guided-stability trainer such as the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a>, the Arahi aims for a lighter, more cushioned feel with comparable mild support. Compared with the <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a>, it leans more cushioned. Compared with the ASICS line, it is less structured underfoot. For a head-to-head, see <a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Hoka Arahi 9 vs. Brooks Adrenaline GTS</a>, <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 vs. Gaviota 5</a> and <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Arahi 9 vs. Saucony Hurricane 25</a>.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Hoka Gaviota 5</a> if you want more support and structure from the same brand.</li>
          <li><a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Brooks Adrenaline GTS</a> for a proven guided-stability daily trainer. See <a href="/shoe-reviews/brooks-adrenaline-gts-review/">the full review</a>.</li>
          <li><a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Saucony Hurricane 25</a> for a plusher stability ride.</li>
          <li>Browse <a href="/best-running-shoes-flat-feet/">the best running shoes for flat feet</a> or the <a href="/comparisons/">comparisons</a> hub.</li>
        </ul>`,
    tryIntro: `        <p>The Arahi is easy to judge in a few minutes if you know what to look for.</p>`,
    tryOutro: `        <p>Not sure whether stability is what you need? Take the <a href="/shoe-finder/">shoe finder quiz</a> or read <a href="/guides/running-with-flat-feet/">running with flat feet</a>.</p>`,
    shop: {
      h2: "Check current prices",
      ids: [["hokaArahi9", "Hoka Arahi 9 (men's)"], ["brooksAdrenaline", "Alternative: Adrenaline GTS"], ["hokaGaviota5Men", "Alternative: Gaviota 5 (men's)"], ["hokaGaviota5Women", "Alternative: Gaviota 5 (women's)"]],
      all: ["/best-running-shoes-flat-feet/", "See the best running shoes for flat feet &rarr;"]
    },
    faq: [
      { q: "Is the Hoka Arahi 9 good for flat feet?", a: "Yes for mild to moderate overpronation. Its J-Frame gives gentle stability with a cushioned ride. For severe overpronation or a need for very firm support, a more structured shoe is a better fit." },
      { q: "Is the Hoka Arahi 9 a stability shoe?", a: "Yes. It is Hoka's stability model, using the J-Frame instead of a hard plastic post. It guides the foot more softly than older-style stability trainers." },
      { q: "Do I need an insole with the Hoka Arahi 9?", a: "Not always. If you already use an orthotic, replace the stock insole and re-check the fit. Otherwise try it as is for a couple of weeks and add arch support if your arches still ache." },
      { q: "Is the Arahi 9 good for walking and standing?", a: "It can be. The cushioning and guided base suit walking, though some people prefer a wider, flatter shoe for all-day standing. Try it on a hard floor before committing." },
      { q: "Does the Arahi 9 come in wide sizes?", a: "Width options vary by version and retailer. Check the current options on the listing and measure your feet first." }
    ]
  }),

  // ---------------------------------------------------------------- Brooks Beast / Ariel
  mk({
    slug: "is-brooks-beast-gts-24-good-for-flat-feet",
    crumbName: "Is the Brooks Beast GTS 24 Good for Flat Feet?",
    name: "Brooks Beast GTS 24 and Ariel GTS 24",
    title: "Is the Brooks Beast GTS 24 Good for Flat Feet? (+ Ariel)",
    description: "Is the Brooks Beast GTS 24 good for flat feet? Direct answer on this max-support shoe and its women's twin, the Ariel GTS 24: fit, who needs it, alternatives.",
    h1: "Is the Brooks Beast GTS 24 Good for Flat Feet? (Also Covers the Ariel GTS 24)",
    lede: "Yes, if your flat feet overpronate heavily or you want maximum, structured support. The Brooks Beast GTS 24 (men's) and Ariel GTS 24 (women's) are Brooks' most supportive daily stability shoes, built on a wide, firm base with GuideRails. They are overkill for mild cases, and a poor choice if you want a light, flexible ride.",
    verdict: `        <ul>
          <li><strong>Good for:</strong> moderate to severe overpronation, heavier runners and walkers, anyone who has outgrown a mild stability shoe like the Adrenaline GTS.</li>
          <li><strong>Think twice if:</strong> your overpronation is mild, you dislike a firmer, more structured ride, or you want a lightweight shoe for fast running.</li>
          <li><strong>Bottom line:</strong> the Beast and Ariel are the "more support" step above the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a>. Choose them because you need that step, not because more support sounds safer.</li>
        </ul>`,
    glance: [
      ["Category", "Maximum-support stability running and walking shoe"],
      ["Support approach", "<strong>GuideRails</strong> holistic support plus a broad, structured base"],
      ["Men's / women's", "Beast GTS 24 is the men's model; Ariel GTS 24 is the women's"],
      ["Feel", "Firmer and more structured than mild-stability shoes"],
      ["Best activities", "Walking, standing, steady running at an easy pace"],
      ["Widths", "Brooks offers several widths in many models; check what is listed for this version"]
    ],
    body: [
      {
        id: "support", h2: "What GuideRails does for flat feet",
        html: `        <p>Brooks' GuideRails are firmer supports on either side of the heel, designed to keep excess movement in check instead of pushing the arch up. If your foot rolls inward, the inner rail limits how far it goes. If your knee drifts inward, the rails help keep it aligned. It's a "guardrail" approach rather than a pronounced arch bump, and it tends to suit flat feet well because it doesn't dig into a low arch.</p>
        <p>The Beast and Ariel add more structure around that idea: a wider platform, a firmer midsole feel and a sturdier overall build than the Adrenaline. This is why they appear in many "best shoes for severe overpronation" lists. For the broader context, read <a href="/best-shoes-for-overpronation/">best shoes for overpronation</a> and <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a>.</p>`
      },
      {
        id: "who", h2: "Who it is for, and who it isn't",
        html: `        <h3>A good match</h3>
        <ul>
          <li>Flat feet with clear inward roll, tired arches by midday, or shin and knee aches that fade in a more supportive shoe.</li>
          <li>Heavier wearers, who put more load on the midsole and arch.</li>
          <li>Anyone on their feet all day who wants a stable, forgiving base. See <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a>.</li>
        </ul>
        <h3>A poor match</h3>
        <ul>
          <li>Mild flat feet with no pain. A mild-stability or neutral shoe is usually enough, and too much support can feel restrictive.</li>
          <li>Runners who want a snappy, light shoe for tempo work.</li>
          <li>People who want a soft, bouncy feel. The extra structure comes with a firmer feel than a neutral max-cushion shoe.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Fit, width and sizing",
        html: `        <p>These shoes are built roomier than a typical performance trainer, and Brooks is known for offering extra widths across its stability range. That is a real advantage for wide flat feet; confirm the options listed for this version and read the <a href="/shoe-width-chart/">shoe width chart</a> and <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a> before ordering. Buy the right width rather than a longer length.</p>
        <p>Men should look at the Beast GTS 24; women should look at the Ariel GTS 24. Both are linked in the shop box below. Try them with your usual socks and any insole you use, and check that the heel is locked in without pressure on the inner ankle bone.</p>`
      },
      {
        id: "step", h2: "Beast vs. Adrenaline: which step do you need?",
        html: `        <p>The Adrenaline GTS is Brooks' mild-to-moderate stability shoe; the Beast and Ariel are the firmer step up. If you've read the <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> guide and you are unsure which side of the line you sit on, start with the Adrenaline. Move to the Beast or Ariel if the Adrenaline still lets your arch or knee ache, or your wear pattern shows heavy inner-edge wear. For a direct pairing with a Hoka alternative, see <a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5 vs. Brooks Beast GTS 24</a>.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5</a>, a cushioned, structured Hoka alternative.</li>
          <li><a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> if the Beast or Ariel feels like too much.</li>
          <li><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">ASICS GT-2000 14</a> for a different take on guided stability.</li>
          <li><a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> for cushioned, structured support.</li>
          <li>All options: <a href="/best-shoes-for-flat-feet/">best shoes for flat feet</a> and <a href="/comparisons/">comparisons</a>.</li>
        </ul>`,
    tryIntro: `        <p>Because these are firmer shoes, a quick in-store check tells you a lot.</p>`,
    tryOutro: `        <p>If your pain doesn't improve after a couple of weeks of wearing properly supportive shoes, see a podiatrist rather than adding more shoe. Related reading: <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a>.</p>`,
    shop: {
      h2: "Check current prices",
      ids: [["brooksBeastGts24", "Beast GTS 24 (men's)"], ["brooksArielGts24", "Ariel GTS 24 (women's)"], ["brooksAdrenaline", "Alternative: Adrenaline GTS"], ["hokaGaviota5Men", "Alternative: Gaviota 5 (men's)"], ["hokaGaviota5Women", "Alternative: Gaviota 5 (women's)"]],
      all: ["/best-shoes-for-overpronation/", "See the best shoes for overpronation &rarr;"]
    },
    faq: [
      { q: "Is the Brooks Beast GTS 24 good for flat feet?", a: "Yes, especially for moderate to severe overpronation or heavier wearers. Its GuideRails and wide, structured base limit inward roll. For mild flat feet, a lighter stability shoe is usually enough." },
      { q: "What is the women's version of the Brooks Beast?", a: "The Ariel GTS 24. It is Brooks' women's maximum-support stability shoe and follows the same approach as the Beast." },
      { q: "Is the Beast or Ariel better than the Adrenaline GTS?", a: "It is more supportive, not automatically better. If the Adrenaline controls your symptoms, you don't need to move up. Choose the Beast or Ariel when you need more structure." },
      { q: "Can I use an orthotic in the Beast GTS 24?", a: "Generally yes; the insole is removable in most Brooks stability shoes. Swap it for your orthotic and check the fit, and see our guide to insoles for flat feet." },
      { q: "Does the Beast GTS 24 come in wide sizes?", a: "Brooks commonly offers multiple widths in its stability range. Check the options listed for this version before you order." }
    ]
  }),

  // ---------------------------------------------------------------- ASICS GT-2000 14
  mk({
    slug: "is-asics-gt-2000-14-good-for-flat-feet",
    crumbName: "Is the ASICS GT-2000 14 Good for Flat Feet?",
    name: "ASICS GT-2000 14",
    title: "Is the ASICS GT-2000 14 Good for Flat Feet? Direct Answer",
    description: "Is the ASICS GT-2000 14 good for flat feet? A direct answer on its guidance support, who it fits best, who should skip it, sizing and alternatives.",
    h1: "Is the ASICS GT-2000 14 Good for Flat Feet?",
    lede: "Yes, for mild to moderate overpronation. The ASICS GT-2000 14 is a mainstream stability trainer that guides the foot with a firmer inner-side structure and a supportive heel, a reliable choice for flat feet when you want support without a bulky shoe. It is less suited to very severe overpronation or to anyone who needs a plush, soft landing.",
    verdict: `        <ul>
          <li><strong>Good for:</strong> flat feet with mild to moderate inward roll, daily runners and walkers, people who want a straightforward, well-known stability shoe.</li>
          <li><strong>Think twice if:</strong> you need the most structured support, want maximum cushioning, or need a very wide fit that the listing doesn't offer.</li>
          <li><strong>Bottom line:</strong> a dependable all-rounder in the stability category. It is the sort of shoe you choose when you want something that works, not something exciting.</li>
        </ul>`,
    glance: [
      ["Category", "Everyday stability running shoe"],
      ["Support approach", "<strong>Guidance</strong>-style structure through the midfoot and heel; firmer on the inner side"],
      ["Feel", "Balanced: supportive and moderately cushioned"],
      ["Best activities", "Daily running, walking, standing"],
      ["Men's / women's", "Both versions are linked in the shop box"],
      ["Widths", "Check current width options on the listing"]
    ],
    body: [
      {
        id: "support", h2: "How the GT-2000 supports a flat arch",
        html: `        <p>The GT-2000 is ASICS' mainstream stability line: it combines cushioning with a structure that discourages the foot from rolling inward too far. The support is built into the midsole and the midfoot area rather than relying on a single hard post, so it feels firm underfoot without feeling like a brace. This kind of design suits flat feet that need guidance, not correction.</p>
        <p>ASICS also has a long history of fit that many flat-footed buyers find comfortable: a secure heel and a moderately roomy forefoot. If you want to see how ASICS handles more cushioned, structured support, read the <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano review</a>; the GT-2000 is the lighter-feeling, more everyday step beneath it.</p>
        <p>As with every shoe in this category, it is a good base for an insole but doesn't replace one. See <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a>.</p>`
      },
      {
        id: "who", h2: "Who should buy it",
        html: `        <ul>
          <li><strong>Mild to moderate overpronators</strong> who feel arch fatigue after a long run or walk.</li>
          <li><strong>First-time stability buyers.</strong> It is a sensible place to start, and our <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a> guide explains what you are choosing.</li>
          <li><strong>Walkers and people on their feet</strong> who want a firmer, more stable base than a typical neutral trainer. See <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a>.</li>
        </ul>
        <h3>Who should look elsewhere</h3>
        <ul>
          <li>Heavy or severe overpronators who want a wider, firmer platform: try the <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast or Ariel GTS 24</a>.</li>
          <li>Anyone who wants a very soft, rocker-style cushion: see <a href="/shoe-reviews/hoka-bondi-review/">the Hoka Bondi</a>.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Fit notes",
        html: `        <p>ASICS shoes tend to have a locked-down heel and a mid-width fit, though the exact feel changes by version. Wider feet should check what widths are listed and look at the <a href="/shoe-width-chart/">shoe width chart</a>; our <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a> guide covers wider options. Measure both feet standing, leave about a thumb's width at the toes, and test with your own insole. If you have a bunion or a high-volume forefoot, give the upper extra attention in the store.</p>
        <p>Men's and women's versions are separate models, each linked below. Don't assume one will fit the other's size chart, and always check the current sizing notes in the listing.</p>`
      },
      {
        id: "vs", h2: "How it compares with the usual rivals",
        html: `        <p>Against the <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS</a>, the GT-2000 is the other classic mild-stability daily trainer; the choice often comes down to fit and personal feel. Against the <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">Saucony Hurricane 25</a>, the GT-2000 is more everyday and balanced, while the Hurricane leans plusher. And against the <a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Mizuno Wave Inspire 22</a>, the Mizuno uses a Wave plate for a different, firmer-feeling kind of stability.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS</a>, the benchmark mild-stability shoe.</li>
          <li><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">Saucony Hurricane 25</a> for more cushion.</li>
          <li><a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Mizuno Wave Inspire 22</a> for a plate-based approach.</li>
          <li><a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> for more cushioning and structure.</li>
          <li>More choices: <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a>.</li>
        </ul>`,
    tryIntro: `        <p>A short test session can tell you whether the GT-2000's firmness agrees with your arch.</p>`,
    tryOutro: `        <p>Unsure about your arch type to begin with? Read <a href="/guides/how-to-tell-if-you-have-flat-feet/">how to tell if you have flat feet</a> or take the <a href="/shoe-finder/">shoe finder quiz</a>.</p>`,
    shop: {
      h2: "Check current prices",
      ids: [["asicsGt2000Men", "GT-2000 14 (men's)"], ["asicsGt2000Women", "GT-2000 14 (women's)"], ["brooksAdrenaline", "Alternative: Adrenaline GTS"], ["sauconyHurricane25Men", "Alternative: Hurricane 25 (men's)"], ["sauconyHurricane25Women", "Alternative: Hurricane 25 (women's)"]],
      all: ["/best-running-shoes-flat-feet/", "See the best running shoes for flat feet &rarr;"]
    },
    faq: [
      { q: "Is the ASICS GT-2000 14 good for flat feet?", a: "Yes for mild to moderate overpronation. It offers guided support and moderate cushioning in a mainstream shape. Severe overpronation may call for a firmer, wider shoe." },
      { q: "Is the GT-2000 a stability shoe?", a: "Yes. The GT-2000 is ASICS' everyday stability line, designed to limit excess inward roll." },
      { q: "Is the GT-2000 14 good for walking?", a: "It works well for walking and light standing thanks to its stable base and secure heel. Try it on hard floors to confirm the cushioning suits you." },
      { q: "Can I put an orthotic in the GT-2000 14?", a: "Usually yes. Remove the stock insole, drop in your orthotic and check the heel and toe room before wearing it for long." },
      { q: "Does the GT-2000 14 run narrow?", a: "Fit varies by version and width. Check the listed width options and measure your feet standing before ordering." }
    ]
  }),

  // ---------------------------------------------------------------- Saucony Hurricane 25
  mk({
    slug: "is-saucony-hurricane-25-good-for-flat-feet",
    crumbName: "Is the Saucony Hurricane 25 Good for Flat Feet?",
    name: "Saucony Hurricane 25",
    title: "Is the Saucony Hurricane 25 Good for Flat Feet? Answer",
    description: "Is the Saucony Hurricane 25 good for flat feet? Direct answer on this cushioned stability shoe: support, fit, who it suits, who shouldn't buy it, alternatives.",
    h1: "Is the Saucony Hurricane 25 Good for Flat Feet?",
    lede: "Yes, if you want support with a plush ride. The Saucony Hurricane 25 is a cushioned stability shoe that adds medial support to Saucony's soft PWRRUN-family foam, which suits flat feet that get sore from impact as well as inward roll. If you want a firm, low-profile shoe or the most rigid correction, it isn't the right pick.",
    verdict: `        <ul>
          <li><strong>Good for:</strong> flat feet with mild to moderate overpronation and sore, tired feet from hard surfaces; longer easy runs and walks.</li>
          <li><strong>Think twice if:</strong> you prefer a firm, grounded ride, you need maximum anti-roll structure, or you have very wide feet and limited width options.</li>
          <li><strong>Bottom line:</strong> the Hurricane is the "comfort-first" stability shoe on this list. It supports, but it prioritizes a soft feel.</li>
        </ul>`,
    glance: [
      ["Category", "Cushioned stability running shoe"],
      ["Support approach", "<strong>Medial support</strong> built into a plush PWRRUN-family midsole"],
      ["Feel", "Softer and more cushioned than most stability trainers"],
      ["Best activities", "Easy and long runs, walking, standing"],
      ["Men's / women's", "Both versions are linked in the shop box"],
      ["Widths", "Check current width options on the listing"]
    ],
    body: [
      {
        id: "support", h2: "What the Hurricane's support actually does",
        html: `        <p>Saucony builds the Hurricane as the cushioned, supportive counterpart to its lighter Guide. Instead of a hard plastic post, support comes from a firmer medial section and a shaped heel set inside a soft midsole. The aim is to limit how far the foot rolls inward while keeping landings forgiving. Because the shoe feels softer than classic stability trainers, it's worth remembering that comfort and support aren't the same thing; our guide on <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> covers the difference.</p>
        <p>For flat feet, this combination can be a good match: the cushioning takes the sting out of hard surfaces, while the medial support keeps the arch from collapsing as you tire. Lighter-support options include the <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a>, and the Hurricane is a step more cushioned.</p>`
      },
      {
        id: "who", h2: "Who it suits",
        html: `        <ul>
          <li><strong>Impact-sensitive flat feet</strong> that ache on pavement or concrete.</li>
          <li><strong>Long-run and long-walk users</strong> who value a plush ride over a quick, snappy one.</li>
          <li><strong>People upgrading from a neutral cushioned shoe</strong> who want some support without a firm feel.</li>
        </ul>
        <h3>Who should skip it</h3>
        <ul>
          <li>Severe overpronators or heavier wearers who need a firmer, wider structure; look at the <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast or Ariel GTS 24</a>.</li>
          <li>Runners who want a firm, responsive feel for faster training.</li>
          <li>Anyone who finds soft midsoles unstable. Test on a hard floor before committing.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Fit and width",
        html: `        <p>Saucony's cushioned shoes generally give the foot a secure, moderately roomy fit, but individual versions differ, and width offerings change with the model. Wide flat feet should look at the width listed for this version, read the <a href="/shoe-width-chart/">shoe width chart</a>, and see <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a>. Test with the socks you use and leave about a thumb's width at the toes.</p>
        <p>Men's and women's versions are both linked below. If your foot is between sizes, favor the one that locks the heel without squeezing the forefoot.</p>`
      },
      {
        id: "vs", h2: "How it stacks up",
        html: `        <p>Against the <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14</a>, the Hurricane is plusher and the ASICS is more balanced. Against the <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Hoka Arahi 9</a>, both are cushioned stability shoes, and the choice tends to come down to how each one feels on your foot. Against the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a>, the Hurricane is softer and less guided.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14</a>, a balanced everyday stability shoe.</li>
          <li><a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Hoka Arahi 9</a>, another cushioned stability option.</li>
          <li><a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> for lighter, lower-cost support.</li>
          <li><a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> for neutral max cushioning.</li>
          <li>More: <a href="/best-shoes-for-flat-feet/">best shoes for flat feet</a>, <a href="/comparisons/">all comparisons</a>.</li>
        </ul>`,
    tryIntro: `        <p>A soft shoe needs a stability check in the store, not just a comfort check.</p>`,
    tryOutro: `        <p>Still deciding between support levels? Take the <a href="/shoe-finder/">shoe finder quiz</a> or revisit <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a>.</p>`,
    shop: {
      h2: "Check current prices",
      ids: [["sauconyHurricane25Men", "Hurricane 25 (men's)"], ["sauconyHurricane25Women", "Hurricane 25 (women's)"], ["sauconyGuide", "Alternative: Saucony Guide"], ["asicsGt2000Men", "Alternative: GT-2000 14 (men's)"], ["asicsGt2000Women", "Alternative: GT-2000 14 (women's)"], ["hokaArahi9", "Alternative: Arahi 9 (men's)"]],
      all: ["/best-running-shoes-flat-feet/", "See the best running shoes for flat feet &rarr;"]
    },
    faq: [
      { q: "Is the Saucony Hurricane 25 good for flat feet?", a: "Yes for mild to moderate overpronation, especially if you want a soft, cushioned ride. It combines medial support with plush foam. It is less suited to severe overpronation." },
      { q: "Is the Hurricane 25 a stability shoe?", a: "Yes. It is Saucony's cushioned stability shoe, giving support through a firmer medial section and heel rather than a rigid post." },
      { q: "Hurricane or Guide for flat feet?", a: "The Hurricane is plusher; the Guide is lighter and gives milder support. Choose the Hurricane for impact sensitivity, the Guide for a lighter, lower-cost option." },
      { q: "Can I use my own insole in the Hurricane 25?", a: "Usually. Remove the stock insole, test the orthotic and check the heel and toe room. A very thick orthotic may make the fit snug." },
      { q: "Does the Hurricane 25 suit walking?", a: "Yes, many walkers like the cushioning and stable base. Try it on hard floors to make sure the softness suits you." }
    ]
  }),

  // ---------------------------------------------------------------- New Balance 860 v14
  mk({
    slug: "is-new-balance-860-v14-good-for-flat-feet",
    crumbName: "Is the New Balance 860 v14 Good for Flat Feet?",
    name: "New Balance 860 v14",
    title: "Is the New Balance 860 v14 Good for Flat Feet? Answer",
    description: "Is the New Balance 860 v14 good for flat feet? Direct answer on its medial post, Fresh Foam X cushioning, wide sizing, who it suits and alternatives.",
    h1: "Is the New Balance 860 v14 Good for Flat Feet?",
    lede: "Yes, for mild to moderate overpronation, and it is especially worth a look if your feet are wide. The New Balance 860 v14 is a stability shoe that pairs a medial post with Fresh Foam X cushioning, and New Balance has a reputation for offering multiple widths. It isn't the lightest or the most rigid option, so it is a poor fit for severe overpronation or fast running.",
    verdict: `        <ul>
          <li><strong>Good for:</strong> flat feet with mild to moderate inward roll, wide forefeet, daily walking and easy running.</li>
          <li><strong>Think twice if:</strong> you need maximum structure, want a light and quick shoe, or prefer a very soft, plush ride.</li>
          <li><strong>Bottom line:</strong> a practical, supportive daily shoe that fits wider feet better than many rivals. The link on this page is the men's model.</li>
        </ul>`,
    glance: [
      ["Category", "Everyday stability running and walking shoe"],
      ["Support approach", "<strong>Medial post</strong> with Fresh Foam X cushioning"],
      ["Feel", "Firm-ish support with moderate, even cushioning"],
      ["Best activities", "Walking, standing, easy running"],
      ["Linked model", "Men's version on the shop link"],
      ["Widths", "New Balance commonly offers several widths; check this version's options"]
    ],
    body: [
      {
        id: "support", h2: "How it supports a flat arch",
        html: `        <p>The 860 line is New Balance's long-running stability shoe. Its support relies on a medial post: a denser piece of midsole foam on the inner side that resists inward collapse. On top of that sits Fresh Foam X, the brand's cushioned midsole foam, so the shoe feels supportive without being harsh. It is a more traditional way to add stability than a guide-rail system, and it gives a reassuringly firm base for flat feet that tend to roll in.</p>
        <p>If you've read our <a href="/shoe-reviews/new-balance-928-review/">New Balance 928 review</a>, the 860 occupies a different niche: it is a running-style stability shoe, while the 928 is a walking shoe. Both benefit from a removable insole if you use an orthotic.</p>`
      },
      {
        id: "who", h2: "Who it suits, and who it doesn't",
        html: `        <h3>Suits</h3>
        <ul>
          <li>Wide flat feet that struggle to find a stability shoe with enough room. See <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a>.</li>
          <li>Walkers and light runners who want steady support. See <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a>.</li>
          <li>People who like a firmer, more traditional stability feel.</li>
        </ul>
        <h3>Doesn't suit</h3>
        <ul>
          <li>Severe overpronators who need a wider, more structured shoe: try the <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast or Ariel GTS 24</a>.</li>
          <li>Anyone chasing a light, springy shoe for faster running.</li>
          <li>Those who want a very plush, soft ride.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Fit, widths and sizing",
        html: `        <p>New Balance is generally one of the better brands for choosing a width rather than a longer length. For flat feet that spread under load, that matters: going up a size to gain width makes the shoe longer, not much wider. Use the <a href="/shoe-width-chart/">shoe width chart</a> to work out your width, then check which widths are listed for this version before ordering. The shop link here is for the men's 860 v14; if you are looking for a women's version, check it separately on the retailer.</p>
        <p>Test with your own socks and insole, leave about a thumb's width at the toes, and check that the heel holds without the inner ankle being squeezed.</p>`
      },
      {
        id: "vs", h2: "Compared with the usual alternatives",
        html: `        <p>The <a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">860 v14 vs. Brooks Adrenaline GTS</a> comparison covers the closest rival: the Adrenaline's GuideRails guide the foot more actively, while the 860's medial post is more traditional. For a different brand's take, the <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 and Saucony Hurricane 25</a> are worth considering. For an everyday sneaker rather than a running-style shoe, the <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> is a firmer, premium alternative.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">Brooks Adrenaline GTS</a>, the main stability rival.</li>
          <li><a href="/shoe-reviews/new-balance-928-review/">New Balance 928</a> for a dedicated walking shoe.</li>
          <li><a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> for a premium everyday sneaker.</li>
          <li><a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">ASICS GT-2000 14 or Mizuno Wave Inspire 22</a> for other mainstream stability options.</li>
          <li>More: <a href="/best-shoes-for-flat-feet/">best shoes for flat feet</a>, <a href="/comparisons/">comparisons</a>.</li>
        </ul>`,
    tryIntro: `        <p>If you're choosing this shoe for its width, test the fit carefully.</p>`,
    tryOutro: `        <p>Want a second opinion on your needs? Take the <a href="/shoe-finder/">shoe finder quiz</a> or read <a href="/guides/how-to-choose-shoes-for-flat-feet/">how to choose shoes for flat feet</a>.</p>`,
    shop: {
      h2: "Check current prices",
      ids: [["nb860v14", "New Balance 860 v14 (men's)"], ["brooksAdrenaline", "Alternative: Adrenaline GTS"], ["newBalance928", "Alternative: NB 928 (walking)"], ["newBalance990", "Alternative: NB 990"]],
      all: ["/best-shoes-for-wide-flat-feet/", "See the best shoes for wide flat feet &rarr;"]
    },
    faq: [
      { q: "Is the New Balance 860 v14 good for flat feet?", a: "Yes for mild to moderate overpronation, particularly if you have wide feet. It combines a medial post with Fresh Foam X cushioning." },
      { q: "Is the 860 v14 a stability shoe?", a: "Yes. It is New Balance's stability line, using a medial post to limit inward roll." },
      { q: "Does the 860 v14 come in wide sizes?", a: "New Balance commonly offers several widths. Check the options listed for this version and measure your feet standing first." },
      { q: "860 or 928 for flat feet?", a: "The 860 is a running-style stability shoe; the 928 is a dedicated walking shoe. Choose the 860 if you run or want a lighter feel, the 928 for walking and standing." },
      { q: "Can I use an orthotic in the 860 v14?", a: "Usually yes. Remove the stock insole, test the orthotic and check the fit before long wear." }
    ]
  })
];

module.exports = { PAGES };
