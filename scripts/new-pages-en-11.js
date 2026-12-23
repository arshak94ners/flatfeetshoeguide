/*
 * Batch 11 (English): pages for the products the owner added on 2026-12-17 (batch 5):
 * five "Is the X good for flat feet?" guides, four comparisons and a weightlifting shoe roundup.
 * Same layout as new-pages-en-10.js. Research-based: facts come from the makers' pages and from
 * published reviews (RunRepeat, Garage Gym Reviews, Believe in the Run, Doctors of Running, Fleet Feet);
 * nothing is a wear-test result, and contested numbers (stack heights, weights) are left out.
 */
"use strict";
const { table } = require("./reference-tables");
const { NEW_PRODUCTS } = require("./new-products");
const { HERO, ogOf, TRY_RUN } = require("./new-pages-en-10");
const DATE = "2026-12-17";
// Reviewed products (assets/js/products-data.js), loaded the same way gen-reference-pages.js does.
const REVIEWED = (() => {
  const ctx = {};
  require("vm").runInNewContext(require("fs").readFileSync(require("path").join(__dirname, "..", "assets/js/products-data.js"), "utf8").replace(/^var FFSG_PRODUCTS/m, "this.FFSG_PRODUCTS"), ctx);
  return ctx.FFSG_PRODUCTS;
})();
const NOTE = (name) => `        <p><strong>How this page was made:</strong> this is research-based. It is built from the manufacturer's descriptions and published reviews of the ${name}. I haven't worn it, so nothing here is a wear-test result. Models change yearly, so check current width and size options on the listing before you buy. This is general information, not medical advice; see a podiatrist for foot pain that doesn't settle.</p>`;
const NOTE_VS = (a, b) => `        <p><strong>How this page was made:</strong> I haven't worn either shoe. This comparison is built from the makers' descriptions and published reviews of the ${a} and the ${b}, so nothing here is a wear-test result. Check current sizes and widths on the listings. General information, not medical advice.</p>`;
const TRY_LIFT = `        <ol>
          <li>Try them with the socks you train in, and with your orthotic if you plan to use one.</li>
          <li>Do a few slow bodyweight squats. Your heels should stay down, your knees should track over your toes, and the shoe should not flex or squash under the heel.</li>
          <li>Close the strap and check the forefoot: toes should lie flat, not curl. Lifting shoes are firm and do not stretch much.</li>
          <li>Keep them indoors and on a clean mat until you are sure, so you can still return them.</li>
          <li>Start with light loads for a few sessions. A higher heel changes your squat, so let your technique adjust before you go heavy.</li>
        </ol>`;
const UL = (a) => `        <ul>\n${a.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const P = (s) => `        <p>${s}</p>`;
const A = (href, t) => `<a href="${href}">${t}</a>`;
// Lock Laces appear only as a plain text link (owner's request: no image, no product box).
const LOCK = (t) => `<a href="${require("./new-products").LOCK_LACES}" rel="sponsored nofollow noopener" target="_blank">${t}</a>`;

// Two products side by side, each with its photo and buy button: the top of a comparison page.
const HERO_EN = { cta: "Check price", newTab: " (opens in a new tab)", caption: "Colors shown may differ from the listings." };
const DUO = (a, b, t = HERO_EN) => {
  const item = (id) => {
    const p = NEW_PRODUCTS[id] || REVIEWED[id];
    const img = p.img ? `<a href="${p.href}" rel="sponsored nofollow noopener" target="_blank" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="${p.name}" width="480" height="320" fetchpriority="high"></a>` : "";
    return `          <div class="duo-item">
            ${img}
            <span class="duo-name">${p.name}</span>
            <a class="btn btn-primary btn-sm" href="${p.href}" rel="sponsored nofollow noopener" target="_blank">${t.cta}<span class="visually-hidden">${t.newTab}</span></a>
          </div>`;
  };
  return `        <figure class="product-hero product-duo">
${item(a)}
${item(b)}
          <figcaption>${t.caption}</figcaption>
        </figure>\n`;
};

const L = {
  vs: A("/guides/stability-vs-neutral-vs-motion-control/", "stability vs. neutral vs. motion control"),
  width: A("/shoe-width-chart/", "shoe width chart"),
  size: A("/shoe-size-conversion-chart/", "size conversion chart"),
  ins: A("/best-insoles-for-flat-feet/", "best insoles for flat feet"),
  gym: A("/best-gym-shoes-flat-feet/", "best gym shoes for flat feet"),
  lift: A("/guides/best-weightlifting-shoes-for-flat-feet/", "best weightlifting shoes for flat feet"),
  max: A("/guides/best-max-support-shoes-for-flat-feet/", "best max-support shoes"),
  stab: A("/guides/best-stability-running-shoes-for-flat-feet-2026/", "best stability running shoes of 2026"),
  run: A("/best-running-shoes-flat-feet/", "best running shoes for flat feet"),
  over: A("/best-shoes-for-overpronation/", "best shoes for overpronation"),
  cush: A("/guides/arch-support-vs-cushioning/", "arch support vs. cushioning"),
  rails: A("/guides/guiderails-and-guide-shoes-for-flat-feet/", "GuideRails explained"),
  ex: A("/guides/flat-feet-exercises-and-stretches/", "flat feet exercises and stretches"),
  adr: A("/shoe-reviews/brooks-adrenaline-gts-review/", "Brooks Adrenaline GTS review"),
  kay: A("/shoe-reviews/asics-gel-kayano-review/", "ASICS Gel-Kayano review"),
  metcon: A("/shoe-reviews/nike-metcon-review/", "Nike Metcon review"),
  quantum: A("/shoe-reviews/asics-gel-quantum-review/", "ASICS Gel-Quantum review"),
  g: {
    powerlift: A("/guides/is-adidas-powerlift-5-good-for-flat-feet/", "adidas Powerlift 5"),
    adipower: A("/guides/is-adidas-adipower-3-good-for-flat-feet/", "adidas Adipower 3"),
    glycerin: A("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "Brooks Glycerin GTS 23"),
    plus: A("/guides/is-nike-structure-plus-good-for-flat-feet/", "Nike Structure Plus"),
    ariel: A("/guides/is-brooks-ariel-gts-24-good-for-flat-feet/", "Brooks Ariel GTS 24"),
    beast: A("/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "Brooks Beast GTS 24"),
    s25: A("/guides/is-nike-structure-25-good-for-flat-feet/", "Nike Structure 25"),
    kayano31: A("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "ASICS Gel-Kayano 31"),
    nano: A("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5"),
    addiction: A("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "Brooks Addiction GTS 15")
  },
  vsx: {
    lift: A("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 vs. Adipower 3"),
    gly: A("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS"),
    nike: A("/comparisons/nike-structure-plus-vs-nike-structure-25/", "Structure Plus vs. Structure 25"),
    ariel: A("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")
  }
};

const mk = (o) => ({
  lang: "en", path: "guides/" + o.slug, crumbs: [{ name: "Guides", path: "guides/" }],
  crumbName: `Is the ${o.name} Good for Flat Feet?`, date: DATE,
  title: o.title || `Is the ${o.name} Good for Flat Feet? Honest Answer`,
  description: o.description, eyebrow: o.eyebrow, h1: `Is the ${o.name} Good for Flat Feet?`, lede: o.lede,
  ogImage: ogOf(o.ids[0][0]),
  jump: "Jump to current prices &darr;",
  sections: [
    { id: "verdict", h2: "Quick verdict", html: `${HERO(o.ids[0][0], o.heroAlt)}${UL([`<strong>Good for:</strong> ${o.good}`, `<strong>Think twice if:</strong> ${o.twice}`, `<strong>Bottom line:</strong> ${o.bottom}`])}\n${NOTE(o.name)}` },
    { id: "glance", h2: `${o.name} at a glance`, html: table(["Question", "Short answer"], o.glance) },
    { id: "support", h2: "How its support works for flat feet", html: o.support },
    ...(o.extra || []),
    { id: "who", h2: "Who it suits and who it doesn't", html: `        <h3>It suits you if</h3>\n${UL(o.suits)}\n        <h3>Look elsewhere if</h3>\n${UL(o.elsewhere)}` },
    { id: "fit", h2: "Fit and sizing notes", html: o.fit },
    { id: "alternatives", h2: "Alternatives to consider", html: UL(o.alts) },
    { id: "try", h2: "How to try it without wasting money", html: `${P(`The ${o.name} is easy to judge in a few minutes if you know what to look for.`)}\n${o.tryList || TRY_RUN}\n${P(o.tryMore)}` }
  ],
  shop: { h2: "Check current prices", ids: o.ids, all: o.all },
  faq: o.faq
});
const mkVs = (o) => ({
  lang: "en", path: "comparisons/" + o.slug, crumbs: [{ name: "Comparisons", path: "comparisons/" }],
  crumbName: `${o.a} vs. ${o.b}`, date: DATE, title: o.title, description: o.description, eyebrow: "Comparison",
  h1: `${o.a} vs. ${o.b}: Which Is Better for Flat Feet?`, lede: o.lede,
  ogImage: ogOf(o.ids[0][0]),
  jump: "Jump to current prices &darr;",
  sections: [
    { id: "verdict", h2: "Quick verdict", html: `${DUO(o.ids[0][0], o.ids[1][0])}${UL(o.verdict)}\n${NOTE_VS(o.a, o.b)}` },
    { id: "table", h2: "At a glance", html: `${table(["", o.a, o.b], o.glance)}\n        <p class="muted">Based on the makers' descriptions and published reviews. Confirm current widths and sizes on the listings.</p>` },
    ...o.sections,
    { id: "who", h2: "Who should buy which", html: `${table(["If you...", "Lean toward"], o.who)}\n${P(o.whoMore)}` }
  ],
  shop: { h2: "Check current prices", ids: o.ids, all: o.all },
  faq: o.faq
});
const fitStd = (extra) => `${P(extra)}\n${P(`Measure both feet and compare with our ${L.size}; leave about a thumb's width in front of the longest toe. If your foot is broad, check the ${L.width} and the width options on the listing. If you add an insole, remove the shoe's own insole first. See the ${L.ins} for options.`)}`;
const f = (n, m) => ({ q: `Is the ${n} good for flat feet?`, a: m });
const LIFT_FLAT = `${P("Lifting shoes help flat feet in a different way from running shoes. They do not cushion or guide a stride. They give you two things: a firm sole that does not squash under a heavy bar, and a raised heel that reduces how far your ankle has to bend in a deep squat. Studies on squatting show that soft or unstable surfaces reduce how much force you can produce, which is why lifting shoes are deliberately hard. Flat canvas sneakers are a common cheap option; see <a href=\"/guides/are-converse-and-vans-good-for-flat-feet/\">Converse and Vans for flat feet</a>.")}
${P(`What they do not do is hold up your arch. Flat feet often go with the knees caving inward on heavy squats, and the shoe alone will not fix that. Two things help: an arch-support insole if the shoe's insole comes out, and strength work for the foot and hips. See our ${L.ex}.`)}`;

const PAGES = [
  // ---------- adidas Powerlift 5 ----------
  mk({ slug: "is-adidas-powerlift-5-good-for-flat-feet", name: "adidas Powerlift 5", eyebrow: "Gym and lifting",
    description: "Is the adidas Powerlift 5 good for flat feet? Its firm, lightly raised heel, removable insole, narrow fit and who should pick it over the Adipower 3.",
    lede: "Yes, for squats and general strength training, the adidas Powerlift 5 is a good, affordable choice for flat feet. Its firm sole stays flat under a heavy bar, a modest raised heel makes deep squats easier, and a strap locks the midfoot. Its insole comes out, so you can add arch support. The catch: the toe box is narrow.",
    heroAlt: "adidas Powerlift 5 weightlifting shoe",
    good: "squats, leg presses and general strength training; beginners buying their first lifting shoe; flat feet that need a stable base and room for an orthotic.", twice: "you have wide feet, you do Olympic lifts and want a higher heel, or you need one shoe for lifting and running.", bottom: "a stable, good-value lifting shoe. Add an arch-support insole if your arches collapse when you squat.",
    glance: [["Category", "Entry-level weightlifting and powerlifting shoe"], ["Heel", "Modestly raised: the lowest heel in adidas' lifting line (adidas lists about 15 mm of lift)"], ["Midsole", "Firm, high-density EVA (not the harder TPU of pricier lifters)"], ["Closure", "Laces plus a hook-and-loop strap over the midfoot"], ["Insole", "Removable, so an orthotic can go in"], ["Fit", "Narrow toe box; some reviewers suggest half a size up"], ["Not for", "Running, jumping or long cardio sessions"]],
    support: `${LIFT_FLAT}
${P("The Powerlift 5's sole is firm high-density EVA. Reviewers rate it very stiff, both against twisting and at the heel counter, which is exactly what keeps a flat foot from rolling under load. Its heel is lower than a dedicated Olympic lifting shoe, which many powerlifters and beginners prefer: it helps squat depth without tipping you forward. The midfoot strap adds a second point of lockdown on top of the laces.")}`,
    suits: ["You squat, lunge and leg-press and want a stable, flat-soled base.", "You want your first lifting shoe without paying premium prices.", "You use an orthotic and want a removable insole."],
    elsewhere: [`You have wide feet; the toe box is narrow. Try the roomier ${L.g.nano} instead.`, `You do snatches and clean and jerks and want a higher heel; see the ${L.g.adipower}.`, `You want one shoe for lifting and conditioning; see the ${L.gym}.`],
    fit: fitStd("Reviewers agree the toe box is narrower than average. One measured it as running slightly short and suggests half a size up; another calls it true to size but recommends half a size up for wide feet. If you plan to add an orthotic, take it with you when you try them."),
    alts: [`${L.g.adipower}: a higher, harder heel for Olympic lifting and very deep squats.`, `${L.g.nano}: a flat, roomier cross-trainer for mixed workouts.`, `${L.lift}: all our lifting picks compared.`, `${L.vsx.lift}: the two adidas lifters side by side.`],
    tryList: TRY_LIFT, tryMore: `Still deciding? Compare all options in our ${L.lift} roundup.`,
    ids: [["adidasPowerlift5", "Stable, good-value lifting shoe"], ["adidasAdipower3", "Upgrade: higher heel for Olympic lifts"], ["reebokNanoX5", "Wider alternative: Reebok Nano X5"]],
    all: ["/guides/best-weightlifting-shoes-for-flat-feet/", "See all lifting shoes &rarr;"],
    faq: [f("adidas Powerlift 5", "For lifting, yes. Its firm sole and midfoot strap keep a flat foot steady under load, and the removable insole lets you add arch support. It is not a running shoe, and the toe box is narrow."),
      { q: "Can I put orthotics in the adidas Powerlift 5?", a: "Yes. The insole is removable, so you can replace it with an arch-support insole. Try the shoe with the orthotic in, because the toe box is already narrow." },
      { q: "Is the Powerlift 5 good for squats?", a: "Yes. A firm sole and a modestly raised heel are what most people want for squats. Olympic lifters who want a higher heel often prefer the Adipower 3." },
      { q: "Can I run in the adidas Powerlift 5?", a: "No. It is a firm, stiff lifting shoe with no cushioning for running. Use it for lifting and change shoes for cardio." }] }),

  // ---------- adidas Adipower 3 ----------
  mk({ slug: "is-adidas-adipower-3-good-for-flat-feet", name: "adidas Adipower 3", eyebrow: "Gym and lifting",
    title: "Is the adidas Adipower 3 Good for Flat Feet? Honest Answer",
    description: "Is the adidas Adipower Weightlifting 3 good for flat feet? Its high, hard heel, strap, narrow fit and who should pick it over the cheaper Powerlift 5.",
    lede: "For Olympic lifting and deep squats, yes. The adidas Adipower Weightlifting 3 is adidas' premium lifting shoe, with a higher, harder heel than the Powerlift and a very stable base. For flat feet that means a solid platform that will not give under load. It does not add arch support on its own, and its narrow fit does not suit wide feet.",
    heroAlt: "adidas Adipower Weightlifting 3 shoe",
    good: "snatches, clean and jerks, front squats and deep high-bar squats; lifters with stiff ankles who need the higher heel.", twice: "you have wide feet, you mostly powerlift with a low-bar squat, or you are just starting out and want a cheaper first pair.", bottom: "one of the most stable lifting shoes you can buy. Pair it with an arch-support insole if your arches collapse under load.",
    glance: [["Category", "Premium Olympic weightlifting shoe"], ["Heel", "High: reviewers measure about 22 mm of effective heel, higher than the Powerlift 5"], ["Midsole", "Hard TPU with a reinforced, slightly flared heel"], ["Closure", "Laces plus a hook-and-loop strap"], ["Upper", "Ripstop fabric, sturdier than the previous Adipower II"], ["Fit", "True to size, slightly narrow toe box"], ["Price tier", "Premium: roughly double the Powerlift 5"]],
    support: `${LIFT_FLAT}
${P("The Adipower 3 is built for the deepest positions in lifting. Its heel is higher than the Powerlift 5's, which lets you sit into a deep squat with a more upright torso, even with stiff ankles. The heel and midsole are hard TPU, so nothing compresses when you catch a heavy clean. Reviewers describe it as one of the most stable lifters available, and the third version has a sturdier ripstop upper than the Adipower II.")}
${P("For flat feet, the stable platform is the main benefit. Arch support has to come from an insole, so check the shoe with your orthotic in before you commit.")}`,
    suits: ["You do Olympic lifts or deep front and high-bar squats.", "Your ankles are stiff and you struggle to reach depth in flat shoes.", "You want the most stable base and are happy to pay for it."],
    elsewhere: [`You have wide feet. Reviewers advise going up half a size or choosing a roomier shoe, such as the ${L.g.nano}.`, `You mostly low-bar squat or deadlift; a lower heel suits you better. See the ${L.g.powerlift}.`, "You want one shoe for lifting and cardio; no true lifting shoe does that well."],
    fit: fitStd("Reviewers call it true to size with a slightly narrow toe box, and suggest half a size up for a wide forefoot. A lifting shoe should feel snug, because the foot must not move inside it, but your toes should not curl."),
    alts: [`${L.g.powerlift}: lower heel, softer price, good for powerlifting and beginners.`, `${L.g.nano}: flat and roomier, for mixed gym workouts.`, `${L.lift}: our full lifting shortlist.`, `${L.vsx.lift}: which adidas lifter to choose.`],
    tryList: TRY_LIFT, tryMore: `Not sure you need this much heel? Read ${L.vsx.lift} first.`,
    ids: [["adidasAdipower3", "Premium: Olympic lifting and deep squats"], ["adidasPowerlift5", "Lower price, lower heel"], ["reebokNanoX5", "Flat alternative for mixed training"]],
    all: ["/guides/best-weightlifting-shoes-for-flat-feet/", "See all lifting shoes &rarr;"],
    faq: [f("adidas Adipower 3", "For lifting, yes. Its hard, stable heel and strap give a flat foot a platform that does not move under load. Add an arch-support insole if your arches collapse when you squat."),
      { q: "Adipower 3 or Powerlift 5 for flat feet?", a: "Both are stable. The Adipower 3 has a higher, harder heel for Olympic lifts and deep squats; the Powerlift 5 is cheaper with a lower heel, and its insole is confirmed removable. See our Powerlift 5 vs. Adipower 3 comparison." },
      { q: "How high is the heel of the adidas Adipower 3?", a: "Reviewers measure about 22 mm of effective heel, higher than the Powerlift 5. Check the listing for the official figure." },
      { q: "Is the Adipower 3 good for wide feet?", a: "Not ideal. Reviewers describe the toe box as slightly narrow and suggest half a size up for a wide forefoot." }] }),

  // ---------- Brooks Glycerin GTS 23 ----------
  mk({ slug: "is-brooks-glycerin-gts-23-good-for-flat-feet", name: "Brooks Glycerin GTS 23", eyebrow: "Stability running",
    description: "Is the Brooks Glycerin GTS 23 good for flat feet? Brooks' most cushioned stability shoe: GuideRails, DNA Tuned foam, fit notes and how it compares.",
    lede: "Yes, for mild to moderate overpronation and anyone who wants maximum comfort, the Brooks Glycerin GTS 23 is one of the best choices. It is Brooks' most cushioned stability shoe: GuideRails keep the knees and heels from drifting, and a soft, nitrogen-infused foam takes the sting out of long runs and long days. For heavy overpronation, Brooks has firmer options.",
    heroAlt: "Brooks Glycerin GTS 23 men's running shoe",
    good: "long, easy runs, walking and standing all day, and flat-footed runners who want soft cushioning with gentle support.", twice: "your arches collapse heavily and you need firm control, or you want a light, fast shoe for speed work.", bottom: "a plush, supportive daily trainer that suits most flat feet. Heavy overpronators should look at the Addiction or Beast.",
    glance: [["Category", "Max-cushion stability running shoe"], ["Support system", "GuideRails: firmer sidewalls that limit excess heel and knee movement"], ["Foam", "DNA Tuned, nitrogen-infused, with larger cells in the heel and smaller cells in the forefoot"], ["Drop", "About 8 mm, lower than earlier Glycerins (retailer and reviewer figures)"], ["Feel", "Soft, smooth and protective"], ["Best for", "Easy miles, long runs, walking, long shifts"], ["Price tier", "Premium; the Adrenaline GTS is the cheaper Brooks stability shoe"]],
    support: `${P(`Brooks' stability shoes use GuideRails instead of a hard medial post. The rails are firmer walls of foam on the inside and outside of the heel that only come into play when the foot and knee start to drift too far. Most of the time you do not feel them. That makes the support gentle, which suits mild to moderate overpronation. Read ${L.rails} for the details.`)}
${P(`The Glycerin GTS pairs GuideRails with Brooks' softest cushioning. The DNA Tuned foam uses bigger cells under the heel for a softer landing and smaller cells under the forefoot for a more responsive push-off. Reviewers describe the ride as smooth and plush, with the support "there but not intrusive". If your flat feet hurt mostly from impact and fatigue, this is a strong combination; see ${L.cush}.`)}`,
    extra: [{ id: "vs-adrenaline", h2: "Glycerin GTS 23 or Adrenaline GTS?", html: `${P(`Both use GuideRails, so the support is similar. The difference is the cushioning and the price. The Glycerin GTS is softer, higher and more protective on long runs; the Adrenaline GTS is firmer, lighter-feeling and cheaper, and it is the classic everyday workhorse. See ${L.vsx.gly} for the full comparison and our ${L.adr}.`)}` }],
    suits: ["You overpronate mildly to moderately and want comfort above all.", "You run easy miles or walk and stand for hours on hard floors.", "Your feet ache from impact, not just from arch collapse."],
    elsewhere: [`Your arches collapse fully; see the ${L.g.addiction} or our ${L.max}.`, "You want a lighter, faster shoe for tempo runs and races.", "You dislike a very soft, high ride; the Adrenaline GTS is firmer."],
    fit: fitStd("Most reviewers find Brooks true to size. One reviewer had trouble dialing in the lockdown (pressure over the forefoot or some heel slip), so try different lacing; a heel-lock lacing often fixes slip. Check the listing for wide options."),
    alts: [`${L.adr}: the firmer, cheaper Brooks stability shoe.`, `${L.g.plus}: Nike's most cushioned stability shoe.`, `${L.g.addiction}: maximum support for heavy overpronation.`, `${L.stab} for more options.`],
    tryMore: `Comparing cushioned stability shoes? Read ${L.vsx.gly} and the ${L.stab} roundup.`,
    ids: [["brooksGlycerinGts23", "Most cushioned Brooks stability shoe"], ["brooksAdrenaline", "Cheaper, firmer: Adrenaline GTS"], ["nikeStructurePlus", "Rival: Nike Structure Plus"]],
    all: ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "See all stability shoes &rarr;"],
    faq: [f("Brooks Glycerin GTS 23", "Yes, for mild to moderate overpronation. GuideRails give gentle support and the DNA Tuned foam gives maximum cushioning. Heavy overpronators may need the firmer Addiction or Beast."),
      { q: "What is the difference between the Glycerin 23 and the Glycerin GTS 23?", a: "The GTS version adds GuideRails, Brooks' support system. The regular Glycerin is neutral. For flat feet that overpronate, choose the GTS." },
      { q: "Is the Glycerin GTS 23 good for walking and standing all day?", a: "Yes. Its soft cushioning and gentle support make it a popular choice for nurses, teachers and anyone on their feet for hours." },
      { q: "Glycerin GTS 23 or Adrenaline GTS for flat feet?", a: "Both have the same type of support. Choose the Glycerin GTS for maximum cushioning, the Adrenaline GTS for a firmer, cheaper everyday shoe." }] }),

  // ---------- Nike Structure Plus ----------
  mk({ slug: "is-nike-structure-plus-good-for-flat-feet", name: "Nike Structure Plus", eyebrow: "Stability running",
    description: "Is the Nike Structure Plus good for flat feet? Nike's most cushioned stability shoe: ZoomX and ReactX foam, gentle support, extra-wide sizes and fit notes.",
    lede: "Yes, for mild to moderate overpronation, the Nike Structure Plus is a comfortable, supportive choice. Nike calls it its most cushioned stability shoe: a layer of ZoomX foam on top of ReactX, a support system that wraps the heel and arch, and tall sidewalls. There is no hard medial post, so the support feels gentle. It also comes in an extra-wide fit.",
    heroAlt: "Nike Structure Plus men's road running shoe",
    good: "daily miles, long easy runs and walking, especially if you want soft cushioning with gentle support; wide feet, thanks to the extra-wide option.", twice: "you need firm control for heavy overpronation, or you want a light, fast shoe.", bottom: "a plush, stable daily trainer for flat feet with mild to moderate overpronation.",
    glance: [["Category", "Max-cushion stability running shoe"], ["Foam", "ZoomX stacked on ReactX"], ["Support", "Midfoot support system wrapping the heel and arch, plus large sidewalls; no medial post"], ["Drop", "10 mm (Nike)"], ["Widths", "Regular and extra wide (Nike)"], ["Insole", "Removable, according to RunRepeat's lab review"], ["Feel", "Plush and protective; heavier than a fast trainer"]],
    support: `${P(`The Structure Plus supports flat feet through its shape, not a hard post. Nike's midfoot support system wraps the heel and arch, and large sidewalls keep the foot centered on a wide platform. Reviewers describe the stability as non-intrusive: it is there when you tire, without pushing the arch. That is the kind of support most mild to moderate overpronators prefer. See ${L.vs} if you are unsure how much you need.`)}
${P("The cushioning is the other half. A layer of ZoomX, Nike's softest and bounciest foam, sits on top of the more durable ReactX. Reviewers praise its shock absorption on long runs, with the trade-off of a heavier, more muted ride than a lighter trainer.")}`,
    extra: [{ id: "vs-25", h2: "Structure Plus or Structure 25?", html: `${P(`The Structure 25 is Nike's regular stability shoe: firmer, lower and cheaper, with Cushlon foam and a forefoot Zoom Air unit. The Structure Plus is the premium, softer version with ZoomX and ReactX. Nike has since released the Structure 26 as the successor to the 25. See ${L.vsx.nike} and our guide to the ${L.g.s25}.`)}` }],
    suits: ["You overpronate mildly to moderately and want a soft, cushioned ride.", "You have wide feet and want an extra-wide option.", "You run easy and long miles, or walk a lot."],
    elsewhere: [`Your arches collapse heavily; see our ${L.max}.`, "You want a light shoe for speed work.", "You prefer a firmer, more ground-connected feel; the Structure 25 or 26 is firmer."],
    fit: fitStd("RunRepeat found it true to size with a slightly narrow toe box. If that worries you, the extra-wide version is a real option. Nike sizing can differ from other brands, so check the size chart on the listing."),
    alts: [`${L.g.glycerin}: Brooks' most cushioned stability shoe.`, `${L.g.s25}: Nike's firmer, cheaper stability shoe.`, `${L.kay}: ASICS' soft stability classic.`, `${L.stab} for more options.`],
    tryMore: `Still choosing? Read ${L.vsx.nike} or our ${L.stab} roundup.`,
    ids: [["nikeStructurePlus", "Nike's most cushioned stability shoe"], ["nikeStructure25", "Firmer, cheaper: Structure 25"], ["brooksGlycerinGts23", "Rival: Brooks Glycerin GTS 23"]],
    all: ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "See all stability shoes &rarr;"],
    faq: [f("Nike Structure Plus", "Yes, for mild to moderate overpronation. Its wide platform, midfoot support system and sidewalls give gentle stability, and its ZoomX and ReactX foam gives plenty of cushioning."),
      { q: "Is the Nike Structure Plus a stability shoe?", a: "Yes. Nike describes it as its most cushioned stability shoe. The stability comes from a midfoot support system and sidewalls rather than a hard medial post." },
      { q: "Does the Nike Structure Plus come in wide?", a: "Nike offers it in regular and extra-wide widths. Check the listing for your size." },
      { q: "Structure Plus or Structure 25 for flat feet?", a: "Choose the Structure Plus for softer cushioning and long easy miles; the Structure 25 for a firmer, cheaper everyday shoe. Both give gentle support." }] }),

  // ---------- Brooks Ariel GTS 24 ----------
  mk({ slug: "is-brooks-ariel-gts-24-good-for-flat-feet", name: "Brooks Ariel GTS 24", eyebrow: "Max support (women's)",
    title: "Is the Brooks Ariel GTS 24 Good for Flat Feet? Women's Guide",
    description: "Is the Brooks Ariel GTS 24 good for flat feet? Brooks' max-support women's shoe: GuideRails, broad base, wide and extra-wide sizes, and how it compares.",
    lede: "Yes. The Brooks Ariel GTS 24 is one of the most supportive women's shoes you can buy, which makes it a strong pick for flat feet with heavy overpronation. It is the women's version of the Brooks Beast: GuideRails, a broad, stable base and soft DNA Loft v3 cushioning, sold in regular, wide and extra-wide. Brooks has since released the Ariel GTS 26, so the 24 is often cheaper.",
    heroAlt: "Brooks Ariel GTS 24 women's running shoe",
    good: "women with flat feet and heavy overpronation, walking and standing all day, and runners who want maximum support and cushioning.", twice: "your overpronation is mild and you want a lighter, more flexible shoe, or you dislike a high heel drop.", bottom: "a maximum-support women's shoe that suits flat feet well, especially in wide sizes.",
    glance: [["Category", "Women's maximum-support running and walking shoe"], ["Men's version", "Brooks Beast GTS 24"], ["Support system", "GuideRails plus a broad, stable base"], ["Foam", "DNA Loft v3, nitrogen-infused"], ["Drop", "12 mm"], ["Widths", "Regular (B), wide (D) and extra wide (2E), per retailer listings"], ["Newer version", "Ariel GTS 26"]],
    support: `${P(`The Ariel is built for feet that need the most help. Brooks combines GuideRails, which limit excess heel and knee movement, with a broad platform that is hard to tip inward. Brooks describes it for runners and walkers who want maximum support and all-day comfort, especially with overpronation or flexible arches, which is a fair description of many flat feet. Learn how the rails work in ${L.rails}.`)}
${P(`The DNA Loft v3 foam keeps it soft despite all that structure. The 12 mm drop is on the high side, which takes some strain off the Achilles and calves but feels different if you are used to lower shoes. User reviews are mostly positive about comfort; some mention heel slip or a squeak, and opinions on width vary, so try it before you commit.`)}`,
    extra: [{ id: "vs-beast", h2: "Ariel GTS 24 vs. Beast GTS 24 and vs. Gel-Kayano 31", html: `${P(`The Ariel and the Beast are the same shoe idea, built on women's and men's lasts. If you are a man looking for the same support, read our ${L.g.beast} guide.`)}\n${P(`The ASICS Gel-Kayano 31 is the softer, lighter alternative with gentler support and a lower drop. Choose the Ariel if your arches collapse heavily; the Kayano if your overpronation is moderate. See ${L.vsx.ariel}.`)}` }],
    suits: ["You overpronate heavily or your arches collapse fully.", "You need a wide or extra-wide women's shoe.", "You walk or stand for long hours and want maximum support."],
    elsewhere: [`Your overpronation is mild; a lighter stability shoe will feel better. See the ${L.stab}.`, "You prefer a low-drop shoe.", "You want a light shoe for faster running."],
    fit: fitStd("Brooks generally fits true to size. Opinions on width are split, so if you are between widths, try the wide (D) version. Because Brooks has released the Ariel GTS 26, check which version the listing is selling."),
    alts: [`${L.g.kayano31}: softer, lighter, gentler support.`, `${L.g.beast}: the men's version.`, `${L.max}: all our max-support picks.`, `${A("/best-shoes-for-flat-feet-women/", "Best shoes for flat feet (women)")} for everyday options.`],
    tryMore: `Comparing max-support shoes? See ${L.vsx.ariel} and our ${L.max} list.`,
    ids: [["brooksArielGts24", "Max support for women, wide sizes"], ["asicsKayano31Women", "Softer alternative: Gel-Kayano 31"], ["hokaGaviota5Women", "Rival: Hoka Gaviota 5 (women's)"]],
    all: ["/guides/best-max-support-shoes-for-flat-feet/", "See all max-support shoes &rarr;"],
    faq: [f("Brooks Ariel GTS 24", "Yes, especially for heavy overpronation. It combines GuideRails with a broad base and soft cushioning, and it comes in wide and extra-wide sizes."),
      { q: "What is the men's version of the Brooks Ariel?", a: "The Brooks Beast. The Ariel GTS 24 and Beast GTS 24 share the same support idea, built for women's and men's feet." },
      { q: "Does the Brooks Ariel GTS 24 come in wide sizes?", a: "Retailers list it in regular (B), wide (D) and extra wide (2E). Check the listing for your size." },
      { q: "Is there a newer version of the Brooks Ariel?", a: "Yes, Brooks has released the Ariel GTS 26. The Ariel GTS 24 can be cheaper while stock lasts." }] })
];

// ---------- Comparisons ----------
PAGES.push(
  mkVs({ slug: "adidas-powerlift-5-vs-adidas-adipower-3", a: "adidas Powerlift 5", b: "adidas Adipower 3",
    title: "adidas Powerlift 5 vs Adipower 3: Which for Flat Feet?",
    description: "adidas Powerlift 5 vs Adipower 3 for flat feet: heel height, midsole, fit and price compared, plus which lifts each one suits. A side-by-side table.",
    lede: "Both are stable adidas lifting shoes with a strap and a firm, raised heel. The Powerlift 5 is the affordable all-rounder with a lower heel; the Adipower 3 is the premium Olympic lifting shoe with a higher, harder heel. For flat feet, both give a solid base; the choice depends on how you lift.",
    verdict: ["<strong>Choose the adidas Powerlift 5</strong> if you squat, powerlift or do general strength training, want a lower heel, or are buying your first lifting shoe.", "<strong>Choose the adidas Adipower 3</strong> if you do Olympic lifts or very deep squats, have stiff ankles, or want the most stable platform."],
    glance: [["Category", "Entry-level lifting shoe", "Premium Olympic lifting shoe"], ["Heel height", "Lower (adidas lists about 15 mm of lift)", "<strong>Higher</strong> (reviewers measure about 22 mm)"], ["Midsole", "Firm high-density EVA", "<strong>Harder TPU</strong>"], ["Closure", "Laces and strap", "Laces and strap"], ["Removable insole", "<strong>Yes</strong> (confirmed)", "Not confirmed"], ["Toe box", "Narrow", "Slightly narrow"], ["Price", "<strong>Lower</strong>", "Roughly double"]],
    sections: [
      { id: "heel", h2: "Heel height: the real difference", html: `${P("A raised heel reduces how far your ankle must bend at the bottom of a squat. The higher the heel, the more upright your torso can stay. That is why Olympic lifters, who catch the bar in a very deep squat, use higher heels. Powerlifters and people who low-bar squat often prefer less heel, because a tall heel can push them forward.")}\n${P(`The Powerlift 5 sits at the low end of adidas' range; the Adipower 3 at the high end. If you can squat to depth with your heels down in flat shoes, the Powerlift is usually enough. If your heels lift or your chest drops, the Adipower's height helps more. Either way, flat feet benefit from work on ankle mobility and foot strength; see ${L.ex}.`)}` },
      { id: "flat", h2: "What flat feet should know", html: `${P("Neither shoe has built-in arch support. What they give flat feet is a platform that does not move: a hard sole and a strap that locks the midfoot, so the foot cannot roll as easily under load.")}\n${UL([`<strong>Arch support:</strong> add an insole if your arches collapse when you squat. The Powerlift 5's insole is confirmed removable; check the Adipower 3 when you try it. See the ${L.ins}.`, "<strong>Width:</strong> both are narrow. Wide feet should try half a size up, or a roomier gym shoe.", "<strong>Deadlifts:</strong> many lifters deadlift in flat shoes, because a raised heel adds distance to the pull."])}` }
    ],
    who: [["Are new to lifting", "<strong>Powerlift 5</strong>"], ["Do snatches and clean and jerks", "<strong>Adipower 3</strong>"], ["Low-bar squat or powerlift", "<strong>Powerlift 5</strong>"], ["Have stiff ankles and can't reach depth", "<strong>Adipower 3</strong>"], ["Want to use an orthotic", "<strong>Powerlift 5</strong> (insole confirmed removable)"], ["Have wide feet", "Neither is ideal; try half a size up or a Reebok Nano"]],
    whoMore: `Read the full guides: ${L.g.powerlift} and ${L.g.adipower}, or see all options in our ${L.lift}.`,
    ids: [["adidasPowerlift5", "Value pick, lower heel"], ["adidasAdipower3", "Premium pick, higher heel"]],
    all: ["/guides/best-weightlifting-shoes-for-flat-feet/", "See all lifting shoes &rarr;"],
    faq: [{ q: "Which is better for flat feet, the Powerlift 5 or the Adipower 3?", a: "Both give flat feet a stable base. The Powerlift 5 suits general strength training and has a confirmed removable insole for orthotics; the Adipower 3 suits Olympic lifting with its higher, harder heel." },
      { q: "Is the Adipower 3 worth the extra money?", a: "If you do Olympic lifts or very deep squats, often yes: its higher, harder heel and sturdier build are designed for that. For general gym training, the Powerlift 5 is enough for most people." },
      { q: "Do I need a lifting shoe if I have flat feet?", a: "Not always. A flat, firm shoe works for many lifters. A lifting shoe helps most if you squat deep and your ankles are stiff." }] }),

  mkVs({ slug: "brooks-glycerin-gts-23-vs-brooks-adrenaline-gts", a: "Brooks Glycerin GTS 23", b: "Brooks Adrenaline GTS",
    title: "Brooks Glycerin GTS 23 vs Adrenaline GTS for Flat Feet",
    description: "Brooks Glycerin GTS 23 vs Adrenaline GTS for flat feet: same GuideRails support, different cushioning and price. Which suits your feet, with a table.",
    lede: "These are Brooks' two most popular stability shoes, and both use GuideRails. The Glycerin GTS 23 is the premium, softest version; the Adrenaline GTS is the cheaper, firmer everyday workhorse. For flat feet, the support is similar, so choose by how much cushioning you want and what you want to spend.",
    verdict: ["<strong>Choose the Brooks Glycerin GTS 23</strong> if you want maximum cushioning for long runs, walking or long shifts on hard floors.", "<strong>Choose the Brooks Adrenaline GTS</strong> if you want a firmer, more responsive everyday shoe at a lower price."],
    glance: [["Tier", "Premium, max cushion", "Mid-price workhorse"], ["Support", "GuideRails", "GuideRails"], ["Foam", "<strong>DNA Tuned</strong>, softer", "DNA Loft v3, firmer"], ["Feel", "<strong>Plush</strong>, protective", "Balanced, more responsive"], ["Drop", "About 8 mm", "About 10 mm on recent versions"], ["Best for", "Long runs, walking, long shifts", "Everyday running, all-round use"]],
    sections: [
      { id: "support", h2: "Support: the same idea in both", html: `${P(`Both shoes use GuideRails: firmer foam walls beside the heel that only engage when the foot and knee drift too far. Neither has a hard medial post, so both suit mild to moderate overpronation. If your arches collapse heavily, neither is the most supportive Brooks: look at the ${L.g.addiction} or the ${L.g.beast}. More in ${L.rails}.`)}` },
      { id: "cushion", h2: "Cushioning and ride", html: `${P(`The Glycerin GTS 23 uses Brooks' DNA Tuned foam, with larger cells under the heel for a softer landing. Reviewers describe the ride as smooth and plush. The Adrenaline GTS uses DNA Loft v3 and feels firmer and more connected to the ground, which many runners prefer for everyday pace and faster days. If your feet hurt from impact, lean Glycerin; read ${L.cush} for the trade-off.`)}\n${P(`Brooks updates the Adrenaline every year; the newest version is the Adrenaline GTS 26. Our ${L.adr} covers the line.`)}` }
    ],
    who: [["Run long, easy miles", "<strong>Glycerin GTS 23</strong>"], ["Want one shoe for everything on a budget", "<strong>Adrenaline GTS</strong>"], ["Stand or walk all day on hard floors", "<strong>Glycerin GTS 23</strong>"], ["Like a firmer, more responsive ride", "<strong>Adrenaline GTS</strong>"], ["Need maximum support", "Neither: see the Addiction GTS 15 or Beast GTS 24"]],
    whoMore: `Full guides: ${L.g.glycerin} and the ${L.adr}. For more options, see our ${L.stab}.`,
    ids: [["brooksGlycerinGts23", "Softest: Glycerin GTS 23"], ["brooksAdrenaline", "Best value: Adrenaline GTS"]],
    all: ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "See all stability shoes &rarr;"],
    faq: [{ q: "Is the Glycerin GTS more supportive than the Adrenaline GTS?", a: "Not really. Both use GuideRails, so the support is similar. The Glycerin GTS has more and softer cushioning." },
      { q: "Which is better for walking with flat feet?", a: "Many people prefer the Glycerin GTS 23 for long walks and shifts because of its softer cushioning. The Adrenaline GTS is a good, cheaper option too." },
      { q: "Which is better for running with flat feet?", a: "For everyday running and faster days, the Adrenaline GTS. For long, easy runs where comfort matters most, the Glycerin GTS 23." }] }),

  mkVs({ slug: "nike-structure-plus-vs-nike-structure-25", a: "Nike Structure Plus", b: "Nike Structure 25",
    title: "Nike Structure Plus vs Structure 25: Which for Flat Feet?",
    description: "Nike Structure Plus vs Structure 25 for flat feet: ZoomX and ReactX against Cushlon and Zoom Air, support, ride and price. Who should buy which.",
    lede: "Both are Nike stability shoes with a midfoot support system and no hard medial post. The Structure Plus is the premium, max-cushion version with ZoomX and ReactX foam; the Structure 25 is the firmer, cheaper everyday trainer. For flat feet, the support is gentle in both, so the choice is about cushioning, ride and price.",
    verdict: ["<strong>Choose the Nike Structure Plus</strong> if you want soft, deep cushioning for long, easy runs and walking.", "<strong>Choose the Nike Structure 25</strong> if you want a firmer, more ground-connected shoe at a lower price. Its successor, the Structure 26, is now out."],
    glance: [["Tier", "Premium, max cushion", "Everyday stability"], ["Foam", "<strong>ZoomX on ReactX</strong>", "Cushlon with a forefoot Zoom Air unit"], ["Support", "Midfoot support system, sidewalls", "Midfoot support system, heel clip"], ["Feel", "<strong>Plush</strong>, protective", "Firmer"], ["Widths", "Regular and extra wide", "Check the listing"], ["Price", "Higher", "<strong>Lower</strong>"]],
    sections: [
      { id: "support", h2: "Support for flat feet", html: `${P(`Neither shoe uses a hard post. Both rely on Nike's midfoot support system and a wide base to keep the foot centered, and reviewers describe the support as gentle. That suits mild to moderate overpronation. If your arches collapse heavily, see our ${L.max}.`)}` },
      { id: "cushion", h2: "Cushioning and ride", html: `${P(`The Structure Plus is far softer. ZoomX is Nike's bounciest foam, and it sits on a layer of more durable ReactX. Reviewers praise its shock absorption, with a heavier, more muted ride as the cost. The Structure 25 uses Cushlon foam with a Zoom Air unit under the forefoot, and reviewers find it firm, especially on long runs. Read ${L.cush} for how to choose.`)}` }
    ],
    who: [["Run long, easy miles", "<strong>Structure Plus</strong>"], ["Want a cheaper everyday stability shoe", "<strong>Structure 25</strong> (or the newer 26)"], ["Need extra-wide", "<strong>Structure Plus</strong> (extra wide offered)"], ["Prefer a firmer, closer-to-the-ground feel", "<strong>Structure 25</strong>"], ["Walk or stand for hours", "<strong>Structure Plus</strong>"]],
    whoMore: `Full guides: ${L.g.plus} and ${L.g.s25}. For other brands, see our ${L.stab}.`,
    ids: [["nikeStructurePlus", "Softest: Structure Plus"], ["nikeStructure25", "Value: Structure 25"]],
    all: ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "See all stability shoes &rarr;"],
    faq: [{ q: "Is the Nike Structure Plus more supportive than the Structure 25?", a: "The support works the same way in both: a midfoot support system rather than a post. The Plus adds sidewalls and much more cushioning." },
      { q: "Which Nike stability shoe is best for flat feet?", a: "For mild to moderate overpronation and comfort, the Structure Plus. For a firmer, cheaper option, the Structure 25 or its successor, the Structure 26." },
      { q: "Is there a newer version of the Nike Structure 25?", a: "Yes, Nike has released the Structure 26. The Structure 25 is often cheaper while stock lasts." }] }),

  mkVs({ slug: "brooks-ariel-gts-24-vs-asics-gel-kayano-31", a: "Brooks Ariel GTS 24", b: "ASICS Gel-Kayano 31",
    title: "Brooks Ariel GTS 24 vs ASICS Gel-Kayano 31 for Flat Feet",
    description: "Brooks Ariel GTS 24 vs ASICS Gel-Kayano 31 (women's) for flat feet: max support against soft guidance, drop, widths and who should pick which.",
    lede: "Two of the best-known women's stability shoes, built in different ways. The Brooks Ariel GTS 24 is a maximum-support shoe with GuideRails and a broad base. The ASICS Gel-Kayano 31 is softer and lighter, with gentler guidance from its 4D Guidance System. For flat feet, the right one depends on how much your arches collapse.",
    verdict: ["<strong>Choose the Brooks Ariel GTS 24</strong> if your arches collapse heavily, you need a wide or extra-wide fit, or you want maximum support for walking and standing.", "<strong>Choose the ASICS Gel-Kayano 31</strong> if your overpronation is moderate and you want a softer, lighter shoe with a lower drop."],
    glance: [["Support level", "<strong>Maximum</strong>", "Moderate"], ["Support system", "GuideRails and a broad base", "4D Guidance System, wide base"], ["Foam", "DNA Loft v3", "FF Blast+ with PureGEL in the heel"], ["Feel", "Stable, cushioned", "<strong>Softer</strong>, lighter"], ["Drop", "12 mm", "10 mm"], ["Widths", "Regular, wide and extra wide", "Regular, wide and extra wide"], ["Newer version", "Ariel GTS 26", "Newer Kayanos are out"]],
    sections: [
      { id: "support", h2: "Two ways to support a flat foot", html: `${P(`The Ariel blocks excess movement: GuideRails on both sides of the heel plus a broad base make it hard for the foot to roll in. The Kayano 31 guides instead. Its 4D Guidance System uses a softer, bouncier foam under the inner midfoot that adapts as you tire; Doctors of Running describe it as not feeling like a post. That suits moderate overpronation and people who dislike a rigid shoe. Read ${L.vs} to judge which you need.`)}` },
      { id: "comfort", h2: "Comfort, weight and drop", html: `${P(`Reviewers find the Kayano softer and lighter, and RunRepeat points runners who want a softer ride from the Beast and Ariel towards the Kayano. The Ariel's 12 mm drop is higher than the Kayano's 10 mm, which can ease the calves and Achilles but feels different underfoot. Both are discounted often, because newer versions are out.`)}` }
    ],
    who: [["Have heavy overpronation or fully collapsed arches", "<strong>Ariel GTS 24</strong>"], ["Have moderate overpronation and want softness", "<strong>Gel-Kayano 31</strong>"], ["Walk or stand all day", "<strong>Ariel GTS 24</strong>"], ["Run regularly and want a lighter shoe", "<strong>Gel-Kayano 31</strong>"], ["Need extra wide", "Both offer it; check the listings"]],
    whoMore: `Full guides: ${L.g.ariel} and ${L.g.kayano31}. More options: ${L.max} and the ${A("/best-shoes-for-flat-feet-women/", "best shoes for flat feet for women")}.`,
    ids: [["brooksArielGts24", "Max support: Ariel GTS 24"], ["asicsKayano31Women", "Softer: Gel-Kayano 31"]],
    all: ["/best-shoes-for-flat-feet-women/", "See women's picks &rarr;"],
    faq: [{ q: "Is the Brooks Ariel more supportive than the ASICS Kayano?", a: "Yes. The Ariel GTS 24 is a maximum-support shoe. The Gel-Kayano 31 gives moderate, softer guidance." },
      { q: "Which is better for women with flat feet?", a: "For heavy overpronation, the Ariel GTS 24. For moderate overpronation and a softer, lighter feel, the Gel-Kayano 31." },
      { q: "Do both come in wide sizes?", a: "Yes, both are sold in wide and extra-wide versions. Check the listings for your size." }] })
);

// ---------- Weightlifting roundup ----------
PAGES.push({
  lang: "en", path: "guides/best-weightlifting-shoes-for-flat-feet", crumbs: [{ name: "Guides", path: "guides/" }],
  crumbName: "Best Weightlifting Shoes for Flat Feet", date: DATE,
  title: "Best Weightlifting Shoes for Flat Feet (2026): 5 Picks",
  description: "The best weightlifting shoes for flat feet in 2026: adidas Powerlift 5 and Adipower 3, Reebok Nano and Nike Metcon compared, plus insole and fit tips.",
  eyebrow: "Gym and lifting", h1: "Best Weightlifting Shoes for Flat Feet (2026)",
  lede: "Squatting in soft running shoes is hard on flat feet: the foam squashes, the arch rolls and the knees follow. A good lifting shoe gives you a firm, flat platform, and a raised heel if you squat deep. These are our picks, from dedicated lifters to cross-trainers, with which flat feet each one suits.",
  ogImage: ogOf("adidasPowerlift5"),
  jump: "Jump to current prices &darr;",
  sections: [
    { id: "verdict", h2: "Quick picks", html: `${HERO("adidasPowerlift5", "adidas Powerlift 5 weightlifting shoe")}${UL([
      `<strong>Best value lifting shoe:</strong> ${L.g.powerlift}, a firm base, a modest heel and a removable insole.`,
      `<strong>Best for Olympic lifting:</strong> ${L.g.adipower}, a higher, harder heel for deep squats.`,
      `<strong>Best for mixed training:</strong> ${L.g.nano}, flat and stable with a roomy toe box.`,
      `<strong>Also great for CrossFit-style workouts:</strong> the Nike Metcon; see our ${L.metcon}.`,
      "<strong>Budget flat lifter:</strong> the Reebok Nano Gym 1.0."
    ])}\n${NOTE("shoes on this page")}` },
    { id: "compare", h2: "The picks compared", html: table(["Shoe", "Heel", "Stability for flat feet", "Best for"], [
      [L.g.powerlift, "Modestly raised", "<strong>High</strong>: firm sole and strap", "Squats, powerlifting, beginners"],
      [L.g.adipower, "<strong>Highest</strong>", "<strong>Highest</strong>: hard TPU heel and strap", "Olympic lifts, deep squats"],
      [L.g.nano, "Low", "High: wide, flat base", "Mixed training, roomy fit"],
      ["Nike Metcon", "Low", "High: firm heel", "CrossFit-style workouts"],
      ["Reebok Nano Gym 1.0", "Low", "Good: flat and firm", "Simple lifting on a budget"]
    ]) },
    { id: "why", h2: "Why lifting shoes help flat feet", html: LIFT_FLAT },
    { id: "what", h2: "What to look for", html: `${UL([
      "<strong>A firm, non-compressible sole.</strong> Soft foam lets the foot sink and roll under load.",
      "<strong>A heel height that matches how you lift.</strong> Higher for Olympic lifts and deep squats, lower for low-bar squats and general training, flat for deadlifts.",
      "<strong>A strap or strong lacing.</strong> Midfoot lockdown stops the foot from sliding when the arch flattens.",
      "<strong>A removable insole.</strong> It lets you add arch support. The Powerlift 5's comes out.",
      `<strong>Enough toe room.</strong> Toes should spread for balance. If lifting shoes feel narrow, a wider cross-trainer may suit you better; see the ${L.width}.`
    ])}` },
    { id: "picks", h2: "The picks in detail", html: `        <h3>adidas Powerlift 5: best value</h3>
${P(`A firm, high-density EVA sole, a modest heel, a strap and a removable insole: everything a flat foot needs for squats, at an entry-level price. The toe box is narrow. Full answer: ${A("/guides/is-adidas-powerlift-5-good-for-flat-feet/", "is the adidas Powerlift 5 good for flat feet?")}`)}
        <h3>adidas Adipower 3: best for Olympic lifting</h3>
${P(`A higher, harder TPU heel lets you sit deep with an upright torso, even with stiff ankles. It is one of the most stable lifters available, and priced like it. Full answer: ${A("/guides/is-adidas-adipower-3-good-for-flat-feet/", "is the adidas Adipower 3 good for flat feet?")}`)}
        <h3>Reebok Nano X5: best for mixed training</h3>
${P(`Not a true lifting shoe, but its flat, firm, wide base is stable for most lifts, and the roomy toe box suits wide flat feet. It also handles short runs and jumps. Full answer: ${A("/guides/is-reebok-nano-x5-good-for-flat-feet/", "is the Reebok Nano X5 good for flat feet?")}`)}
        <h3>Nike Metcon: for CrossFit-style workouts</h3>
${P(`A firm heel for lifting and a flexible forefoot for conditioning. Read our ${L.metcon} and ${A("/comparisons/nike-metcon-vs-asics-gel-quantum/", "Nike Metcon vs. ASICS Gel-Quantum")}.`)}
        <h3>Choosing between the two adidas lifters?</h3>
${P(`Read ${L.vsx.lift}.`)}` },
    { id: "insoles", h2: "Insoles, sizing and technique", html: `${UL([
      `<strong>Use a firm, low-profile insole</strong> if your arches collapse under the bar. Take the stock insole out first. See the ${L.ins}.`,
      "<strong>Size for a snug fit.</strong> The foot should not move, but your toes should lie flat. Try half a size up if you have a wide forefoot or add an orthotic.",
      "<strong>Watch your knees.</strong> If they cave in on heavy squats, lighten the load and focus on pushing them out over your toes.",
      `<strong>Train your feet.</strong> Short-foot exercises and calf raises help the arch hold its shape; see ${L.ex}.`,
      `<strong>Deadlift flat.</strong> Many lifters pull in flat shoes or socks, because a raised heel adds distance. See our ${L.gym}.`
    ])}` }
  ],
  shop: { h2: "Check current prices", ids: [["adidasPowerlift5", "Best value: adidas Powerlift 5"], ["adidasAdipower3", "Olympic lifting: adidas Adipower 3"], ["reebokNanoX5", "Mixed training: Reebok Nano X5"], ["nikeMetcon", "CrossFit-style: Nike Metcon"], ["reebokNanoGym", "Budget: Reebok Nano Gym 1.0"]], all: ["/best-gym-shoes-flat-feet/", "See gym shoes for flat feet &rarr;"] },
  faq: [
    { q: "What are the best weightlifting shoes for flat feet?", a: "For most people, the adidas Powerlift 5: firm, stable, affordable and with a removable insole for arch support. Olympic lifters often prefer the higher-heeled adidas Adipower 3." },
    { q: "Do lifting shoes have arch support?", a: "Usually very little. Their help comes from a firm sole and a strap. If your arches collapse, add an arch-support insole to a shoe with a removable insole." },
    { q: "Should I squat in running shoes if I have flat feet?", a: "It is better not to for heavy squats. Soft running foam compresses under load, which lets the arch roll. A firm, flat shoe or a lifting shoe is more stable." },
    { q: "Are lifting shoes good for deadlifts?", a: "Most lifters deadlift in flat shoes, because a raised heel adds distance to the pull. Lifting shoes are mainly for squats and Olympic lifts." }
  ]
});

// ---------- Lock Laces: a text link inside the lacing guide (owner: link only, no image) ----------
const LOCK_LACES_EN = `        <p><strong>Hard to tie laces?</strong> If bending down is difficult, or you want quick changes (triathletes started the trend), elastic no-tie laces such as ${LOCK("Lock Laces")} keep the shoe snug without tying. Thread them with your foot in the shoe, set the tension and fix it with the spring lock. They hold a little less firmly than a tied heel lock, so for steep trails or heavy lifting many people keep normal laces.</p>`;

module.exports = { PAGES, DUO, LIFT_FLAT, LOCK, LOCK_LACES_EN, TRY_LIFT };
