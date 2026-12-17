/*
 * Batch 10 (English): pages for the 12 products the owner added on 2026-12-17 (batch 4):
 * seven "Is the X good for flat feet?" model guides plus a trail running roundup.
 * Same layout as new-pages-en-9.js, with a product photo under the quick verdict.
 * Research-based: nothing here is a wear-test result, and no specs, prices or scores are
 * stated beyond what each maker publicly describes.
 */
"use strict";
const { table } = require("./reference-tables");
const { NEW_PRODUCTS } = require("./new-products");
const DATE = "2026-12-17";
const SITE = "https://flatfeetshoeguide.com";
const NOTE = (name) => `        <p><strong>How this page was made:</strong> this is research-based. It is built from the manufacturer's descriptions and the general behavior of the ${name} line. I haven't worn it, so nothing here is a wear-test result. Models change yearly, so check current width and size options on the listing before you buy. This is general information, not medical advice; see a podiatrist for foot pain that doesn't settle.</p>`;
const TRY_RUN = `        <ol>
          <li>Try it late in the day, with the socks you run or train in and your own insole or orthotic if you use one.</li>
          <li>Squeeze the heel counter, then twist the shoe like a towel. A supportive shoe resists both.</li>
          <li>Stand still and check that the inner edge of your arch isn't being pressed hard, and that your heel doesn't lift when you walk.</li>
          <li>Walk or jog for a few minutes indoors first, so you can still return it. Pain in the first week of real use is a reason to return it, not to "break it in".</li>
          <li>Buy from a seller with a decent return window and keep the box.</li>
        </ol>`;
const TRY_TRAIL = `        <ol>
          <li>Try it late in the day, with the thicker socks you use on trails and your insole if you use one.</li>
          <li>Walk down a ramp or a flight of stairs. Your toes should not hit the front, and your heel should stay put.</li>
          <li>Stand on one leg and feel whether the shoe tips inward. A wide, firm base resists it.</li>
          <li>Wear it indoors for an evening before any dirt touches it, so you can still return it.</li>
          <li>Start with short, easy trails. A new shoe on a long descent is where blisters and sore arches start.</li>
        </ol>`;
const TRY_DRESS = `        <ol>
          <li>Try them in the afternoon, with the dress socks you'll actually wear.</li>
          <li>Check the heel: it should hold without slipping, and the back seam should not dig in.</li>
          <li>Press the insole under your arch. If you need more support, check whether the insole lifts out so a slim orthotic fits.</li>
          <li>Walk on a hard floor for ten minutes. Leather gives a little, but a shoe that pinches on day one rarely becomes comfortable.</li>
          <li>Keep the box and the receipt until you have worn them for a full workday indoors.</li>
        </ol>`;
const UL = (a) => `        <ul>\n${a.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const P = (s) => `        <p>${s}</p>`;
const A = (href, t) => `<a href="${href}">${t}</a>`;
// The product photo with a buy button, under the quick verdict. Without a photo, just the button.
// `t` carries the translated strings ({ caption, cta, newTab }) for the i18n pages.
const HERO_EN = { caption: "Color shown may differ from the listing.", cta: "Check price on Amazon", newTab: " (opens in a new tab)" };
const HERO = (id, alt, t = HERO_EN) => {
  const p = NEW_PRODUCTS[id];
  if (!p) return "";
  const btn = `<a class="btn btn-primary" href="${p.href}" rel="sponsored nofollow noopener" target="_blank">${t.cta}<span class="visually-hidden">${t.newTab}</span></a>`;
  if (!p.img) return `        <p>${btn}</p>\n`;
  return `        <figure class="product-hero">
          <a href="${p.href}" rel="sponsored nofollow noopener" target="_blank" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="${alt}" width="480" height="320" fetchpriority="high"></a>
          <figcaption>${alt}. ${t.caption}</figcaption>
          ${btn}
        </figure>\n`;
};
const ogOf = (id) => (NEW_PRODUCTS[id] && NEW_PRODUCTS[id].img ? SITE + NEW_PRODUCTS[id].img : undefined);

const L = {
  trail: A("/guides/best-trail-running-shoes-for-flat-feet/", "best trail running shoes for flat feet"),
  hike: A("/best-hiking-shoes-for-flat-feet/", "best hiking shoes for flat feet"),
  max: A("/guides/best-max-support-shoes-for-flat-feet/", "best max-support shoes"),
  hub: A("/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "motion control and stability shoes roundup"),
  vs: A("/guides/stability-vs-neutral-vs-motion-control/", "stability vs. neutral vs. motion control"),
  width: A("/shoe-width-chart/", "shoe width chart"),
  size: A("/shoe-size-conversion-chart/", "size conversion chart"),
  ins: A("/best-insoles-for-flat-feet/", "best insoles for flat feet"),
  adr: A("/shoe-reviews/brooks-adrenaline-gts-review/", "Brooks Adrenaline GTS review"),
  kay: A("/shoe-reviews/asics-gel-kayano-review/", "ASICS Gel-Kayano review"),
  dress: A("/best-dress-shoes-for-flat-feet/", "best dress shoes for flat feet"),
  gym: A("/best-gym-shoes-flat-feet/", "best gym shoes for flat feet"),
  metcon: A("/shoe-reviews/nike-metcon-review/", "Nike Metcon review"),
  g: {
    ecco: A("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "ECCO Helsinki 2.0"),
    cascadia: A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "Brooks Cascadia 20"),
    speedgoat: A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7"),
    peregrine: A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16"),
    nano: A("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5"),
    addiction: A("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "Brooks Addiction GTS 15"),
    kayano31: A("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "ASICS Gel-Kayano 31")
  }
};

const mk = (o) => ({
  lang: "en", path: "guides/" + o.slug, crumbs: [{ name: "Guides", path: "guides/" }],
  crumbName: `Is the ${o.name} Good for Flat Feet?`, date: DATE,
  title: o.title || `Is the ${o.name} Good for Flat Feet? Honest Answer`,
  description: o.description, eyebrow: o.eyebrow || "Flat Feet Academy", h1: `Is the ${o.name} Good for Flat Feet?`, lede: o.lede,
  ogImage: ogOf(o.ids[0][0]),
  jump: "Jump to current prices &darr;",
  sections: [
    { id: "verdict", h2: "Quick verdict", html: `${HERO(o.ids[0][0], o.heroAlt || o.name)}${UL([`<strong>Good for:</strong> ${o.good}`, `<strong>Think twice if:</strong> ${o.twice}`, `<strong>Bottom line:</strong> ${o.bottom}`])}\n${NOTE(o.name)}` },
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
const fitStd = (extra) => `${P(extra)}\n${P(`Measure both feet and compare with our ${L.size}; leave about a thumb's width in front of the longest toe. If your foot is broad, check the ${L.width} and the width options on the listing. If you add an insole, remove the shoe's own insole first. See the ${L.ins} for options.`)}`;
const f = (n, m) => ({ q: `Is the ${n} good for flat feet?`, a: m });

const PAGES = [
  // ---------- ECCO Helsinki 2.0 (three styles) ----------
  mk({ slug: "is-ecco-helsinki-2-good-for-flat-feet", name: "ECCO Helsinki 2.0", eyebrow: "Dress shoes",
    title: "Is the ECCO Helsinki 2.0 Good for Flat Feet? 3 Styles Compared",
    description: "Is the ECCO Helsinki 2.0 good for flat feet? Plain Toe, Bike Toe and Apron Toe compared: comfort, arch support, orthotic fit and who should pick which.",
    lede: "For mild flat feet that need a comfortable office shoe, yes. The ECCO Helsinki 2.0 is a men's leather dress shoe built on a cushioned, flexible sole, which makes long days on hard floors much easier than in a stiff traditional oxford. It is not a corrective shoe, so stronger overpronation needs an orthotic inside. It comes in three looks: Plain Toe, Bike Toe and Apron Toe.",
    heroAlt: "ECCO Helsinki 2.0 Plain Toe Tie men's dress shoe",
    good: "office days, weddings and events, men with mild flat feet who want a dress shoe that doesn't punish the arch by evening.", twice: "you overpronate strongly and need real motion control, or you need a wide fit and the standard width already feels snug.", bottom: "one of the more comfortable dress shoes for flat feet. Add a slim orthotic if you need more arch support.",
    glance: [["Category", "Men's leather dress shoe (lace-up)"], ["Support approach", "Cushioned, flexible sole and a leather-lined footbed; no stability system"], ["Feel", "Softer and more flexible than a traditional leather-soled oxford"], ["Best for", "Office, formal events, long days standing on hard floors"], ["Styles", "Plain Toe Tie, Bike Toe Tie and Easy Slip Apron Toe Tie"], ["Orthotics", "Check the listing for a removable insole before relying on one"]],
    support: `${P(`Most dress shoes are hard on flat feet for two reasons: a thin, rigid sole that transmits every step, and a flat insole that gives the arch nothing to rest on. The Helsinki 2.0 fixes the first problem. ECCO builds it on a cushioned, flexible rubber-type sole rather than a hard leather one, so the shoe bends where your foot bends and absorbs some of the impact on stone and tile floors.`)}\n${P(`It does less for the second problem. There is no medial post or guide system, so the shoe will not stop an arch that collapses heavily. For that, a slim dress orthotic is the usual answer; our ${L.ins} guide covers low-volume options that fit dress shoes.`)}`,
    extra: [{ id: "styles", h2: "Plain Toe vs. Bike Toe vs. Apron Toe: which to pick", html: `${table(["Style", "Look", "Wear it with", "Flat-feet note"], [
      ["<strong>Plain Toe Tie</strong>", "Clean, smooth toe; the most formal of the three", "Suits, interviews, weddings", "Same sole and fit as the others; the easiest to dress up"],
      ["<strong>Bike Toe Tie</strong>", "Stitched seam over the toe, a little sportier", "Business casual, chinos, blazers", "Same comfort; the stitching makes it look less formal"],
      ["<strong>Easy Slip Apron Toe Tie</strong>", "Apron stitching around the toe; ECCO markets it as easier to slip on and off", "Smart casual, everyday office", "Handy if bending to tie laces is a nuisance; check heel hold when you try it"]
    ])}\n${P(`All three share the same comfort idea, so pick by how formal your days are. If you only buy one pair, the Plain Toe covers the most occasions. Need something for heavier overpronation? Compare with the picks in our ${L.dress} roundup.`)}` }],
    suits: ["You wear dress shoes all day and your arches ache by the afternoon.", "Your flat feet are mild to moderate and you want comfort more than correction.", "You want a shoe you can add a slim orthotic to."],
    elsewhere: ["You need firm motion control. A supportive shoe plus a custom orthotic is a better plan; see " + A("/guides/custom-vs-otc-orthotics/", "custom vs. off-the-shelf orthotics") + ".", `You need a wide or extra-wide fit; check the ${L.width} and the listing first.`, "You want a women's dress shoe. See the " + A("/guides/vionic-uptown-loafer-for-flat-feet/", "Vionic Uptown Loafer") + " page."],
    fit: fitStd("ECCO usually sizes in EU numbers, so convert carefully and check the size chart on the listing. Leather dress shoes should feel snug but not tight at the widest part of the foot; they relax a little, but they do not get longer."),
    alts: [`${A("/best-dress-shoes-for-flat-feet/", "Best dress shoes for flat feet")} for the full list, including the Clarks Tilden and Rockport Style Leader.`, `${A("/guides/best-sandals-clogs-and-dress-shoes-for-flat-feet-2026/", "Sandals, clogs and dress shoes 2026")} for Rockport Total Motion and casual options.`, `${A("/guides/how-to-lace-shoes-for-flat-feet/", "How to lace shoes for flat feet")} to get a better hold from any lace-up.`],
    tryList: TRY_DRESS, tryMore: `If you are still choosing between dress shoes, start with our ${L.dress} roundup.`,
    ids: [["eccoHelsinki2PlainToe", "Plain Toe Tie: most formal"], ["eccoHelsinki2BikeToe", "Bike Toe Tie: business casual"], ["eccoHelsinki2ApronToe", "Apron Toe Tie: easy on and off"], ["clarksTildenPlain", "Alternative: Clarks Tilden Plain"]],
    all: ["/best-dress-shoes-for-flat-feet/", "See more dress shoes &rarr;"],
    faq: [f("ECCO Helsinki 2.0", "For mild flat feet, yes. Its cushioned, flexible sole is far easier on the arch than a hard leather sole. It has no stability system, so heavier overpronation needs an orthotic inside."),
      { q: "What is the difference between the Helsinki 2.0 Plain Toe, Bike Toe and Apron Toe?", a: "Mainly the look. The Plain Toe is the most formal, the Bike Toe has a stitched seam over the toe for a sportier look, and the Easy Slip Apron Toe has apron stitching and is marketed as easier to get on and off." },
      { q: "Can I put orthotics in the ECCO Helsinki 2.0?", a: "A slim, low-volume orthotic usually works best in dress shoes. Check the listing to see whether the insole is removable, and take it out before adding your own." },
      { q: "Is the ECCO Helsinki 2.0 good for standing all day?", a: "It is one of the more comfortable dress shoes for long days on hard floors because of its cushioned sole. Read our guide to " + A("/guides/standing-all-day-with-flat-feet/", "standing all day with flat feet") + " for more tips." }] }),

  // ---------- Brooks Cascadia 20 (and 19) ----------
  mk({ slug: "is-brooks-cascadia-20-good-for-flat-feet", name: "Brooks Cascadia 20", eyebrow: "Trail running",
    description: "Is the Brooks Cascadia 20 good for flat feet? A direct answer on its stable trail platform, who it suits, how it compares to the Cascadia 19, and fit notes.",
    lede: "Yes, for most flat feet on rough trails, the Brooks Cascadia 20 is one of the safer picks. It is a neutral trail shoe, but Brooks builds it as a protective, stable all-rounder, with a firm platform and underfoot protection that keep the foot steady on rocks and roots. If you need real overpronation control, plan to add a supportive insole.",
    heroAlt: "Brooks Cascadia 20 men's trail running shoe",
    good: "flat feet on technical or rocky trails, hikers who want a light shoe instead of a boot, and runners who value stability over speed.", twice: "you need a dedicated stability shoe with guide rails, or you mostly run smooth, fast gravel where a lighter shoe makes sense.", bottom: "a steady, protective trail shoe that suits flat feet well. The Cascadia 19 is a cheaper previous version worth a look.",
    glance: [["Category", "Neutral trail running shoe, built for stability and protection"], ["Support approach", "Stable, firm platform and underfoot protection rather than a medial post"], ["Feel", "Protective and planted, more steady than soft"], ["Best for", "Rocky and technical trails, long trail runs, fast hiking"], ["Versions", "Cascadia 20 (current) and Cascadia 19 (previous) on the links below"], ["Widths", "Brooks often offers wide versions; check the listing"]],
    support: `${P(`On a trail, flat feet face a different problem than on a road. The ground is uneven, so the foot is constantly being tipped in different directions. A shoe with a firm, stable platform does a lot of the work here, because it keeps a rock or root from twisting the foot inward. That is where the Cascadia is strong: Brooks designs it to adapt to uneven ground while staying steady, with protection underfoot against sharp rocks.`)}\n${P(`It is still a neutral shoe. There are no GuideRails as in the ${L.adr}, so if your arch collapses heavily on flat ground, add an arch-support insole. Our ${L.vs} guide explains how to tell how much support you need.`)}`,
    extra: [{ id: "vs-19", h2: "Cascadia 20 vs. Cascadia 19", html: `${P("The Cascadia 20 is the current version and the Cascadia 19 is the one before it. Both share the same idea: a protective, stable trail shoe. Brooks updates the upper, the foam and the outsole details from year to year, but the character of the shoe stays close.")}\n${UL(["<strong>Pick the Cascadia 20</strong> if you want the latest version and the widest choice of sizes and colors.", "<strong>Pick the Cascadia 19</strong> if you find it at a good discount in your size. For flat feet the difference is small; fit matters more than the version number."])}` }],
    suits: ["You run or hike on rocky, rooty or technical trails.", "You have flat feet and want a shoe that feels planted rather than bouncy.", "You want one trail shoe that also works for fast hikes."],
    elsewhere: [`You want maximum cushioning for long descents; see the ${L.g.speedgoat}.`, `You want a lighter, lower shoe with more ground feel; see the ${L.g.peregrine}.`, `You need heavy-duty control; a road stability shoe from the ${L.hub} plus a firm insole may suit you better on easy trails.`],
    fit: fitStd("Brooks fit is generally true to size. On trails, many people go up half a size because feet swell on long runs and toes hit the front on descents. Make sure the heel stays locked when you walk down a slope."),
    alts: [`${L.g.speedgoat} for a softer, more cushioned trail shoe.`, `${L.g.peregrine} for a lighter, more nimble option.`, `${L.trail} for the full trail roundup.`],
    tryList: TRY_TRAIL, tryMore: `Still comparing trail shoes? See our roundup of the ${L.trail}.`,
    ids: [["brooksCascadia20", "Brooks Cascadia 20: current version"], ["brooksCascadia19", "Brooks Cascadia 19: previous version"], ["hokaSpeedgoat7", "Alternative: Hoka Speedgoat 7"], ["sauconyPeregrine16", "Alternative: Saucony Peregrine 16"]],
    all: ["/guides/best-trail-running-shoes-for-flat-feet/", "See all trail picks &rarr;"],
    faq: [f("Brooks Cascadia 20", "For most flat feet on rough trails, yes. Its stable, protective platform keeps the foot steady on uneven ground. It is neutral, so add an insole if you overpronate heavily."),
      { q: "Is the Brooks Cascadia a stability shoe?", a: "No. It is a neutral trail shoe, but it is built to feel stable on uneven ground, which suits many flat feet." },
      { q: "Should I buy the Cascadia 19 or the Cascadia 20?", a: "Both are close in character. Buy the 20 for the latest version, or the 19 if you find it cheaper in your size." },
      { q: "Can I hike in the Brooks Cascadia?", a: "Yes. Many people use it as a light hiking shoe. For heavy packs or wet terrain, see our " + L.hike + " guide." }] }),

  // ---------- Hoka Speedgoat 7 ----------
  mk({ slug: "is-hoka-speedgoat-7-good-for-flat-feet", name: "Hoka Speedgoat 7", eyebrow: "Trail running",
    description: "Is the Hoka Speedgoat 7 good for flat feet? A direct answer on its cushioned trail platform, grip, who it suits, who should skip it, and fit notes.",
    lede: "For flat feet that hurt on long trail miles, the Hoka Speedgoat 7 is a good pick. It is a highly cushioned trail shoe with a broad base and grippy outsole, so it softens hard, rocky ground while staying fairly stable for its height. It is a neutral shoe, so strong overpronators may want an insole.",
    heroAlt: "Hoka Speedgoat 7 men's trail running shoe",
    good: "long trail runs and ultras, flat feet that ache from impact, and downhill-heavy routes where cushioning saves your legs.", twice: "you want close ground feel on technical terrain, or you find tall, soft shoes wobbly.", bottom: "the comfort pick of our trail shoes. Its broad base keeps it steadier than its cushioning suggests.",
    glance: [["Category", "Cushioned neutral trail running shoe"], ["Support approach", "Broad platform, rocker shape and a cupped heel rather than a medial post"], ["Feel", "Soft and protective, with a rolling stride"], ["Best for", "Long trail runs, ultras, rocky descents"], ["Grip", "Lugged outsole; Hoka uses Vibram rubber on the Speedgoat line"], ["Widths", "Hoka often offers a wide version; check the listing"]],
    support: `${P(`Hoka's approach to stability is mostly geometry. The Speedgoat sits on a wide platform, and the foot sits slightly down inside the midsole rather than perched on top of it. Both help a flat foot stay centered even though the shoe is soft. A rocker shape helps the foot roll forward without needing to push off hard through a collapsed arch.`)}\n${P(`The trade-off is height. On steep, off-camber trails a tall, soft shoe can feel less precise than a lower one. If that worries you, compare with the firmer ${L.g.cascadia} or the lower ${L.g.peregrine}.`)}`,
    suits: ["Your feet hurt more from impact than from instability.", "You run long distances on trails or do ultras.", "You want a trail shoe that also works for long hikes on hard-packed paths."],
    elsewhere: ["You run very technical, rocky terrain and want precise footing.", "You need firm overpronation control; add an insole or look at a stability road shoe.", `You prefer a low, firm shoe with more feel; see the ${L.g.peregrine}.`],
    fit: fitStd("Hoka's midfoot fit is often described as secure to snug. If your foot is broad, look for a wide version on the listing. Size up half a size if you run long descents."),
    alts: [`${L.g.cascadia} for a firmer, more planted feel.`, `${L.g.peregrine} for a lower, more nimble shoe.`, `${A("/shoe-reviews/hoka-bondi-review/", "Hoka Bondi review")} if you want Hoka cushioning on roads and paths.`],
    tryList: TRY_TRAIL, tryMore: `Compare it with the other picks in our ${L.trail} roundup.`,
    ids: [["hokaSpeedgoat7", "Hoka Speedgoat 7: most cushioned"], ["brooksCascadia20", "Alternative: Brooks Cascadia 20"], ["sauconyPeregrine16", "Alternative: Saucony Peregrine 16"], ["brooksCascadia19", "Alternative: Brooks Cascadia 19"]],
    all: ["/guides/best-trail-running-shoes-for-flat-feet/", "See all trail picks &rarr;"],
    faq: [f("Hoka Speedgoat 7", "For flat feet that need cushioning on long trail runs, yes. Its broad base keeps it reasonably stable. It is neutral, so heavy overpronators may want an insole."),
      { q: "Is the Speedgoat 7 a stability shoe?", a: "No. It is a neutral trail shoe whose stability comes from its wide base and shape rather than a firm medial post." },
      { q: "Is the Hoka Speedgoat good for hiking?", a: "Yes, many people hike in it, especially on long, hard-packed trails. For heavy packs or wet ground, a hiking shoe may suit you better; see our " + L.hike + " guide." },
      { q: "Does the Speedgoat 7 come in wide?", a: "Hoka has offered wide versions of the Speedgoat. Check the width options on the listing for your size." }] }),

  // ---------- Saucony Peregrine 16 (and 12) ----------
  mk({ slug: "is-saucony-peregrine-16-good-for-flat-feet", name: "Saucony Peregrine 16", eyebrow: "Trail running",
    description: "Is the Saucony Peregrine 16 good for flat feet? A direct answer on this nimble trail shoe, who it suits, how it compares with the Peregrine 12, and fit notes.",
    lede: "It can be, if your flat feet are mild and you like to feel the ground. The Saucony Peregrine 16 is a versatile, lower-to-the-ground trail shoe with aggressive grip. A lower shoe is naturally stable, but the Peregrine gives the arch little built-in support, so many flat-footed runners pair it with an insole.",
    heroAlt: "Saucony Peregrine 16 men's trail running shoe",
    good: "mild flat feet, shorter and faster trail runs, muddy or loose ground where grip matters most.", twice: "your arches ache on long runs, or you overpronate heavily and need built-in support.", bottom: "a nimble, grippy trail shoe. Good for mild flat feet, best with an insole for anything more.",
    glance: [["Category", "Versatile neutral trail running shoe"], ["Support approach", "Lower, stable platform; no stability system"], ["Feel", "Nimble and connected to the ground"], ["Best for", "Shorter trail runs, mud and loose ground, mixed terrain"], ["Versions", "Peregrine 16 (current) and Peregrine 12 (older) on the links below"], ["Widths", "Check the width options on the listing"]],
    support: `${P(`Height matters for stability. A shoe that sits lower has less to tip over, which is why the Peregrine feels secure on uneven ground despite having no stability features. Its lugged outsole grips well on mud and loose dirt, which means fewer slips that strain the foot.`)}\n${P(`What it lacks is arch structure and cushioning for long days. A flat foot can tire faster in a lower, firmer shoe. A trail-friendly insole from our ${L.ins} guide fixes much of that; remove the stock insole first.`)}`,
    extra: [{ id: "vs-12", h2: "Peregrine 16 vs. Peregrine 12", html: `${P("The Peregrine 12 is several versions older. Saucony has changed the foam, upper and outsole details since, but the Peregrine has kept its role as a light, grippy, do-everything trail shoe.")}\n${UL(["<strong>Pick the Peregrine 16</strong> for the current design and the best size availability.", "<strong>Pick the Peregrine 12</strong> if you find it much cheaper in your size and want a backup or a mud shoe. Older stock can be limited, so check sizes."])}` }],
    suits: ["Your flat feet are mild and you like a responsive, close-to-the-ground feel.", "You run muddy, loose or mixed trails where grip matters.", "You plan to use your own insole."],
    elsewhere: [`You want maximum cushioning; see the ${L.g.speedgoat}.`, `You want a more protective, planted shoe; see the ${L.g.cascadia}.`, "Your arches hurt after short runs in flexible shoes. Choose more structure."],
    fit: fitStd("Saucony fit is usually close to true to size. A lower shoe often fits more closely around the foot, so check toe room on a downhill."),
    alts: [`${L.g.cascadia} for more protection and stability.`, `${L.g.speedgoat} for more cushioning.`, `${L.trail} for the full trail roundup.`],
    tryList: TRY_TRAIL, tryMore: `If you are deciding between trail shoes, start with our ${L.trail} roundup.`,
    ids: [["sauconyPeregrine16", "Saucony Peregrine 16: current version"], ["sauconyPeregrine12", "Saucony Peregrine 12: older, often cheaper"], ["brooksCascadia20", "Alternative: Brooks Cascadia 20"], ["hokaSpeedgoat7", "Alternative: Hoka Speedgoat 7"]],
    all: ["/guides/best-trail-running-shoes-for-flat-feet/", "See all trail picks &rarr;"],
    faq: [f("Saucony Peregrine 16", "For mild flat feet, yes. It is low and stable with excellent grip, but it has little built-in arch support, so many flat-footed runners add an insole."),
      { q: "Is the Saucony Peregrine a stability shoe?", a: "No. It is a neutral trail shoe. Its stability comes from sitting low to the ground." },
      { q: "Peregrine 12 or Peregrine 16?", a: "The 16 is the current design with better size availability. The 12 is older and can be cheaper if it is still in stock in your size." },
      { q: "Can I put orthotics in the Peregrine?", a: "Usually yes. Take out the stock insole first and check that your heel still sits deep in the shoe." }] }),

  // ---------- Reebok Nano X5 (and Nano Gym) ----------
  mk({ slug: "is-reebok-nano-x5-good-for-flat-feet", name: "Reebok Nano X5", eyebrow: "Gym and training",
    title: "Is the Reebok Nano X5 Good for Flat Feet? (vs. Nano Gym)",
    description: "Is the Reebok Nano X5 good for flat feet? A direct answer on this training shoe's flat, stable base for lifting, how it compares with the Nano Gym, and fit notes.",
    lede: "Yes, for gym training, the Reebok Nano X5 suits flat feet well. It is a cross-training shoe with a firm, flat, stable base that keeps the foot from sinking or rolling under a barbell, and a roomy toe box that lets the toes spread. It is not a running shoe for long miles, and it gives the arch little built-in support.",
    heroAlt: "Reebok Nano X5 men's training shoe",
    good: "lifting, CrossFit-style classes, HIIT and gym circuits, wide or flat feet that like toe room.", twice: "you want a shoe for runs longer than a few kilometers, or you need real arch support all day.", bottom: "one of the best gym shoes for flat feet. Use a road running shoe for distance, and add an insole if your arch aches.",
    glance: [["Category", "Cross-training and gym shoe"], ["Support approach", "Firm, flat, wide base and a stable heel; no arch-support system"], ["Feel", "Stable and grounded, with some cushioning for short runs"], ["Best for", "Lifting, classes, circuits, short runs in a workout"], ["Versions", "Nano X5 and the gym-focused Nano Gym 1.0 on the links below"], ["Toe box", "Roomy; Reebok's Nano line is known for it"]],
    support: `${P(`Under a heavy load, a soft shoe lets a flat foot sink and the knee drift inward. A training shoe works the other way: a firm, flat sole gives the foot a solid platform, so you can press through the whole foot and keep the arch active. That is why lifters with flat feet often feel better in a Nano than in a cushioned running shoe.`)}\n${P(`The roomy toe box helps too, because spread toes give a wider base of support. What the Nano does not do is hold up a collapsing arch. If you need that, add a low-profile insole; see the ${L.ins}. Our ${L.gym} guide covers other options, and the ${L.metcon} compares a close rival.`)}`,
    extra: [{ id: "vs-gym", h2: "Nano X5 vs. Nano Gym", html: `${table(["", "Nano X5", "Nano Gym 1.0"], [["Built for", "All-round training: lifting, classes, short runs", "Gym sessions and lifting"], ["Feel", "Stable with some cushioning for runs", "Stable and simple"], ["Best for flat feet if", "You mix lifting with running and jumping", "You mostly lift and want a straightforward gym shoe"], ["Price", "Usually the pricier of the two", "Usually cheaper; check the listing"]])}\n${P("Both share the Nano idea of a flat, stable base and a roomy front. Pick the X5 if your workouts include running or a lot of jumping; pick the Nano Gym if you mainly lift and want to spend less.")}` }],
    suits: ["You lift weights, do CrossFit-style classes or HIIT.", "Your flat feet are broad and narrow trainers squeeze your toes.", "You want one shoe for most of your gym sessions."],
    elsewhere: ["You run more than a few kilometers at a time. Use a road running shoe; see " + A("/best-running-shoes-flat-feet/", "best running shoes for flat feet") + ".", "You need arch support for walking all day.", "You do heavy Olympic lifting and want a raised-heel lifting shoe."],
    fit: fitStd("The Nano line is usually close to true to size with a roomy toe box. If you are between sizes and use an insole, try the larger size."),
    alts: [`${L.metcon} for the most popular rival.`, `${L.gym} for the full gym list.`, `${A("/guides/best-gym-and-hiking-shoes-for-flat-feet-2026/", "Gym and hiking shoes 2026")} for more training picks.`],
    tryMore: `Compare it with the other picks in our ${L.gym} roundup.`,
    ids: [["reebokNanoX5", "Reebok Nano X5: all-round training"], ["reebokNanoGym", "Reebok Nano Gym 1.0: lifting, lower price"], ["nikeMetcon", "Alternative: Nike Metcon"], ["superfeetBlue", "Add-on: Superfeet Blue insoles"]],
    all: ["/best-gym-shoes-flat-feet/", "See more gym shoes &rarr;"],
    faq: [f("Reebok Nano X5", "For gym training, yes. Its firm, flat, wide base keeps flat feet stable under load, and the roomy toe box helps. It is not built for long runs."),
      { q: "Can I run in the Reebok Nano X5?", a: "Short runs inside a workout are fine. For longer runs, use a running shoe with proper cushioning and support." },
      { q: "Nano X5 or Nano Gym?", a: "The X5 is the all-rounder for mixed workouts. The Nano Gym is a simpler, usually cheaper shoe for lifting and gym sessions." },
      { q: "Do I need insoles in a Nano with flat feet?", a: "Not always. Many lifters like the flat base as it is. If your arch aches, add a low-profile arch-support insole." }] }),

  // ---------- Brooks Addiction GTS 15 ----------
  mk({ slug: "is-brooks-addiction-gts-15-good-for-flat-feet", name: "Brooks Addiction GTS 15", eyebrow: "Max support",
    description: "Is the Brooks Addiction GTS 15 good for flat feet? A direct answer on Brooks' max-support shoe, GuideRails, wide widths, who it suits and fit notes.",
    lede: "Yes, the Brooks Addiction GTS 15 is one of the best-known shoes for flat feet with heavy overpronation. It is Brooks' max-support running and walking shoe, with GuideRails to limit excess movement and a broad, firm platform. It is heavier and firmer than a typical trainer, which is the point.",
    heroAlt: "Brooks Addiction GTS 15 men's running shoe",
    good: "severe flat feet and heavy overpronation, heavier runners and walkers, people who stand all day and need wide sizes.", twice: "your flat feet are mild and flexible, or you want a light, soft, fast shoe.", bottom: "a dependable max-support shoe. If you need less control, the Adrenaline GTS is gentler.",
    glance: [["Category", "Max-support running and walking shoe"], ["Support approach", "GuideRails along the heel plus a broad, firm platform"], ["Feel", "Firm, steady and protective"], ["Best for", "Walking, standing all day, easy running with heavy overpronation"], ["Widths", "Brooks usually offers it in wide and extra-wide; check the listing"], ["Weight", "Heavier than a typical trainer"]],
    support: `${P(`GuideRails are firmer supports on both sides of the heel. Rather than forcing the foot into one position, they catch the heel and knee when they start to move too far, which is what happens when a flat foot overpronates. The Addiction pairs them with a wide, firm platform, so there is more shoe under the foot to stop it tipping inward.`)}\n${P(`If you are not sure you need this much, read ${L.vs}. Many people with mild flat feet are happier in the ${L.adr}, which uses the same GuideRails in a lighter shoe. Brooks also makes a leather walking version, the ${A("/best-walking-shoes-flat-feet/", "Addiction Walker")}.`)}`,
    suits: ["Your ankles roll in visibly and your arches flatten fully under load.", "You are a heavier runner or walker.", "You need a wide or extra-wide size."],
    elsewhere: [`Your flat feet are mild; try the ${L.adr}.`, "You want a light, flexible shoe for speed work.", `You want very soft cushioning; see the ${L.max} for softer options like the Hoka Gaviota.`],
    fit: fitStd("Brooks fit is generally true to size. The Addiction is known for a roomy fit and a wide choice of widths, so choose the width that does not squeeze the sides of your foot."),
    alts: [`${A("/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "Brooks Beast GTS 24")} for Brooks' other max-support shoe.`, `${L.adr} for a lighter, gentler option.`, `${A("/guides/is-new-balance-1540v4-good-for-flat-feet/", "New Balance 1540v4")} for motion control from another brand.`],
    tryMore: `If you would rather compare several models first, start with our ${L.max} list.`,
    ids: [["brooksAddictionGts15", "Brooks Addiction GTS 15: max support"], ["brooksBeastGts24", "Alternative: Brooks Beast GTS 24"], ["brooksAdrenaline", "Alternative: Brooks Adrenaline GTS"], ["brooksAddictionWalker2", "Walking version: Addiction Walker 2"]],
    all: ["/guides/best-max-support-shoes-for-flat-feet/", "See all max-support picks &rarr;"],
    faq: [f("Brooks Addiction GTS 15", "Yes, especially for heavy overpronation. It is Brooks' max-support shoe, with GuideRails and a broad, firm base, and it usually comes in wide and extra-wide."),
      { q: "Is the Addiction GTS 15 good for walking?", a: "Yes. Many people buy it for walking and standing all day. Brooks also makes the leather Addiction Walker for walking only." },
      { q: "Addiction GTS 15 or Adrenaline GTS?", a: "The Addiction is more supportive and firmer. The Adrenaline is lighter and gentler, and suits mild to moderate flat feet." },
      { q: "Does the Addiction GTS 15 come in wide sizes?", a: "Brooks usually offers it in wide and extra-wide. Check the options for your size on the listing." }] }),

  // ---------- ASICS Gel-Kayano 31 (women's) ----------
  mk({ slug: "is-asics-gel-kayano-31-good-for-flat-feet", name: "ASICS Gel-Kayano 31", eyebrow: "Stability running",
    description: "Is the ASICS Gel-Kayano 31 good for flat feet? A direct answer on its 4D Guidance System, who it suits, women's fit notes and alternatives.",
    lede: "Yes, for flat feet with mild to moderate overpronation, the ASICS Gel-Kayano 31 is a sensible pick. It is ASICS' premium stability shoe, with a soft, cushioned ride and ASICS' 4D Guidance System for gentle support. ASICS has since released newer Kayano versions, so the 31 can often be found for less.",
    heroAlt: "ASICS Gel-Kayano 31 women's running shoe",
    good: "daily running and walking, flat feet that want stability without a hard, firm feel, and long, easy miles.", twice: "you need firm, maximum control, or you want a light, fast shoe.", bottom: "a plush, supportive daily shoe for flat feet. Great value now that it is no longer the newest Kayano.",
    glance: [["Category", "Cushioned stability running shoe"], ["Support approach", "4D Guidance System: a wider, shaped base that guides the foot, instead of a hard medial post"], ["Feel", "Soft and cushioned, with gentle guidance"], ["Best for", "Daily runs, long easy miles, walking"], ["Version", "Women's on the shop link below"], ["Widths", "ASICS often offers wide versions; check the listing"]],
    support: `${P(`Older Kayanos used a firm foam wedge on the inner side to slow the foot's inward roll. Newer Kayanos use what ASICS calls the 4D Guidance System: a wider, shaped midsole that guides the foot more gently. For many flat feet, that means support that you barely notice, combined with soft cushioning.`)}\n${P(`For more on the Kayano line, read our ${L.kay}, which covers how the shoe has changed over the years, and the ${A("/comparisons/asics-gel-kayano-vs-hoka-bondi/", "Gel-Kayano vs. Hoka Bondi")} comparison.`)}`,
    suits: ["You have flat or low arches and overpronate mildly to moderately.", "You like a soft, cushioned ride.", "You want a dependable daily shoe and don't need the newest version."],
    elsewhere: [`You need the firmest control; see the ${L.max}.`, "You want a light, fast shoe for speed work.", `You prefer a firmer, more traditional stability feel; see the ${A("/guides/is-asics-gt-2000-14-good-for-flat-feet/", "ASICS GT-2000 14")}.`],
    fit: fitStd("The Kayano is generally true to size, with a comfortable, padded fit. Women with broad feet should check for a wide version on the listing."),
    alts: [`${A("/guides/is-asics-gt-2000-14-good-for-flat-feet/", "ASICS GT-2000 14")} for a lighter, cheaper ASICS stability shoe.`, `${A("/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "Brooks Ariel GTS 24")} for more support.`, `${A("/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/", "Hoka Gaviota 5 vs. Brooks Beast GTS 24")} for softer max-support options.`],
    tryMore: `If you would rather compare several models first, start with our ${L.hub}.`,
    ids: [["asicsKayano31Women", "ASICS Gel-Kayano 31 (women's)"], ["asicsGt2000Women", "Alternative: ASICS GT-2000 14 (women's)"], ["brooksArielGts24", "Alternative: Brooks Ariel GTS 24"], ["hokaGaviota5Women", "Alternative: Hoka Gaviota 5 (women's)"]],
    all: ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "See all stability picks &rarr;"],
    faq: [f("ASICS Gel-Kayano 31", "Yes for mild to moderate flat feet. It is a soft stability shoe with ASICS' 4D Guidance System. For severe overpronation choose a firmer max-support shoe."),
      { q: "What is the 4D Guidance System?", a: "It is ASICS' name for the shaped, wider midsole in newer Kayanos that guides the foot gently, instead of a firm wedge of foam on the inner side." },
      { q: "Is the Kayano 31 still worth buying?", a: "Yes. Newer Kayanos are out, but the 31 is still a capable stability shoe and is often cheaper." },
      { q: "Is there a men's Kayano 31?", a: "Yes. The link on this page is the women's version; our " + L.kay + " covers the men's Kayano." }] })
];

// ---------- Trail running roundup ----------
PAGES.push({
  lang: "en", path: "guides/best-trail-running-shoes-for-flat-feet", crumbs: [{ name: "Guides", path: "guides/" }],
  crumbName: "Best Trail Running Shoes for Flat Feet", date: DATE,
  title: "Best Trail Running Shoes for Flat Feet (2026): 5 Picks",
  description: "The best trail running shoes for flat feet in 2026: Brooks Cascadia 20, Hoka Speedgoat 7 and Saucony Peregrine 16 compared, plus cheaper older versions.",
  eyebrow: "Trail running", h1: "Best Trail Running Shoes for Flat Feet (2026)",
  lede: "Trails are hard on flat feet: every rock and root tips the foot, and long descents load the arch. The right trail shoe gives you a stable base, grip you can trust and enough cushioning for the distance. These are our picks, with which flat feet each one suits.",
  ogImage: ogOf("brooksCascadia20"),
  jump: "Jump to current prices &darr;",
  sections: [
    { id: "verdict", h2: "Quick picks", html: `${HERO("brooksCascadia20", "Brooks Cascadia 20 trail running shoe")}${UL([
      `<strong>Most stable all-rounder:</strong> ${L.g.cascadia}, protective and planted on rocky ground.`,
      `<strong>Most cushioned:</strong> ${L.g.speedgoat}, for long runs and ultras when impact is the problem.`,
      `<strong>Most nimble:</strong> ${L.g.peregrine}, low and grippy for mud and shorter runs.`,
      "<strong>Best value:</strong> the previous Brooks Cascadia 19 or the older Saucony Peregrine 12, if you find them in your size."
    ])}\n${NOTE("trail shoes on this page")}` },
    { id: "compare", h2: "The picks compared", html: table(["Shoe", "Feel", "Stability for flat feet", "Best for"], [
      [L.g.cascadia, "Protective, planted", "<strong>Highest</strong>: firm, stable platform", "Rocky, technical trails, fast hiking"],
      [L.g.speedgoat, "<strong>Most cushioned</strong>, rolling", "Good: broad base for its height", "Long runs, ultras, descents"],
      [L.g.peregrine, "Nimble, close to the ground", "Good: low platform, little arch support", "Mud, loose ground, shorter runs"],
      ["Brooks Cascadia 19", "Close to the Cascadia 20", "High", "Same as the 20, often cheaper"],
      ["Saucony Peregrine 12", "Older Peregrine design", "Good", "A backup or mud shoe on a budget"]
    ]) },
    { id: "what", h2: "What flat feet need in a trail shoe", html: `${UL([
      "<strong>A wide, firm base.</strong> Uneven ground constantly pushes the foot inward. A broad, stable platform does more for flat feet on trails than any single arch feature.",
      "<strong>A heel that locks in.</strong> On descents, a heel that slides lets the foot roll and the toes hit the front.",
      "<strong>Grip you trust.</strong> Every slip is a sudden twist of the ankle and arch. Deeper lugs help on mud and loose dirt.",
      "<strong>Cushioning for your distance.</strong> Longer runs need more cushioning; short, technical runs benefit from a lower shoe.",
      "<strong>Room for an insole.</strong> Most trail shoes are neutral. If you overpronate, an arch-support insole adds the missing support."
    ])}\n${P(`Not sure how much support you need? Read ${L.vs} and our guide to ${A("/guides/running-with-flat-feet/", "running with flat feet")}.`)}` },
    { id: "picks", h2: "The picks in detail", html: `        <h3>Brooks Cascadia 20: the most stable all-rounder</h3>
${P(`Brooks builds the Cascadia to stay steady on uneven ground, with protection underfoot against sharp rocks. It is neutral, but its firm, planted platform suits flat feet that wobble on technical trails, and it doubles as a light hiking shoe. Full answer: ${A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "is the Brooks Cascadia 20 good for flat feet?")}`)}
        <h3>Hoka Speedgoat 7: the most cushioned</h3>
${P(`A soft, highly cushioned trail shoe on a broad base, with a lugged outsole. Pick it if your feet hurt from impact on long runs. Its height can feel less precise on very technical ground. Full answer: ${A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "is the Hoka Speedgoat 7 good for flat feet?")}`)}
        <h3>Saucony Peregrine 16: the most nimble</h3>
${P(`Lower and lighter, with aggressive grip. A low shoe is naturally stable, but it gives the arch little help, so pair it with an insole if your flat feet are more than mild. Full answer: ${A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "is the Saucony Peregrine 16 good for flat feet?")}`)}
        <h3>Save money: Cascadia 19 and Peregrine 12</h3>
${P("Previous versions keep the character of the current shoe and are often discounted. The Cascadia 19 is very close to the 20. The Peregrine 12 is several versions older, so treat it as a budget or backup pair, and check that your size is still in stock.")}` },
    { id: "insoles", h2: "Insoles and sizing for trail running", html: `${UL([
      `<strong>Size up half a size</strong> if you run long descents. Feet swell, and toes should never hit the front. Use our ${L.size} to convert sizes.`,
      `<strong>Add an insole if you overpronate.</strong> Take the stock insole out first. See the ${L.ins}.`,
      `<strong>Lace for the downhill.</strong> A heel-lock lacing keeps the foot back; see ${A("/guides/how-to-lace-shoes-for-flat-feet/", "how to lace shoes for flat feet")}.`,
      `<strong>Hiking with a heavy pack?</strong> A hiking shoe or boot may suit you better; see the ${L.hike}.`
    ])}` }
  ],
  shop: { h2: "Check current prices", ids: [["brooksCascadia20", "Most stable: Brooks Cascadia 20"], ["hokaSpeedgoat7", "Most cushioned: Hoka Speedgoat 7"], ["sauconyPeregrine16", "Most nimble: Saucony Peregrine 16"], ["brooksCascadia19", "Value: Brooks Cascadia 19"], ["sauconyPeregrine12", "Budget: Saucony Peregrine 12"], ["superfeetBlue", "Add-on: Superfeet Blue insoles"]], all: ["/best-hiking-shoes-for-flat-feet/", "See hiking shoes for flat feet &rarr;"] },
  faq: [
    { q: "What is the best trail running shoe for flat feet?", a: "For most flat feet, the Brooks Cascadia 20, because its firm, stable platform keeps the foot steady on uneven ground. For long runs, the Hoka Speedgoat 7 adds more cushioning." },
    { q: "Are there stability trail running shoes?", a: "A few exist, but most trail shoes are neutral. Flat-footed trail runners usually rely on a stable platform plus an arch-support insole." },
    { q: "Should I size up for trail running?", a: "Often by half a size, because feet swell on long runs and toes hit the front on descents. Always check toe room on a slope." },
    { q: "Can I use trail running shoes for hiking?", a: "Yes, for day hikes with a light pack. For heavy loads or wet ground, a hiking shoe or boot is usually better." }
  ]
});

module.exports = { PAGES, HERO, ogOf, TRY_RUN, TRY_TRAIL, TRY_DRESS };
