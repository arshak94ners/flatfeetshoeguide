/*
 * Batch 5 (English): five pages built from the owner's search queries
 * (EU 45 size in cm, shoe finder quiz, best shoes for flat feet, "guide" shoes).
 * Research-based: no shoe here was wear-tested by the author. Sizes come from the
 * site's own size chart (/shoe-size-conversion-chart/).
 */
"use strict";

const { table } = require("./reference-tables");
const DATE = "2026-12-12";
const P = (s) => `        <p>${s}</p>`;
const UL = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const NOTE = (what) => `        <p class="muted">Research-based: ${what} Everything here comes from the manufacturers' descriptions and the general behavior of each model line. Models change yearly, so check current widths and sizes on the listing. This is general information, not medical advice.</p>`;

const PAGES = [
  /* ------------------------------------------------------------------ 1 */
  {
    lang: "en",
    path: "guides/eu-45-shoe-size-in-cm",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "EU 45 shoe size in cm",
    date: DATE,
    title: "EU 45 in US & UK Size: Men's 11–11.5, Women's 12.5–13, UK 10–10.5",
    description: "What is EU 45 in cm, US and UK? Foot length 29 cm, US men's 11–11.5, women's 12.5–13, UK 10–10.5. Plus how to check the fit, and what to do for flat or wide feet.",
    eyebrow: "Size guide",
    h1: "EU 45 Shoe Size in CM, US and UK: What It Means and How to Check Your Fit",
    lede: "EU size 45 fits a foot that is about 29 cm (11.4 in) long. In US sizing that is a men's 11 to 11.5, or a women's 12.5 to 13, and in UK sizing it is a 10 to 10.5. The shoe itself is longer than the foot, around 30 cm inside, so there is room for your toes. If you have flat feet or a wide foot, the length is only half the answer; the width and the insole matter just as much.",
    sections: [
      {
        id: "answer", h2: "EU 45 in cm, US and UK at a glance",
        html: `${table(["EU", "US men's", "US women's", "UK", "Foot length"], [
          ["<strong>45</strong>", "<strong>11 &ndash; 11.5</strong>", "<strong>12.5 &ndash; 13</strong>", "<strong>10 &ndash; 10.5</strong>", "<strong>29 cm (11.4 in)</strong>"]
        ])}
${P("These are the same numbers as our main <a href=\"/shoe-size-conversion-chart/\">shoe size conversion chart</a>. Brands do not agree on a single conversion, so EU 45 often sits half a size either way. That is why the US and UK columns show a range.")}
${UL([
          "<strong>Foot length:</strong> a foot that measures about 29 cm from heel to longest toe.",
          "<strong>Inside length of the shoe:</strong> roughly 30 cm. A European size is based on the length of the shoe last in 'Paris points', where one size step equals 2/3 of a centimeter, so 45 &times; 2/3 = 30 cm.",
          "<strong>Brand variation:</strong> expect to move up or down half a size between brands, and often between models of the same brand."
        ])}`
      },
      {
        id: "neighbors", h2: "EU 43 to 47 side by side",
        html: `${P("If you are between sizes, or buying for someone else, here are the sizes around EU 45. Numbers come from the same chart.")}
${table(["EU", "US men's", "US women's", "UK", "Foot length"], [
          ["43", "9.5 &ndash; 10", "11 &ndash; 11.5", "8.5 &ndash; 9", "27.5 cm"],
          ["44", "10.5", "12", "9.5", "28.5 cm"],
          ["<strong>45</strong>", "<strong>11 &ndash; 11.5</strong>", "<strong>12.5 &ndash; 13</strong>", "<strong>10 &ndash; 10.5</strong>", "<strong>29 cm</strong>"],
          ["46", "12", "13.5", "11", "29.5 cm"],
          ["47", "13", "14.5", "12", "30.5 cm"]
        ])}
${P("A jump of one EU size is roughly 0.5 to 1 cm of foot length at this end of the range, so measuring beats guessing. Size 45 is common in men's ranges and is at the top end of most women's ranges, so women who wear it often need to look at men's models; see our <a href=\"/womens-to-mens-shoe-size-conversion/\">women's to men's size conversion</a>. Each neighbor has its own page: <a href=\"/guides/eu-43-shoe-size-in-cm/\">EU 43</a>, <a href=\"/guides/eu-44-shoe-size-in-cm/\">EU 44</a>, <a href=\"/guides/eu-46-shoe-size-in-cm/\">EU 46</a> and <a href=\"/guides/eu-47-shoe-size-in-cm/\">EU 47</a>.")}`
      },
      {
        id: "measure", h2: "How to check that your foot really is EU 45",
        html: `${P("The quickest reliable test takes about two minutes and needs a sheet of paper, a pen and a ruler. For the full routine with photos of each step, see <a href=\"/guides/how-to-measure-your-feet/\">how to measure your feet</a>.")}
${UL([
          "Measure in the evening, when your feet are at their largest, and stand with your weight on the foot.",
          "Trace around the foot with the pen held straight up, and measure from the back of the heel to the end of the longest toe. That longest toe is not always the big toe.",
          "Measure both feet and use the larger one. Most people have a half-size difference.",
          "Look up the length in the table above, then add a thumb's width (about 1 to 1.5 cm) between the longest toe and the front of the shoe. Running and walking shoes need that room because your foot slides forward and swells as you move.",
          "Measure the widest part of the foot too. Our <a href=\"/foot-length-to-shoe-size/\">foot length to shoe size calculator</a> turns both numbers into a recommendation."
        ])}`
      },
      {
        id: "flat", h2: "Why flat feet change the answer",
        html: `${P("A flat or low arch usually means the foot is longer and wider when you stand than when you sit, because the arch drops under load. If you measured while sitting, add a little. If you stand and the foot measures a size above what you have always worn, the shoe may have been slightly small for years, which is a common reason for sore arches and ball-of-foot pain.")}
${P("Three things are worth checking for a flat foot in EU 45:")}
${UL([
          "<strong>Width.</strong> A size-45 foot that is wide needs a wide version, not a bigger length. Many stability shoes come in standard and wide; see <a href=\"/shoe-width-chart/\">our shoe width chart</a> and <a href=\"/best-shoes-for-wide-flat-feet/\">best shoes for wide flat feet</a>.",
          "<strong>Insole space.</strong> If you use an orthotic or an insole such as the Superfeet Blue, it takes up volume. Take out the shoe's own insole first and put yours in; if the shoe feels tight, go up a half size or choose a roomier model.",
          "<strong>Support type.</strong> If your ankle rolls inward, a stability shoe is the usual starting point. See <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a>."
        ])}`
      },
      {
        id: "brands", h2: "EU 45 across brands: what to expect",
        html: `${P("Brands label sizes differently, and the same EU number can fit differently from one model to the next. A few general patterns, based on how the brands present their size charts and how fit is usually described in reviews:")}
${UL([
          "<strong>Running brands (Brooks, ASICS, HOKA, Saucony, Mizuno, New Balance)</strong> publish US sizes first and add EU as a conversion, so the EU label may be rounded. Check the US size and the stated length in cm if the page lists it.",
          "<strong>European brands</strong> are built on EU lasts, so EU 45 tends to be closest to the stated length. Some run narrow.",
          "<strong>Sandals and slides</strong> are often sold in size pairs, such as 44&ndash;45 or 45&ndash;46, so read the size note before ordering.",
          "<strong>Boots and dress shoes</strong> usually fit snugger than sneakers, and may need a half size up if you add an insole."
        ])}
${P("When in doubt, read the newest reviews on the listing for sentences like 'runs small' or 'runs large' before ordering. Models change each year.")}`
      },
      {
        id: "order", h2: "Ordering EU 45 online without guessing",
        html: `${P("The two usual mistakes are trusting the size on one site for every brand, and not allowing for the insole. A simple routine avoids both.")}
${UL([
          "Start from your measured length, not from the size on your old shoes, which may be worn or the wrong size.",
          "Use the brand's own size chart if it has one; if it only gives a US size, use the US column above.",
          "Order the two nearest sizes if returns are free, and keep the better fit. Walk on a hard floor for a few minutes before you remove any tags.",
          "Check heel slip. A shoe that is the right length but slips at the heel is often the wrong width or the wrong lacing; see <a href=\"/guides/how-to-lace-shoes-for-flat-feet/\">how to lace shoes for flat feet</a>."
        ])}
${NOTE("sizes are conversions and approximations, and I haven't tested every brand's EU 45.")}`
      },
      {
        id: "picks", h2: "Shoes that come in EU 45 and suit flat feet",
        html: `${P("These are stability and support options sold in men's sizing, where EU 45 normally lives. Pick the model that matches the kind of walking or running you do, then check the size on the listing. If you wear a US women's 12.5 to 13, look at the men's 11 to 11.5 in the same model.")}
${UL([
          "<strong>Brooks Beast GTS 24 (men's):</strong> a high-support stability shoe built for people who want a lot of control.",
          "<strong>HOKA Gaviota 5 (men's):</strong> a very cushioned, supportive stability shoe.",
          "<strong>ASICS GT-2000 14 (men's):</strong> a balanced everyday stability trainer.",
          "<strong>Superfeet Blue:</strong> an insole that adds arch support to the shoes you already own. Insoles are sold in size ranges, not single sizes, so read the size chart."
        ])}
${P("For more, see <a href=\"/best-shoes-for-flat-feet-men/\">best shoes for flat feet for men</a> or the full <a href=\"/best-shoes-for-flat-feet/\">best shoes for flat feet</a> list.")}`
      }
    ],
    shop: {
      h2: "Check current prices in EU 45 / US 11–11.5",
      ids: [["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["hokaGaviota5Men", "HOKA Gaviota 5 (men's)"], ["asicsGt2000Men", "ASICS GT-2000 14 (men's)"], ["superfeetBlue", "Superfeet Blue insoles"]],
      all: ["/best-shoes-for-flat-feet-men/", "See more men's picks &rarr;"]
    },
    faq: [
      { q: "What is EU 45 in cm?", a: "EU 45 fits a foot about 29 cm (11.4 in) long. The shoe's inside length is about 30 cm, which leaves room for your toes." },
      { q: "What is EU 45 in US men's and women's sizes?", a: "US men's 11 to 11.5 and US women's 12.5 to 13. Brands differ by about half a size, so check the brand's own chart." },
      { q: "What is EU 45 in UK sizes?", a: "UK 10 to 10.5." },
      { q: "Is EU 45 the same as the foot length in cm?", a: "No. EU sizes describe the length of the shoe last in Paris points, not your foot. A size 45 shoe is about 30 cm long inside; the foot it fits is about 29 cm." },
      { q: "Should I size up if I have flat feet or use insoles?", a: "Often a half size up, or a wide width, if the shoe feels tight with your insole in. Remove the shoe's own insole before you add yours." },
      { q: "Where can I find other sizes?", a: "Use the <a href=\"/shoe-size-conversion-chart/\">shoe size conversion chart</a> for EU 35 to 50, or the <a href=\"/foot-length-to-shoe-size/\">foot length to shoe size calculator</a>." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    lang: "en",
    path: "guides/flat-feet-shoe-quiz",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Flat feet shoe quiz",
    date: DATE,
    title: "Flat Feet Shoe Quiz: Which Type of Shoe Do You Need?",
    description: "A 5-question quiz to find the right type of shoe for flat feet: stability, wide, cushioned, sandal or insole. Then jump to matching picks or use our Shoe Finder.",
    eyebrow: "Quiz",
    h1: "Flat Feet Shoe Quiz: Which Type of Shoe Do You Need?",
    lede: "Most people with flat feet do not need 'the best shoe', they need the right type of shoe for how they use it. Answer five questions below, add up your answers, and you will land on one of five shoe types, each with a link to the picks. Prefer a tool that does it for you? Use our interactive <a href=\"/shoe-finder/\">Shoe Finder quiz</a>.",
    sections: [
      {
        id: "how", h2: "How to use this quiz",
        html: `${P("Each question has three answers marked A, B or C. Write down your answers, then read the result that matches most of them. If you have pain, swelling or a foot that has changed shape recently, see a podiatrist or physician first; a quiz is a starting point, not a diagnosis. This page is general information, not medical advice.")}
${P("The quiz works for adults. For children, start with <a href=\"/guides/flat-feet-in-children/\">flat feet in children</a> and our <a href=\"/best-kids-shoes-for-flat-feet/\">kids' shoe picks</a>.")}`
      },
      {
        id: "q1", h2: "Question 1: What will you wear the shoes for most?",
        html: `${UL([
          "<strong>A.</strong> Running or fast walking for exercise.",
          "<strong>B.</strong> Everyday walking, errands, commuting, or standing at work.",
          "<strong>C.</strong> Warm weather, around the house, or recovery after a long day."
        ])}`
      },
      {
        id: "q2", h2: "Question 2: What does your ankle do when you stand or walk?",
        html: `${P("Stand relaxed and ask someone to look at your feet from behind, or film yourself walking. Our guide to <a href=\"/guides/how-to-read-shoe-wear-patterns/\">shoe wear patterns</a> shows what to look for on an old pair.")}
${UL([
          "<strong>A.</strong> The ankle leans clearly inward (overpronation), or the inner edge of your old shoes wears first.",
          "<strong>B.</strong> A little inward lean, or it varies; I am not sure.",
          "<strong>C.</strong> My ankle stays fairly straight, or I mainly have a low arch without much rolling."
        ])}`
      },
      {
        id: "q3", h2: "Question 3: How wide is your foot?",
        html: `${UL([
          "<strong>A.</strong> Wide; standard widths pinch the ball of my foot or the side.",
          "<strong>B.</strong> Average, or I have never thought about it.",
          "<strong>C.</strong> Narrow; shoes slip at the heel."
        ])}
${P("Not sure? The <a href=\"/shoe-width-chart/\">shoe width chart</a> explains how to measure it.")}`
      },
      {
        id: "q4", h2: "Question 4: Where does it hurt, if anywhere?",
        html: `${UL([
          "<strong>A.</strong> Heel or the bottom of the foot, especially the first steps in the morning (see <a href=\"/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/\">flat feet vs. plantar fasciitis vs. overpronation</a>).",
          "<strong>B.</strong> Knees, shins, hips or lower back (see <a href=\"/guides/flat-feet-and-knee-pain/\">flat feet and knee pain</a> and <a href=\"/guides/flat-feet-and-back-pain/\">back pain</a>).",
          "<strong>C.</strong> No pain; I want to prevent problems or I only get tired feet."
        ])}`
      },
      {
        id: "q5", h2: "Question 5: Do you already own shoes you like?",
        html: `${UL([
          "<strong>A.</strong> No, I need new shoes.",
          "<strong>B.</strong> Yes, but they feel flat or worn; I would swap the insole.",
          "<strong>C.</strong> Yes, and they fit well; I just want more support."
        ])}`
      },
      {
        id: "results", h2: "Your result",
        html: `${P("Count your answers and read the result that fits. Ties usually mean you can choose between two types.")}
${table(["Mostly", "Your shoe type", "Where to look"], [
          ["A on Q1 and Q2", "<strong>Stability running shoe</strong>", "<a href=\"/best-running-shoes-flat-feet/\">Best running shoes</a>, <a href=\"/best-shoes-for-overpronation/\">overpronation</a>"],
          ["B on Q1 and Q2", "<strong>Supportive everyday walking shoe</strong>", "<a href=\"/best-walking-shoes-flat-feet/\">Best walking shoes</a>, <a href=\"/best-work-shoes-flat-feet/\">work shoes</a>"],
          ["A on Q3", "<strong>Wide-fit stability shoe</strong>", "<a href=\"/best-shoes-for-wide-flat-feet/\">Best shoes for wide flat feet</a>"],
          ["A on Q4", "<strong>Cushioned shoe with a firm heel and arch</strong>", "<a href=\"/best-shoes-for-plantar-fasciitis-and-flat-feet/\">Plantar fasciitis and flat feet</a>"],
          ["C on Q1", "<strong>Supportive sandal or recovery slide</strong>", "<a href=\"/best-sandals-for-flat-feet/\">Best sandals</a>, <a href=\"/guides/best-recovery-sandals-and-slides-for-flat-feet/\">recovery slides</a>"],
          ["B or C on Q5", "<strong>Insole first, shoes later</strong>", "<a href=\"/best-insoles-for-flat-feet/\">Best insoles for flat feet</a>"]
        ])}`
      },
      {
        id: "types", h2: "What each shoe type actually does",
        html: `${P("<strong>Stability shoes</strong> add firmer material or a guide system along the inner side, so the foot is less free to roll inward. They are the usual first choice for runners with flat feet. The trade-off is a slightly firmer, more structured ride. Read <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a> for the differences.")}
${P("<strong>Supportive everyday shoes</strong> favor a firm, flat base, a stiff heel counter and a contoured insole rather than running technology. They are what most people need for work and walking.")}
${P("<strong>Wide-fit shoes</strong> solve a different problem: the foot spreads as the arch lowers, so a standard width can squeeze the forefoot even when length is right.")}
${P("<strong>Sandals and slides</strong> with a contoured footbed give relief at the end of the day. They are not a substitute for a supportive shoe on long walks.")}
${P("<strong>Insoles</strong> are the cheapest test of whether more arch support helps you. A good over-the-counter insole such as the Superfeet Blue can make an existing shoe feel different. If it does not, or if you have pain, ask a professional about custom orthotics; see <a href=\"/guides/custom-vs-otc-orthotics/\">custom vs. over-the-counter orthotics</a>.")}`
      },
      {
        id: "examples", h2: "Three example results",
        html: `${P("Seeing the logic applied helps if your answers are mixed. These are made-up examples, not case studies.")}
${UL([
          "<strong>Someone who runs three times a week, rolls inward and has no pain</strong> answers A on Q1 and Q2, and A or B on Q4. The result is a stability running shoe such as the <a href=\"/guides/is-asics-gt-2000-14-good-for-flat-feet/\">ASICS GT-2000 14</a>, in a half size up from their casual shoes if needed.",
          "<strong>A nurse on twelve-hour shifts with heel pain</strong> answers B on Q1, A on Q4 and A on Q5. The result is a cushioned, supportive shoe with a firm heel, and probably a better insole. See <a href=\"/best-shoes-for-nurses-with-flat-feet/\">best shoes for nurses with flat feet</a>.",
          "<strong>Someone with wide feet who mainly walks</strong> answers B on Q1, A on Q3 and C on Q4. The result is a wide-fit walking shoe; start with <a href=\"/best-shoes-for-wide-flat-feet/\">wide-fit picks</a> before worrying about technology."
        ])}
${P("If you get a tie between, say, stability and wide-fit, solve the fit first. A stability shoe that is too narrow will hurt, no matter how good the technology is.")}`
      },
      {
        id: "mistakes", h2: "Common mistakes when choosing shoes for flat feet",
        html: `${UL([
          "<strong>Buying the highest arch support available.</strong> More is not always better; the support should meet your arch, not push into it.",
          "<strong>Ignoring width.</strong> A shoe that is the right length but too narrow is one of the most common causes of sore feet.",
          "<strong>Trusting the size on an old pair.</strong> Feet change with age, weight, pregnancy and activity. Re-measure every year or two.",
          "<strong>Wearing worn-out shoes.</strong> Cushioning and support break down long before the upper looks bad.",
          "<strong>Expecting shoes to fix the arch.</strong> Shoes and insoles support and redistribute load; they do not rebuild an arch. See <a href=\"/guides/can-flat-feet-be-corrected/\">can flat feet be corrected?</a>"
        ])}`
      },
      {
        id: "next", h2: "Next steps once you have your result",
        html: `${UL([
          "Run the <a href=\"/shoe-finder/\">interactive Shoe Finder</a> to narrow to specific shoes.",
          "Use the <a href=\"/compare/\">compare tool</a> to put two or three shoes side by side.",
          "Check your size first with the <a href=\"/foot-length-to-shoe-size/\">foot length to shoe size calculator</a>; the wrong size cancels out any good shoe.",
          "Break new shoes in over a week, and replace them after about 300 to 500 miles of running or when the midsole is visibly worn; see <a href=\"/guides/shoe-lifespan-and-rotation/\">shoe lifespan and rotation</a>."
        ])}
${NOTE("the quiz is a rule-of-thumb guide based on the shoe categories commonly recommended for flat feet; no shoe was wear-tested.")}`
      }
    ],
    shop: {
      h2: "A starting point for each result",
      ids: [["hokaArahi9", "HOKA Arahi 9 (stability running)"], ["asicsGt2000Men", "ASICS GT-2000 14 (men's)"], ["asicsGt2000Women", "ASICS GT-2000 14 (women's)"], ["hokaOraSlide3", "HOKA Ora Recovery Slide 3"], ["superfeetBlue", "Superfeet Blue insoles"]],
      all: ["/shoe-finder/", "Try the interactive Shoe Finder &rarr;"]
    },
    faq: [
      { q: "Is this quiz a medical test?", a: "No. It is a rule-of-thumb guide to shoe types. Pain, swelling or a foot that has changed shape should be checked by a podiatrist or physician." },
      { q: "What type of shoe is best for flat feet?", a: "Most people start with a stability or supportive everyday shoe in the right size and width. The best type depends on your activity, how much your ankle rolls in, and whether you have pain." },
      { q: "Do I need custom orthotics?", a: "Not always. Many people start with an over-the-counter insole. If pain continues, a professional can advise on custom orthotics." },
      { q: "How is this different from the Shoe Finder?", a: "This page teaches the logic in five questions. The <a href=\"/shoe-finder/\">Shoe Finder</a> is interactive and suggests specific reviewed shoes." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    lang: "en",
    path: "best-shoes-for-flat-feet-men",
    crumbs: [{ name: "Best Shoes for Flat Feet", path: "best-shoes-for-flat-feet/" }],
    crumbName: "Best shoes for flat feet (men)",
    date: DATE,
    title: "Best Shoes for Flat Feet: Men's Picks for 2026",
    description: "The best men's shoes for flat feet in 2026: stability running shoes, everyday sneakers, boots and sandals, with support, fit and sizing advice for each.",
    eyebrow: "Buying guide",
    h1: "Best Shoes for Flat Feet for Men (2026)",
    lede: "For most men with flat feet, the best shoe is a stability shoe in the right width, with a firm heel and a supportive midsole. The picks below cover running, everyday wear and recovery, and each link goes to the men's version. None of them were wear-tested; I chose them from manufacturer descriptions and how the models are commonly described, and I have flat feet myself.",
    sections: [
      {
        id: "quick", h2: "Quick picks",
        html: `${table(["Need", "Pick", "Why"], [
          ["Maximum support", "<strong>Brooks Beast GTS 24</strong>", "High-support stability shoe with GuideRails, aimed at people who need more control"],
          ["Cushioned stability", "<strong>HOKA Gaviota 5</strong>", "Very cushioned and supportive for long days or long runs"],
          ["Balanced everyday trainer", "<strong>ASICS GT-2000 14</strong>", "Stability shoe for daily running and walking"],
          ["Lighter stability", "<strong>HOKA Arahi 9</strong>", "A lighter feel with guided support"],
          ["Soft stability", "<strong>Saucony Hurricane 25</strong>", "Cushioned stability for higher mileage"],
          ["Budget-friendly support", "<strong>New Balance 860v14</strong>", "A mainstream stability shoe in several widths"],
          ["Upgrade existing shoes", "<strong>Superfeet Blue</strong>", "A firm over-the-counter arch insole"]
        ])}
${NOTE("I haven't worn these shoes. Picks reflect the manufacturers' descriptions and how each line is generally positioned.")}`
      },
      {
        id: "how", h2: "What men with flat feet should look for",
        html: `${UL([
          "<strong>A stable, wide base.</strong> A midsole that does not twist or collapse inward when you press on it.",
          "<strong>A firm heel counter.</strong> Pinch the back of the heel; it should not fold flat.",
          "<strong>Moderate arch support, not a sharp bump.</strong> A very high arch support can feel like a lump under a low arch. The goal is contact along the whole arch.",
          "<strong>Enough width.</strong> Flat feet often spread. Look for wide and extra-wide options; see <a href=\"/best-shoes-for-wide-flat-feet/\">best shoes for wide flat feet</a>.",
          "<strong>A removable insole.</strong> It lets you test an orthotic or insole without changing the fit. See <a href=\"/best-insoles-for-flat-feet/\">best insoles for flat feet</a>."
        ])}
${P("If you run, read <a href=\"/best-running-shoes-flat-feet/\">best running shoes for flat feet</a> and <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a>.")}`
      },
      {
        id: "support", h2: "Max-support picks: Brooks Beast GTS 24 and HOKA Gaviota 5",
        html: `${P("The <strong>Brooks Beast GTS 24</strong> is Brooks' high-support stability shoe for men. 'GTS' stands for GuideRails Technology Support: raised sections along the sides of the midsole that limit how far the foot can drift sideways. It is an option if you overpronate noticeably or want a very structured feel. Read <a href=\"/guides/is-brooks-beast-gts-24-good-for-flat-feet/\">is the Brooks Beast GTS 24 good for flat feet?</a> for the full breakdown.")}
${P("The <strong>HOKA Gaviota 5</strong> brings HOKA's thick cushioning together with a supportive frame, which suits people who want a soft ride and stability together. Compare it with the Beast in <a href=\"/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/\">HOKA Gaviota 5 vs. Brooks Beast GTS 24</a>.")}
${P("Both are bigger and heavier than a daily trainer. If you want something lighter, go to the next section.")}`
      },
      {
        id: "daily", h2: "Daily trainers: ASICS GT-2000 14, HOKA Arahi 9, Saucony Hurricane 25, New Balance 860v14",
        html: `${P("The <strong>ASICS GT-2000 14</strong> is a long-running stability model for daily miles and walking; see <a href=\"/guides/is-asics-gt-2000-14-good-for-flat-feet/\">is the ASICS GT-2000 14 good for flat feet?</a>. The <strong>HOKA Arahi 9</strong> aims for stability without bulk; see <a href=\"/guides/is-hoka-arahi-9-good-for-flat-feet/\">is the HOKA Arahi 9 good for flat feet?</a>. The <strong>Saucony Hurricane 25</strong> is the cushioned, higher-mileage option; see <a href=\"/guides/is-saucony-hurricane-25-good-for-flat-feet/\">is the Saucony Hurricane 25 good for flat feet?</a>. The <strong>New Balance 860v14</strong> is a familiar stability shoe with several width options; see <a href=\"/guides/is-new-balance-860-v14-good-for-flat-feet/\">is the New Balance 860v14 good for flat feet?</a>.")}
${P("To choose between them, our comparisons help: <a href=\"/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/\">Arahi 9 vs. Adrenaline GTS</a>, <a href=\"/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/\">Adrenaline GTS vs. GT-2000 14</a>, and <a href=\"/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/\">GT-2000 14 vs. Hurricane 25</a>.")}`
      },
      {
        id: "other", h2: "Beyond running: work, walking and casual wear",
        html: `${P("Not every day needs a running shoe. For standing at work, look at <a href=\"/best-work-shoes-flat-feet/\">work shoes</a>; for hours on pavement, <a href=\"/best-walking-shoes-flat-feet/\">walking shoes</a>; for colder weather, <a href=\"/best-boots-for-flat-feet/\">boots</a>; for the gym, <a href=\"/best-gym-shoes-flat-feet/\">gym shoes</a>; and for dressier days, <a href=\"/best-dress-shoes-for-flat-feet/\">dress shoes</a>.")}
${P("If you only need a bit more support, an insole may be enough. The Superfeet Blue is firm and sold by size range; trim it to fit and remove the shoe's own insole first. For stubborn heel pain, see <a href=\"/best-shoes-for-plantar-fasciitis-and-flat-feet/\">plantar fasciitis and flat feet</a>.")}`
      },
      {
        id: "size", h2: "Getting the size right",
        html: `${P("Men's shoes run from about US 7 to 15, and a half-size error makes a big difference when your arch is flat. Measure your foot in the evening, standing, and use the larger foot. Then check the <a href=\"/shoe-size-conversion-chart/\">shoe size conversion chart</a> or the <a href=\"/foot-length-to-shoe-size/\">calculator</a>. For example, a 29 cm foot is EU 45; see <a href=\"/guides/eu-45-shoe-size-in-cm/\">EU 45 shoe size in cm</a>.")}
${P("Allow about a thumb's width in front of the toes and test with the insole you will wear.")}`
      },
      {
        id: "mistakes", h2: "Common mistakes men make when buying",
        html: `${UL([
          "<strong>Buying by looks or brand loyalty.</strong> The shoe you loved ten years ago may have changed completely; models are redesigned often.",
          "<strong>Going too narrow.</strong> Men's standard width fits many feet, but flat feet spread. If the little toe presses against the upper, try a wide.",
          "<strong>Skipping the insole test.</strong> A shoe can feel fine on its own and tight once your insole is in. Test with both.",
          "<strong>Using running shoes for everything.</strong> They wear out quickly if you also stand in them all day. Keep a separate pair for work or errands.",
          "<strong>Waiting for pain.</strong> If your knees, shins or lower back ache, read <a href=\"/guides/flat-feet-and-knee-pain/\">flat feet and knee pain</a> and <a href=\"/guides/flat-feet-and-back-pain/\">flat feet and back pain</a>, and see a professional if it persists."
        ])}`
      },
      {
        id: "which", h2: "Which one should you choose? A short decision guide",
        html: `${P("If you only read one section, read this one.")}
${UL([
          "<strong>You run and your ankle rolls a lot:</strong> start with the Brooks Beast GTS 24 or HOKA Gaviota 5.",
          "<strong>You run or walk daily and want balance:</strong> the ASICS GT-2000 14 or HOKA Arahi 9.",
          "<strong>You want more cushion for long miles:</strong> the Saucony Hurricane 25.",
          "<strong>You are on a tighter budget:</strong> the New Balance 860v14, or keep your current shoes and add a Superfeet Blue insole.",
          "<strong>You have wide feet:</strong> check widths first, then pick from the list."
        ])}
${P("Prices change often, so check the listing for the current price and for the widths in stock.")}`
      },
      {
        id: "care", h2: "Break-in, rotation and when to replace",
        html: `${UL([
          "Wear new shoes for short stretches in the first week.",
          "Alternate two pairs if you wear them daily; foam recovers between wears.",
          "Replace running shoes after roughly 300 to 500 miles, or sooner if the inner edge looks flattened or you feel new aches. See <a href=\"/guides/shoe-lifespan-and-rotation/\">shoe lifespan and rotation</a>.",
          "Keep the shoes laced snugly through the midfoot; see <a href=\"/guides/how-to-lace-shoes-for-flat-feet/\">how to lace shoes for flat feet</a>."
        ])}
${P("If you are unsure which one to buy, our <a href=\"/shoe-finder/\">Shoe Finder</a> and <a href=\"/guides/flat-feet-shoe-quiz/\">flat feet shoe quiz</a> narrow the choice. Also see the unisex <a href=\"/best-shoes-for-flat-feet/\">best shoes for flat feet</a> page and the <a href=\"/best-shoes-for-flat-feet-women/\">women's version</a>.")}`
      }
    ],
    shop: {
      h2: "Check current men's prices",
      ids: [["brooksBeastGts24", "Brooks Beast GTS 24"], ["hokaGaviota5Men", "HOKA Gaviota 5"], ["asicsGt2000Men", "ASICS GT-2000 14"], ["hokaArahi9", "HOKA Arahi 9"], ["sauconyHurricane25Men", "Saucony Hurricane 25"], ["nb860v14", "New Balance 860v14"], ["nb1540Men", "New Balance 1540v4"], ["sauconyTempus2Men", "Saucony Tempus 2"], ["superfeetBlue", "Superfeet Blue insoles"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What are the best shoes for flat feet for men?", a: "Stability shoes with a firm heel and supportive midsole, such as the Brooks Beast GTS 24, HOKA Gaviota 5 and ASICS GT-2000 14, are common starting points. Pick by activity and fit." },
      { q: "Should men with flat feet buy stability shoes?", a: "Many do, especially if the ankle rolls inward. If you have no overpronation, a supportive neutral shoe may do." },
      { q: "Do I need wide shoes?", a: "If standard widths squeeze the ball of the foot, yes. See <a href=\"/best-shoes-for-wide-flat-feet/\">best shoes for wide flat feet</a>." },
      { q: "Are insoles enough?", a: "For mild cases, often yes. See <a href=\"/best-insoles-for-flat-feet/\">best insoles for flat feet</a>." },
      { q: "How do I find my size?", a: "Measure your foot in the evening and use the <a href=\"/shoe-size-conversion-chart/\">size chart</a>." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    lang: "en",
    path: "best-shoes-for-flat-feet-women",
    crumbs: [{ name: "Best Shoes for Flat Feet", path: "best-shoes-for-flat-feet/" }],
    crumbName: "Best shoes for flat feet (women)",
    date: DATE,
    title: "Best Shoes for Flat Feet: Women's Picks for 2026",
    description: "The best women's shoes for flat feet in 2026: stability running shoes, everyday sneakers, sandals and recovery slides, with fit and sizing advice for each.",
    eyebrow: "Buying guide",
    h1: "Best Shoes for Flat Feet for Women (2026)",
    lede: "For most women with flat feet, the best shoe is a stability or supportive everyday shoe in a real women's last, in the right width and with room for an insole. The picks below link to the women's versions. None were wear-tested; I chose them from manufacturer descriptions and how each line is commonly described, and I have flat feet myself.",
    sections: [
      {
        id: "quick", h2: "Quick picks",
        html: `${table(["Need", "Pick", "Why"], [
          ["Maximum support", "<strong>Brooks Ariel GTS 24</strong>", "The women's high-support stability shoe with GuideRails"],
          ["Cushioned stability", "<strong>HOKA Gaviota 5 (women's)</strong>", "Very cushioned and supportive for long days"],
          ["Balanced everyday trainer", "<strong>ASICS GT-2000 14 (women's)</strong>", "Stability for daily running and walking"],
          ["Soft stability", "<strong>Saucony Hurricane 25 (women's)</strong>", "Cushioned stability for higher mileage"],
          ["Smooth, supportive ride", "<strong>Mizuno Wave Inspire 22 (women's)</strong>", "A stability shoe with a Wave plate for structure"],
          ["Sandal", "<strong>Vionic Tide II</strong>", "A toe-post sandal with an orthotic-style footbed"],
          ["Recovery", "<strong>HOKA Ora Recovery Slide 3</strong>", "A soft slide for the end of the day"],
          ["Upgrade existing shoes", "<strong>Superfeet Blue</strong>", "A firm arch insole"]
        ])}
${NOTE("I haven't worn these shoes. Picks reflect the manufacturers' descriptions and how each line is generally positioned.")}`
      },
      {
        id: "how", h2: "What women with flat feet should look for",
        html: `${UL([
          "<strong>A women's last, not just a smaller men's shoe.</strong> Women's models are built with a narrower heel and different proportions; if you move to men's sizing for length, check the heel fit. See <a href=\"/womens-to-mens-shoe-size-conversion/\">women's to men's size conversion</a>.",
          "<strong>A firm heel counter and a stable midsole.</strong> The shoe should not twist easily.",
          "<strong>Arch support that matches, not fights, your arch.</strong> A sharp support can feel uncomfortable under a low arch.",
          "<strong>Width.</strong> Pregnancy, hormones and age can all change foot width; see the <a href=\"/shoe-width-chart/\">width chart</a>.",
          "<strong>Room for an insole.</strong> If you add a Superfeet Blue, remove the shoe's own insole first."
        ])}
${P("Heels and fashion flats are the hardest category for flat feet. If you must wear them, keep the heel low and wear them for shorter stretches; see <a href=\"/best-dress-shoes-for-flat-feet/\">dress shoes for flat feet</a>.")}`
      },
      {
        id: "running", h2: "Running and everyday trainers",
        html: `${P("The <strong>Brooks Ariel GTS 24</strong> is Brooks' high-support option for women and the counterpart of the Beast GTS 24; if you want a very structured shoe, start here. The <strong>HOKA Gaviota 5</strong> adds thick cushioning to a supportive frame. The <strong>ASICS GT-2000 14</strong> is a balanced daily trainer; see <a href=\"/guides/is-asics-gt-2000-14-good-for-flat-feet/\">is the ASICS GT-2000 14 good for flat feet?</a>. The <strong>Saucony Hurricane 25</strong> is the cushioned, higher-mileage option; see <a href=\"/guides/is-saucony-hurricane-25-good-for-flat-feet/\">is the Saucony Hurricane 25 good for flat feet?</a>. The <strong>Mizuno Wave Inspire 22</strong> is a stability shoe with a smooth ride; compare it in <a href=\"/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/\">Mizuno Wave Inspire 22 vs. ASICS GT-2000 14</a>.")}
${P("To choose between a stability shoe and a neutral one, read <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a>. For a full runner's list, see <a href=\"/best-running-shoes-flat-feet/\">best running shoes for flat feet</a> and <a href=\"/best-shoes-for-overpronation/\">overpronation</a>.")}`
      },
      {
        id: "sandals", h2: "Sandals and recovery slides",
        html: `${P("Open shoes are tricky because most are flat. A contoured footbed makes a difference: the <strong>Vionic Tide II</strong> is a toe-post sandal with an orthotic-style footbed, and the <strong>HOKA Ora Recovery Slide 3</strong> is a soft slide meant for the end of the day, not for long walks. Read <a href=\"/comparisons/vionic-tide-ii-vs-birkenstock-arizona/\">Vionic Tide II vs. Birkenstock Arizona</a> and <a href=\"/best-sandals-for-flat-feet/\">best sandals for flat feet</a>. Flip-flops are another story; see <a href=\"/guides/are-flip-flops-bad-for-flat-feet/\">are flip-flops bad for flat feet?</a>.")}`
      },
      {
        id: "work", h2: "Standing, nursing and work shoes",
        html: `${P("If you stand all day, the shoe must be supportive and cushioned, and you may want a second pair to rotate. See <a href=\"/best-shoes-for-nurses-with-flat-feet/\">best shoes for nurses with flat feet</a>, <a href=\"/best-work-shoes-flat-feet/\">best work shoes</a> and <a href=\"/guides/standing-all-day-with-flat-feet/\">standing all day with flat feet</a>. For foot pain, see <a href=\"/best-shoes-for-plantar-fasciitis-and-flat-feet/\">plantar fasciitis and flat feet</a> and <a href=\"/best-shoes-for-bunions-and-flat-feet/\">bunions and flat feet</a>.")}`
      },
      {
        id: "size", h2: "Getting the size right",
        html: `${P("Measure your foot in the evening, standing, and use the larger foot. Check the <a href=\"/shoe-size-conversion-chart/\">shoe size conversion chart</a> or the <a href=\"/foot-length-to-shoe-size/\">calculator</a>. Allow about a thumb's width in front of the toes, and try the shoe with the insole you will wear. If your feet are between sizes, the larger size with a wider width is usually more comfortable than a smaller size squeezed in.")}
${P("European sizes: a woman's EU 41 is about a foot length of 26.5 cm. For big sizes, see <a href=\"/guides/eu-45-shoe-size-in-cm/\">EU 45 shoe size in cm</a>.")}`
      },
      {
        id: "fit", h2: "Fit issues that are specific to women",
        html: `${UL([
          "<strong>Narrow heel, wider forefoot.</strong> Many women have a narrow heel with a wider forefoot. A shoe that grips the heel but squeezes the toes needs a wider last, not a bigger size.",
          "<strong>Changes over time.</strong> Pregnancy, hormones and age can lower the arch and widen the foot, sometimes permanently. Re-measure when something changes.",
          "<strong>Size ranges.</strong> Not every model is made in every size or width. If you wear a very small or large size, check what is in stock before choosing.",
          "<strong>Men's models.</strong> Some women go to men's sizes for width or length. If you do, convert carefully; see <a href=\"/womens-to-mens-shoe-size-conversion/\">women's to men's size conversion</a>, and check the heel fit."
        ])}`
      },
      {
        id: "mistakes", h2: "Common mistakes when buying",
        html: `${UL([
          "<strong>Choosing fashion flats or thin sneakers for long days.</strong> They have almost no support and make flat feet tire faster.",
          "<strong>Buying the right length in the wrong width.</strong> Check <a href=\"/shoe-width-chart/\">the width chart</a>.",
          "<strong>Taking the sandal route all summer.</strong> A good sandal is fine for short days, but for long walks, switch to a supportive shoe.",
          "<strong>Not replacing shoes.</strong> The midsole breaks down before the upper does.",
          "<strong>Ignoring pain.</strong> If you have pain, read <a href=\"/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/\">flat feet vs. plantar fasciitis vs. overpronation</a> and see a professional if it continues."
        ])}`
      },
      {
        id: "care", h2: "Break-in and replacement",
        html: `${UL([
          "Wear new shoes for short stretches in the first week.",
          "Rotate two pairs if you wear them daily.",
          "Replace running shoes after roughly 300 to 500 miles, or sooner if the inner edge looks flattened. See <a href=\"/guides/shoe-lifespan-and-rotation/\">shoe lifespan and rotation</a>.",
          "If pain continues, see a podiatrist; shoes cannot fix everything."
        ])}
${P("Still unsure? Try the <a href=\"/shoe-finder/\">Shoe Finder</a> or the <a href=\"/guides/flat-feet-shoe-quiz/\">flat feet shoe quiz</a>. For men's picks, see <a href=\"/best-shoes-for-flat-feet-men/\">best shoes for flat feet for men</a>.")}`
      }
    ],
    shop: {
      h2: "Check current women's prices",
      ids: [["brooksArielGts24", "Brooks Ariel GTS 24"], ["hokaGaviota5Women", "HOKA Gaviota 5 (women's)"], ["asicsGt2000Women", "ASICS GT-2000 14 (women's)"], ["sauconyHurricane25Women", "Saucony Hurricane 25 (women's)"], ["mizunoInspire22Women", "Mizuno Wave Inspire 22 (women's)"], ["mizunoHorizon7Women", "Mizuno Wave Horizon 7 (women's)"], ["brooksLaunchGts10", "Brooks Launch GTS 10"], ["vionicTide2", "Vionic Tide II"], ["vionicUptownLoafer", "Vionic Uptown Loafer"], ["hokaOraSlide3", "HOKA Ora Recovery Slide 3"], ["superfeetBlue", "Superfeet Blue insoles"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What are the best shoes for flat feet for women?", a: "Stability or supportive shoes in a women's last, such as the Brooks Ariel GTS 24, HOKA Gaviota 5 and ASICS GT-2000 14, are common starting points." },
      { q: "Are men's shoes better for flat feet?", a: "Not automatically. Women's models are built on a narrower heel; use men's sizing only if the fit is right." },
      { q: "What sandals are good for flat feet?", a: "Look for a contoured footbed, such as the Vionic Tide II or the Birkenstock Arizona. See <a href=\"/best-sandals-for-flat-feet/\">best sandals for flat feet</a>." },
      { q: "Can I wear heels with flat feet?", a: "Low, wide heels for short periods are easier than high or narrow heels." },
      { q: "How do I find my size?", a: "Measure your foot in the evening and use the <a href=\"/shoe-size-conversion-chart/\">size chart</a>." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    lang: "en",
    path: "guides/guiderails-and-guide-shoes-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Guide shoes and GuideRails for flat feet",
    date: DATE,
    title: "Guide Shoes for Flat Feet: GuideRails and Saucony Guide Explained",
    description: "What 'guide' shoes are: Brooks GuideRails, the Saucony Guide, and other stability shoes that guide your foot. Which suit flat feet, and how to choose.",
    eyebrow: "Guide",
    h1: "Guide Shoes for Flat Feet: GuideRails, Saucony Guide and Stability Shoes Explained",
    lede: "'Guide shoe' can mean three things: a stability shoe that guides your foot, a shoe with Brooks' GuideRails, or the Saucony Guide. For flat feet, all three are the same idea: a shoe that keeps your ankle from rolling too far inward. This page explains how they work, which suit you, and when you do not need one at all.",
    sections: [
      {
        id: "what", h2: "What is a 'guide' shoe?",
        html: `${P("A guide shoe is a running or walking shoe built to guide the foot through its stride. Most are stability shoes: they use firmer foam on the inner side, a wider base, or raised edges to limit inward roll (overpronation). The term is used loosely, and each brand has its own name for it.")}
${UL([
          "<strong>Brooks GuideRails</strong> are raised sections along the sides of the midsole that keep the foot, and the knee and ankle, from moving too far sideways. Shoes with 'GTS' in the name (the Adrenaline GTS, Beast GTS 24 and Ariel GTS 24) use them.",
          "<strong>Saucony Guide</strong> is the name of a specific stability model: a supportive, moderately priced shoe for mild overpronation.",
          "<strong>Other guided or stability systems</strong> include the frame-style supports in HOKA shoes such as the Arahi and Gaviota, and the structured midsoles of the ASICS GT-2000, New Balance 860 and Mizuno Wave Inspire."
        ])}
${NOTE("I'm describing the technologies from the brands' own descriptions, and I haven't worn these shoes.")}`
      },
      {
        id: "compare", h2: "The main guide and stability shoes side by side",
        html: `${table(["Shoe", "How it guides", "Best for"], [
          ["Brooks Adrenaline GTS", "GuideRails", "A popular everyday stability shoe"],
          ["Brooks Beast GTS 24 (men's) / Ariel GTS 24 (women's)", "GuideRails, high support", "More control, strong overpronation"],
          ["Saucony Guide", "Supportive medial construction", "Mild overpronation on a budget"],
          ["HOKA Arahi 9", "Frame-style support", "Stability without bulk"],
          ["HOKA Gaviota 5", "Frame-style support, thick cushioning", "Soft, supportive long days"],
          ["ASICS GT-2000 14", "Structured stability midsole", "Everyday training"],
          ["Saucony Hurricane 25", "Cushioned stability", "Higher mileage"]
        ])}
${P("For details on each, see <a href=\"/shoe-reviews/brooks-adrenaline-gts-review/\">Brooks Adrenaline GTS review</a> and <a href=\"/shoe-reviews/saucony-guide-review/\">Saucony Guide review</a>.")}`
      },
      {
        id: "guiderails", h2: "How Brooks GuideRails work",
        html: `${P("GuideRails are not a post under the arch. They sit beside the heel and midfoot, so they act like guard rails on a road: as long as the foot stays in the lane, they do nothing; if it drifts too far, they hold it back. Brooks describes this as holistic support, because it is meant to limit movement at the knee and ankle, not just at the arch.")}
${P("For flat feet, that matters because overpronation usually means the ankle collapses inward when the arch flattens. A shoe that limits the excess may reduce strain on the shins and knees, though it does not change your arch. See <a href=\"/guides/supination-vs-overpronation/\">supination vs. overpronation</a> and <a href=\"/guides/shin-splints-and-flat-feet/\">shin splints and flat feet</a>.")}
${P("If you want to see how Brooks stacks up, read <a href=\"/comparisons/brooks-adrenaline-gts-vs-saucony-guide/\">Brooks Adrenaline GTS vs. Saucony Guide</a> and <a href=\"/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/\">Brooks Adrenaline GTS vs. ASICS GT-2000 14</a>.")}`
      },
      {
        id: "saucony", h2: "The Saucony Guide: who it suits",
        html: `${P("The Saucony Guide is positioned as a supportive, good-value stability shoe for mild overpronation. If you want a budget stability shoe, it is a sensible one to try. Its width range is narrower than some, so if you have a wide foot, check the available widths or look at <a href=\"/best-shoes-for-wide-flat-feet/\">best shoes for wide flat feet</a>.")}
${P("Models change every year, so check the current version's description. If you prefer more cushioning, compare it with the <a href=\"/guides/is-saucony-hurricane-25-good-for-flat-feet/\">Saucony Hurricane 25</a>.")}`
      },
      {
        id: "need", h2: "Do you actually need a guide shoe?",
        html: `${P("Not everyone with flat feet needs a stability shoe. Many people are comfortable in a supportive neutral shoe with a good insole. A guide shoe is most useful if:")}
${UL([
          "your ankle visibly rolls inward when you run or walk,",
          "the inner edge of your old shoes wears fastest,",
          "you get shin, knee or arch pain after activity, or",
          "you run higher mileage."
        ])}
${P("If none of those apply, try a neutral shoe or an insole first. Our <a href=\"/guides/flat-feet-shoe-quiz/\">flat feet shoe quiz</a> and <a href=\"/shoe-finder/\">Shoe Finder</a> can help, and <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">stability vs. neutral vs. motion control</a> explains the choice. Keep in mind that research on whether stability shoes prevent injuries is mixed, so comfort matters most: the best shoe is one that feels good on your foot. For one brand's neutral and guided shoes side by side, see <a href=\"/comparisons/brooks-ghost-vs-brooks-adrenaline-gts/\">Brooks Ghost vs. Adrenaline GTS</a>.")}`
      },
      {
        id: "myths", h2: "Common myths about guide and stability shoes",
        html: `${UL([
          "<strong>'A stability shoe corrects flat feet.'</strong> It does not change the arch. It limits how far the foot moves, and that may make walking or running more comfortable.",
          "<strong>'More support is always better.'</strong> Too much correction can feel stiff and tiring, especially if you do not overpronate. Match the support to your need.",
          "<strong>'Only runners need them.'</strong> Walkers and people who stand all day can benefit too, though many choose a supportive walking shoe instead. See <a href=\"/best-walking-shoes-flat-feet/\">best walking shoes for flat feet</a>.",
          "<strong>'They last forever because they are built tough.'</strong> The foam still compresses. Replace them on schedule."
        ])}`
      },
      {
        id: "store", h2: "How to test a guide shoe in the store or at home",
        html: `${UL([
          "<strong>Do the twist test.</strong> Hold the shoe at both ends and twist it. A stability shoe should resist twisting through the middle.",
          "<strong>Press the heel.</strong> The heel counter should hold its shape.",
          "<strong>Check the inner side.</strong> Press along the inside of the midsole; it should feel firmer than the outside.",
          "<strong>Walk and jog a little.</strong> Your heel should not slip, and nothing should rub.",
          "<strong>Look at the back of your ankle.</strong> Have someone film you walking away from the camera; compare your ankle alignment in two or three shoes."
        ])}
${P("If you are buying online, order from a seller with free returns and test on a hard floor before you wear them outside. For a deeper look at your wear pattern, see <a href=\"/guides/how-to-read-shoe-wear-patterns/\">how to read shoe wear patterns</a>.")}`
      },
      {
        id: "choose", h2: "How to choose one",
        html: `${UL([
          "<strong>Start with fit.</strong> Length, then width. Use the <a href=\"/shoe-size-conversion-chart/\">size chart</a>.",
          "<strong>Match the support level to your need.</strong> Mild: Saucony Guide or ASICS GT-2000. Moderate: Brooks Adrenaline GTS or HOKA Arahi. High: Brooks Beast or Ariel GTS 24, HOKA Gaviota.",
          "<strong>Try with your insole.</strong> If you use an insole, test the shoe with it in.",
          "<strong>Give it a week.</strong> Wear it in short stretches and note any rubbing.",
          "<strong>Replace on time.</strong> Stability foam wears out; see <a href=\"/guides/shoe-lifespan-and-rotation/\">shoe lifespan and rotation</a>."
        ])}
${P("For the full list, see <a href=\"/best-shoes-for-overpronation/\">best shoes for overpronation</a>, <a href=\"/guides/best-stability-running-shoes-for-flat-feet-2026/\">best stability running shoes for flat feet</a> and <a href=\"/guides/best-stability-shoe-brands-for-flat-feet/\">best stability shoe brands</a>.")}`
      }
    ],
    shop: {
      h2: "Check current prices",
      ids: [["sauconyGuide", "Saucony Guide"], ["brooksAdrenaline", "Brooks Adrenaline GTS"], ["brooksBeastGts24", "Brooks Beast GTS 24 (men's)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (women's)"], ["hokaArahi9", "HOKA Arahi 9"], ["asicsGt2000Men", "ASICS GT-2000 14 (men's)"]],
      all: ["/best-shoes-for-overpronation/", "See every pick in Best Shoes for Overpronation &rarr;"]
    },
    faq: [
      { q: "What are guide shoes?", a: "Running or walking shoes that guide your foot through its stride, usually stability shoes that limit inward roll. Brands use names like GuideRails or 'Guide'." },
      { q: "What are Brooks GuideRails?", a: "Raised sections on the sides of the midsole that limit excess sideways movement. Brooks shoes with GTS in the name use them." },
      { q: "Is the Saucony Guide good for flat feet?", a: "It is a supportive, good-value stability shoe for mild overpronation. See the <a href=\"/shoe-reviews/saucony-guide-review/\">Saucony Guide review</a>." },
      { q: "Do I need a stability shoe for flat feet?", a: "Not always. It is most useful if your ankle rolls inward or you get pain. Many people do fine with a supportive neutral shoe and an insole." }
    ]
  }
];

module.exports = { PAGES };
