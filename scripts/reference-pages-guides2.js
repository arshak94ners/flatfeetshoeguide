/*
 * More English guides built by scripts/gen-reference-pages.js (translations in
 * scripts/reference-pages-i18n/<lang>-guides-3.js). Same shape as the pages in
 * reference-pages-data.js; medical and product facts follow the sources listed
 * on each page and the products' reviews on this site.
 */
"use strict";

const { DATE, SRC } = require("./reference-shared");

const PAGES = [
  {
    lang: "en",
    path: "guides/how-to-choose-shoes-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "How to Choose Shoes for Flat Feet",
    date: "2026-12-22",
    title: "How to Choose Shoes for Flat Feet: A 10-Point Checklist",
    description: "What to look for in shoes for flat feet: heel counter, midsole, width, drop, insole and fit, with in-store tests and the mistakes that waste money.",
    eyebrow: "Flat Feet Academy",
    h1: "How to Choose Shoes for Flat Feet: A 10-Point Checklist",
    lede: "Good shoes for flat feet don't have to look orthopedic. They share a handful of features you can check in two minutes in any store. Use this checklist before you buy, and you'll avoid most of the pairs that end up at the back of the closet.",
    sections: [
      {
        id: "checklist", h2: "The 10-point checklist",
        html: `        <ol>
          <li><strong>Firm heel counter.</strong> Squeeze the back of the heel. It should hold its shape. A soft heel lets a flat foot roll inward.</li>
          <li><strong>Torsional stability.</strong> Hold the heel and toe and wring the shoe like a towel. It should resist twisting.</li>
          <li><strong>Bends at the toes, not the middle.</strong> Push the toe up. The shoe should flex where your toes bend, and stay stiff under the arch.</li>
          <li><strong>Wide, stable base.</strong> Look from behind: the sole should be at least as wide as the heel of the upper, not narrower.</li>
          <li><strong>Support on the inner side</strong> if you overpronate: a firmer section of midsole, guide rails, or a stabilizer. See <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a>.</li>
          <li><strong>The right width.</strong> Flat feet are often wider. Measure, and buy the width, not a longer size. Use the <a href="/shoe-width-chart/">shoe width chart</a>.</li>
          <li><strong>Roomy toe box.</strong> Your toes should spread without touching the sides.</li>
          <li><strong>Removable insole.</strong> So you can add arch support later if you need it.</li>
          <li><strong>Enough cushioning for your surface,</strong> on top of the support, not instead of it. See <a href="/guides/arch-support-vs-cushioning/">arch support vs. cushioning</a>.</li>
          <li><strong>Comfortable from the first try.</strong> A supportive shoe shouldn't hurt in the store. "It'll break in" is rarely true for flat feet.</li>
        </ol>`
      },
      {
        id: "fit", h2: "Getting the fit right",
        html: `        <ul>
          <li><strong>Shop late in the day</strong> and wear the socks you'll use. Feet swell, and flat feet lengthen under load.</li>
          <li><strong>Measure both feet</strong> standing, and fit the larger one. See <a href="/guides/how-to-measure-your-feet/">how to measure your feet</a>.</li>
          <li><strong>Leave about a thumb's width</strong> (1 to 1.5 cm) in front of your longest toe.</li>
          <li><strong>Bring your orthotic</strong> and try the shoe with it in.</li>
          <li><strong>Walk, and jog if it's a running shoe,</strong> for a few minutes. Notice if your heel slips or the arch feels unsupported.</li>
        </ul>`
      },
      {
        id: "by-activity", h2: "Match the shoe to what you do",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead><tr><th scope="col">Activity</th><th scope="col">What to prioritize</th><th scope="col">Start here</th></tr></thead>
            <tbody>
              <tr><td><strong>Running</strong></td><td>Stability, cushioning, secure heel</td><td><a href="/best-running-shoes-flat-feet/">Running shoes</a></td></tr>
              <tr><td><strong>Walking</strong></td><td>Stable base, rocker or flexible forefoot</td><td><a href="/best-walking-shoes-flat-feet/">Walking shoes</a></td></tr>
              <tr><td><strong>Standing at work</strong></td><td>Wide base, cushioning, slip resistance</td><td><a href="/best-work-shoes-flat-feet/">Work shoes</a></td></tr>
              <tr><td><strong>Gym</strong></td><td>Flat, stable sole, lateral support</td><td><a href="/best-gym-shoes-flat-feet/">Gym shoes</a></td></tr>
              <tr><td><strong>Everyday</strong></td><td>Width options, firm midsole</td><td><a href="/best-shoes-for-flat-feet/">All top picks</a></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "mistakes", h2: "Common mistakes",
        html: `        <ul>
          <li><strong>Buying the softest shoe in the store.</strong> Soft feels good for ten minutes and lets a flat foot collapse for ten hours.</li>
          <li><strong>Going up a size for width.</strong> It makes the shoe longer, not much wider.</li>
          <li><strong>Choosing the firmest motion-control shoe "to be safe".</strong> Most flat feet do better in mild stability.</li>
          <li><strong>Keeping shoes too long.</strong> Midsoles lose support before they look worn. See <a href="/guides/how-to-read-shoe-wear-patterns/">how to read shoe wear</a>.</li>
        </ul>
        <p>Not sure where to start? Take the <a href="/shoe-finder/">shoe finder quiz</a>.</p>`
      }
    ],
    shop: {
      h2: "Shoes that tick most of the boxes",
      ids: [["brooksAdrenaline", "Running &amp; everyday"], ["newBalance928", "Walking, widest fit"], ["newBalance990", "Stable everyday sneaker"], ["nb990Marblehead", "New Balance 990, Reflection/Marblehead"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What should I look for in shoes for flat feet?", a: [
        "Five features matter more than the brand or the price tag. You can check all of them in the store in about two minutes:",
        `<ul>
              <li><strong>Heel counter:</strong> squeeze the back of the heel. It should hold its shape, because a soft heel lets a flat foot roll inward.</li>
              <li><strong>Torsional stiffness:</strong> wring the shoe like a towel. It should resist twisting through the middle.</li>
              <li><strong>Flex point:</strong> push the toe up. It should bend where your toes bend and stay firm under the arch.</li>
              <li><strong>Base width:</strong> from behind, the sole should be at least as wide as the heel of the upper.</li>
              <li><strong>Fit and insole:</strong> the right width (not just length), a roomy toe box, and a removable insole so you can add arch support later.</li>
            </ul>`,
        "Inner-side support (a firmer medial post, guide rails or a wider platform) is the sixth feature, and it's the one you need only if you actually overpronate or have symptoms. The full list is in the <a href=\"#checklist\">10-point checklist</a> above."
      ] },
      { q: "How common are flat feet, and does everyone with them need special shoes?", a: [
        "Flat feet are common. A 2023 systematic review in the <em>Journal of Foot &amp; Ankle Surgery</em> pooled 12 population studies covering about 16,000 people and found an overall prevalence of <strong>15.6%</strong>. The StatPearls medical reference puts the share with <em>some</em> degree of flattening at 20% to 37%. The numbers vary because studies measure the arch in different ways.",
        "Most of these are <strong>flexible</strong> flat feet: the arch reappears when you sit or stand on tiptoe. Cleveland Clinic notes that many adults with flexible flat feet have no symptoms at all. If that's you, you don't need corrective or \"orthopedic\" shoes. A well-built, comfortable shoe from the checklist is enough. Specialized stability shoes and insoles become worth it when you have pain, overpronate noticeably, or stand or run for long periods."
      ] },
      { q: "Are stability shoes always best for flat feet?", a: [
        "No. The research points both ways, and that is useful in itself:",
        `<ul>
              <li><strong>Mild pronation isn't automatically a problem.</strong> Nielsen et al. (2014, <em>British Journal of Sports Medicine</em>) gave 927 novice runners the same neutral shoe and followed them for a year. 252 got injured, but runners with moderately pronated feet were <em>not</em> at higher risk than those with neutral feet after 250 km. The pronated group actually had 0.37 fewer injuries per 1,000 km than the neutral group.</li>
              <li><strong>Clear pronators do benefit from more support.</strong> In a blinded randomized trial of 372 recreational runners (Malisoux et al., 2016, <em>BJSM</em>), motion-control shoes cut overall injury risk by about 45% (hazard ratio 0.55). In the 94 runners with pronated feet, the risk was about a third of that in standard shoes (HR 0.34). In neutral feet the difference wasn't significant.</li>
            </ul>`,
        "The practical takeaway: if your feet visibly roll in, your shoes wear on the inner edge, or you get arch, shin or knee pain, a stability shoe is a sensible starting point. If you're pain-free with mildly flat feet, pick the most comfortable supportive shoe and don't pay extra for maximum correction. See <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a>."
      ] },
      { q: "How do I choose between two shoes that both pass the checklist?", a: [
        "Pick the one that feels better. This isn't just a shortcut: Nigg and colleagues proposed the \"comfort filter\" in a 2015 <em>British Journal of Sports Medicine</em> review of running-shoe research. Their argument is that runners, using their own sense of comfort, tend to pick the shoe that lets the body move along its preferred path, and that this works better than prescribing shoes by foot type alone.",
        "To make the comparison fair, try one shoe on each foot, walk (or jog) for a few minutes, then swap sides. Notice heel slip, pressure under the arch, and whether the inner side of the foot feels like it's sinking. Comfort is a filter <em>after</em> the structural checks, not instead of them."
      ] },
      { q: "Should shoes for flat feet be wide?", a: [
        "Often, yes, especially in the forefoot. A flat arch spreads the foot longer and wider when it takes your weight, so a shoe that fits when you're sitting can feel tight once you stand.",
        "Poor fit is very common in general. A 2018 review in the <em>Journal of Foot and Ankle Research</em> (Buldt &amp; Menz) found that <strong>63% to 72%</strong> of people in the studies it covered wore shoes that didn't match the length or width of their feet, and incorrect fit was linked to foot pain, corns, calluses and lesser-toe deformities.",
        "Measure your width rather than guessing, and buy a wide fitting (2E in men's, D in women's) or extra-wide (4E men's, 2E women's) instead of going up a size. A longer shoe moves the flex point away from your toes and barely adds width. Use the <a href=\"/shoe-width-chart/\">shoe width chart</a> and the guide to <a href=\"/guides/how-to-measure-your-feet/\">measuring your feet</a>."
      ] },
      { q: "How much room should I leave at the toe?", a: [
        "About a thumb's width, roughly 1 to 1.5 cm (0.4 to 0.6 in), between your longest toe and the end of the shoe while you're standing. Your longest toe may be the second toe, not the big one.",
        "Measure both feet in the afternoon with the socks you'll wear, and fit the larger foot. If you use an orthotic, put it in before you judge the length: a full-length insole takes up space and can make a shoe that felt right suddenly short."
      ] },
      { q: "Does heel drop matter for flat feet?", a: [
        "Less than marketing suggests, but changing it suddenly can matter. In a randomized trial of 553 recreational runners (Malisoux et al., 2016, <em>American Journal of Sports Medicine</em>), shoes with a 10 mm, 6 mm or 0 mm drop gave no significant overall difference in injury risk over six months.",
        "The breakdown by experience was different: low-drop shoes were linked to <em>lower</em> risk in occasional runners (HR 0.48) but <em>higher</em> risk in regular runners (HR 1.67). If you already run regularly, stay close to the drop you're used to, and switch gradually if you change. Most stability shoes for flat feet sit around 8 to 12 mm."
      ] },
      { q: "Do I need custom orthotics, or are store-bought insoles enough?", a: [
        "Start with a good shoe, then a firm off-the-shelf insole. The evidence for orthotics in flexible flat feet is thinner than most people expect: a 2014 systematic review in the <em>Journal of Foot and Ankle Research</em> (Banwell et al.) screened 2,211 articles, found 13 usable studies, and concluded there was <strong>no high-level evidence</strong> for foot orthoses in adults with flexible flat feet. There was only low-level evidence that they reduce pain and rearfoot roll.",
        "That doesn't mean they don't help: many people feel a clear difference. It means you should try a $40 to $60 semi-rigid insole before paying several hundred for a custom pair, and see a podiatrist if pain continues after a few weeks. Compare options in <a href=\"/best-insoles-for-flat-feet/\">best insoles for flat feet</a>."
      ] },
      { q: "How often should I replace shoes for flat feet?", a: [
        "Sooner than most people do, because the support goes before the upper looks worn. The American Academy of Orthopaedic Surgeons says the EVA foam in running shoes shows structural damage after about 120 miles (190 km) and has lost around <strong>45% of its shock absorption by 500 miles</strong> (800 km).",
        "AAOS gives a rule of thumb: divide 75,000 by your body weight in pounds to get the miles a pair should last. A 150 lb (68 kg) runner gets about 500 miles; a 200 lb (91 kg) runner gets about 375 miles (600 km). For walking or work shoes, replace them when the heel counter goes soft, the midsole creases deeply on the inner side, or the shoe leans inward when you put it on a table. See <a href=\"/guides/how-to-read-shoe-wear-patterns/\">how to read shoe wear</a>."
      ] },
      { q: "Do I need to break in shoes for flat feet?", a: [
        "No. A supportive shoe should feel comfortable from the first try. Leather uppers soften a little with wear, but the midsole, heel counter and arch support won't change in a way that fixes a bad fit. If a shoe pinches, rubs or presses hard under the arch in the store, it's the wrong shoe or the wrong width.",
        "What does take time is getting used to <em>more</em> support than you're used to. If you move from a flat, flexible shoe to a stability shoe or add an arch insole, wear it for a couple of hours a day at first and build up over one to two weeks."
      ] },
      { q: "When should I see a doctor instead of just buying new shoes?", a: [
        "Shoes can't fix everything. Book an appointment if you notice any of these:",
        `<ul>
              <li>Pain or swelling on the inside of the ankle that lasts more than a couple of weeks.</li>
              <li>One foot getting flatter than the other, or an arch that's flattening over months.</li>
              <li>You can't do a single-leg heel raise on the painful side.</li>
              <li>A stiff foot whose arch doesn't reappear when you sit or stand on tiptoe.</li>
              <li>Numbness, tingling, or pain after a fall or twist.</li>
            </ul>`,
        "The American Academy of Orthopaedic Surgeons lists these as signs of progressive collapsing foot deformity, often from <a href=\"/guides/posterior-tibial-tendon-dysfunction/\">posterior tibial tendon dysfunction</a>. It responds well to treatment when caught early."
      ] }
    ],
    sources: [
      ["https://pubmed.ncbi.nlm.nih.gov/37286098/", "Journal of Foot &amp; Ankle Surgery (2023): Prevalence and clinical factors associated with pes planus, a population-based systematic review"],
      ["https://www.ncbi.nlm.nih.gov/books/NBK430802/", "StatPearls (NCBI): Pes Planus"],
      SRC.ccFlat,
      SRC.nielsenRun,
      ["https://pmc.ncbi.nlm.nih.gov/articles/PMC4853529/", "Malisoux et al. (2016), British Journal of Sports Medicine: injury risk in runners using standard or motion control shoes"],
      ["https://pubmed.ncbi.nlm.nih.gov/26221015/", "Nigg et al. (2015), British Journal of Sports Medicine: running shoes and running injuries, the comfort filter"],
      ["https://pmc.ncbi.nlm.nih.gov/articles/PMC6064070/", "Buldt &amp; Menz (2018), Journal of Foot and Ankle Research: incorrectly fitted footwear, foot pain and foot disorders"],
      ["https://pubmed.ncbi.nlm.nih.gov/27501833/", "Malisoux et al. (2016), American Journal of Sports Medicine: heel-to-toe drop and injury risk"],
      ["https://pmc.ncbi.nlm.nih.gov/articles/PMC4108129/", "Banwell et al. (2014), Journal of Foot and Ankle Research: foot orthoses for adults with flexible pes planus"],
      ["https://www.orthoinfo.org/staying-healthy/athletic-shoes/", "AAOS OrthoInfo: Athletic Shoes"],
      SRC.aaosPcfd
    ]
  },

  {
    lang: "en",
    path: "guides/flat-feet-and-ankle-pain",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Flat Feet and Ankle Pain",
    date: DATE,
    title: "Flat Feet and Ankle Pain: Causes, Signs and What Helps",
    description: "Why flat feet can cause pain on the inside or outside of the ankle, which signs need a doctor, and how shoes, insoles and exercises can help.",
    eyebrow: "Flat Feet Academy",
    h1: "Flat Feet and Ankle Pain: Causes, Warning Signs and What Helps",
    lede: "When a flat arch lets the foot roll inward, the ankle takes extra strain. Where it hurts, inside or outside, tells you a lot about the cause and how urgent it is.",
    sections: [
      {
        id: "inside", h2: "Pain on the inside of the ankle",
        html: `        <p>This is the most common pattern with flat feet. The posterior tibial tendon runs behind the bony bump on the inside of the ankle and holds up the arch. When the foot rolls inward, that tendon works harder on every step and can become irritated.</p>
        <p>Pain and swelling along the inside of the ankle, especially if your arch is getting flatter or one foot is flatter than the other, can be <a href="/guides/posterior-tibial-tendon-dysfunction/">posterior tibial tendon dysfunction</a>. It's very treatable when caught early, so see a doctor rather than waiting.</p>`
      },
      {
        id: "outside", h2: "Pain on the outside of the ankle",
        html: `        <p>Outer ankle pain with flat feet is less common. According to the American Academy of Orthopaedic Surgeons, in later stages of a collapsing flat foot the heel shifts outward and can pinch against the outer ankle bone. Outer ankle pain can also come from old sprains and unstable ankles, which have nothing to do with the arch.</p>`
      },
      {
        id: "doctor", h2: "When to see a doctor",
        html: `        <ul>
          <li>Pain or swelling on the inside of the ankle that lasts more than a couple of weeks.</li>
          <li>An arch that is getting flatter, or only one flat foot.</li>
          <li>You can't stand on tiptoe on one leg on the painful side.</li>
          <li>Pain after a twist or fall, or you can't put weight on the foot.</li>
          <li>Numbness, tingling or a stiff foot that won't form an arch.</li>
        </ul>`
      },
      {
        id: "what-helps", h2: "What helps",
        html: `        <ul>
          <li><strong>Supportive shoes</strong> with a firm heel counter and support on the inner side, such as the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> or the firmer <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>.</li>
          <li><strong>Arch-support insoles</strong> to hold the arch and take load off the tendon. Cleveland Clinic lists orthotics among the main non-surgical treatments for painful flat feet. See <a href="/best-insoles-for-flat-feet/">best insoles</a>.</li>
          <li><strong>Rest from high-impact activity</strong> while it's sore, and switch to cycling or swimming.</li>
          <li><strong>Strengthening and stretching</strong>: heel raises, calf stretches and short-foot holds. See our <a href="/guides/flat-feet-exercises-and-stretches/">exercise routine</a>.</li>
          <li><strong>Avoid flat, unstructured shoes and flip-flops</strong> while it heals. See <a href="/guides/are-flip-flops-bad-for-flat-feet/">flip-flops and flat feet</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Support that takes load off the ankle",
      ids: [["brooksAdrenaline", "Guided stability"], ["asicsGelKayano", "Firmer support"], ["superfeetGreen", "Rigid arch support"]],
      all: ["/best-shoes-for-overpronation/", "See every pick in Best Shoes for Overpronation &rarr;"]
    },
    faq: [
      { q: "Can flat feet cause ankle pain?", a: "Yes. A flat, inward-rolling foot strains the tendons on the inside of the ankle, especially the posterior tibial tendon. In later stages of a collapsing flat foot, the outside of the ankle can hurt too." },
      { q: "Why does the inside of my ankle hurt with flat feet?", a: "Most often because the posterior tibial tendon, which runs behind the inner ankle bone and supports the arch, is overworked or irritated. See a doctor if it lasts or your arch is getting flatter." },
      { q: "Do insoles help ankle pain from flat feet?", a: "They often do: arch supports hold the foot in a better position and reduce strain on the tendons around the ankle." },
      { q: "When should I worry about ankle pain with flat feet?", a: "If it lasts more than a couple of weeks, the arch is getting flatter, you can't rise onto your toes on one leg, or the pain followed an injury." }
    ],
    sources: [SRC.aaosPcfd, SRC.ccFlat]
  },

  {
    lang: "en",
    path: "guides/how-long-do-insoles-last",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "How Long Do Insoles Last?",
    date: DATE,
    title: "How Long Do Insoles Last? 6 Signs It's Time to Replace",
    description: "How long arch-support insoles and orthotics last, what wears them out, six signs they need replacing, and how to make them last longer.",
    eyebrow: "Flat Feet Academy",
    h1: "How Long Do Insoles Last? 6 Signs It's Time to Replace Them",
    lede: "Insoles wear out quietly. They still look fine long after the support has gone. Here's how long different types typically last, and how to tell when yours are done.",
    sections: [
      {
        id: "how-long", h2: "How long different insoles last",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead><tr><th scope="col">Type</th><th scope="col">Example</th><th scope="col">Typical life with daily use</th></tr></thead>
            <tbody>
              <tr><td><strong>Foam and gel cushioning</strong></td><td><a href="/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/">Sof Sole</a></td><td>Shortest: foam and gel compress fastest</td></tr>
              <tr><td><strong>Semi-rigid with cushioned top</strong></td><td><a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a></td><td>About 6 months or more (manufacturer guidance)</td></tr>
              <tr><td><strong>Rigid shell</strong></td><td><a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a></td><td>Longest: the shell keeps its shape; the top cover wears first</td></tr>
              <tr><td><strong>Custom orthotics</strong></td><td>Made by a podiatrist</td><td>The shell often lasts several years; top covers need replacing sooner</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Powerstep says its insoles should last at least 6 months with normal wear, and sooner if you wear the same pair every day. Running, heavy body weight, long shifts and heat all shorten that.</p>`
      },
      {
        id: "signs", h2: "6 signs your insoles need replacing",
        html: `        <ol>
          <li><strong>The arch is flatter.</strong> Press it: if it gives easily or no longer springs back, the support is gone.</li>
          <li><strong>Old aches come back</strong>: arch, heel, shin or knee pain you'd got rid of.</li>
          <li><strong>Deep imprints</strong> of your heel and toes in the top layer.</li>
          <li><strong>Cracks, splits or a peeling top cover.</strong></li>
          <li><strong>The insole slides</strong> or bunches up in the shoe.</li>
          <li><strong>A smell that washing doesn't remove.</strong></li>
        </ol>`
      },
      {
        id: "last-longer", h2: "How to make insoles last longer",
        html: `        <ul>
          <li><strong>Rotate two pairs</strong> if you wear them every day, so the foam can recover.</li>
          <li><strong>Air them out</strong> after each wear. Take them out of the shoe if it's damp.</li>
          <li><strong>Hand-wash gently</strong> with mild soap and let them air-dry. No dryer or radiator.</li>
          <li><strong>Use them in shoes that fit.</strong> A cramped shoe bends and wears the insole faster.</li>
          <li><strong>Replace shoes on time too.</strong> A worn-out midsole puts more load on the insole. See our <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan calculator</a>.</li>
        </ul>
        <p>New pair? Ease into firm ones: see <a href="/guides/how-to-break-in-orthotics/">how to break in orthotics</a>.</p>`
      }
    ],
    shop: {
      h2: "Replacement insoles we've reviewed",
      ids: [["superfeetGreen", "Longest-lasting shell"], ["powerstepPinnacle", "Balanced everyday support"], ["sofSole", "Budget cushioning"]],
      all: ["/best-insoles-for-flat-feet/", "See every pick in Best Insoles for Flat Feet &rarr;"]
    },
    faq: [
      { q: "How long do arch support insoles last?", a: "It depends on the type and how much you wear them. Cushioned foam and gel insoles wear fastest; semi-rigid ones like Powerstep are made to last at least 6 months of normal wear; rigid shells last longest." },
      { q: "How do I know when my insoles are worn out?", a: "The arch feels flatter or softer, old aches return, the top layer has deep imprints or cracks, or the insole slides around in the shoe." },
      { q: "Should I replace insoles when I replace my shoes?", a: "Not necessarily. Check the insole for the signs of wear. A rigid insole often outlasts a pair of shoes; a soft one may wear out first." },
      { q: "Can I wash insoles?", a: "Most can be hand-washed with mild soap and cold water and left to air-dry. Avoid machine washing, dryers and direct heat, which can warp them." }
    ],
    sources: [SRC.powerstepLife, SRC.powerstepSigns]
  }
];

module.exports = { PAGES };
