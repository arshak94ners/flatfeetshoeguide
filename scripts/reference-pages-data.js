/*
 * Content for the pages built by scripts/gen-reference-pages.js.
 *
 * Topics were picked from Search Console (2026-12-10): our size chart ranks in
 * the top 10 for Russian size queries, so the size/width cluster gets English
 * and Russian pages; the guides answer long-tail queries the site already gets
 * impressions for (supination, flip-flops, custom insoles) plus core flat-feet
 * questions. Medical facts follow the sources listed on each page.
 */
"use strict";

const { mensWidthTable, womensWidthTable, kidsTable, womensToMensTable, footLengthTable } = require("./reference-tables");
const { DATE, SRC, SIZE_CALC, WIDTH_CALC } = require("./reference-shared");

// ---------- Shared English table headers ----------
const MEN_HEAD = ["US men's size", "Foot length", "B (narrow)", "D (medium)", "2E (wide)", "4E (extra wide)"];
const WOMEN_HEAD = ["US women's size", "Foot length", "2A (narrow)", "B (medium)", "D (wide)", "2E (extra wide)"];
const KIDS_HEAD = ["US", "UK", "EU", "Foot length (in)", "Foot length (cm)"];

const PAGES = [
  // ===================================================================
  {
    lang: "en",
    path: "shoe-width-chart",
    crumbs: [{ name: "Shoe Size Chart", path: "shoe-size-conversion-chart/" }],
    crumbName: "Shoe Width Chart",
    date: DATE,
    title: "Shoe Width Chart: B, D, 2E, 4E in Inches &amp; mm (+ Calculator)",
    description: "Shoe width chart for men's and women's sizes in inches and mm, what B, D, 2E and 4E mean, and a calculator that finds your width letter from two measurements.",
    eyebrow: "Sizing tool",
    h1: "Shoe Width Chart: What B, D, 2E and 4E Mean in Inches and Millimeters",
    lede: "Width letters are not a brand's opinion. They come from a fixed system: a medium foot is about 37.5% as wide as it is long, and each letter adds 3/16 of an inch. Measure your foot twice and the charts below tell you which letter to buy.",
    script: "/assets/js/width-calculator.js",
    sections: [
      {
        id: "calculator", h2: "Width calculator", toc: "Width calculator",
        html: `        <p>Measure the length (heel to longest toe) and the width (straight across the widest part of the forefoot, usually the ball of the foot) while standing. Use the larger foot. <a href="/guides/how-to-measure-your-feet/">How to measure at home</a>.</p>
${WIDTH_CALC({ sex: "Shoes for", men: "Men", women: "Women", unit: "Units", cm: "Centimeters", inches: "Inches", length: "Foot length", lengthPh: "e.g. 26.5", width: "Foot width", widthPh: "e.g. 10.2", go: "Find my width" })}
        <p class="muted">The calculator uses the same rules as the charts below. Brands cut their lasts differently, so treat the result as the width to start with, not a guarantee.</p>`
      },
      {
        id: "how-widths-work", h2: "How shoe width letters work",
        html: `        <p>US widths run from narrow to wide as AAAA, AAA, AA, A, B, C, D, E, EE, EEE, EEEE and beyond. Shoe makers shorten repeated letters, so EE is written 2E and EEEE is 4E. On a Brannock Device, the steel foot measurer in most US shoe stores, each step from one letter to the next is 3/16 of an inch (about 4.8 mm).</p>
        <p>Width is tied to length. A men's size 14 D is a wider shoe than a men's size 8 D, because a longer foot is also a wider foot. That's why a single "wide feet are over X inches" rule never works. You need your length and your width together.</p>
        <ul>
          <li><strong>Men's medium is D.</strong> B is narrow, 2E is wide, 4E is extra wide, and a few brands go to 6E.</li>
          <li><strong>Women's medium is B.</strong> 2A is narrow, D is wide and 2E is extra wide.</li>
          <li><strong>"M" or "Medium" on a listing</strong> means D for men and B for women.</li>
          <li><strong>"W" and "XW"</strong> usually mean 2E and 4E in men's shoes and D and 2E in women's, but check the brand's chart.</li>
        </ul>`
      },
      {
        id: "mens-chart", h2: "Men's shoe width chart (inches and mm)",
        html: `        <p>Foot width at the ball of the foot for each men's size and width. Foot length is the Brannock measurement for that size. If your width falls between two columns, the wider one is usually the more comfortable choice, especially if you'll add an orthotic.</p>
${mensWidthTable("en", MEN_HEAD)}
        <p class="muted">Values follow the Brannock rules above (D = 37.5% of foot length, 3/16 in per letter). They match the published 2bigfeet.com chart for sizes 14 and up exactly.</p>`
      },
      {
        id: "womens-chart", h2: "Women's shoe width chart (inches and mm)",
        html: `        <p>Women's sizing puts medium at B, so the letters sit two steps lower than men's for the same foot proportions.</p>
${womensWidthTable("en", WOMEN_HEAD)}
        <p class="muted">Women's lasts vary more between brands than men's. These values line up with common published women's charts (a size 8 B is about 3.5 in), but check the brand's own chart for anything on the edge of a column.</p>`
      },
      {
        id: "flat-feet", h2: "Why width matters more with flat feet",
        html: `        <p>When the arch drops under load, the foot gets longer and spreads wider. Your standing measurement can be a few millimeters wider than your seated one, so always measure standing. Three practical consequences:</p>
        <ul>
          <li><strong>Sizing up isn't the fix.</strong> A half size longer adds only about 1/16 in of width. A width step adds 3/16 in. If the forefoot is tight, change the width, not the length.</li>
          <li><strong>Orthotics take up room.</strong> A firm arch support like the <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> lifts the foot and fills the shoe. If you're between widths and plan to use one, go wider.</li>
          <li><strong>Wide-fit stability shoes exist.</strong> Most mainstream stability models come in 2E and often 4E for men, and D and 2E for women. See our <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a>.</li>
        </ul>`
      },
      {
        id: "brands", h2: "How major brands label width",
        html: `        <ul>
          <li><strong>New Balance</strong> has the widest range of any big brand, from 2A to 6E on some models such as the <a href="/shoe-reviews/new-balance-990-review/">990</a> and 813.</li>
          <li><strong>Brooks</strong> offers most running shoes in narrow, medium, wide and extra wide (men's D, 2E, 4E; women's B, D, 2E).</li>
          <li><strong>ASICS</strong> sells key models in 2E and 4E for men and D for women.</li>
          <li><strong>Hoka</strong> lists Regular, Wide and X-Wide on popular models.</li>
          <li><strong>European brands</strong> often use their own fit labels instead of US letters. German brands, for example, commonly use letters such as G (normal) and H or K (wider). Look up the brand's own chart for those. Birkenstock, for instance, sells Narrow and Regular; the <a href="/birkenstock-size-chart/">Birkenstock width table in mm</a> shows both.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Supportive shoes that come in wide widths",
      ids: [["newBalance990", "Widths from narrow to extra wide"], ["nb990Marblehead", "Same 990, another colorway"], ["brooksAdrenaline", "Stability shoe in 2E and 4E"], ["newBalance928", "Motion control, wide options"]],
      all: ["/best-shoes-for-wide-flat-feet/", "See every pick in Best Shoes for Wide Flat Feet &rarr;"]
    },
    faq: [
      { q: "What does 2E mean in shoes?", a: "2E (also written EE) is a wide width. In men's shoes it is one standard wide fit, two width steps (about 3/8 inch) wider than medium D. In women's shoes, 2E is extra wide." },
      { q: "Is D width wide or regular?", a: "It depends on the shoe. D is the regular (medium) width for men's shoes, and it is the wide width for women's shoes." },
      { q: "How much wider is each shoe width?", a: "On the Brannock system each width letter adds 3/16 of an inch, about 4.8 mm, at the ball of the foot. So medium D to wide 2E is about 3/8 inch (9.5 mm)." },
      { q: "Should I size up if my shoes feel tight across the toes?", a: "Usually not. Going half a size longer adds very little width. A wider width at your normal length is the better fix for a tight forefoot." },
      { q: "Can women wear men's shoes to get more width?", a: "Yes. A men's shoe in the equivalent size (subtract 1.5 from your US women's size) is cut for a men's medium D, which suits many women with wide feet. See our women's to men's size conversion page." }
    ],
    sources: [SRC.brannock, SRC.bigfeet]
  },

  // ===================================================================
  {
    lang: "en",
    path: "kids-shoe-size-chart",
    crumbs: [{ name: "Shoe Size Chart", path: "shoe-size-conversion-chart/" }],
    crumbName: "Kids' Shoe Size Chart",
    date: DATE,
    title: "Kids' Shoe Size Chart by Foot Length (US, UK, EU, cm)",
    description: "Kids' shoe size chart by foot length in inches and cm, with US, UK and EU sizes for toddlers, little kids and big kids, plus how much growing room to leave.",
    eyebrow: "Sizing tool",
    h1: "Kids' Shoe Size Chart by Foot Length: Toddler, Little Kid and Big Kid",
    lede: "Measure your child's foot in centimeters or inches, find the row, and you have their US, UK and EU size. Then add growing room, which matters more than the exact number.",
    sections: [
      {
        id: "how-to-measure", h2: "How to measure a child's foot",
        html: `        <ol>
          <li>Have your child stand on a sheet of paper with their full weight on the foot, heel against a wall.</li>
          <li>Mark the tip of the longest toe. It isn't always the big toe.</li>
          <li>Measure from the wall to the mark. Do both feet and use the longer one.</li>
          <li>Find that length in the charts below. If it falls between two rows, choose the bigger size.</li>
        </ol>
        <p>Measure late in the day, when feet are at their largest, and with the socks they'll wear.</p>`
      },
      {
        id: "toddler", h2: "Toddler sizes (1C&ndash;10C)", toc: "Toddler sizes",
        html: `        <p>"C" stands for child. Toddler sizes cover roughly the first walking shoes up to about age four. Crocs uses C and J sizes with its own lengths; see <a href="/crocs-size-chart/">kids' Crocs sizes in cm</a>.</p>
${kidsTable("toddler", "en", KIDS_HEAD)}`
      },
      {
        id: "little-kid", h2: "Little kid sizes (10.5C&ndash;3Y)", toc: "Little kid sizes",
        html: `        <p>After 13.5C the scale restarts at 1Y ("youth"). There is no size 14C.</p>
${kidsTable("little", "en", KIDS_HEAD)}`
      },
      {
        id: "big-kid", h2: "Big kid sizes (3.5Y&ndash;7Y)", toc: "Big kid sizes",
        html: `        <p>Big kid sizes line up with adult sizing. A 7Y is about a US men's 7 or a US women's 8.5. The <a href="/youth-to-womens-shoe-size/">youth to women's size chart</a> lists every step from 3.5Y to 7Y.</p>
${kidsTable("big", "en", KIDS_HEAD)}
        <p class="muted">Foot lengths are from Nike's published kids' chart. Other brands land within about half a size of these numbers, so check the brand's own chart when your child is between rows.</p>`
      },
      {
        id: "room", h2: "How much growing room to leave",
        html: `        <p>Aim for about 1 to 1.5 cm (roughly a thumb's width, or 1/2 inch) between the longest toe and the end of the shoe when your child stands. Less than that and the shoe is already too small. Much more and the heel slips, the child trips more, and the arch support in the shoe sits in the wrong place.</p>
        <p>Re-measure often. As a rough guide, check every 2 to 3 months for toddlers, every 4 months for preschoolers, and every 4 to 6 months for school-age kids. Many children won't tell you a shoe is tight.</p>`
      },
      {
        id: "flat-feet", h2: "If your child has flat feet",
        html: `        <p>Flat feet are normal in young children. According to the American Academy of Orthopaedic Surgeons, many kids don't develop an arch until age 5 or later, and a flexible flatfoot that doesn't hurt needs no treatment. See a doctor if there's pain, a stiff foot, or a flatfoot that gets worse.</p>
        <p>If your child has tired or achy feet, a shoe with a firm heel counter, a sole that only bends at the toes, and a removable insole is a good starting point. Our <a href="/guides/flat-feet-in-children/">guide to flat feet in children</a> covers what's normal, and the <a href="/best-kids-shoes-for-flat-feet/">kids' shoes roundup</a> has specific picks.</p>`
      }
    ],
    shop: {
      h2: "Supportive shoes for kids",
      ids: [["asicsGt1000Kids", "Big kids, stability"], ["nb888Kids", "Hook-and-loop, cushioned"]],
      all: ["/best-kids-shoes-for-flat-feet/", "See every pick in Best Kids' Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What is the difference between C and Y in kids' shoe sizes?", a: "C means child (toddler and little kid sizes, up to 13.5C). Y means youth (from 1Y up). After 13.5C the next size is 1Y, not 14C." },
      { q: "What size is a 7-year-old's shoe?", a: "Many 7-year-olds wear around 13C to 2Y, but feet vary a lot at the same age. Measure the foot and use the chart instead of going by age." },
      { q: "How much room should kids' shoes have?", a: "About 1 to 1.5 cm (roughly half an inch, or a thumb's width) between the longest toe and the end of the shoe while standing." },
      { q: "Do big kid sizes convert to adult sizes?", a: "Yes. Big kid sizes are about the same as US men's sizes (a 5Y is about a men's 5) and about 1.5 below US women's (a 5Y is about a women's 6.5)." },
      { q: "Is it bad to buy kids' shoes a size too big?", a: "One size too big lets the heel slip and moves the arch support out of place. A little growing room is good, but buy for the foot they have now plus about 1 to 1.5 cm." }
    ],
    sources: [SRC.nikeKids, SRC.aaosKids]
  },

  // ===================================================================
  {
    lang: "en",
    path: "womens-to-mens-shoe-size-conversion",
    crumbs: [{ name: "Shoe Size Chart", path: "shoe-size-conversion-chart/" }],
    crumbName: "Women's to Men's Size Conversion",
    date: DATE,
    title: "Women's to Men's Shoe Size Conversion Chart (US, UK, EU)",
    description: "Convert women's shoe sizes to men's and back: subtract 1.5 in US sizing. Full chart with UK and EU, and how width changes when you switch.",
    eyebrow: "Sizing tool",
    h1: "Women's to Men's Shoe Size Conversion Chart",
    lede: "In US sizing, a men's shoe is 1.5 sizes smaller than the women's shoe for the same foot. A women's 9 is a men's 7.5. UK and EU sizes don't change between men's and women's on most unisex charts.",
    sections: [
      {
        id: "rule", h2: "The quick rule",
        html: `        <ul>
          <li><strong>Women's to men's (US):</strong> subtract 1.5. Women's 8 = men's 6.5.</li>
          <li><strong>Men's to women's (US):</strong> add 1.5. Men's 10 = women's 11.5.</li>
          <li><strong>UK and EU:</strong> usually the same number for men and women. Some brands, including Nike, use one unisex UK scale. A few UK brands label women's half a size differently, so check the listing.</li>
        </ul>
        <p>Some brands use a 1-size or 2-size difference instead of 1.5, especially for sneakers marked "unisex". If a listing shows both men's and women's sizes, trust the listing. For big kids' sizes, see <a href="/youth-to-womens-shoe-size/">converting a Y size to women's</a>.</p>`
      },
      {
        id: "chart", h2: "Full conversion chart",
        html: `${womensToMensTable("en", ["US women's", "US men's", "UK", "EU"])}
        <p class="muted">UK and EU columns match our main <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>. Where EU shows a range, brands split between the two numbers.</p>`
      },
      {
        id: "width", h2: "Width changes when you switch",
        html: `        <p>A women's medium is B. A men's medium is D. Both are cut for a medium foot of that length, but men's lasts tend to have more room at the heel and across the top of the foot, so the shoe often feels roomier overall.</p>
        <ul>
          <li><strong>Women with wide or flat feet:</strong> a men's shoe in the converted size is often the easiest way to get more volume, and men's models come in more wide widths (2E and 4E) than women's.</li>
          <li><strong>Men with narrow feet:</strong> a women's shoe in the converted size can fit a narrow heel better.</li>
          <li><strong>Heel slip</strong> is the most common problem when women switch to men's shoes. A <a href="/guides/how-to-lace-shoes-for-flat-feet/">heel-lock lacing pattern</a> usually fixes it.</li>
        </ul>
        <p>Not sure of your width? Use our <a href="/shoe-width-chart/">shoe width chart and calculator</a>.</p>`
      },
      {
        id: "unisex", h2: "Shoes sold in unisex or men's sizes",
        html: `        <p>Several shoes people with flat feet like are sold in unisex sizing, usually listed in men's sizes or EU sizes:</p>
        <ul>
          <li><strong>Recovery slides</strong> such as the <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a> often list both scales on the box. Check which one the listing uses.</li>
          <li><strong>Birkenstock</strong> uses EU sizes for everyone. See the <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona review</a>.</li>
          <li><strong>Clogs</strong> like the Dansko Professional use EU sizing for men and women. See the <a href="/best-shoes-for-nurses-with-flat-feet/">best shoes for nurses</a>. Crocs prints both scales, such as M7/W9, with a gap of 2; see <a href="/crocs-size-chart/">men's and women's Crocs sizes</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Popular picks sold in unisex sizing",
      ids: [["oofosOoahh", "Recovery slide"], ["birkenstockArizona", "EU-sized sandal"]],
      all: ["/best-sandals-for-flat-feet/", "See every pick in Best Sandals for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What is a women's 8 in men's shoes?", a: "A US women's 8 is about a US men's 6.5. UK about 5.5, EU about 39." },
      { q: "What is a men's 9 in women's shoes?", a: "A US men's 9 is about a US women's 10.5. UK 8, EU 42." },
      { q: "Is it always 1.5 sizes between men's and women's?", a: "In US sizing, 1.5 is the standard difference and most brands use it. Some sneaker brands use 1 or 2, so check the brand's chart if the listing doesn't show both scales." },
      { q: "Are men's shoes wider than women's?", a: "At the medium width, both are made for a medium foot, but men's lasts often have more room at the heel and over the top of the foot, and they come in more wide options." },
      { q: "Do EU sizes differ between men and women?", a: "Usually not. EU sizing is based on the length of the shoe, so EU 40 is EU 40 for anyone. Fit can still differ because the shoes are built on different lasts." }
    ]
  },

  // ===================================================================
  {
    lang: "en",
    path: "guides/how-to-measure-your-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "How to Measure Your Feet",
    date: DATE,
    title: "How to Measure Your Feet at Home: Length, Width and Arch",
    description: "Measure your foot length, width and arch at home with paper, a pen and a ruler, then turn the numbers into your shoe size and width.",
    eyebrow: "Flat Feet Academy",
    h1: "How to Measure Your Feet at Home: Length, Width and Arch",
    lede: "You need a sheet of paper, a pen, a ruler and five minutes. You'll get your true length, your width letter, and a quick read on your arch type, which is more than most shoe store visits give you.",
    sections: [
      {
        id: "length", h2: "Step 1: Measure length",
        html: `        <ol>
          <li>Tape a sheet of paper to a hard floor with one short edge against a wall.</li>
          <li>Stand on it with your heel touching the wall and your weight evenly on both feet. Wear the socks you'll wear with the shoes.</li>
          <li>Have someone mark the tip of your longest toe, with the pen held straight up. If you're alone, put a book flat against your toes and mark its edge.</li>
          <li>Measure from the wall edge to the mark in centimeters or inches.</li>
          <li>Repeat for the other foot. Use the longer foot for sizing.</li>
        </ol>`
      },
      {
        id: "width", h2: "Step 2: Measure width",
        html: `        <p>Standing on the same sheet, mark both sides of the widest part of your forefoot, usually across the joints at the base of your big toe and little toe. Measure straight across between the marks, not around the foot.</p>
        <p>Then put both numbers into our <a href="/shoe-width-chart/">shoe width calculator</a>. It tells you whether you're narrow, medium, wide or extra wide for your length.</p>`
      },
      {
        id: "arch", h2: "Step 3: Check your arch",
        html: `        <p>Wet the sole of your foot, stand normally on a piece of cardboard or a dark paper bag for a few seconds, then step off.</p>
        <ul>
          <li><strong>You see almost the whole foot:</strong> low arch or flat foot.</li>
          <li><strong>A clear curve on the inside, about half the width filled in:</strong> medium arch.</li>
          <li><strong>Only the heel and forefoot, joined by a thin strip:</strong> high arch.</li>
        </ul>
        <p>Our full <a href="/guides/how-to-tell-if-you-have-flat-feet/">flat feet test</a> adds two more checks, including whether your flat foot is flexible or rigid.</p>`
      },
      {
        id: "convert", h2: "Step 4: Turn the numbers into a size",
        html: `        <ul>
          <li><strong>Length to size:</strong> use the <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>. It covers US, UK, EU and cm. If the label shows only a JP or cm number, use the <a href="/japanese-shoe-size-to-us/">JP to US converter</a>.</li>
          <li><strong>Width to letter:</strong> use the <a href="/shoe-width-chart/">shoe width chart</a>.</li>
          <li><strong>Children:</strong> use the <a href="/kids-shoe-size-chart/">kids' shoe size chart</a> and add 1 to 1.5 cm of growing room. For the soccer field, see <a href="/best-soccer-cleats-for-flat-feet/">wide and orthotic-friendly cleats</a>.</li>
          <li><strong>Switching between men's and women's:</strong> see the <a href="/womens-to-mens-shoe-size-conversion/">women's to men's conversion</a>.</li>
        </ul>`
      },
      {
        id: "tips", h2: "Tips that matter more with flat feet",
        html: `        <ul>
          <li><strong>Measure standing, late in the day.</strong> Feet swell during the day, and a flat arch lengthens and widens under body weight.</li>
          <li><strong>Measure both feet.</strong> A difference of a few millimeters is normal. Always fit the larger foot.</li>
          <li><strong>Leave room.</strong> Shoes should have about a thumb's width (1 to 1.5 cm) beyond your longest toe.</li>
          <li><strong>Bring your orthotic.</strong> If you use one, try shoes with it in. A firm insert can take up half a size of volume.</li>
          <li><strong>Re-measure every year or two.</strong> Adult feet can lengthen and widen over time, especially if the arch is gradually flattening.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Shoes that come in several widths",
      ids: [["newBalance990", "Narrow to extra wide"], ["nb990Marblehead", "Same 990, another colorway"], ["brooksAdrenaline", "Stability, wide options"], ["superfeetGreen", "Arch support for any shoe"]],
      all: ["/best-shoes-for-wide-flat-feet/", "See every pick in Best Shoes for Wide Flat Feet &rarr;"]
    },
    faq: [
      { q: "Should I measure my feet sitting or standing?", a: "Standing, with your weight on the foot. A flat arch spreads under load, so a seated measurement can be several millimeters too small." },
      { q: "What time of day should I measure my feet?", a: "In the late afternoon or evening, when feet are at their largest after a day of walking and standing." },
      { q: "What if my feet are different sizes?", a: "That's common. Buy for the larger foot and use an insole or thicker sock to take up space on the smaller side if needed." },
      { q: "Do I need a Brannock device?", a: "No. Paper, a pen and a ruler measured carefully give you numbers that are just as useful, and you can convert them with our size and width charts." }
    ]
  },

  // ===================================================================
  {
    lang: "en",
    path: "guides/supination-vs-overpronation",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Supination vs. Overpronation",
    date: DATE,
    title: "Supination vs. Overpronation: How to Tell Which You Have",
    description: "Supination (underpronation) and overpronation explained: how each one looks, how to check your shoes and footprint, and which type of shoe each one needs.",
    eyebrow: "Flat Feet Academy",
    h1: "Supination vs. Overpronation: How to Tell Which You Have",
    lede: "Pronation is the normal inward roll of the foot as it lands. Overpronation is too much of it, which is common with flat feet. Supination, also called underpronation, is too little, which is more common with high arches. They need opposite kinds of shoe.",
    sections: [
      {
        id: "definitions", h2: "Pronation, overpronation and supination",
        html: `        <p>When your heel lands, the foot rolls slightly inward. That roll, called pronation, flattens the arch a little and spreads the impact. It's normal and it's useful.</p>
        <ul>
          <li><strong>Overpronation:</strong> the foot keeps rolling inward past neutral. The arch collapses, the ankle tips in, and the lower leg rotates inward. Most people with flat feet overpronate.</li>
          <li><strong>Supination (underpronation):</strong> the foot stays on its outer edge and barely rolls in. Impact isn't spread well, and you push off from the outer toes. This is more common with high, rigid arches.</li>
        </ul>`
      },
      {
        id: "compare", h2: "Side by side",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col"></th><th scope="col">Overpronation</th><th scope="col">Supination (underpronation)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Arch type</strong></td><td>Usually low or flat</td><td>Usually high and rigid</td></tr>
              <tr><td><strong>Shoe wear</strong></td><td>Inner edge of the heel and under the big toe</td><td>Outer edge, along the whole length</td></tr>
              <tr><td><strong>Shoe on a table</strong></td><td>Heel counter tilts inward</td><td>Heel counter tilts outward</td></tr>
              <tr><td><strong>From behind, standing</strong></td><td>Ankles lean in</td><td>Ankles lean out</td></tr>
              <tr><td><strong>Common complaints</strong></td><td>Arch and heel pain, shin splints, inner knee pain</td><td>Ankle sprains, outer foot pain, IT band and outer knee pain</td></tr>
              <tr><td><strong>Shoe type</strong></td><td>Stability or motion control</td><td>Neutral with plenty of cushioning</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "check", h2: "How to check yourself",
        html: `        <ol>
          <li><strong>Look at an old pair.</strong> Put your most-worn shoes on a table at eye level and look from behind. An inward lean and inner-edge wear point to overpronation. An outward lean and outer-edge wear point to supination. Most people wear the outer heel a little on landing, so look at the forefoot too. See <a href="/guides/how-to-read-shoe-wear-patterns/">how to read shoe wear patterns</a>.</li>
          <li><strong>Do the wet test.</strong> A full, wide footprint suggests a low arch and overpronation. A footprint with only a thin outer strip between heel and forefoot suggests a high arch and supination.</li>
          <li><strong>Film yourself.</strong> Record your feet from behind on a phone while you walk or jog on a treadmill, then play it back in slow motion. Watch which way the ankle bends after the heel lands.</li>
        </ol>`
      },
      {
        id: "shoes", h2: "Which shoes help each one",
        html: `        <p><strong>Overpronation:</strong> a stability shoe with a firmer medial post or guide rails, a firm heel counter, and a broad base. Our <a href="/best-shoes-for-overpronation/">best shoes for overpronation</a> covers the main options, and the <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral guide</a> explains the categories.</p>
        <p><strong>Supination:</strong> a neutral shoe with soft, generous cushioning and a flexible forefoot. Avoid stability and motion control shoes. Their medial support pushes the foot further onto its outer edge. A max-cushion neutral shoe like the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> is a typical choice.</p>
        <div class="callout">
          <strong>Flat feet and supination together?</strong>
          It's uncommon, but it happens. If your shoes wear on the outside even though your arch is low, don't assume you need a stability shoe. A gait check by a physical therapist or a running store with a treadmill is worth it.
        </div>`
      }
    ],
    shop: {
      h2: "One shoe for each pattern",
      ids: [["brooksAdrenaline", "Overpronation: guided stability"], ["hokaBondi", "Supination: neutral, max cushion"], ["brooksGhostMax", "Supination: neutral rocker"]],
      all: ["/best-shoes-for-overpronation/", "See every pick in Best Shoes for Overpronation &rarr;"]
    },
    faq: [
      { q: "Is supination the same as underpronation?", a: "Yes. In shoe and running contexts the two terms are used for the same thing: the foot rolls inward too little after landing and stays on its outer edge." },
      { q: "Can you have flat feet and supinate?", a: "It's uncommon but possible. Check your shoe wear and gait rather than assuming. If your shoes wear on the outer edge, a stability shoe is probably the wrong choice." },
      { q: "Is overpronation or supination worse?", a: "Neither is worse in general. Each one shifts stress to different places. Overpronation loads the arch, inner shin and inner knee. Supination loads the outer ankle and outer leg and absorbs shock less well." },
      { q: "Should a supinator wear stability shoes?", a: "No. Stability shoes add support on the inner side, which pushes a supinating foot further outward. Supinators do better in cushioned neutral shoes." }
    ]
  },

  // ===================================================================
  {
    lang: "en",
    path: "guides/posterior-tibial-tendon-dysfunction",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Adult-Acquired Flatfoot (PTTD)",
    date: DATE,
    title: "Adult-Acquired Flatfoot (PTTD): Signs, Stages and Treatment",
    description: "PTTD (progressive collapsing foot deformity) is the main cause of flat feet that start in adulthood. Signs, home checks, stages and treatment.",
    eyebrow: "Flat Feet Academy",
    h1: "Adult-Acquired Flatfoot (PTTD): Signs, Stages and Treatment",
    lede: "If your arch has been dropping in adulthood, especially on one side, and the inside of your ankle hurts, the cause is often the posterior tibial tendon. It's very treatable when caught early, which is why it's worth knowing the signs.",
    sections: [
      {
        id: "what", h2: "What it is",
        html: `        <p>The posterior tibial tendon runs behind the bump on the inside of your ankle and attaches under the arch. It's one of the main structures holding the arch up. When it becomes inflamed, stretched or torn, the arch gradually collapses, the heel tips outward and the forefoot points out.</p>
        <p>Doctors used to call this posterior tibial tendon dysfunction (PTTD) or adult-acquired flatfoot deformity. The current term is <strong>progressive collapsing foot deformity (PCFD)</strong>, because the tendon is only one part of it. The spring ligament and other supports of the arch are stretched as well.</p>
        <p>This is different from the flat feet many people are born with. A lifelong, painless flat foot is not PTTD.</p>`
      },
      {
        id: "risk", h2: "Who gets it",
        html: `        <p>According to the American Academy of Orthopaedic Surgeons, it's more common in:</p>
        <ul>
          <li>women and people over 40</li>
          <li>people with obesity, diabetes or high blood pressure</li>
          <li>people who often wear unsupportive footwear such as sandals</li>
          <li>people with a family history of the condition, or after an injury such as a fall or a high-impact sports overload</li>
        </ul>`
      },
      {
        id: "signs", h2: "Signs to look for",
        html: `        <ul>
          <li>Pain and swelling along the inside of the ankle and foot, often before the foot looks any different.</li>
          <li>Pain and weakness when standing or walking for a long time, and difficulty pushing off.</li>
          <li>An arch that is visibly lower than it used to be, or lower on one side than the other.</li>
          <li>Later on, pain on the outside of the ankle, as the heel shifts outward and pinches against the ankle bone.</li>
        </ul>
        <h3>Two checks a doctor will do</h3>
        <ul>
          <li><strong>Single-leg heel raise:</strong> stand on the affected foot alone and rise onto your toes. Not being able to, or the heel not turning inward as you rise, points to a tendon problem.</li>
          <li><strong>Too-many-toes sign:</strong> looking at your feet from behind, someone can see more of the little toes on the affected side because the forefoot has swung outward.</li>
        </ul>
        <p>The diagnosis is confirmed with weight-bearing X-rays, sometimes with an MRI or CT scan as well.</p>`
      },
      {
        id: "stages", h2: "Stages",
        html: `        <p>The classic staging system (Johnson and Strom, later extended by Myerson) describes four stages:</p>
        <ol>
          <li><strong>Stage 1:</strong> the tendon is inflamed and painful but still works. The foot shape is normal.</li>
          <li><strong>Stage 2:</strong> the tendon is damaged and the arch has started to collapse, but the foot is still flexible. Most people are here by the time they see a doctor.</li>
          <li><strong>Stage 3:</strong> the deformity is fixed (rigid) and the hindfoot joints are often arthritic.</li>
          <li><strong>Stage 4:</strong> the ankle joint is affected too.</li>
        </ol>
        <p>Newer systems describe the deformity by its separate parts instead of one stage, but the message is the same: the earlier it's treated, the more options there are.</p>`
      },
      {
        id: "treatment", h2: "Treatment",
        html: `        <p>Most people improve without surgery, though AAOS notes that symptoms can take more than three months to settle. Typical non-surgical care includes:</p>
        <ul>
          <li><strong>Activity changes:</strong> less high-impact exercise, more cycling or swimming, and weight loss where relevant.</li>
          <li><strong>Orthotics:</strong> over-the-counter arch supports for mild cases, custom orthotics for moderate to severe deformity. See <a href="/guides/custom-vs-otc-orthotics/">custom vs. OTC orthotics</a>.</li>
          <li><strong>Braces:</strong> a lace-up ankle brace for mild to moderate cases, and custom braces for stiff or severe ones.</li>
          <li><strong>A walking boot or cast for 6 to 8 weeks</strong>, usually only when other measures haven't worked.</li>
          <li><strong>Physical therapy</strong> to strengthen the tendon and stretch the calf and Achilles.</li>
          <li><strong>Ice and anti-inflammatory medicines</strong> for pain. They don't change the foot's shape.</li>
        </ul>
        <p>Surgery is considered when pain continues after several months of proper treatment. Depending on the stage, it can mean cleaning up the tendon, transferring a nearby tendon, lengthening the calf, repairing the spring ligament, re-aligning the heel bone, or fusing stiff joints. Recovery usually takes six months or more.</p>
        <div class="callout">
          <strong>See a doctor early</strong>
          A newly flattening arch with inner-ankle pain is not something to self-manage for months. Stage 1 and 2 respond well to non-surgical care. Waiting until the foot is rigid limits the options.
        </div>`
      },
      {
        id: "shoes", h2: "Shoes and supports while you recover",
        html: `        <p>Footwear doesn't fix the tendon, but it reduces the load on it. Look for a firm heel counter, a stable, wide base, real medial support and a removable insole so an orthotic fits. Avoid flat, unstructured shoes and flip-flops. Our <a href="/best-shoes-for-overpronation/">overpronation picks</a> and <a href="/best-insoles-for-flat-feet/">insole picks</a> meet those criteria.</p>`
      }
    ],
    shop: {
      h2: "Supportive basics doctors often suggest trying",
      ids: [["powerstepPinnacle", "Semi-rigid arch support"], ["brooksAddictionWalker2", "Motion-control walking shoe"], ["asicsGelKayano", "Firm stability shoe"]],
      all: ["/best-insoles-for-flat-feet/", "See every pick in Best Insoles for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Can posterior tibial tendon dysfunction heal on its own?", a: "Early stages often settle with rest, orthotics, a brace and physical therapy, but it rarely improves if you simply carry on as normal. Untreated, the arch tends to keep collapsing." },
      { q: "Is PTTD the same as flat feet?", a: "No. PTTD is one cause of flat feet that develop in adulthood. Most people with flat feet were born with them and don't have PTTD." },
      { q: "What is the single-leg heel raise test?", a: "You stand on one foot and rise onto your toes. People with posterior tibial tendon problems often can't do it, or their heel doesn't turn inward as they rise." },
      { q: "How long does recovery take?", a: "Non-surgical care often takes three months or more to settle symptoms. After surgery, it usually takes six months or more before pain is much better." },
      { q: "What shoes are best for PTTD?", a: "Shoes with a firm heel counter, a wide stable base, medial support and room for an orthotic. Stability and motion-control shoes are common choices. Avoid flat, flexible shoes and flip-flops." }
    ],
    sources: [SRC.aaosPcfd, SRC.hssPttd]
  },

  // ===================================================================
  {
    lang: "en",
    path: "guides/can-flat-feet-be-corrected",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Can Flat Feet Be Corrected?",
    date: DATE,
    title: "Can Flat Feet Be Corrected? What Works for Kids and Adults",
    description: "Can flat feet be fixed? What happens in children, what exercises, orthotics and shoes can and can't do in adults, and when surgery is considered.",
    eyebrow: "Flat Feet Academy",
    h1: "Can Flat Feet Be Corrected? What Works for Kids and Adults",
    lede: "Short answer: in young children the arch often develops on its own. In adults, exercises, orthotics and shoes rarely change the shape of the foot, but they can make flat feet comfortable. Only surgery changes the structure, and that's for painful cases.",
    sections: [
      {
        id: "children", h2: "In children: usually no correction is needed",
        html: `        <p>Almost all babies and toddlers have flat-looking feet. The American Academy of Orthopaedic Surgeons notes that many children don't develop an arch until age 5 or later, and some never do. A flexible flatfoot that doesn't hurt needs no treatment.</p>
        <p>Special shoes and inserts haven't been shown to create an arch in children. They can help a child whose feet ache. See a doctor if there's pain, a stiff foot, a tight heel cord, or a flatfoot on only one side. More in our <a href="/guides/flat-feet-in-children/">flat feet in children guide</a>.</p>`
      },
      {
        id: "adults", h2: "In adults: you can fix the symptoms, not the shape",
        html: `        <p>An adult's bones and ligaments are set. Nothing non-surgical reliably rebuilds an arch. But most people with flat feet don't need a new arch. They need their feet to stop hurting, and that is very achievable.</p>
        <p>One exception is worth knowing: an arch that is newly collapsing in adulthood, often with pain on the inside of the ankle. That can be <a href="/guides/posterior-tibial-tendon-dysfunction/">posterior tibial tendon dysfunction</a>, and early treatment can stop it getting worse.</p>`
      },
      {
        id: "what-works", h2: "What each option can and can't do",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Option</th><th scope="col">What it can do</th><th scope="col">What it can't do</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Foot exercises</strong> (short-foot, towel curls, heel raises)</td><td>Strengthen the small muscles that support the arch. Small studies show better arch control and less fatigue.</td><td>Permanently change the bones or ligaments.</td></tr>
              <tr><td><strong>Calf stretching</strong></td><td>Reduce strain on the arch when a tight calf is part of the problem, which is common.</td><td>Lift the arch on its own.</td></tr>
              <tr><td><strong>Orthotics and insoles</strong></td><td>Support the arch while you wear them, reduce pain and fatigue. AAOS notes over-the-counter supports usually work as well as custom ones for kids.</td><td>Train the foot into a new shape. The effect stops when you take them out.</td></tr>
              <tr><td><strong>Stability shoes</strong></td><td>Limit excess inward roll and spread load more evenly.</td><td>Change the foot's structure.</td></tr>
              <tr><td><strong>Weight loss</strong></td><td>Reduce load on the arch and tendons, which often reduces pain.</td><td>Rebuild an arch that has already collapsed.</td></tr>
              <tr><td><strong>Surgery</strong></td><td>Re-align bones, repair or transfer tendons, or fuse joints in painful, progressive or rigid cases.</td><td>Come without real downsides. Recovery is long and it's reserved for cases where other options failed.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "plan", h2: "A realistic plan for painful flat feet",
        html: `        <ol>
          <li><strong>Get the right shoes first.</strong> A stable shoe with a firm heel counter is the single biggest change. Start with our <a href="/best-shoes-for-flat-feet/">best shoes for flat feet</a> or take the <a href="/shoe-finder/">shoe finder quiz</a>.</li>
          <li><strong>Add an arch support</strong> to the shoes you already own. See <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a>.</li>
          <li><strong>Do 10 minutes of exercises most days.</strong> Our <a href="/guides/flat-feet-exercises-and-stretches/">exercises and stretches routine</a> covers short-foot holds, heel raises and calf stretches.</li>
          <li><strong>Give it six to eight weeks.</strong> If pain isn't clearly better, see a podiatrist or physical therapist.</li>
        </ol>`
      },
      {
        id: "doctor", h2: "When to see a doctor",
        html: `        <ul>
          <li>One foot is flattening and the other isn't.</li>
          <li>Pain or swelling along the inside of the ankle.</li>
          <li>A stiff flat foot that doesn't form an arch when you stand on tiptoe.</li>
          <li>Pain that keeps you from walking or exercising normally, or that isn't improving with shoes and supports.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Tools for the routine above",
      ids: [["superfeetGreen", "Firm arch support"], ["strongtekSlantBoard", "Calf stretch"], ["mindBodhiToeSpacers", "Toe splay work"]],
      all: ["/best-foot-care-tools-for-flat-feet/", "See every pick in Best Foot-Care Tools for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Can flat feet be fixed with exercise?", a: "Exercise can strengthen the muscles that support the arch and reduce pain and fatigue, but it doesn't permanently change the shape of an adult foot." },
      { q: "Do orthotics permanently fix flat feet?", a: "No. Orthotics support the arch while you wear them. They're very useful for pain but they don't reshape the foot." },
      { q: "At what age is it too late to fix flat feet?", a: "In children, the arch usually develops by about age 6 to 10 if it's going to. In adults, the structure can only be changed with surgery, which is reserved for painful, progressive or rigid cases." },
      { q: "Do flat feet need to be corrected at all?", a: "Not if they don't hurt. Many people with flat feet never have problems. Treatment is for pain, fatigue or a foot that's getting worse." }
    ],
    sources: [SRC.aaosKids, SRC.aaosPcfd]
  },

  // ===================================================================
  {
    lang: "en",
    path: "guides/are-flip-flops-bad-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Are Flip-Flops Bad for Flat Feet?",
    date: DATE,
    title: "Are Flip-Flops Bad for Flat Feet? What to Wear Instead",
    description: "Why flat, thin flip-flops strain flat feet, what to look for in a supportive flip-flop or slide, and how to wear summer footwear without arch and heel pain.",
    eyebrow: "Flat Feet Academy",
    h1: "Are Flip-Flops Bad for Flat Feet? What to Wear Instead",
    lede: "Standard flat flip-flops are one of the worst everyday choices for flat feet. They have no arch support, no heel control, and your toes have to grip to keep them on. A supportive flip-flop or slide fixes most of that.",
    sections: [
      {
        id: "why", h2: "Why basic flip-flops are hard on flat feet",
        html: `        <ul>
          <li><strong>No arch support.</strong> A flat foam sole lets a low arch collapse fully with every step, which strains the plantar fascia and the posterior tibial tendon. Foam clogs raise the same question: <a href="/guides/are-crocs-good-for-flat-feet/">are Crocs good for flat feet?</a></li>
          <li><strong>No heel control.</strong> There's nothing to stop the heel rolling inward, so overpronation goes unchecked.</li>
          <li><strong>Toe gripping.</strong> To keep a thong on, your toes claw with every step. Over a day, that tires the small foot muscles and can irritate the forefoot.</li>
          <li><strong>A changed walking pattern.</strong> Gait studies of flip-flop wearers have found shorter strides and altered ankle motion compared with regular shoes.</li>
        </ul>
        <p>AAOS lists frequent use of non-supportive footwear such as sandals as one of the risk factors for <a href="/guides/posterior-tibial-tendon-dysfunction/">adult-acquired flatfoot</a>.</p>`
      },
      {
        id: "look-for", h2: "What a supportive flip-flop or slide needs",
        html: `        <ul>
          <li><strong>A contoured footbed</strong> with a visible arch, not a flat slab. Press the middle: it should feel firm. <a href="/guides/are-birkenstocks-good-for-flat-feet/">Birkenstock footbeds and flat feet</a> covers a well-known example.</li>
          <li><strong>A deep heel cup</strong> that cradles the heel and limits inward roll.</li>
          <li><strong>A sole that resists twisting.</strong> Hold the heel and toe and wring it like a towel. A good one barely twists.</li>
          <li><strong>A sole that bends only at the toes,</strong> not in the middle.</li>
          <li><strong>A secure upper.</strong> A slide or a sandal with a back strap means less toe gripping than a thong.</li>
          <li><strong>Seals and claims to check:</strong> the APMA Seal of Acceptance is a useful sign that a podiatrist panel reviewed the shoe, but read the listing to see which model and year it applies to.</li>
        </ul>`
      },
      {
        id: "how-to-wear", h2: "How to wear summer footwear without pain",
        html: `        <ul>
          <li><strong>Keep flat flip-flops for the pool and the shower.</strong> Short distances only.</li>
          <li><strong>Use a supportive slide or sandal for walking around.</strong> Our <a href="/best-sandals-for-flat-feet/">best sandals for flat feet</a> covers structured options with arch support.</li>
          <li><strong>Ease in.</strong> If you've spent the winter in supportive shoes, switch gradually over a week or two.</li>
          <li><strong>Watch for heel pain in the morning.</strong> It's an early sign of plantar fascia strain, and a common one after a summer in flat sandals.</li>
          <li><strong>For long walks or sightseeing,</strong> wear a supportive walking shoe. See <a href="/best-walking-shoes-flat-feet/">best walking shoes for flat feet</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Supportive alternatives to flat flip-flops",
      ids: [["oofosOoahh", "Recovery slide, contoured footbed"], ["birkenstockArizona", "Cork footbed with arch"]],
      all: ["/best-sandals-for-flat-feet/", "See every pick in Best Sandals for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Are flip-flops bad for flat feet?", a: "Flat, thin flip-flops are, for anything more than short wear: they give no arch support or heel control and make your toes grip. Flip-flops with a contoured arch and deep heel cup are a much better choice." },
      { q: "Are slides better than flip-flops for flat feet?", a: "Usually yes. A slide holds the foot without the toes gripping a thong, and many slides have a contoured footbed. Look for a firm arch and a heel cup." },
      { q: "Can flip-flops cause plantar fasciitis?", a: "They can contribute. Wearing unsupportive flip-flops for long periods increases strain on the plantar fascia, especially with flat feet. Morning heel pain is a common early sign." },
      { q: "Can I put an insole in flip-flops?", a: "Not really. There's nothing to hold an insole in place. Choose a flip-flop or slide with built-in arch support instead, or wear a sandal with a removable footbed." }
    ]
  },

  // =================== Russian (size cluster) ===================
  {
    lang: "ru",
    path: "ru/shoe-width-chart",
    crumbs: [{ name: "Таблица размеров обуви", path: "ru/shoe-size-conversion-chart/" }],
    crumbName: "Таблица полноты обуви",
    date: DATE,
    title: "Полнота обуви: таблица ширины стопы B, D, 2E, 4E в мм",
    description: "Таблица полноты (ширины) обуви для мужских и женских размеров в мм и дюймах: что значат B, D, 2E и 4E, и калькулятор, который определит вашу полноту по двум замерам.",
    eyebrow: "Инструмент подбора размера",
    h1: "Полнота обуви: что значат B, D, 2E и 4E в миллиметрах",
    lede: "Буквы полноты на американской обуви — это не прихоть бренда, а система: у средней стопы ширина составляет около 37,5% длины, а каждая следующая буква добавляет 3/16 дюйма (около 4,8 мм). Измерьте стопу дважды — и таблицы ниже покажут, какую полноту брать.",
    script: "/assets/js/width-calculator.js",
    sections: [
      {
        id: "calculator", h2: "Калькулятор полноты", toc: "Калькулятор полноты",
        html: `        <p>Измеряйте стоя: длину — от пятки до самого длинного пальца, ширину — по прямой в самом широком месте передней части стопы (обычно по косточкам у основания пальцев). Берите бо́льшую стопу.</p>
${WIDTH_CALC({ sex: "Обувь", men: "Мужская", women: "Женская", unit: "Единицы", cm: "Сантиметры", inches: "Дюймы", length: "Длина стопы", lengthPh: "напр. 26,5", width: "Ширина стопы", widthPh: "напр. 10,2", go: "Узнать полноту" })}
        <p class="muted">Калькулятор считает по тем же правилам, что и таблицы ниже. Колодки у брендов разные, поэтому результат — это полнота, с которой стоит начать примерку, а не гарантия.</p>`
      },
      {
        id: "how-widths-work", h2: "Как устроены буквы полноты",
        html: `        <p>В американской системе полнота растёт от узкой к широкой: AAAA, AAA, AA, A, B, C, D, E, EE, EEE, EEEE. Повторяющиеся буквы сокращают: EE пишут как 2E, EEEE — как 4E. На устройстве Brannock (металлический измеритель стопы в обувных магазинах США) каждый шаг между буквами — 3/16 дюйма, около 4,8 мм.</p>
        <p>Полнота привязана к длине. Мужской 46 размер в полноте D шире, чем 40 размер в той же полноте D. Поэтому правило «широкая стопа — это больше X см» не работает: нужны длина и ширина вместе.</p>
        <ul>
          <li><strong>Мужская средняя полнота — D.</strong> B — узкая, 2E — широкая, 4E — очень широкая.</li>
          <li><strong>Женская средняя полнота — B.</strong> 2A — узкая, D — широкая, 2E — очень широкая.</li>
          <li><strong>«M» или «Medium»</strong> в карточке товара означает D для мужской обуви и B для женской.</li>
          <li><strong>«W» и «XW»</strong> обычно означают 2E и 4E в мужской обуви и D и 2E в женской, но лучше сверяться с таблицей бренда.</li>
          <li><strong>Европейские бренды</strong> часто используют свои обозначения. У немецких производителей, например, встречаются буквы G (нормальная полнота) и H или K (шире). Для них смотрите таблицу конкретного бренда.</li>
        </ul>`
      },
      {
        id: "mens-chart", h2: "Мужская таблица полноты (мм и дюймы)",
        html: `        <p>Ширина стопы в самом широком месте для каждого американского мужского размера и полноты. Если ваш замер попадает между колонками, удобнее обычно бо́льшая полнота — особенно если вы будете носить ортопедическую стельку. Перевести US-размер в EU поможет <a href="/ru/shoe-size-conversion-chart/">таблица размеров обуви</a>.</p>
${mensWidthTable("ru", ["Размер US (муж.)", "Длина стопы", "B (узкая)", "D (средняя)", "2E (широкая)", "4E (очень широкая)"])}
        <p class="muted">Значения рассчитаны по правилам Brannock (D = 37,5% длины стопы, 3/16 дюйма на букву) и для размеров от 14 полностью совпадают с опубликованной таблицей 2bigfeet.com.</p>`
      },
      {
        id: "womens-chart", h2: "Женская таблица полноты (мм и дюймы)",
        html: `        <p>В женской обуви средняя полнота — B, поэтому при тех же пропорциях стопы буквы на две ступени ниже, чем в мужской.</p>
${womensWidthTable("ru", ["Размер US (жен.)", "Длина стопы", "2A (узкая)", "B (средняя)", "D (широкая)", "2E (очень широкая)"])}
        <p class="muted">Женские колодки отличаются между брендами сильнее мужских. Эти значения совпадают с распространёнными опубликованными таблицами (женский US 8 B — около 3,5 дюйма, 90 мм), но на границе колонок сверяйтесь с таблицей бренда.</p>`
      },
      {
        id: "flat-feet", h2: "Почему при плоскостопии полнота важнее",
        html: `        <p>Когда свод под нагрузкой опускается, стопа становится длиннее и шире. Замер стоя может оказаться на несколько миллиметров больше, чем сидя, поэтому всегда измеряйте стоя.</p>
        <ul>
          <li><strong>Брать размер больше — не решение.</strong> Полразмера длиннее добавляет лишь около 1,6 мм ширины, а шаг полноты — около 4,8 мм. Если жмёт в передней части, меняйте полноту, а не длину.</li>
          <li><strong>Стелька занимает место.</strong> Жёсткий супинатор поднимает стопу и заполняет объём обуви. Если вы между двумя полнотами и носите стельку — берите шире.</li>
          <li><strong>Стабилизирующие модели бывают широкими.</strong> Большинство популярных моделей выпускаются в мужских 2E и часто 4E и в женских D и 2E. См. наш <a href="/ru/best-shoes-for-flat-feet/">обзор лучшей обуви при плоскостопии</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Поддерживающая обувь в широких полнотах",
      ids: [["newBalance990", "Полноты от узкой до очень широкой"], ["brooksAdrenaline", "Стабилизация, полноты 2E и 4E"], ["newBalance928", "Контроль движения, широкие полноты"]],
      all: ["/ru/best-shoes-for-flat-feet/", "Все наши рекомендации &rarr;"]
    },
    faq: [
      { q: "Что означает 2E на обуви?", a: "2E (или EE) — широкая полнота. В мужской обуви это стандартная широкая полнота, на две ступени (около 9,5 мм) шире средней D. В женской обуви 2E — очень широкая полнота." },
      { q: "Полнота D — это широкая или обычная?", a: "Зависит от обуви: в мужской D — обычная (средняя) полнота, в женской — широкая." },
      { q: "На сколько отличаются соседние полноты?", a: "В системе Brannock каждая буква добавляет 3/16 дюйма, около 4,8 мм ширины в самом широком месте стопы. От D до 2E — около 9,5 мм." },
      { q: "Если обувь жмёт в пальцах, брать на размер больше?", a: "Обычно нет: более длинная обувь почти не становится шире. Лучше взять ваш обычный размер в большей полноте." },
      { q: "Может ли женщина носить мужскую обувь ради ширины?", a: "Да. Мужская модель в пересчитанном размере (американский женский размер минус 1,5) сшита под мужскую среднюю полноту D и подходит многим женщинам с широкой стопой. См. нашу таблицу перевода женских размеров в мужские." }
    ],
    sources: [SRC.brannock, SRC.bigfeet]
  },

  {
    lang: "ru",
    path: "ru/kids-shoe-size-chart",
    crumbs: [{ name: "Таблица размеров обуви", path: "ru/shoe-size-conversion-chart/" }],
    crumbName: "Размеры детской обуви",
    date: DATE,
    title: "Размеры детской обуви по длине стопы в см: таблица US, UK, EU",
    description: "Размеры детской обуви по длине стопы в см: US, UK и EU для малышей, дошкольников и школьников, плюс сколько оставлять на вырост.",
    eyebrow: "Инструмент подбора размера",
    h1: "Размеры детской обуви по длине стопы: таблица US, UK и EU",
    lede: "Измерьте стопу ребёнка в сантиметрах, найдите строку — и вы знаете его размер по системам US, UK и EU. Затем добавьте запас на вырост: он важнее точного номера.",
    sections: [
      {
        id: "how-to-measure", h2: "Как измерить стопу ребёнка",
        html: `        <ol>
          <li>Поставьте ребёнка на лист бумаги пяткой к стене, вес — на обе ноги.</li>
          <li>Отметьте кончик самого длинного пальца (это не всегда большой палец).</li>
          <li>Измерьте расстояние от стены до отметки. Измерьте обе стопы и берите большую.</li>
          <li>Найдите длину в таблицах ниже. Если она между строками — берите больший размер.</li>
        </ol>
        <p>Измеряйте ближе к вечеру, когда стопа максимальна, и в тех носках, с которыми будет носиться обувь.</p>`
      },
      {
        id: "toddler", h2: "Малыши (US 1C&ndash;10C)", toc: "Малыши",
        html: `        <p>«C» означает child (ребёнок). Эти размеры охватывают первую обувь примерно до 4 лет.</p>
${kidsTable("toddler", "ru", ["US", "UK", "EU", "Длина стопы (дюйм.)", "Длина стопы (см)"])}`
      },
      {
        id: "little-kid", h2: "Дошкольники (US 10.5C&ndash;3Y)", toc: "Дошкольники",
        html: `        <p>После 13.5C шкала начинается заново с 1Y (youth). Размера 14C нет.</p>
${kidsTable("little", "ru", ["US", "UK", "EU", "Длина стопы (дюйм.)", "Длина стопы (см)"])}`
      },
      {
        id: "big-kid", h2: "Школьники (US 3.5Y&ndash;7Y)", toc: "Школьники",
        html: `        <p>Подростковые размеры совпадают со взрослыми: 7Y — это примерно мужской US 7 или женский US 8.5 (EU 40).</p>
${kidsTable("big", "ru", ["US", "UK", "EU", "Длина стопы (дюйм.)", "Длина стопы (см)"])}
        <p class="muted">Длины стопы взяты из опубликованной детской таблицы Nike. У других брендов размеры обычно отличаются не больше чем на полразмера, поэтому, если ребёнок между строками, проверьте таблицу конкретного бренда.</p>`
      },
      {
        id: "room", h2: "Сколько оставлять на вырост",
        html: `        <p>Ориентируйтесь на 1–1,5 см (примерно ширина большого пальца взрослого) между самым длинным пальцем и носком обуви, когда ребёнок стоит. Меньше — обувь уже мала. Сильно больше — пятка выскальзывает, ребёнок чаще спотыкается, а поддержка свода оказывается не на своём месте.</p>
        <p>Перемеряйте часто: малышам — примерно раз в 2–3 месяца, дошкольникам — раз в 4 месяца, школьникам — раз в 4–6 месяцев. Многие дети не говорят, что обувь жмёт.</p>`
      },
      {
        id: "flat-feet", h2: "Если у ребёнка плоскостопие",
        html: `        <p>Плоская стопа у маленьких детей — норма. По данным Американской академии хирургов-ортопедов (AAOS), у многих детей свод формируется только к 5 годам или позже, а гибкое плоскостопие без боли лечить не нужно. К врачу стоит обратиться, если есть боль, стопа жёсткая или плоскостопие усиливается.</p>
        <p>Если у ребёнка устают или болят ноги, начните с обуви с жёстким задником, подошвой, которая сгибается только в области пальцев, и съёмной стелькой. Подробнее — в нашем <a href="/ru/guides/how-to-tell-if-you-have-flat-feet/">гиде о том, как распознать плоскостопие</a>.</p>`
      }
    ],
    shop: {
      h2: "Поддерживающая обувь для детей",
      ids: [["asicsGt1000Kids", "Школьники, стабилизация"], ["nb888Kids", "На липучке, с амортизацией"]],
      all: ["/ru/best-shoes-for-flat-feet/", "Все наши рекомендации &rarr;"]
    },
    faq: [
      { q: "Чем отличаются размеры C и Y на детской обуви?", a: "C (child) — размеры для малышей и дошкольников, до 13.5C. Y (youth) — от 1Y и выше. После 13.5C идёт 1Y, а не 14C." },
      { q: "Какой размер обуви у ребёнка 7 лет?", a: "Многие семилетние носят примерно 13C–2Y (EU 31–33,5), но разброс в одном возрасте большой. Измерьте стопу и пользуйтесь таблицей, а не возрастом." },
      { q: "Сколько места оставлять в детской обуви?", a: "Около 1–1,5 см между самым длинным пальцем и носком обуви, когда ребёнок стоит." },
      { q: "Как подростковые размеры переводятся во взрослые?", a: "Размеры Y примерно равны мужским американским (5Y — это мужской US 5) и на 1,5 меньше женских (5Y — это женский US 6.5)." },
      { q: "Можно ли покупать детскую обувь на размер больше?", a: "Обувь на целый размер больше даёт пятке выскальзывать и смещает поддержку свода. Небольшой запас нужен, но покупайте по текущей стопе плюс 1–1,5 см." }
    ],
    sources: [SRC.nikeKids, SRC.aaosKids]
  },

  {
    lang: "ru",
    path: "ru/womens-to-mens-shoe-size-conversion",
    crumbs: [{ name: "Таблица размеров обуви", path: "ru/shoe-size-conversion-chart/" }],
    crumbName: "Женские и мужские размеры",
    date: DATE,
    title: "Перевод женских размеров обуви в мужские: таблица US, UK, EU",
    description: "Как перевести женский размер обуви в мужской и обратно: в американской системе разница 1,5 размера. Полная таблица с UK и EU и что происходит с полнотой.",
    eyebrow: "Инструмент подбора размера",
    h1: "Перевод женских размеров обуви в мужские и обратно",
    lede: "В американской системе мужской размер на 1,5 меньше женского для той же стопы: женский US 9 — это мужской US 7.5. Европейский размер (EU) для мужчин и женщин на большинстве таблиц один и тот же.",
    sections: [
      {
        id: "rule", h2: "Простое правило",
        html: `        <ul>
          <li><strong>Женский → мужской (US):</strong> вычтите 1,5. Женский 8 = мужской 6.5.</li>
          <li><strong>Мужской → женский (US):</strong> прибавьте 1,5. Мужской 10 = женский 11.5.</li>
          <li><strong>EU и UK:</strong> обычно одинаковы для мужчин и женщин. Если в карточке товара указаны оба размера, верьте карточке.</li>
        </ul>
        <p>Некоторые бренды кроссовок с пометкой «унисекс» используют разницу в 1 или 2 размера вместо 1,5. Если сомневаетесь, ориентируйтесь на EU-размер или на длину стопы в сантиметрах — см. нашу <a href="/ru/shoe-size-conversion-chart/">таблицу размеров обуви</a>.</p>`
      },
      {
        id: "chart", h2: "Полная таблица",
        html: `${womensToMensTable("ru", ["US женский", "US мужской", "UK", "EU"])}
        <p class="muted">Колонки UK и EU совпадают с нашей основной таблицей размеров. Там, где у EU указан диапазон, бренды расходятся между двумя значениями.</p>`
      },
      {
        id: "width", h2: "Что меняется с полнотой",
        html: `        <p>Средняя женская полнота — B, средняя мужская — D. Обе рассчитаны на среднюю стопу своей длины, но мужские колодки обычно просторнее в пятке и в подъёме, поэтому мужская обувь часто ощущается свободнее.</p>
        <ul>
          <li><strong>Женщинам с широкой или плоской стопой</strong> мужская модель в пересчитанном размере — часто самый простой способ получить больше объёма. К тому же мужские модели чаще выпускают в широких полнотах 2E и 4E.</li>
          <li><strong>Мужчинам с узкой стопой</strong> женская модель может лучше держать узкую пятку.</li>
          <li><strong>Выскальзывание пятки</strong> — самая частая проблема, когда женщины переходят на мужскую обувь. Обычно её решает шнуровка с «петлёй» на последнем люверсе.</li>
        </ul>
        <p>Не знаете свою полноту? Воспользуйтесь нашей <a href="/ru/shoe-width-chart/">таблицей полноты обуви с калькулятором</a>.</p>`
      }
    ],
    shop: {
      h2: "Популярные модели с размерами унисекс",
      ids: [["oofosOoahh", "Шлёпанцы для восстановления"], ["birkenstockArizona", "Сандалии в EU-размерах"]],
      all: ["/ru/best-sandals-for-flat-feet/", "Все наши рекомендации &rarr;"]
    },
    faq: [
      { q: "Какой мужской размер соответствует женскому US 8?", a: "Женский US 8 — это примерно мужской US 6.5, UK 5.5, EU 39." },
      { q: "Какой женский размер соответствует мужскому US 9?", a: "Мужской US 9 — это примерно женский US 10.5, UK 8, EU 42." },
      { q: "Разница всегда 1,5 размера?", a: "В американской системе 1,5 — стандарт, и большинство брендов его используют. Некоторые производители кроссовок применяют 1 или 2, поэтому сверяйтесь с таблицей бренда." },
      { q: "Мужская обувь шире женской?", a: "В средней полноте обе рассчитаны на среднюю стопу, но мужские колодки обычно просторнее в пятке и подъёме, и у них больше широких вариантов." },
      { q: "Отличается ли EU-размер у мужчин и женщин?", a: "Обычно нет: EU-размер основан на длине обуви, поэтому 40 — это 40 для всех. Посадка всё равно может отличаться, потому что модели шьются на разных колодках." }
    ]
  },

  // =================== Batch 2 (2026-12-10) ===================
  {
    lang: "en",
    path: "foot-length-to-shoe-size",
    crumbs: [{ name: "Shoe Size Chart", path: "shoe-size-conversion-chart/" }],
    crumbName: "Foot Length to Shoe Size",
    date: DATE,
    title: "Foot Length to Shoe Size Chart (cm to EU, US, UK)",
    description: "Find your shoe size from your foot length in centimeters: a 0.5 cm chart from 22.5 to 32.5 cm with EU, US men's, US women's and UK sizes, plus a converter.",
    eyebrow: "Sizing tool",
    h1: "Foot Length to Shoe Size: Centimeter Chart for EU, US and UK",
    lede: "Measure your foot in centimeters, find the row, and read off your size in every system. It's the most reliable way to buy shoes online, because centimeters mean the same thing at every brand.",
    script: "/assets/js/size-calculator.js",
    sections: [
      {
        id: "converter", h2: "Converter",
        html: `        <p>Enter your foot length in centimeters (or a size you already know) to see every equivalent.</p>
${SIZE_CALC({ value: "Your measurement or size", ph: "e.g. 27", system: "In this system", cm: "CM (foot length)", usM: "US Men's", usW: "US Women's", go: "Convert" })}`
      },
      {
        id: "chart", h2: "Foot length to shoe size chart (22.5&ndash;32.5 cm)", toc: "Foot length chart",
        html: `        <p>Rows match our main <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>. Where a cell shows a range, brands split between the two sizes. Steps between that chart's rows are filled in from the rows on either side.</p>
${footLengthTable("en", ["Foot length", "EU", "US men's", "US women's", "UK"])}
        <p class="muted">US women's sizes are rarely made above about EU 47, so those cells are left blank.</p>`
      },
      {
        id: "measure", h2: "How to measure for this chart",
        html: `        <ol>
          <li>Stand on a sheet of paper with your heel against a wall, wearing the socks you'll wear.</li>
          <li>Mark the tip of your longest toe and measure from the wall in centimeters.</li>
          <li>Measure both feet and use the longer one.</li>
          <li>If you land between two rows, choose the larger size.</li>
        </ol>
        <p>Full instructions, including width and arch type: <a href="/guides/how-to-measure-your-feet/">how to measure your feet at home</a>.</p>`
      },
      {
        id: "foot-vs-insole", h2: "Foot length vs. insole length",
        html: `        <p>Some brand charts list the length of the shoe's insole instead of the foot. An insole is normally about 1 to 1.5 cm longer than the foot it fits, because you need room in front of the toes. If a listing gives "insole length", add about 1 cm to your foot length before comparing.</p>
        <p>Japanese and Mondopoint sizing (used for ski boots and many Asian brands) are labeled directly in centimeters or millimeters of foot length, so you can use your measurement as is. To turn a JP number into a US size, see <a href="/japanese-shoe-size-to-us/">Japanese shoe sizes in US men's and women's</a>.</p>`
      },
      {
        id: "flat-feet", h2: "Tips for flat feet",
        html: `        <ul>
          <li><strong>Measure standing, in the evening.</strong> A flat arch lengthens under load, and feet swell during the day.</li>
          <li><strong>Plan for an orthotic.</strong> A firm insert uses some of the shoe's volume. If you're at the top of a row, go up a size.</li>
          <li><strong>Check width separately.</strong> Length doesn't tell you if a shoe will be wide enough. Use the <a href="/shoe-width-chart/">shoe width chart</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Supportive shoes with wide size ranges",
      ids: [["brooksAdrenaline", "Stability, many widths"], ["newBalance990", "Narrow to extra wide"], ["nb990Marblehead", "Same 990, another colorway"], ["hokaBondi", "Max cushion, wide option"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What shoe size is a 27 cm foot?", a: "A 27 cm foot is about EU 42, US men's 8.5 to 9, US women's 10 to 10.5, UK 7.5 to 8." },
      { q: "What shoe size is a 25 cm foot?", a: "A 25 cm foot is about EU 39, US men's 6.5, US women's 8, UK 5.5." },
      { q: "What size is a 29 cm foot?", a: "A 29 cm foot is about EU 45, US men's 11 to 11.5, UK 10 to 10.5." },
      { q: "Should I round my foot length up or down?", a: "Up. If your foot is between two rows, choose the larger size, especially if you'll wear thicker socks or an orthotic." },
      { q: "Is centimeter sizing the same at every brand?", a: "Your foot length in centimeters is the same everywhere, which is why it's the safest number to shop with. What changes is how each brand maps it to EU or US sizes, so check the brand's chart when you're between rows." }
    ]
  },

  {
    lang: "ru",
    path: "ru/foot-length-to-shoe-size",
    crumbs: [{ name: "Таблица размеров обуви", path: "ru/shoe-size-conversion-chart/" }],
    crumbName: "Размер обуви по длине стопы",
    date: DATE,
    title: "Размер обуви по длине стопы в см: таблица EU, RU, US, UK",
    description: "Как узнать размер обуви по длине стопы в сантиметрах: таблица от 22,5 до 32,5 см с европейским, российским, американским и британским размером, плюс конвертер.",
    eyebrow: "Инструмент подбора размера",
    h1: "Размер обуви по длине стопы: таблица в сантиметрах",
    lede: "Измерьте стопу в сантиметрах, найдите строку — и вы знаете свой размер во всех системах. Это самый надёжный способ покупать обувь онлайн: сантиметры одинаковы у любого бренда.",
    script: "/assets/js/size-calculator.js",
    sections: [
      {
        id: "converter", h2: "Конвертер",
        html: `        <p>Введите длину стопы в сантиметрах (или известный вам размер), чтобы увидеть все соответствия.</p>
${SIZE_CALC({ value: "Ваш замер или размер", ph: "напр. 27", system: "В этой системе", cm: "см (длина стопы)", usM: "US мужской", usW: "US женский", go: "Перевести" })}`
      },
      {
        id: "chart", h2: "Таблица: длина стопы и размер обуви (22,5&ndash;32,5 см)", toc: "Таблица по длине стопы",
        html: `        <p>Строки совпадают с нашей основной <a href="/ru/shoe-size-conversion-chart/">таблицей размеров обуви</a>. Там, где указан диапазон, бренды расходятся между двумя размерами. Промежуточные значения через 0,5 см рассчитаны по соседним строкам.</p>
${footLengthTable("ru", ["Длина стопы", "EU", "RU (≈ EU − 1)", "US муж.", "US жен.", "UK"])}
        <p class="muted">Российский размер обычно на единицу меньше европейского (EU 42 ≈ RU 41), но у разных фабрик бывают отличия. Женские американские размеры выше примерно EU 47 почти не выпускаются, поэтому эти ячейки пустые.</p>`
      },
      {
        id: "measure", h2: "Как измерить стопу для этой таблицы",
        html: `        <ol>
          <li>Встаньте на лист бумаги пяткой к стене, в тех носках, с которыми будете носить обувь.</li>
          <li>Отметьте кончик самого длинного пальца и измерьте расстояние от стены в сантиметрах.</li>
          <li>Измерьте обе стопы и берите бо́льшую.</li>
          <li>Если вы между двумя строками, выбирайте больший размер.</li>
        </ol>`
      },
      {
        id: "foot-vs-insole", h2: "Длина стопы и длина стельки — не одно и то же",
        html: `        <p>В некоторых таблицах брендов указана длина стельки, а не стопы. Стелька обычно на 1–1,5 см длиннее стопы, потому что перед пальцами нужен запас. Если в карточке товара указана «длина по стельке», прибавьте к длине стопы около 1 см и только потом сравнивайте.</p>`
      },
      {
        id: "flat-feet", h2: "Советы при плоскостопии",
        html: `        <ul>
          <li><strong>Измеряйте стоя и вечером.</strong> Под нагрузкой плоский свод удлиняет стопу, а к вечеру стопа отекает.</li>
          <li><strong>Учитывайте стельку.</strong> Жёсткий супинатор занимает часть объёма обуви. Если вы на верхней границе строки, берите размер больше.</li>
          <li><strong>Проверьте полноту отдельно.</strong> Длина не говорит, будет ли обувь достаточно широкой. Смотрите <a href="/ru/shoe-width-chart/">таблицу полноты обуви</a>.</li>
          <li><strong>Детям</strong> — отдельная <a href="/ru/kids-shoe-size-chart/">таблица размеров детской обуви</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Поддерживающая обувь с широкой размерной линейкой",
      ids: [["brooksAdrenaline", "Стабилизация, много полнот"], ["newBalance990", "От узкой до очень широкой"], ["hokaBondi", "Максимальная амортизация"]],
      all: ["/ru/best-shoes-for-flat-feet/", "Все наши рекомендации &rarr;"]
    },
    faq: [
      { q: "Какой размер обуви при длине стопы 27 см?", a: "Длина стопы 27 см — это примерно EU 42 (российский 41), US мужской 8.5–9, UK 7.5–8." },
      { q: "Какой размер при длине стопы 25 см?", a: "Длина стопы 25 см — это примерно EU 39 (российский 38), US женский 8, UK 5.5." },
      { q: "45 размер — это сколько сантиметров?", a: "EU 45 соответствует длине стопы около 29 см (российский 44)." },
      { q: "Как перевести европейский размер в российский?", a: "Обычно российский размер на единицу меньше европейского: EU 40 ≈ RU 39. У отдельных фабрик бывают отличия, поэтому надёжнее сверяться с длиной стопы в сантиметрах." },
      { q: "Округлять длину стопы вверх или вниз?", a: "Вверх. Если вы между двумя строками, берите больший размер, особенно если носите толстые носки или ортопедическую стельку." }
    ]
  },

  {
    lang: "en",
    path: "guides/how-to-lace-shoes-for-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Lacing for Flat Feet",
    date: DATE,
    title: "How to Lace Shoes for Flat Feet: 5 Techniques That Help",
    description: "Lacing techniques for flat feet: heel lock for heel slip, midfoot lockdown for arch support, wide forefoot and window lacing for pressure points.",
    eyebrow: "Flat Feet Academy",
    h1: "How to Lace Shoes for Flat Feet: 5 Techniques That Actually Help",
    lede: "Lacing is free and takes two minutes, and it changes how a shoe holds your foot more than most people expect. These five techniques fix the most common flat-foot fit problems: heel slip, a sloppy midfoot, a tight forefoot and pressure on top of the foot.",
    sections: [
      {
        id: "heel-lock", h2: "1. Heel lock (runner's loop): stops heel slip",
        html: `        <p>Heel slip is common with flat feet, especially if you wear an orthotic that lifts the heel or switched from women's to men's shoes. The heel lock uses the extra top eyelet most running shoes have.</p>
        <ol>
          <li>Lace normally up to the second-to-last eyelet.</li>
          <li>On each side, take the lace straight up into the top eyelet on the same side, leaving a small loop.</li>
          <li>Cross each lace over and thread it through the loop on the opposite side.</li>
          <li>Pull down and back, then tie as usual.</li>
        </ol>
        <p>The heel is pulled back into the heel counter, which is what keeps a flat, rolling foot stable.</p>`
      },
      {
        id: "midfoot", h2: "2. Midfoot lockdown: more support under a low arch",
        html: `        <p>A firm midfoot hold stops the foot sliding and lets the shoe's arch support do its job. Lace the middle eyelets a little tighter than the toe and the top. If your laces loosen during the day, tie a simple overhand knot at the midfoot before continuing up. The tension then stays separate in each zone.</p>`
      },
      {
        id: "wide-forefoot", h2: "3. Wide forefoot lacing: room for the toes",
        html: `        <p>Flat feet spread when loaded, and the forefoot often feels squeezed. Skip the first pair of eyelets nearest the toes and start lacing from the second. The front of the shoe can then open more. For even more room, lace the bottom section loosely and the top section firmly, using the midfoot knot from technique 2.</p>
        <p>If you need this every time, the shoe may be too narrow. Check the <a href="/shoe-width-chart/">shoe width chart</a> before buying the next pair.</p>`
      },
      {
        id: "window", h2: "4. Window lacing: relieves pressure on top of the foot",
        html: `        <p>When the arch collapses, the top of the midfoot can rise and press against the laces. Find the eyelets over the sore spot. Instead of crossing there, run each lace straight up on its own side to the next eyelet, then go back to crossing. This leaves a "window" with no lace pressing down.</p>`
      },
      {
        id: "parallel", h2: "5. Straight bar (parallel) lacing: even pressure",
        html: `        <p>Criss-cross lacing puts pressure at every crossing point. Straight bar lacing runs the lace horizontally across the top, so pressure spreads more evenly. It's a good choice for people with sensitive feet or nerve symptoms on top of the foot. Search the shoe brand's site or a lacing diagram for the exact pattern, because it depends on the number of eyelets.</p>`
      },
      {
        id: "combine", h2: "Which one to use",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Problem</th><th scope="col">Try</th></tr>
            </thead>
            <tbody>
              <tr><td>Heel lifts out of the shoe</td><td>Heel lock</td></tr>
              <tr><td>Foot slides, arch feels unsupported</td><td>Midfoot lockdown + heel lock</td></tr>
              <tr><td>Toes or forefoot squeezed</td><td>Wide forefoot lacing</td></tr>
              <tr><td>Pressure or numbness on top of the foot</td><td>Window lacing or straight bar</td></tr>
              <tr><td>Orthotic makes the shoe feel shallow</td><td>Window lacing over the high spot + heel lock</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Lacing improves fit, but it can't add support a shoe doesn't have. If the shoe still feels unstable, look at a stability model from our <a href="/best-shoes-for-overpronation/">overpronation picks</a>.</p>
${require("./new-pages-en-11").LOCK_LACES_EN}`
      }
    ],
    shop: {
      h2: "Shoes with a heel-lock eyelet and good midfoot hold",
      ids: [["brooksAdrenaline", "Stability running shoe"], ["asicsGelKayano", "Firm heel counter"], ["sauconyGuide", "Lighter stability"]],
      all: ["/best-running-shoes-flat-feet/", "See every pick in Best Running Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "What is the best lacing technique for flat feet?", a: "For most people, a heel lock plus a firm midfoot. The heel lock keeps the heel in the heel counter and the midfoot lacing keeps the arch area of the shoe snug against the foot." },
      { q: "What is the extra hole at the top of running shoes for?", a: "It's for a heel lock (runner's loop), which stops the heel slipping out of the shoe." },
      { q: "Can lacing replace arch support?", a: "No. Lacing improves how the shoe holds your foot, but it can't add support that isn't built into the shoe or an insole." },
      { q: "Why does the top of my foot hurt when I tie my shoes?", a: "Laces can press on a high point of the midfoot, which is common when the arch collapses. Window lacing over that spot removes the pressure." }
    ]
  },

  {
    lang: "en",
    path: "guides/shin-splints-and-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Shin Splints and Flat Feet",
    date: DATE,
    title: "Shin Splints and Flat Feet: Causes, Treatment and Shoes",
    description: "Why flat feet raise the risk of shin splints, how to treat them, when it might be a stress fracture, and which shoes and insoles help you get back to running.",
    eyebrow: "Flat Feet Academy",
    h1: "Shin Splints and Flat Feet: Why They Happen and How to Stop Them",
    lede: "Shin splints are pain along the inner edge of the shinbone, usually after running or a sudden jump in activity. The American Academy of Orthopaedic Surgeons lists flat feet as one of the risk factors, which is why so many flat-footed runners get them.",
    sections: [
      {
        id: "what", h2: "What shin splints are",
        html: `        <p>The medical name is medial tibial stress syndrome. It's irritation of the muscles, tendons and bone tissue along the inner edge of the tibia. The pain can be sharp or dull, it often comes during or after exercise, and the area is tender to press. It's most common in runners, dancers, military recruits and anyone starting a new exercise program.</p>`
      },
      {
        id: "why-flat-feet", h2: "Why flat feet make them more likely",
        html: `        <p>With a flat foot, the arch collapses and the foot rolls inward (overpronates) after landing. The muscles on the inner side of the lower leg, which help control that roll, have to work harder and longer on every step. Repeated thousands of times, that extra pull on the shinbone is a common route to shin splints.</p>
        <p>Other causes add up with it: increasing distance or speed too quickly, adding hills, hard surfaces, and worn-out shoes.</p>`
      },
      {
        id: "treatment", h2: "Treatment",
        html: `        <p>Most shin splints get better with self-care. Based on AAOS guidance:</p>
        <ul>
          <li><strong>Rest from running or jumping for several weeks.</strong> Swim, cycle or use an elliptical instead.</li>
          <li><strong>Ice</strong> for 20 minutes at a time, several times a day, never directly on the skin.</li>
          <li><strong>Anti-inflammatory medicine</strong> such as ibuprofen for pain, if it's safe for you.</li>
          <li><strong>Compression</strong> with an elastic bandage or sleeve.</li>
          <li><strong>Stretch the calf and lower leg.</strong> Our <a href="/guides/flat-feet-exercises-and-stretches/">flat feet exercise routine</a> covers this.</li>
          <li><strong>Supportive, cushioned shoes, and orthotics</strong> if you have flat feet or keep getting shin splints.</li>
        </ul>`
      },
      {
        id: "return", h2: "Getting back to running",
        html: `        <ol>
          <li>Wait until you've been pain-free for at least two weeks.</li>
          <li>Restart at a lower distance, frequency and speed than before.</li>
          <li>Warm up, and build up slowly over several weeks.</li>
          <li>If pain comes back, stop, ice, rest a day or two, then restart with shorter, easier sessions.</li>
        </ol>
        <div class="callout">
          <strong>When it might be a stress fracture</strong>
          Pain in one small spot that you can point to, pain at rest or at night, or pain that doesn't improve with rest needs a doctor. A stress fracture is a small crack in the bone and needs different treatment.
        </div>`
      },
      {
        id: "shoes", h2: "Shoes and insoles that help",
        html: `        <ul>
          <li><strong>A stability shoe</strong> limits inward roll and takes load off the inner shin muscles. See our <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a>.</li>
          <li><strong>Enough cushioning</strong> for your mileage and surface.</li>
          <li><strong>An arch-support insole</strong> in shoes that don't have much support. See <a href="/best-insoles-for-flat-feet/">best insoles for flat feet</a>.</li>
          <li><strong>Replace worn shoes.</strong> Midsoles lose support long before the upper looks worn. Use our <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan calculator</a>.</li>
          <li><strong>Compression sleeves or socks</strong> can make running feel better for some people. See our <a href="/best-compression-socks-for-flat-feet/">compression socks picks</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Stability shoes and insoles for shin-splint-prone runners",
      ids: [["brooksAdrenaline", "Guided stability"], ["asicsGelKayano", "Firmer stability, more cushion"], ["superfeetGreen", "Arch support for any shoe"]],
      all: ["/best-running-shoes-flat-feet/", "See every pick in Best Running Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Can flat feet cause shin splints?", a: "They're a recognized risk factor. A flat, overpronating foot makes the muscles on the inner side of the lower leg work harder, which strains the shinbone over time." },
      { q: "How long do shin splints take to heal?", a: "Usually several weeks of rest from high-impact activity. AAOS advises being pain-free for at least two weeks before you start running again." },
      { q: "Do insoles help shin splints?", a: "They can, especially with flat feet. AAOS lists orthotics for flat feet or recurring shin splints as part of treatment." },
      { q: "Should I run through shin splints?", a: "No. Running through the pain can turn shin splints into a stress fracture. Switch to low-impact exercise until you're pain-free." },
      { q: "How do I know if it's a stress fracture?", a: "Pain in one small spot, pain at rest or at night, or pain that doesn't get better with rest. See a doctor; imaging such as an MRI may be needed." }
    ],
    sources: [SRC.aaosShin]
  },

  {
    lang: "en",
    path: "guides/how-to-break-in-orthotics",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "How to Break In Orthotics",
    date: DATE,
    title: "How to Break In Orthotics and Insoles: A 2-Week Schedule",
    description: "A day-by-day schedule for breaking in new orthotics or arch-support insoles, what soreness is normal, what isn't, and how to fit them in your shoes.",
    eyebrow: "Flat Feet Academy",
    h1: "How to Break In Orthotics and Insoles: A Two-Week Schedule",
    lede: "New arch supports often feel strange, and sometimes sore, for the first days. That's normal: your feet are being held in a new position. Building up wear time gradually avoids most of the discomfort that makes people give up on them.",
    sections: [
      {
        id: "why", h2: "Why you need a break-in period",
        html: `        <p>A flat foot is used to collapsing. A firm orthotic stops that, which changes how the muscles, tendons and joints of the foot and leg share the load. It takes a while to adapt. Rigid and semi-rigid supports, like the <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> or <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a>, need more break-in than soft cushioned insoles.</p>`
      },
      {
        id: "schedule", h2: "A typical schedule",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Days</th><th scope="col">Wear time</th><th scope="col">Notes</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1&ndash;2</strong></td><td>1&ndash;2 hours</td><td>Normal walking around the house or office.</td></tr>
              <tr><td><strong>3&ndash;4</strong></td><td>3&ndash;4 hours</td><td>Add an hour a day if it feels fine.</td></tr>
              <tr><td><strong>5&ndash;7</strong></td><td>Half a day</td><td>Still no runs or long walks in them.</td></tr>
              <tr><td><strong>8&ndash;10</strong></td><td>Most of the day</td><td>Short easy walks or runs are fine.</td></tr>
              <tr><td><strong>11&ndash;14</strong></td><td>All day</td><td>Build up to your normal exercise.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>If a step feels uncomfortable, stay at that step for a few more days instead of pushing on. Some people adapt in a week, some take three or four. If your orthotics came from a podiatrist, follow their schedule if it differs. If it still hurts, see <a href="/guides/why-do-arch-supports-hurt/">why arch supports can hurt flat feet</a>.</p>`
      },
      {
        id: "normal", h2: "What's normal and what isn't",
        html: `        <p><strong>Normal in the first weeks:</strong></p>
        <ul>
          <li>Feeling the arch pressing up into your foot.</li>
          <li>Mild muscle tiredness in the arch, calves or even knees and hips.</li>
          <li>The shoe feeling a little tighter.</li>
        </ul>
        <p><strong>Not normal. Stop and get the orthotic checked:</strong></p>
        <ul>
          <li>Sharp pain, or pain that gets worse each day.</li>
          <li>Blisters, red marks or numbness.</li>
          <li>New pain in a place that didn't hurt before, lasting after you take them out.</li>
          <li>Discomfort that hasn't eased after about three to four weeks.</li>
        </ul>
        <p>People with diabetes or reduced feeling in their feet should check their skin daily and talk to their doctor before using firm orthotics.</p>`
      },
      {
        id: "fit", h2: "Fitting them in your shoes",
        html: `        <ul>
          <li><strong>Remove the shoe's original insole</strong> unless the orthotic is a thin, three-quarter length one designed to sit on top.</li>
          <li><strong>Trim full-length insoles</strong> using the shoe's original insole as a template. Cut a little at a time from the toe end.</li>
          <li><strong>Check the heel sits deep in the cup</strong> and the arch lines up with your arch, not ahead of or behind it.</li>
          <li><strong>If the shoe feels shallow</strong>, try a heel lock and window lacing. See <a href="/guides/how-to-lace-shoes-for-flat-feet/">how to lace shoes for flat feet</a>.</li>
          <li><strong>Move them between shoes</strong> only once you're fully broken in, and choose shoes with removable insoles.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Arch supports worth breaking in",
      ids: [["superfeetGreen", "Firm, structured support"], ["powerstepPinnacle", "Semi-rigid, more cushion"], ["sofSole", "Softer starter insole"]],
      all: ["/best-insoles-for-flat-feet/", "See every pick in Best Insoles for Flat Feet &rarr;"]
    },
    faq: [
      { q: "How long does it take to break in orthotics?", a: "Usually one to two weeks with a gradual schedule, sometimes three or four weeks for rigid orthotics." },
      { q: "Is it normal for orthotics to hurt at first?", a: "Mild pressure and muscle tiredness are normal. Sharp pain, blisters, numbness or pain that gets worse are not, and mean the orthotic should be checked." },
      { q: "Should I wear orthotics all day right away?", a: "No. Start with one or two hours and add about an hour a day. Jumping straight to all-day wear is the most common reason people give up on them." },
      { q: "Do I take the original insole out?", a: "Usually yes. Most full-length orthotics replace the shoe's insole. Thin three-quarter length supports can sometimes sit on top." },
      { q: "Can I run in new orthotics?", a: "Wait until you can wear them comfortably most of the day, then start with short, easy runs." }
    ]
  },

  // =================== Batch 3 (2026-12-10) ===================
  {
    lang: "en",
    path: "guides/flat-feet-and-back-pain",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Flat Feet and Back Pain",
    date: DATE,
    title: "Can Flat Feet Cause Back Pain? What the Research Says",
    description: "How flat feet and overpronation can contribute to lower back pain, what a large study found, the signs your back pain may start at your feet, and what helps.",
    eyebrow: "Flat Feet Academy",
    h1: "Can Flat Feet Cause Back Pain? What the Research Actually Says",
    lede: "Flat feet can play a part in lower back pain, but they're rarely the whole story. The strongest evidence links how the foot moves, not just how flat it looks, to back pain, especially in women. Here's what that means and what's worth trying.",
    sections: [
      {
        id: "research", h2: "What the research found",
        html: `        <p>The largest study on this is from the Framingham Foot Study, which measured the feet of almost 2,000 adults on a pressure mat and asked about back pain. Published in <em>Rheumatology</em> in 2013, it found:</p>
        <ul>
          <li><strong>Foot shape on its own wasn't linked to back pain.</strong> Having a low arch when standing didn't predict it.</li>
          <li><strong>Foot function was, in women.</strong> Women whose feet rolled inward more while walking (pronated foot function) were about 1.5 times more likely to report lower back pain, even after allowing for age, weight, smoking and mood.</li>
          <li><strong>No clear link was found in men.</strong></li>
        </ul>
        <p>This kind of study shows a link, not that one causes the other. But it fits a sensible mechanism, and the authors suggested that changing foot function, for example with orthotics, may help some people.</p>`
      },
      {
        id: "mechanism", h2: "How flat feet could affect your back",
        html: `        <p>When a flat foot rolls inward, the shin rotates inward with it. That rotation carries up to the knee and hip and can tilt the pelvis forward slightly. A tilted pelvis increases the curve of the lower back, and the muscles around it work harder to keep you upright. Over a day of standing and walking, that extra work can show up as a dull ache in the lower back.</p>
        <p>The same chain is why flat feet are linked to <a href="/guides/flat-feet-and-knee-pain/">knee pain</a> and <a href="/guides/shin-splints-and-flat-feet/">shin splints</a>.</p>`
      },
      {
        id: "signs", h2: "Signs your back pain may start at your feet",
        html: `        <ul>
          <li>Back pain that builds through a day on your feet and eases when you sit or lie down.</li>
          <li>It's worse in flat, unsupportive shoes and better in supportive ones.</li>
          <li>Your shoes wear heavily on the inner edge. See <a href="/guides/how-to-read-shoe-wear-patterns/">how to read your shoe wear</a>.</li>
          <li>You also have arch, shin or inner-knee aches.</li>
        </ul>
        <div class="callout">
          <strong>See a doctor first if...</strong>
          your back pain followed an injury, wakes you at night, comes with numbness, tingling or weakness in the legs, problems with bladder or bowel control, fever or unexplained weight loss. Those are not foot problems.
        </div>`
      },
      {
        id: "what-helps", h2: "What's worth trying",
        html: `        <ol>
          <li><strong>Supportive shoes for long days.</strong> A stable shoe with a firm heel counter limits inward roll. The <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> and <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> are common starting points.</li>
          <li><strong>Arch-support insoles</strong> in the shoes you already own, like the <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a>. Break them in gradually: see <a href="/guides/how-to-break-in-orthotics/">how to break in orthotics</a>.</li>
          <li><strong>Strengthen the core and hips.</strong> Glute and core work helps control the rotation that starts at the foot.</li>
          <li><strong>Foot exercises</strong> such as short-foot holds and heel raises. See our <a href="/guides/flat-feet-exercises-and-stretches/">exercise routine</a>.</li>
          <li><strong>Give it four to six weeks.</strong> If your back isn't clearly better, see a physical therapist or doctor.</li>
        </ol>`
      }
    ],
    shop: {
      h2: "Shoes and insoles to try for foot-related back pain",
      ids: [["brooksAdrenaline", "Supportive daily shoe"], ["powerstepPinnacle", "Arch support for any shoe"], ["newBalance990", "Stable all-day casual"], ["nb990Marblehead", "Same 990, another colorway"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Can flat feet cause lower back pain?", a: "They can contribute. A large study found that women whose feet roll inward more while walking were about 1.5 times more likely to have lower back pain. Flat feet are rarely the only cause." },
      { q: "Do orthotics help back pain?", a: "They may help when foot mechanics are part of the problem. They're a low-risk thing to try alongside core and hip strengthening, but they don't fix back pain from other causes." },
      { q: "What shoes are best for flat feet and back pain?", a: "Stable shoes with a firm heel counter, a broad base, good cushioning and room for an insole. Stability running shoes and supportive walking shoes are common choices." },
      { q: "How do I know if my back pain is from my feet?", a: "Clues include pain that builds through a day of standing, eases when you sit, and improves in supportive shoes, plus inner-edge shoe wear. A physical therapist can check your posture and gait." }
    ],
    sources: [SRC.menzBack]
  },

  {
    lang: "en",
    path: "guides/arch-support-vs-cushioning",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Arch Support vs. Cushioning",
    date: DATE,
    title: "Arch Support vs. Cushioning: Which Do Flat Feet Need?",
    description: "Arch support and cushioning do different jobs. What each one does for flat feet, when soft shoes make things worse, and how to get both in one shoe.",
    eyebrow: "Flat Feet Academy",
    h1: "Arch Support vs. Cushioning: Which One Do Flat Feet Need?",
    lede: "A soft shoe feels great in the store, but softness isn't support. For flat feet, structure usually matters more than cushioning, and the best shoes give you both. Here's how to tell them apart.",
    sections: [
      {
        id: "difference", h2: "The difference in one sentence each",
        html: `        <ul>
          <li><strong>Arch support</strong> controls how your foot moves: it stops the arch collapsing and the foot rolling inward.</li>
          <li><strong>Cushioning</strong> absorbs impact: it softens each landing but doesn't control movement.</li>
        </ul>
        <p>A thick, soft foam can actually let a flat foot sink and roll inward more, because there's nothing firm to push against. Too much support has its own problems; see <a href="/guides/why-do-arch-supports-hurt/">when arch support hurts</a>.</p>`
      },
      {
        id: "compare", h2: "Side by side",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col"></th><th scope="col">Arch support</th><th scope="col">Cushioning</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Main job</strong></td><td>Control motion, hold the arch</td><td>Absorb impact</td></tr>
              <tr><td><strong>Feels like</strong></td><td>Firm under the arch, snug heel</td><td>Soft, springy underfoot</td></tr>
              <tr><td><strong>Where it comes from</strong></td><td>Firm midsole on the inner side, heel counter, insole shape</td><td>Midsole foam thickness and softness</td></tr>
              <tr><td><strong>Helps with</strong></td><td>Arch and heel pain, overpronation, tired feet</td><td>Hard floors, long distances, sore forefoot</td></tr>
              <tr><td><strong>Too much of it</strong></td><td>Feels hard, pressure under the arch</td><td>Unstable, foot sinks and rolls in</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "flat-feet", h2: "What flat feet usually need",
        html: `        <p>Most people with flat feet do best with <strong>support first, then enough cushioning</strong> for their activity:</p>
        <ul>
          <li><strong>Overpronation or arch pain:</strong> a stability shoe like the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> or <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>, which combine firm support with good cushioning.</li>
          <li><strong>Long days on hard floors:</strong> more cushioning, but on a stable base. A wide max-cushion shoe like the <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> plus a supportive insole works for many people.</li>
          <li><strong>A shoe you love that's too soft:</strong> add a structured insole such as the <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a>.</li>
          <li><strong>Supinators</strong> (outer-edge wear) are the exception: they need cushioning more than support. See <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a>.</li>
        </ul>`
      },
      {
        id: "test", h2: "Three in-store tests",
        html: `        <ol>
          <li><strong>Twist test:</strong> hold the heel and toe and wring the shoe. A supportive shoe resists.</li>
          <li><strong>Heel squeeze:</strong> press the back of the heel. It should be firm, not collapse.</li>
          <li><strong>Bend test:</strong> the shoe should bend at the toes, not in the middle.</li>
        </ol>
        <p>A shoe can pass all three and still feel soft underfoot. That's the combination you're looking for.</p>`
      }
    ],
    shop: {
      h2: "Support, cushioning, or both",
      ids: [["asicsGelKayano", "Support + cushioning"], ["hokaBondi", "Max cushion, stable base"], ["superfeetGreen", "Adds support to any shoe"]],
      all: ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Are cushioned shoes good for flat feet?", a: "Cushioning alone isn't enough. Very soft shoes can let a flat foot collapse more. Look for cushioning on a stable base with firm support on the inner side." },
      { q: "Is arch support or cushioning better for plantar fasciitis?", a: "Usually both: arch support to reduce strain on the plantar fascia, and cushioning under the heel. Many stability shoes and supportive insoles provide both." },
      { q: "Can I add arch support to a cushioned shoe?", a: "Yes. A structured insole is the easiest way to add support to a soft shoe you like, as long as the shoe has a removable insole and enough room." },
      { q: "Do flat feet need maximum cushioning?", a: "Not necessarily. Many people with flat feet do well in moderately cushioned stability shoes. Max-cushion shoes suit long days on hard floors, ideally with a wide, stable base." }
    ]
  },

  {
    lang: "en",
    path: "guides/running-with-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Running with Flat Feet",
    date: DATE,
    title: "Running with Flat Feet: A Beginner's Guide (2026)",
    description: "Yes, you can run with flat feet. What research says about injury risk, how to choose your first running shoes, and a gradual 8-week plan to start safely.",
    eyebrow: "Flat Feet Academy",
    h1: "Running with Flat Feet: A Beginner's Guide",
    lede: "Flat feet don't stop you from running. A large study of new runners found that moderately pronated feet were not injured more often than neutral feet. What matters more is how fast you build up and whether your shoes feel comfortable.",
    sections: [
      {
        id: "can-you", h2: "Can you run with flat feet?",
        html: `        <p>Yes. In a one-year study of 927 beginner runners published in the <em>British Journal of Sports Medicine</em>, runners with moderately pronated feet, which is common with flat feet, did not get injured more often than runners with neutral feet. All of them ran in neutral shoes.</p>
        <p>Two caveats: the study didn't settle the question for <strong>highly</strong> pronated feet, and it only included people who were uninjured at the start. If you already have foot, shin or knee pain, a more supportive shoe is a sensible choice.</p>`
      },
      {
        id: "shoes", h2: "Choosing your first running shoes",
        html: `        <ul>
          <li><strong>Comfort first.</strong> Try several pairs and pick the one that feels best when you jog in the store. Comfort is one of the best predictors of a shoe working for you.</li>
          <li><strong>Stability if you have pain or heavy inner-edge wear.</strong> The <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> and <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> are mild stability shoes that feel natural.</li>
          <li><strong>Neutral is fine</strong> if you're pain-free and the neutral shoe feels better.</li>
          <li><strong>Get the width right.</strong> Flat feet often need more room. See the <a href="/shoe-width-chart/">shoe width chart</a>.</li>
        </ul>
        <p>More options in our <a href="/best-running-shoes-flat-feet/">best running shoes for flat feet</a>.</p>`
      },
      {
        id: "plan", h2: "A gradual 8-week start",
        html: `        <p>Three sessions a week, with a rest day between them. Only move to the next week if the last one felt easy and pain-free.</p>
      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Week</th><th scope="col">Each session</th><th scope="col">Total running</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1</strong></td><td>8 &times; (1 min run, 2 min walk)</td><td>8 min</td></tr>
              <tr><td><strong>2</strong></td><td>7 &times; (2 min run, 2 min walk)</td><td>14 min</td></tr>
              <tr><td><strong>3</strong></td><td>6 &times; (3 min run, 1.5 min walk)</td><td>18 min</td></tr>
              <tr><td><strong>4</strong></td><td>5 &times; (4 min run, 1.5 min walk)</td><td>20 min</td></tr>
              <tr><td><strong>5</strong></td><td>4 &times; (6 min run, 1.5 min walk)</td><td>24 min</td></tr>
              <tr><td><strong>6</strong></td><td>3 &times; (9 min run, 1.5 min walk)</td><td>27 min</td></tr>
              <tr><td><strong>7</strong></td><td>2 &times; (14 min run, 1 min walk)</td><td>28 min</td></tr>
              <tr><td><strong>8</strong></td><td>25&ndash;30 min easy, continuous</td><td>25&ndash;30 min</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Run at a pace where you can still talk. Warm up with five minutes of brisk walking.</p>`
      },
      {
        id: "tips", h2: "Tips that help flat feet in particular",
        html: `        <ul>
          <li><strong>Build up slowly.</strong> Sudden jumps in distance or speed cause more injuries than foot type.</li>
          <li><strong>Strengthen your feet and calves.</strong> Heel raises and short-foot holds two or three times a week. See our <a href="/guides/flat-feet-exercises-and-stretches/">exercise routine</a>.</li>
          <li><strong>Lace for a secure heel.</strong> A heel lock stops the foot sliding. See <a href="/guides/how-to-lace-shoes-for-flat-feet/">lacing for flat feet</a>.</li>
          <li><strong>Prefer softer surfaces</strong> such as tracks, trails or treadmills for the first weeks.</li>
          <li><strong>Watch for shin pain.</strong> It's the most common warning sign. See <a href="/guides/shin-splints-and-flat-feet/">shin splints and flat feet</a>.</li>
          <li><strong>Replace shoes on time.</strong> Use our <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan calculator</a>.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Beginner-friendly running shoes for flat feet",
      ids: [["brooksAdrenaline", "Mild stability, most popular"], ["sauconyGuide", "Lighter stability"], ["asicsGelKayano", "More support and cushion"]],
      all: ["/best-running-shoes-flat-feet/", "See every pick in Best Running Shoes for Flat Feet &rarr;"]
    },
    faq: [
      { q: "Is it bad to run with flat feet?", a: "No. Research on beginner runners found moderately pronated feet were not injured more often than neutral feet. Building up gradually matters more than foot type." },
      { q: "Do I need stability shoes for flat feet?", a: "Not always. If you're pain-free, choose the most comfortable shoe. If you have arch, shin or knee pain or heavy inner-edge wear, a stability shoe is a sensible choice." },
      { q: "How should a beginner with flat feet start running?", a: "With a run-walk plan three times a week, increasing slowly over about eight weeks, in comfortable shoes that fit well, plus simple foot and calf strengthening." },
      { q: "Can running make flat feet worse?", a: "There's no good evidence that running flattens the arch. Pain usually comes from doing too much too soon or from worn-out shoes." },
      { q: "Should I run in orthotics?", a: "If you already use them and they're comfortable, yes. Build up wear time first, then start with short, easy runs." }
    ],
    sources: [SRC.nielsenRun]
  },

  {
    lang: "en",
    path: "guides/standing-all-day-with-flat-feet",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Standing All Day with Flat Feet",
    date: DATE,
    title: "Standing All Day with Flat Feet: 10 Ways to Hurt Less",
    description: "Practical ways to make long shifts on your feet easier with flat feet: shoes, insoles, mats, socks, breaks and stretches, based on workplace safety guidance.",
    eyebrow: "Flat Feet Academy",
    h1: "Standing All Day with Flat Feet: 10 Ways to Make It Hurt Less",
    lede: "Nurses, retail and warehouse workers, cooks, teachers: long hours of standing are hard on any feet, and harder on flat ones. These ten changes, from shoes to mats to micro-breaks, make the biggest difference.",
    sections: [
      {
        id: "why", h2: "Why standing is so hard on flat feet",
        html: `        <p>Standing still keeps the same muscles working without a break, and blood pools in the lower legs. Canada's workplace safety agency, CCOHS, lists sore feet, swollen legs, muscle fatigue and back pain as common effects of standing work. With flat feet, the arch also sinks further over the day, so the tendons and plantar fascia carry more load the longer you stand.</p>`
      },
      {
        id: "tips", h2: "10 ways to make long shifts easier",
        html: `        <ol>
          <li><strong>Wear shoes built for standing.</strong> A firm heel counter, wide stable base, cushioning and a removable insole. See <a href="/best-shoes-for-nurses-with-flat-feet/">shoes for nurses and standing all day</a> and <a href="/best-work-shoes-flat-feet/">work shoes</a>. If you are looking at Hoka, <a href="/comparisons/hoka-bondi-vs-hoka-clifton/">Bondi or Clifton</a> covers hard floors.</li>
          <li><strong>Add arch support.</strong> A semi-rigid insole like the <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> keeps the arch from sinking through the shift.</li>
          <li><strong>Rotate two pairs.</strong> Foam recovers between wears. See <a href="/guides/shoe-lifespan-and-rotation/">shoe rotation</a>.</li>
          <li><strong>Stand on an anti-fatigue mat</strong> where you can. CCOHS notes mats reduce fatigue on hard floors, but work best with good footwear, not instead of it.</li>
          <li><strong>Shift your weight and move.</strong> Change position every few minutes, use a footrest or rail to raise one foot, and walk when you can.</li>
          <li><strong>Sit when the work allows.</strong> CCOHS recommends a seat for standing workers whenever possible.</li>
          <li><strong>Wear compression socks.</strong> They can reduce leg swelling and tiredness. See <a href="/best-compression-socks-for-flat-feet/">compression socks for flat feet</a>.</li>
          <li><strong>Stretch on breaks.</strong> Calf stretches against a wall and rolling the arch on a ball take two minutes.</li>
          <li><strong>Recover after work.</strong> Raise your legs for 10 to 15 minutes and wear supportive recovery sandals at home instead of going barefoot.</li>
          <li><strong>Replace worn shoes.</strong> Work shoes on hard floors lose support within months.</li>
        </ol>`
      },
      {
        id: "shoes", h2: "What to look for in standing shoes",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Feature</th><th scope="col">Why it matters for flat feet</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Firm heel counter</strong></td><td>Stops the heel rolling inward as the arch tires</td></tr>
              <tr><td><strong>Wide, stable base</strong></td><td>Spreads load and feels steady when standing still</td></tr>
              <tr><td><strong>Cushioning</strong></td><td>Takes the edge off hard floors</td></tr>
              <tr><td><strong>Rocker sole</strong></td><td>Eases the push-off when you do walk</td></tr>
              <tr><td><strong>Removable insole</strong></td><td>Room for your orthotic</td></tr>
              <tr><td><strong>Slip resistance</strong></td><td>Needed in kitchens, hospitals and wet areas</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>If your job needs safety footwear, choose a model rated for your workplace hazards, then add your own arch support. Our <a href="/best-steel-toe-boots-for-flat-feet/">steel and composite toe guide</a> explains what to check.</p>`
      }
    ],
    shop: {
      h2: "Popular picks for long shifts",
      ids: [["danskoProfessional", "Classic clog for nurses"], ["brooksGhostMax", "Max cushion, rocker"], ["skechersWork", "Slip-resistant work shoe"]],
      all: ["/best-shoes-for-nurses-with-flat-feet/", "See every pick in Best Shoes for Nurses &rarr;"]
    },
    faq: [
      { q: "What shoes are best for standing all day with flat feet?", a: "Shoes with a firm heel counter, wide stable base, good cushioning and a removable insole for arch support. Clogs, max-cushion shoes and stability walking shoes are common choices." },
      { q: "Do anti-fatigue mats help flat feet?", a: "They help reduce fatigue on hard floors, but they work best together with supportive shoes, not instead of them." },
      { q: "Are compression socks good for standing all day?", a: "Many people find they reduce leg swelling and tiredness during long shifts. Choose a comfortable compression level and the right size." },
      { q: "How can I relieve foot pain after standing all day?", a: "Raise your legs, stretch your calves, roll your arch on a ball, and wear supportive sandals at home instead of going barefoot. If pain persists for weeks, see a podiatrist." }
    ],
    sources: [SRC.ccohsStand, SRC.ccohsMats]
  },

  {
    lang: "en",
    path: "guides/how-to-read-shoe-wear-patterns",
    crumbs: [{ name: "Guides", path: "guides/" }],
    crumbName: "Reading Shoe Wear Patterns",
    date: DATE,
    title: "How to Read Shoe Wear Patterns (and What They Mean)",
    description: "What the wear on your old shoes says about your feet: inner-edge wear, outer-edge wear, heel wear and forefoot wear explained, with the shoe type each one suggests.",
    eyebrow: "Flat Feet Academy",
    h1: "How to Read Your Shoe Wear Pattern, and What It Means for Your Next Pair",
    lede: "Your old shoes are a free gait analysis. Where the sole is worn, and which way the heel leans, tells you a lot about how your feet move, and whether you need more support, more cushioning, or just a new pair.",
    sections: [
      {
        id: "how", h2: "How to check your shoes",
        html: `        <ol>
          <li>Pick a pair you've worn for at least a few months, ideally your walking or running shoes.</li>
          <li>Turn them over in good light and look at where the tread is smoothest.</li>
          <li>Put them on a table at eye level and look from behind. Does the heel counter stand straight, lean inward, or lean outward?</li>
          <li>Look inside at the insole: where are the deepest dents?</li>
        </ol>`
      },
      {
        id: "patterns", h2: "Common wear patterns",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">What you see</th><th scope="col">What it usually means</th><th scope="col">What to look for next</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Inner edge worn, heel leans in</strong></td><td>Overpronation, common with flat feet</td><td>Stability shoe or arch support</td></tr>
              <tr><td><strong>Outer edge worn along the length, heel leans out</strong></td><td>Supination (underpronation)</td><td>Neutral, cushioned shoe</td></tr>
              <tr><td><strong>Outer heel worn, even wear after that</strong></td><td>Normal: most people land on the outer heel</td><td>Keep a similar shoe</td></tr>
              <tr><td><strong>Ball of the foot and big toe worn most</strong></td><td>Pushing off the inner forefoot, often with overpronation</td><td>Stability shoe, check width</td></tr>
              <tr><td><strong>Very worn heel only</strong></td><td>Strong heel strike, sometimes overstriding</td><td>More heel cushioning, shorter strides</td></tr>
              <tr><td><strong>One shoe wears differently</strong></td><td>A side-to-side difference in how you move</td><td>Worth a gait check if you have pain</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Wear on the outer edge of the heel alone is normal and isn't a sign of supination. Look at the whole sole.</p>`
      },
      {
        id: "flat-feet", h2: "What flat feet usually show",
        html: `        <p>A flat, overpronating foot usually wears the inner heel and the area under the big toe, and the heel counter leans inward when you look from behind. The insole may show a flattened, wide imprint with no arch gap. If you see this and have arch, shin or knee aches, a stability shoe like the <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> or an insole like the <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> is the logical next step. See <a href="/best-shoes-for-overpronation/">best shoes for overpronation</a>.</p>
        <p>If your shoes wear on the outside instead, read <a href="/guides/supination-vs-overpronation/">supination vs. overpronation</a> before buying a stability shoe.</p>`
      },
      {
        id: "replace", h2: "When wear means it's time for new shoes",
        html: `        <ul>
          <li>The tread is smooth in the main contact areas, or the midsole foam shows deep creases.</li>
          <li>The heel counter leans noticeably or feels soft when pressed.</li>
          <li>The shoe twists easily when it used to resist.</li>
          <li>Aches you didn't have before start after walks or runs.</li>
        </ul>
        <p>Our <a href="/guides/shoe-lifespan-and-rotation/">shoe lifespan calculator</a> estimates how many miles you have left.</p>`
      }
    ],
    shop: {
      h2: "The next pair, by wear pattern",
      ids: [["brooksAdrenaline", "Inner-edge wear"], ["hokaBondi", "Outer-edge wear"], ["superfeetGreen", "Add support to any shoe"]],
      all: ["/best-shoes-for-overpronation/", "See every pick in Best Shoes for Overpronation &rarr;"]
    },
    faq: [
      { q: "What does wear on the inside of my shoes mean?", a: "Wear on the inner edge, especially at the heel and under the big toe, usually means overpronation, which is common with flat feet." },
      { q: "What does wear on the outside of my shoes mean?", a: "Wear only on the outer heel is normal. Wear along the whole outer edge, with the heel leaning outward, suggests supination." },
      { q: "Can shoe wear tell me if I have flat feet?", a: "It gives strong clues. Inner-edge wear and an inward-leaning heel counter are typical. Combine it with the wet footprint test for a better picture." },
      { q: "Should I replace shoes with uneven wear?", a: "If the heel counter leans or the sole is worn smooth in places, yes. Uneven wear also pushes your foot further into the same pattern." }
    ]
  }
];

// More English guides and the head-to-head comparisons live in their own files.
PAGES.push(...require("./reference-pages-guides2").PAGES);
PAGES.push(...require("./reference-pages-compare").PAGES);
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
  const f = require("path").join(__dirname, `new-pages-en-${n}.js`);
  if (require("fs").existsSync(f)) PAGES.push(...require(f).PAGES);
}

// Translations: one file per language in scripts/reference-pages-i18n/,
// each exporting { PAGES } in the same shape as the pages above.
const I18N = require("path").join(__dirname, "reference-pages-i18n");
if (require("fs").existsSync(I18N)) {
  for (const f of require("fs").readdirSync(I18N).filter((n) => n.endsWith(".js")).sort()) PAGES.push(...require(require("path").join(I18N, f)).PAGES);
}

// Full-length translations written by scripts/expand-translations.js (if any) replace the short ones.
require("./apply-translation-cache")(PAGES);

module.exports = { PAGES };
