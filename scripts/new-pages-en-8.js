/*
 * Batch 8 (English): six roundups for the 45 products the owner added on 2026-12-12 (batch 3).
 * Research-based, not wear-tested; descriptions stick to what each model line is known for.
 * Items with search:true in new-products.js link to an Amazon search for that model.
 */
"use strict";
const DATE = "2026-12-12";
const P = (s) => `        <p>${s}</p>`;
const UL = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const NOTE = "        <p class=\"muted\">Research-based: this list is built from the makers' descriptions and general fit patterns, and the shoes were not wear-tested by the author. Models and colors change each year, so check the current listing for widths, sizes and materials.</p>";
// For pages that still have a product with search:true.
const NOTE_SEARCH = NOTE.replace("</p>", " Some buttons open an Amazon search for the model, so pick the exact version you want there.</p>");
const mk = (o) => ({ lang: "en", crumbs: [{ name: "Guides", path: "guides/" }], date: DATE, ...o });

const PAGES = [
  mk({
    path: "guides/best-motion-control-and-stability-shoes-for-flat-feet-2026", crumbName: "Motion control and stability shoes 2026",
    title: "Best Motion Control and Stability Shoes for Flat Feet (2026)",
    description: "Ten stability and motion control shoes for flat feet: New Balance 1540v4, Mizuno Wave Horizon 7, Saucony Tempus 2, Altra Paradigm 7, Brooks Launch GTS 10 and more.",
    eyebrow: "Stability shoes", h1: "Best Motion Control and Stability Shoes for Flat Feet (2026)",
    lede: "If your arch collapses and your ankle rolls inward, a stability or motion control shoe is the usual starting point. These ten models cover the range, from very firm control to lighter stability, in men's and women's versions.",
    sections: [
      { id: "picks", h2: "The picks at a glance", html: `${UL([
        "<strong><a href=\"/guides/is-new-balance-1540v4-good-for-flat-feet/\">New Balance 1540v4 (men's and women's)</a>:</strong> New Balance's motion control shoe, for people who want the most control against overpronation. Widths are usually offered, so check them.",
        "<strong><a href=\"/guides/is-mizuno-wave-horizon-7-good-for-flat-feet/\">Mizuno Wave Horizon 7 (men's and women's)</a>:</strong> a cushioned stability shoe built around Mizuno's Wave plate.",
        "<strong><a href=\"/guides/is-saucony-tempus-2-good-for-flat-feet/\">Saucony Tempus 2 (men's and women's)</a>:</strong> a stability shoe with soft cushioning that guides the foot without feeling stiff.",
        "<strong><a href=\"/guides/is-altra-paradigm-7-good-for-flat-feet/\">Altra Paradigm 7 (men's and women's)</a>:</strong> a cushioned stability shoe with a roomy, foot-shaped toe box and a zero-drop platform. Zero-drop feels different if you are used to a raised heel, so ease into it.",
        "<strong><a href=\"/guides/is-saucony-echelon-9-good-for-flat-feet/\">Saucony Echelon 9, wide fit (men's and women's)</a>:</strong> a stable shoe with a wide, secure fit, good for broad flat feet.",
        "<strong><a href=\"/guides/is-brooks-launch-gts-10-good-for-flat-feet/\">Brooks Launch GTS 10 (women's)</a>:</strong> a lighter stability shoe with Brooks' GuideRails support.",
        "<strong><a href=\"/guides/is-nike-structure-25-good-for-flat-feet/\">Nike Structure 25 (men's)</a>:</strong> Nike's stability trainer for everyday runs and walks.",
        "<strong><a href=\"/guides/is-brooks-addiction-gts-15-good-for-flat-feet/\">Brooks Addiction GTS 15 (men's)</a>:</strong> Brooks' max-support shoe with GuideRails, in wide and extra-wide sizes; a classic for heavy overpronation and long days on your feet.",
        "<strong><a href=\"/guides/is-asics-gel-kayano-31-good-for-flat-feet/\">ASICS Gel-Kayano 31 (women's)</a>:</strong> a soft, cushioned stability shoe with ASICS' 4D Guidance System, often discounted now that newer Kayanos are out.",
        "<strong><a href=\"/guides/is-on-cloudrunner-2-good-for-flat-feet/\">On Cloudrunner 2 (men's)</a>:</strong> a supportive cushioned shoe from On, with a firmer, more stable feel than the brand's neutral models."
      ])}` },
      { id: "how", h2: "How to choose between them", html: `${UL([
        "<strong>Heavy overpronation or a very low arch:</strong> start with the New Balance 1540v4, the Brooks Addiction GTS 15 or the Brooks Beast and Ariel on our <a href=\"/guides/best-max-support-shoes-for-flat-feet/\">max-support list</a>.",
        "<strong>Broad foot:</strong> look at the Saucony Echelon 9 wide, the Altra Paradigm 7 and the wide sizes in the New Balance 1540v4.",
        "<strong>Lighter and faster:</strong> the Brooks Launch GTS 10 or the Nike Structure 25.",
        "<strong>Need more arch support?</strong> Add an insole such as the <a href=\"/best-insoles-for-flat-feet/\">Superfeet Blue</a>, and read <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a>."
      ])}${P("See our other lists, the <a href=\"/guides/best-stability-running-shoes-for-flat-feet-2026/\">best stability running shoes for 2026</a> and the <a href=\"/guides/best-stability-shoe-brands-for-flat-feet/\">best stability shoe brands</a>.")}` },
      { id: "fit", h2: "Getting the fit right", html: `${P("Measure both feet, use the bigger one, and leave about a thumb's width in front of the longest toe. If you use an insole, take the shoe's own insole out first. Our <a href=\"/shoe-size-conversion-chart/\">size chart</a> and <a href=\"/shoe-width-chart/\">width chart</a> help you choose.")}
${NOTE}` }
    ],
    shop: { h2: "Check current prices", ids: [["nb1540Men", "New Balance 1540v4 (men's)"], ["nb1540Women", "New Balance 1540v4 (women's)"], ["mizunoHorizon7Men", "Mizuno Wave Horizon 7 (men's)"], ["mizunoHorizon7Women", "Mizuno Wave Horizon 7 (women's)"], ["sauconyTempus2Men", "Saucony Tempus 2 (men's)"], ["sauconyTempus2Women", "Saucony Tempus 2 (women's)"], ["altraParadigm7Men", "Altra Paradigm 7 (men's)"], ["altraParadigm7Women", "Altra Paradigm 7 (women's)"], ["brooksAddictionGts15", "Brooks Addiction GTS 15 (men's)"], ["asicsKayano31Women", "ASICS Gel-Kayano 31 (women's)"]], all: ["/best-running-shoes-flat-feet/", "See more running shoes &rarr;"] },
    faq: [
      { q: "What is the most supportive shoe for flat feet?", a: "Motion control shoes such as the New Balance 1540v4 give the most control. Many people do well in a lighter stability shoe, so start with the support you need and go up only if required." },
      { q: "Are zero-drop shoes like the Altra Paradigm good for flat feet?", a: "They can be, because the Paradigm is a stability model with a roomy toe box. Zero-drop loads the calf and Achilles differently, so switch gradually." },
      { q: "Which of these come in wide sizes?", a: "The Saucony Echelon 9 is sold as a wide fit, and the New Balance 1540v4 usually comes in several widths. Check the width options on each listing." }
    ] }),

  mk({
    path: "guides/best-walking-shoes-with-arch-support-for-flat-feet", crumbName: "Walking shoes with arch support",
    title: "Best Walking Shoes With Arch Support for Flat Feet (2026)",
    description: "Walking shoes for flat feet with built-in arch support: Skechers Arch Fit 2.0, Brooks Dyad 11, Saucony Echelon 9, New Balance 847v4, Omni Walker 3 and more.",
    eyebrow: "Walking", h1: "Best Walking Shoes With Arch Support for Flat Feet (2026)",
    lede: "Walking is gentler than running but a long day on a collapsed arch still tires your feet. These shoes are built for walking and come with arch support, a stable heel or a wide platform.",
    sections: [
      { id: "picks", h2: "Our walking picks", html: `${UL([
        "<strong><a href=\"/guides/is-skechers-go-walk-arch-fit-2-good-for-flat-feet/\">Skechers GO WALK Arch Fit 2.0 (men's and women's)</a>:</strong> light and cushioned, with Skechers' Arch Fit insole shaped for the arch.",
        "<strong><a href=\"/guides/is-brooks-dyad-11-good-for-flat-feet/\">Brooks Dyad 11 (women's)</a>:</strong> a wide-based walking shoe, known for stability and available in wider widths.",
        "<strong><a href=\"/guides/is-saucony-echelon-9-good-for-flat-feet/\">Saucony Echelon 9, wide fit (men's and women's)</a>:</strong> a steady, supportive shoe with a wide fit.",
        "<strong>New Balance 847v4:</strong> a classic walking shoe with a firm heel and cushioned midsole.",
        "<strong>Saucony Omni Walker 3:</strong> a stability walking shoe aimed at overpronation.",
        "<strong>Ryka Devotion X:</strong> a women's walking shoe built for a woman's foot shape.",
        "<strong>Vionic Walker Classic:</strong> a walking shoe with Vionic's orthotic footbed.",
        "<strong>Orthofeet Edgewater Stretch:</strong> a roomy stretch-knit shoe with an orthotic insole, good for bunions and swollen or broad feet."
      ])}` },
      { id: "tips", h2: "What to look for", html: `${UL([
        "A <strong>firm heel counter</strong> that does not twist when you squeeze it.",
        "A <strong>midsole that bends at the ball of the foot</strong>, not in the middle of the shoe.",
        "<strong>Room in the toe box</strong>, as feet swell during the day.",
        "A <strong>removable insole</strong>, so you can add your own orthotic."
      ])}${P("For the full roundup see <a href=\"/best-walking-shoes-flat-feet/\">best walking shoes for flat feet</a> and our <a href=\"/shoe-reviews/new-balance-928-review/\">New Balance 928 review</a>, which is still the walking shoe visitors ask about most.")}
${NOTE}` }
    ],
    shop: { h2: "Check current prices", ids: [["skechersArchFit2Men", "Skechers GO WALK Arch Fit 2.0 (men's)"], ["skechersArchFit2Women", "Skechers GO WALK Arch Fit 2.0 (women's)"], ["brooksDyad11", "Brooks Dyad 11 (women's)"], ["sauconyEchelon9Men", "Saucony Echelon 9 wide (men's)"], ["sauconyEchelon9Women", "Saucony Echelon 9 wide (women's)"], ["nb847v4", "New Balance 847v4"], ["sauconyOmniWalker3", "Saucony Omni Walker 3"], ["orthofeetEdgewater", "Orthofeet Edgewater Stretch"]], all: ["/best-walking-shoes-flat-feet/", "See more walking shoes &rarr;"] },
    faq: [
      { q: "What are the best walking shoes for flat feet?", a: "Look for a stable heel, arch support and a roomy toe box. The Brooks Dyad, Saucony Echelon, New Balance 847v4 and Skechers Arch Fit are all built for walking." },
      { q: "Can I walk in running shoes?", a: "Yes, a stability running shoe works for walking too. Walking shoes are usually firmer and flatter, which some people prefer." },
      { q: "Do I need an insole as well?", a: "Not always. If the built-in support is not enough, add an insole such as the Superfeet Blue or a Powerstep." }
    ] }),

  mk({
    path: "guides/best-slip-resistant-work-shoes-for-flat-feet", crumbName: "Slip-resistant work shoes for flat feet",
    title: "Best Slip-Resistant Work Shoes for Flat Feet and Nurses (2026)",
    description: "Slip-resistant work shoes for flat feet: Skechers Work Arch Fit SR, Hoka Bondi SR, KEEN Utility Flint II, Crocs On-The-Clock, plus Dansko and Timberland PRO options.",
    eyebrow: "Work shoes", h1: "Best Slip-Resistant Work Shoes for Flat Feet and Nurses (2026)",
    lede: "Standing for a full shift is hard on flat feet. These work shoes add slip resistance to arch support or heavy cushioning, for nurses, kitchen staff, retail and trades.",
    sections: [
      { id: "picks", h2: "Our work shoe picks", html: `${UL([
        "<strong>Skechers Work Arch Fit SR:</strong> a slip-resistant work shoe with the Arch Fit insole.",
        "<strong>Hoka Bondi SR:</strong> the max-cushion Bondi in a slip-resistant version for long shifts. See our <a href=\"/shoe-reviews/hoka-bondi-review/\">Hoka Bondi review</a>.",
        "<strong>KEEN Utility Flint II:</strong> a work sneaker for trades and industrial jobs. Check the listing for safety-toe options.",
        "<strong>Crocs On-The-Clock Work Slip-On:</strong> an easy slip-on, light and simple to clean, popular in healthcare and food service."
      ])}` },
      { id: "choose", h2: "How to choose", html: `${UL([
        "<strong>Check the workplace rules first.</strong> Some jobs require a slip-resistant rating, a closed heel or a safety toe.",
        "<strong>Long shifts on hard floors:</strong> pick the most cushioning and stability, such as the Hoka Bondi SR.",
        "<strong>Wet or greasy floors:</strong> choose a shoe sold as slip-resistant and replace it when the tread wears down.",
        "<strong>Easy on and off:</strong> a slip-on such as the Crocs works, but add an insole if the footbed is flat."
      ])}${P("See also <a href=\"/best-work-shoes-flat-feet/\">best work shoes for flat feet</a> and <a href=\"/best-shoes-for-nurses-with-flat-feet/\">best shoes for nurses with flat feet</a>.")}
${NOTE_SEARCH}` }
    ],
    shop: { h2: "Check current prices", ids: [["skechersWorkArchFitSr", "Skechers Work Arch Fit SR"], ["hokaBondiSr", "Hoka Bondi SR"], ["keenFlint2", "KEEN Utility Flint II"], ["crocsOnTheClock", "Crocs On-The-Clock Work Slip-On"], ["superfeetBlue", "Superfeet Blue insoles"]], all: ["/best-work-shoes-flat-feet/", "See more work shoes &rarr;"] },
    faq: [
      { q: "What is the best work shoe for flat feet?", a: "One with a supportive footbed, cushioning and slip resistance, such as the Skechers Work Arch Fit SR or the Hoka Bondi SR." },
      { q: "Are Crocs good for flat feet?", a: "The On-The-Clock slip-on is comfortable and light, but its footbed is simple. Add an arch-support insole if you need more." },
      { q: "How often should I replace work shoes?", a: "Roughly every 6 to 12 months for daily shifts, or sooner when the tread is smooth or the midsole feels flat." }
    ] }),

  mk({
    path: "guides/best-gym-and-hiking-shoes-for-flat-feet-2026", crumbName: "Gym and hiking shoes for flat feet",
    title: "Best Gym and Hiking Shoes for Flat Feet (2026)",
    description: "Gym, trail and hiking shoes for flat feet: Reebok Nano X5 and Nano Gym, Brooks Cascadia 20, Hoka Speedgoat 7, Saucony Peregrine 16, Hoka Anacapa 2 and more.",
    eyebrow: "Gym and hiking", h1: "Best Gym and Hiking Shoes for Flat Feet (2026)",
    lede: "In the gym you need a flat, stable base. On a trail you need grip and a supportive platform. Here are two shoes for each, and what matters for flat feet.",
    sections: [
      { id: "gym", h2: "Gym and lifting", html: `${UL([
        "<strong><a href=\"/guides/is-reebok-nano-x5-good-for-flat-feet/\">Reebok Nano X5</a>:</strong> a cross-training shoe with a firm, flat, wide base and a roomy toe box; handles lifting, short runs and classes.",
        "<strong>Reebok Nano Gym 1.0:</strong> a simpler, usually cheaper Nano for lifting and gym sessions. See <a href=\"/guides/is-reebok-nano-x5-good-for-flat-feet/\">Nano X5 vs. Nano Gym</a>.",
        "<strong>adidas Dropset 3:</strong> a training shoe built for a stable, flat base under heavy lifts."
      ])}${P("A firm, flat sole stops the arch from caving under load. See our <a href=\"/best-gym-shoes-flat-feet/\">best gym shoes for flat feet</a> and the <a href=\"/shoe-reviews/nike-metcon-review/\">Nike Metcon review</a>.")}` },
      { id: "hike", h2: "Hiking", html: `${UL([
        "<strong>Hoka Anacapa 2 Mid GTX:</strong> a cushioned, waterproof mid boot for wet or rough trails.",
        "<strong>Merrell Moab Speed 2:</strong> a lighter, faster hiking shoe for dry trails and day hikes."
      ])}${P("Pair either one with an arch-support insole for longer days. See <a href=\"/best-hiking-shoes-for-flat-feet/\">best hiking shoes for flat feet</a>.")}` },
      { id: "trail", h2: "Trail running", html: `${UL([
        "<strong><a href=\"/guides/is-brooks-cascadia-20-good-for-flat-feet/\">Brooks Cascadia 20</a>:</strong> the most stable, protective trail shoe here; also a great light hiking shoe.",
        "<strong><a href=\"/guides/is-hoka-speedgoat-7-good-for-flat-feet/\">Hoka Speedgoat 7</a>:</strong> the most cushioned, for long runs when impact hurts.",
        "<strong><a href=\"/guides/is-saucony-peregrine-16-good-for-flat-feet/\">Saucony Peregrine 16</a>:</strong> low, nimble and grippy for mud and shorter runs."
      ])}${P("Compare all of them in our <a href=\"/guides/best-trail-running-shoes-for-flat-feet/\">best trail running shoes for flat feet</a>.")}
${NOTE}` }
    ],
    shop: { h2: "Check current prices", ids: [["reebokNanoX5", "Reebok Nano X5"], ["reebokNanoGym", "Reebok Nano Gym 1.0"], ["adidasDropset3", "adidas Dropset 3"], ["brooksCascadia20", "Brooks Cascadia 20 (trail)"], ["hokaSpeedgoat7", "Hoka Speedgoat 7 (trail)"], ["sauconyPeregrine16", "Saucony Peregrine 16 (trail)"], ["hokaAnacapa2", "Hoka Anacapa 2 Mid GTX"], ["merrellMoabSpeed2", "Merrell Moab Speed 2"], ["superfeetBlue", "Superfeet Blue insoles"]], all: ["/best-hiking-shoes-for-flat-feet/", "See more hiking shoes &rarr;"] },
    faq: [
      { q: "What shoes are best for lifting with flat feet?", a: "A flat, firm shoe such as the Reebok Nano X5 or adidas Dropset 3. Avoid soft, bouncy running shoes under heavy loads." },
      { q: "Do I need waterproof hiking shoes?", a: "Only if you hike wet trails. Waterproof shoes like the Hoka Anacapa Mid GTX are warmer and less breathable." },
      { q: "Should I size up for hiking?", a: "Often a half size, because feet swell on long descents, and you may add an insole." }
    ] }),

  mk({
    path: "guides/best-sandals-clogs-and-dress-shoes-for-flat-feet-2026", crumbName: "Sandals, clogs and dress shoes",
    title: "Best Sandals, Clogs and Dress Shoes for Flat Feet (2026)",
    description: "Supportive sandals, clogs and dress shoes for flat feet: Chaco Z/1, Teva Hurricane XLT2, Archies, Birkenstock Boston, ECCO Helsinki 2.0 and Rockport Total Motion.",
    eyebrow: "Sandals and dress", h1: "Best Sandals, Clogs and Dress Shoes for Flat Feet (2026)",
    lede: "Flat sandals and thin dress shoes are the worst offenders for tired arches. These six give your foot more shape and support while still looking right for the occasion.",
    sections: [
      { id: "sandals", h2: "Sandals and clogs", html: `${UL([
        "<strong>Chaco Z/1 Classic:</strong> an adjustable strappy sandal with a contoured footbed, popular for walking and water.",
        "<strong>Teva Hurricane XLT2:</strong> a sport sandal with straps that hold the foot in place.",
        "<strong>Archies Arch Support Flip Flops:</strong> flip flops with a built-in arch, a gentler option than a flat pair.",
        "<strong>Birkenstock Boston Clog:</strong> a closed clog with Birkenstock's contoured cork footbed. See our <a href=\"/shoe-reviews/birkenstock-arizona-review/\">Birkenstock Arizona review</a> for how the footbed feels."
      ])}${P("More in <a href=\"/best-sandals-for-flat-feet/\">best sandals for flat feet</a>.")}` },
      { id: "dress", h2: "Dress shoes", html: `${UL([
        "<strong><a href=\"/guides/is-ecco-helsinki-2-good-for-flat-feet/\">ECCO Helsinki 2.0</a>:</strong> a men's leather dress shoe on a cushioned, flexible sole, in three styles: Plain Toe (most formal), Bike Toe (business casual) and Easy Slip Apron Toe.",
        "<strong>Rockport Total Motion:</strong> dress shoes built with a cushioned, flexible sole."
      ])}${P("For a women's option with a built-in orthotic footbed, see our <a href=\"/guides/vionic-uptown-loafer-for-flat-feet/\">Vionic Uptown Loafer</a> page, or the full <a href=\"/best-dress-shoes-for-flat-feet/\">dress shoes list</a>.")}
${NOTE}` }
    ],
    shop: { h2: "Check current prices", ids: [["chacoZ1", "Chaco Z/1 Classic"], ["tevaHurricaneXlt2", "Teva Hurricane XLT2"], ["archiesFlipFlops", "Archies Arch Support Flip Flops"], ["birkenstockBoston", "Birkenstock Boston Clog"], ["eccoHelsinki2PlainToe", "ECCO Helsinki 2.0 Plain Toe"], ["eccoHelsinki2BikeToe", "ECCO Helsinki 2.0 Bike Toe"], ["eccoHelsinki2ApronToe", "ECCO Helsinki 2.0 Apron Toe"], ["rockportTotalMotion", "Rockport Total Motion"]], all: ["/best-sandals-for-flat-feet/", "See more sandals &rarr;"] },
    faq: [
      { q: "Are flip flops bad for flat feet?", a: "Flat, thin flip flops are. Pairs with a built-in arch, such as Archies, are better, but for long walks choose a strapped sandal." },
      { q: "Are Birkenstocks good for flat feet?", a: "Many people with flat feet like the contoured cork footbed, but the arch can feel high at first. Wear them for short periods first." },
      { q: "How do I make dress shoes more comfortable?", a: "Choose a cushioned sole, a firm heel counter and a removable insole so you can add an orthotic." }
    ] }),

  mk({
    path: "guides/best-insoles-foot-care-and-socks-for-flat-feet-2026", crumbName: "Insoles, foot care and socks",
    title: "Best Insoles, Foot Care Tools and Socks for Flat Feet (2026)",
    description: "Insoles (Spenco, Dr. Scholl's, Currex RunPro, Protalus M100, Tread Labs Pace, WalkHero) plus calf stretcher, massage ball, resistance bands and socks for flat feet.",
    eyebrow: "Insoles and care", h1: "Best Insoles, Foot Care Tools and Socks for Flat Feet (2026)",
    lede: "The shoe is only part of the answer. An insole, a few minutes of stretching and a decent pair of socks make a real difference. Here is a short list in each group.",
    sections: [
      { id: "insoles", h2: "Insoles", html: `${UL([
        "<strong>Spenco Total Support Max:</strong> a firm, full-length insole for people who want strong arch support.",
        "<strong>Dr. Scholl's Plantar Fasciitis Pain Relief Orthotics:</strong> an easy-to-find, budget insole for heel and arch pain.",
        "<strong>Currex RunPro:</strong> a running insole sold in low, medium and high arch profiles.",
        "<strong>Protalus M100:</strong> a supportive insole designed to lift the arch and improve alignment.",
        "<strong>Tread Labs Pace:</strong> an insole with replaceable parts and different arch heights.",
        "<strong>WalkHero Plantar Fasciitis Insoles:</strong> an affordable option for everyday shoes."
      ])}${P("Our main picks are the <a href=\"/shoe-reviews/superfeet-green-review/\">Superfeet Green</a> and <a href=\"/shoe-reviews/powerstep-pinnacle-review/\">Powerstep Pinnacle</a>. See <a href=\"/best-insoles-for-flat-feet/\">best insoles for flat feet</a>. Start in short wears, because a firm arch needs a few days to get used to.")}` },
      { id: "care", h2: "Foot care tools", html: `${UL([
        "<strong>ProStretch Plus:</strong> a calf stretcher, since tight calves add strain under flat arches.",
        "<strong>TriggerPoint MB1 massage ball:</strong> roll it under the arch to ease a tight sole.",
        "<strong>TheraBand resistance bands:</strong> for foot and ankle strengthening exercises."
      ])}${P("For exercises, see <a href=\"/foot-pain/\">foot pain guide</a> and the <a href=\"/best-foot-care-tools-for-flat-feet/\">foot care tools list</a>.")}` },
      { id: "socks", h2: "Socks", html: `${UL([
        "<strong>Balega Hidden Comfort:</strong> low-cut socks with cushioning and a snug heel.",
        "<strong>Thorlo Experia:</strong> cushioned socks with padding in high-pressure spots."
      ])}${P("More in <a href=\"/best-compression-socks-for-flat-feet/\">best socks for flat feet</a>.")}
${NOTE_SEARCH}` }
    ],
    shop: { h2: "Check current prices", ids: [["spencoTotalSupportMax", "Spenco Total Support Max"], ["drScholls", "Dr. Scholl's PF Orthotics"], ["currexRunPro", "Currex RunPro"], ["protalusM100", "Protalus M100"], ["treadLabsPace", "Tread Labs Pace"], ["proStretchPlus", "ProStretch Plus"], ["triggerPointMb1", "TriggerPoint MB1"], ["balegaHiddenComfort", "Balega Hidden Comfort"]], all: ["/best-insoles-for-flat-feet/", "See more insoles &rarr;"] },
    faq: [
      { q: "Which insole is best for flat feet?", a: "A firm, contoured insole with a deep heel cup. Superfeet, Powerstep, Spenco and Tread Labs are all common choices." },
      { q: "How long does an insole take to feel normal?", a: "Usually one to two weeks. Wear it a couple of hours the first day and increase daily." },
      { q: "Do stretching tools really help?", a: "A calf stretcher and a massage ball can ease tight calves and a sore sole. They do not change the arch, so use them with proper shoes." }
    ] })
];
module.exports = { PAGES };
