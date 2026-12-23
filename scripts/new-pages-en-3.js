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
    ...(o.more || []),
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
    more: [
      {
        id: "degree", h2: "Mild, moderate or severe: where the Arahi fits",
        html: `        <p>Flat feet are a range, not a single condition. With a mild case, the arch drops when you stand but you have no pain and little inward roll; most stability shoes work, and the Arahi's gentle J-Frame is plenty. With a moderate case you notice tired arches, some inner-edge wear on old shoes, and perhaps shin or knee grumbles after distance. That is the Arahi's sweet spot, because it adds guidance without a harsh feel.</p>
        <p>With a severe case, where the ankle visibly tilts inward or you are on your feet all day, a firmer and wider base is usually the safer bet. If you aren't sure which group you are in, <a href="/guides/how-to-tell-if-you-have-flat-feet/">how to tell if you have flat feet</a> and the wear-pattern guide linked later on this page will help you decide.</p>`
      },
      {
        id: "activities", h2: "Running, walking or standing all day",
        html: `        <p>For running, the Arahi suits easy and steady paces; it is built as a daily trainer, not a racing shoe, and <a href="/guides/running-with-flat-feet/">running with flat feet</a> explains how to build mileage gradually in any new stability shoe. For walking, the cushioned midsole and guided base are comfortable on pavement, and our <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a> list shows how it sits against dedicated walking models.</p>
        <p>For long shifts on hard floors, the rocker-style shape can feel a little different from a flat, traditional sole. Some people love it and some feel slightly unsteady when standing still. If that is your main use, test it on the kind of floor you work on before keeping it.</p>`
      },
      {
        id: "weeks", h2: "What to expect over the first few weeks",
        html: `        <p>A well-chosen stability shoe should feel comfortable almost immediately. Expect a short adjustment period of a few outings as the midsole softens slightly and your feet get used to being guided; that is normal. What is not normal is sharp arch pain, a pinched inner ankle, or numb toes. Treat those as fit problems, not break-in.</p>
        <p>A sensible approach is to wear the shoes for short walks first, then add distance over the following weeks. If your arches feel less tired at the end of the day than they did in your old shoes, that is the best sign the support is doing its job.</p>`
      },
      {
        id: "insole-check", h2: "Checking orthotic and insole compatibility",
        html: `        <p>Before relying on this shoe with an orthotic, read the listing for a removable insole and look at the photos or description for any mention of it. Do not assume; confirm. When it arrives, take out the stock footbed, set your orthotic in its place and stand on it. Your heel should sit down in the cup rather than perched on top, and your toes should still have room.</p>
        <p>If the shoe feels tight over the top of the foot once the orthotic is in, a thinner insole or a different model may be better. Our guide to <a href="/guides/how-long-do-insoles-last/">how long insoles last</a> also helps you judge when an old insole is dragging down an otherwise good shoe.</p>`
      },
      {
        id: "replace", h2: "Signs it isn't working, and when to replace it",
        html: `        <p>Warning signs include arch or heel pain that gets worse across the first weeks, the ankle still collapsing inward when you look at your feet from behind, or new aches in the knee or hip. If you see any of these, stop wearing the shoe for long stretches and try a firmer option.</p>
        <p>Over time all midsoles flatten. Look at the soles for uneven wear and creasing in the foam; <a href="/guides/how-to-read-shoe-wear-patterns/">how to read shoe wear patterns</a> shows what to look for, and <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> explains when and why to swap in a second pair. If pain persists regardless of footwear, see a podiatrist; our <a href="/medical-disclaimer/">medical disclaimer</a> explains the limits of what a site like this can tell you.</p>`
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
      { q: "Does the Arahi 9 come in wide sizes?", a: "Width options vary by version and retailer. Check the current options on the listing and measure your feet first." },
      { q: "How long should a stability shoe like the Arahi 9 last?", a: "It varies with your weight, surface and weekly use. Rather than counting miles, watch for flattened foam, uneven wear and returning aches, and rotate two pairs if you wear them daily." },
      { q: "Should I buy the Arahi 9 or the Gaviota 5 if I am unsure?", a: "If your symptoms are mild to moderate, the Arahi is the lighter-feeling choice. If you suspect you need more structure, the Gaviota is the firmer step up. Try both if the return policy allows." },
      { q: "Can I wear the Arahi 9 for work on my feet all day?", a: "Many people do, but test it on your real floor first. The cushioning helps with impact, though some prefer a flatter, more traditional sole for standing." }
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
    more: [
      {
        id: "severity", h2: "Matching the Beast to the severity of your flat feet",
        html: `        <p>It helps to be honest about where you sit on the range. Mild flat feet with no symptoms rarely need a maximum-support shoe, and wearing one anyway can feel bulky. Moderate flat feet, with tired arches and some inward roll, often do well in the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a>.</p>
        <p>Severe flat feet, where the arch is fully collapsed and the ankle tilts inward, or where body weight adds a lot of load, are where the Beast and Ariel make sense. The wide base and firm structure are aimed at exactly that group. If you have had pain for months despite trying lighter shoes, this is a reasonable next step.</p>`
      },
      {
        id: "fit-test", h2: "A step-by-step fit test for a firm shoe",
        html: `        <p>Firm, structured shoes can hide problems for the first few minutes, so test them methodically. Start by standing with your full weight on both feet and looking down: the shoe should not bulge outward at the sides, which would mean it is too narrow, nor should your foot slide around inside.</p>
        <p>Next, walk a few lengths on a hard surface and notice whether the inside edge of the arch is pressing on you. Some firmness is expected; a hard ridge is not. Then try to bend the shoe at the forefoot. A stable shoe should flex where your toes bend, not in the middle. Finally, wear it for a longer stretch at home, indoors only, so you can still return it if it doesn't suit.</p>`
      },
      {
        id: "break-in", h2: "Break-in and what the first weeks feel like",
        html: `        <p>Max-support shoes often feel stiffer at first than softer neutral trainers. Expect the midsole to loosen slightly over the first several outings. It should never hurt. If you are moving from a flat, flexible shoe, introduce the Beast or Ariel gradually, perhaps a few hours a day at first, so that your feet and calves can adapt to the extra structure.</p>
        <p>Many people notice that the sensation of the arch being held up fades into the background after a week or two. If it doesn't, and you still feel pressure, go back to the fit test above.</p>`
      },
      {
        id: "too-much", h2: "Signs you have too much support",
        html: `        <p>More correction is not always better. Watch for pain along the outer edge of the foot or ankle, a feeling that the shoe is pushing your foot outward, new knee aches on the outside, or toes that feel cramped. These can mean the shoe is steering you further than your foot needs.</p>
        <p>In that case, step down to a milder stability shoe or a neutral one with a good insole. Our guide to <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> can help you decide what your feet are really asking for.</p>`
      },
      {
        id: "replace", h2: "When to replace it and when to see a professional",
        html: `        <p>Heavier wearers compress midsoles faster, so check the shoes regularly. Press a thumb into the inside of the midsole, look for creases in the foam, and compare the shoes side by side on a flat surface to see whether one leans inward. <a href="/guides/how-to-read-shoe-wear-patterns/">How to read shoe wear patterns</a> walks through this, and <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> covers pairing two shoes.</p>
        <p>If pain continues despite supportive shoes, or if one foot is much worse than the other, see a podiatrist. See our <a href="/medical-disclaimer/">medical disclaimer</a> for what this site can and cannot do.</p>`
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
      { q: "Does the Beast GTS 24 come in wide sizes?", a: "Brooks commonly offers multiple widths in its stability range. Check the options listed for this version before you order." },
      { q: "Is the Beast GTS 24 too heavy or bulky for walking?", a: "It is built for stability rather than lightness, so it will feel more substantial than a performance trainer. Many walkers and people who stand all day value that, but try it first if weight matters to you." },
      { q: "Can I run in the Beast GTS 24 or Ariel GTS 24?", a: "Yes, at easy and steady paces, particularly for heavier runners who need support. It is not designed for fast, light running, so look elsewhere for speed work." },
      { q: "How do I know if I need to move up from the Adrenaline GTS?", a: "If your arches, knees or shins still ache in the Adrenaline, or your old shoes show heavy inner-edge wear, a firmer step is reasonable. If the Adrenaline controls your symptoms, stay with it." }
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
    more: [
      {
        id: "orthotic", h2: "Using an orthotic or insole with the GT-2000 14",
        html: `        <p>Plenty of people with flat feet add an insole to a stability shoe, and the question is whether the shoe allows it. Check the listing to see whether the insole is removable and look for any description of the footbed. Don't assume. Once the shoe arrives, take out the stock insole and compare it with your own, then trace the old one over the new to be sure the shapes match.</p>
        <p>Stand on the combination. The heel should seat down into the cup, and you shouldn't feel pressure across the top of the foot. If you do, try a thinner insole. For choices, see <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a>.</p>`
      },
      {
        id: "severity", h2: "Mild, moderate and severe: where this shoe sits",
        html: `        <p>For a mild case, the GT-2000's guidance is usually more than enough, and a neutral shoe with a good insole is another path. For a moderate case, with tired arches and some inner-edge wear, it is a strong fit. For a severe case, you may find that a wider, firmer shoe does more for your symptoms.</p>
        <p>A useful rule: choose the least support that keeps you comfortable. That is the logic behind <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a>, and it applies to this model as much as any other.</p>`
      },
      {
        id: "weeks", h2: "What to expect after a few weeks",
        html: `        <p>In the first week, notice whether your feet feel supported or simply restricted. By weeks two to four, a good match shows up as less end-of-day arch fatigue, steadier knees and no new hot spots. Keep a short note of how your feet feel at the end of each day; it makes the comparison with your old shoes honest rather than based on memory.</p>
        <p>If the shoe still feels awkward after a few weeks, don't force it. Return it if you still can, or try a different brand. Fit and feel matter as much as the support design.</p>`
      },
      {
        id: "use", h2: "Daily running, walking or a day on your feet",
        html: `        <p>The GT-2000 is a daily trainer, so it fits easy runs, brisk walks and general errands. It does not try to do everything: it isn't a fast racing shoe and it isn't a plush recovery shoe. For standing work, make sure the rear of the shoe holds your heel firmly, since a heel that slips undermines the support.</p>
        <p>If you do mostly walking, compare it with the options in <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a> before deciding.</p>`
      },
      {
        id: "replace", h2: "Signs it isn't working, and when to replace it",
        html: `        <p>If your arches ache more than they did before, or your ankle still tips inward, the support level is wrong for you. Replace the shoe when the midsole looks compressed, the outsole is wearing unevenly, or the aches return. Our guide to <a href="/guides/how-to-read-shoe-wear-patterns/">reading shoe wear patterns</a> and <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> explain the details.</p>
        <p>Persistent pain deserves a professional opinion. See a podiatrist, and read our <a href="/medical-disclaimer/">medical disclaimer</a> for the limits of general advice.</p>`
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
      { q: "Does the GT-2000 14 run narrow?", a: "Fit varies by version and width. Check the listed width options and measure your feet standing before ordering." },
      { q: "Is the GT-2000 14 good for wide feet?", a: "It depends on the width options listed for this version. Measure your feet standing, check the shoe width chart and look at what is offered before ordering; a wide-fit brand may serve you better." },
      { q: "Should I choose the GT-2000 14 over the Adrenaline GTS?", a: "They are close rivals. Choose whichever fits your foot shape more comfortably, since both give mild to moderate stability. Trying both is the best test." },
      { q: "How soon will I know if the GT-2000 14 suits me?", a: "Usually within a couple of weeks of regular wear. Look for less end-of-day arch fatigue and no new aches. Pain in the first week is a reason to return it." }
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
    more: [
      {
        id: "softness", h2: "Why a soft shoe can still be a stability shoe",
        html: `        <p>People often assume that support means firmness. The Hurricane shows a different approach: a soft midsole with a firmer medial section that does the guiding. The foam cushions landings, while the shaped inner side limits how far the foot rolls inward. For a flat foot that is sore from impact, this can feel better than a hard, rigid shoe.</p>
        <p>The trade-off is that softer foam can feel less stable on uneven ground and may compress faster under heavy loads. If you like to feel the ground, a firmer shoe may suit you.</p>`
      },
      {
        id: "standing", h2: "A day on your feet",
        html: `        <p>For standing and walking all day, the Hurricane's cushion is a draw. Hard floors transmit impact up through the foot, and a soft midsole takes some of it. Still, test it for balance: stand still, shift your weight side to side, and see if the shoe feels wobbly. If it does, it may not give you the steadiness you need at work.</p>
        <p>Compare it against the list at <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a> if walking is your main activity.</p>`
      },
      {
        id: "break-in", h2: "Break-in and the first few weeks",
        html: `        <p>Plush shoes usually feel comfortable at once, which can hide fit problems. Pay attention to heel hold and toe room as the foam settles over the first few outings. Add distance gradually rather than doing a long run the first day.</p>
        <p>Over the first month, a good match shows up as less ache after long days. If you feel your foot sinking inward more as you tire, the shoe may be too soft for your needs and a firmer structure might serve you better.</p>`
      },
      {
        id: "orthotic", h2: "Insole and orthotic checks",
        html: `        <p>Read the listing for a removable insole before you buy, and don't assume. Soft midsoles sometimes feel different with an orthotic on top, because the combination of two cushioned layers can make the shoe feel high and slightly unstable. Test by standing on both feet and rocking side to side.</p>
        <p>If it feels tippy, a thinner insole may work better. See <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a> for ideas, and <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a> to understand what each layer adds.</p>`
      },
      {
        id: "replace", h2: "When to replace it, and when to get help",
        html: `        <p>Soft foams tend to show wear as visible creasing and a lopsided look from behind. Check your shoes regularly, and swap them when the midsole looks tired or your aches return. <a href="/guides/how-to-read-shoe-wear-patterns/">How to read shoe wear patterns</a> and <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> are the guides to read.</p>
        <p>If your pain doesn't improve with supportive shoes, see a podiatrist; the <a href="/medical-disclaimer/">medical disclaimer</a> sets out what this site can and cannot advise.</p>`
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
      { q: "Does the Hurricane 25 suit walking?", a: "Yes, many walkers like the cushioning and stable base. Try it on hard floors to make sure the softness suits you." },
      { q: "Is the Hurricane 25 too soft for flat feet?", a: "For some people, yes. If your foot sinks inward as you tire, a firmer stability shoe may be better. Test on a hard floor and watch how stable it feels." },
      { q: "Hurricane 25 or Hoka Arahi 9 for flat feet?", a: "Both are cushioned stability shoes. The best choice usually comes down to fit and feel, so try both if you can." },
      { q: "Does the Hurricane 25 suit long runs?", a: "Its cushioned design is aimed at easy and longer runs. Build distance gradually and check how your arches feel afterward." },
      { q: "How do I tell whether the Hurricane 25 gives enough support for my arches?", a: "Stand on a hard floor, shift your weight from side to side and look at your ankles from behind in a mirror. If the ankle stays upright and your arches feel relaxed after a day of wear, the support is likely adequate. If the foot sinks inward or the shoe feels wobbly, try a firmer stability model and compare the two over a couple of weeks." }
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
        html: `        <p>The <a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">860 v14 vs. Brooks Adrenaline GTS</a> comparison covers the closest rival: the Adrenaline's GuideRails guide the foot more actively, while the 860's medial post is more traditional. For a different brand's take, the <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 and Saucony Hurricane 25</a> are worth considering. For an everyday sneaker rather than a running-style shoe, the <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> is a firmer, premium alternative. <a href="/best-new-balance-shoes-for-flat-feet/">More New Balance shoes for flat feet</a> covers the rest of the range.</p>`
      }
    ],
    more: [
      {
        id: "width-test", h2: "A step-by-step width and fit test",
        html: `        <p>Since width is a main reason to look at New Balance, test it properly. Measure both feet standing, in the afternoon, and use the <a href="/shoe-width-chart/">shoe width chart</a> to see where you fall. Then check which widths are listed for this version.</p>
        <p>When the shoes arrive, put them on with your usual socks, stand and look at the sides of the forefoot: there should be no bulging of the upper. Wiggle your toes and check there is about a thumb's width in front. Walk around for several minutes and notice any rubbing at the bunion joint or little toe. If your toes feel squeezed, try a wider width instead of a bigger size.</p>`
      },
      {
        id: "severity", h2: "Mild, moderate and severe flat feet",
        html: `        <p>A mild case rarely needs more than a light stability shoe. A moderate case, with tired arches and inward roll, is where the 860's medial post helps. For a severe case, with a collapsed arch or significant body weight, a broader, firmer shoe is worth a look.</p>
        <p>If you aren't sure which group you fall into, take the <a href="/shoe-finder/">shoe finder quiz</a> and read <a href="/guides/how-to-tell-if-you-have-flat-feet/">how to tell if you have flat feet</a>.</p>`
      },
      {
        id: "orthotic", h2: "Orthotic compatibility",
        html: `        <p>Check the listing for a removable insole, and don't assume. If you use an orthotic, remove the stock one, put yours in and stand on it. The heel should seat well and the shoe shouldn't feel tight across the top. New Balance's width choices can help here: a wider width gives extra volume for an orthotic.</p>
        <p>See <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a> for options.</p>`
      },
      {
        id: "weeks", h2: "What to expect after a few weeks",
        html: `        <p>A medial post feels firm at first. After a few wears the shoe should settle, and by week two or three you should notice steadier footing and less end-of-day soreness. Add distance gradually if you are running, and see <a href="/guides/running-with-flat-feet/">running with flat feet</a> for pacing tips.</p>
        <p>If you notice pressure on the inside of the arch that doesn't fade, or your toes feel pushed together, go back to the fit test and consider another width.</p>`
      },
      {
        id: "replace", h2: "Signs it isn't working, and replacement",
        html: `        <p>If your arches still ache, your ankle still collapses inward, or you get new pain on the outside of the knee, the shoe may not be the right level of support. A medial post can also wear and compress; check it by looking at the inside of the shoe from behind. Our guides to <a href="/guides/how-to-read-shoe-wear-patterns/">reading shoe wear patterns</a> and <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan and rotation</a> cover the details.</p>
        <p>If symptoms persist, see a podiatrist. The <a href="/medical-disclaimer/">medical disclaimer</a> explains the limits of this guide.</p>`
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
      { q: "Can I use an orthotic in the 860 v14?", a: "Usually yes. Remove the stock insole, test the orthotic and check the fit before long wear." },
      { q: "Is the 860 v14 better than the Brooks Adrenaline GTS for wide feet?", a: "It can be, because New Balance commonly offers more width options. Check what is listed for each current version before choosing." },
      { q: "Is the 860 v14 suitable for walking all day?", a: "Many people use it that way. Test it on your usual floor, and compare with the NB 928 if walking is your only use." },
      { q: "Will the 860 v14 feel firm?", a: "Its medial post gives a firmer, more traditional feel than a plush neutral shoe. If you want a softer ride, consider a cushioned stability model such as the Saucony Hurricane 25." },
      { q: "What should I check on the listing before buying the 860 v14 for flat feet?", a: "Look for the width options offered, whether the insole is removable, the size range and the return policy. Compare the width letter with your measurements from the shoe width chart rather than guessing, and keep the box in case you need to exchange for a different size or width." }
    ]
  })
];

module.exports = { PAGES };
