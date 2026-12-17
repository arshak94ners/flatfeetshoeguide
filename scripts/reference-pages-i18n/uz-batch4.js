/*
 * Uzbek (Latin script) translations of the batch-4 pages defined in
 * scripts/new-pages-en-10.js (7 "Is the X good for flat feet?" guides and the
 * trail running roundup). Built by scripts/gen-reference-pages.js.
 * Research-based: none of these shoes were worn or tested by the author.
 */
"use strict";

const { table } = require("../reference-tables");

const DATE = "2026-12-17";
const SITE = "https://flatfeetshoeguide.com";
const CRUMBS = [{ name: "Qo'llanmalar", path: "uz/guides/" }];
const SHOP_H2 = "Joriy narxlarni tekshiring";
const JUMP = "Joriy narxlarga o'tish &darr;";

const NOTE = (name) => `        <p><strong>Bu sahifa qanday tayyorlangan:</strong> u tadqiqotga asoslangan. Ma'lumotlar ishlab chiqaruvchining tavsiflari va ${name} seriyasining umumiy xususiyatlaridan olingan. Men uni kiyib ko'rmaganman, shuning uchun bu yerdagi hech narsa kiyib sinash natijasi emas. Modellar har yili yangilanadi, shuning uchun sotib olishdan oldin e'londagi joriy kenglik va o'lcham variantlarini tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas; og'riq o'tmasa, ortoped-podiatrga murojaat qiling.</p>`;
const NOTE_LIST = `        <p><strong>Bu sahifa qanday tayyorlangan:</strong> u tadqiqotga asoslangan. Ma'lumotlar ishlab chiqaruvchilarning tavsiflari va shu sahifadagi treyl poyabzallar seriyalarining umumiy xususiyatlaridan olingan. Men ularni kiyib ko'rmaganman, shuning uchun bu yerdagi hech narsa kiyib sinash natijasi emas. Modellar har yili yangilanadi, shuning uchun sotib olishdan oldin e'londagi joriy kenglik va o'lcham variantlarini tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas; og'riq o'tmasa, ortoped-podiatrga murojaat qiling.</p>`;

const TRY_RUN = `        <ol>
          <li>Uni kun oxirida, yugurish yoki mashg'ulotda kiyadigan paypog'ingiz bilan va agar ishlatsangiz, o'zingizning ichki taglik yoki ortopedik tagligingiz bilan sinab ko'ring.</li>
          <li>Poshna qopqog'ini siqib ko'ring, so'ng poyabzalni sochiqday buring. Tayanchli poyabzal ikkalasiga ham qarshilik qiladi.</li>
          <li>Tik turing va gumbazingizning ichki cheti qattiq bosilmayotganini, yurganda poshnangiz ko'tarilmayotganini tekshiring.</li>
          <li>Avval uyda bir necha daqiqa yuring yoki yengil yuguring, shunda uni hali qaytarish mumkin bo'ladi. Haqiqiy kiyishning birinchi haftasidagi og'riq poyabzalni "o'rgatish" uchun emas, qaytarish uchun sababdir.</li>
          <li>Qaytarish muddati yaxshi bo'lgan sotuvchidan xarid qiling va qutini saqlab qo'ying.</li>
        </ol>`;
const TRY_TRAIL = `        <ol>
          <li>Uni kun oxirida, treylda kiyadigan qalinroq paypog'ingiz bilan va agar ishlatsangiz, ichki tagligingiz bilan sinab ko'ring.</li>
          <li>Qiya yo'lakdan yoki zinadan pastga tushing. Barmoqlaringiz oldinga urilmasligi, poshnangiz esa joyida qolishi kerak.</li>
          <li>Bir oyoqda turing va poyabzal ichkariga og'ayotganini his qiling. Keng, qattiq asos bunga qarshilik qiladi.</li>
          <li>Unga tuproq tegmasidan oldin bir kecha uyda kiyib yuring, shunda uni hali qaytarish mumkin bo'ladi.</li>
          <li>Qisqa, oson treyllardan boshlang. Uzun tushishdagi yangi poyabzal qavariqlar va gumbaz og'rig'ining odatiy sababi.</li>
        </ol>`;
const TRY_DRESS = `        <ol>
          <li>Ularni tushdan keyin, aslida kiyadigan klassik paypog'ingiz bilan sinab ko'ring.</li>
          <li>Poshnani tekshiring: u sirpanmasdan ushlab turishi, orqa chok esa botib qolmasligi kerak.</li>
          <li>Gumbazingiz ostidagi ichki taglikni bosib ko'ring. Ko'proq tayanch kerak bo'lsa, ingichka ortopedik taglik sig'ishi uchun ichki taglik chiqib-chiqmasligini tekshiring.</li>
          <li>Qattiq polda o'n daqiqa yuring. Charm biroz yumshaydi, lekin birinchi kuni siqadigan tufli kamdan-kam qulay bo'lib qoladi.</li>
          <li>Ularni uyda to'liq ish kuni davomida kiyib ko'rmaguningizcha qutini va chekni saqlang.</li>
        </ol>`;

const UL = (a) => `        <ul>\n${a.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const P = (s) => `        <p>${s}</p>`;
const A = (href, t) => `<a href="${href}">${t}</a>`;
const HERO = (href, img, alt) => `        <figure class="product-hero">
          <a href="${href}" rel="sponsored nofollow noopener" target="_blank" tabindex="-1" aria-hidden="true"><img src="${img}" alt="${alt}" width="480" height="320" fetchpriority="high"></a>
          <figcaption>${alt}. Ko'rsatilgan rang e'londagidan farq qilishi mumkin.</figcaption>
          <a class="btn btn-primary" href="${href}" rel="sponsored nofollow noopener" target="_blank">Amazon'da narxni ko'rish<span class="visually-hidden"> (yangi oynada ochiladi)</span></a>
        </figure>\n`;

const L = {
  trail: A("/guides/best-trail-running-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi treyl yugurish poyabzallari"),
  hike: A("/best-hiking-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi sayohat (hayking) poyabzallari"),
  max: A("/guides/best-max-support-shoes-for-flat-feet/", "eng yaxshi maksimal tayanchli poyabzallar"),
  hub: A("/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "harakatni nazorat qiluvchi va stabil poyabzallar sharhimiz"),
  vs: A("/guides/stability-vs-neutral-vs-motion-control/", "stabil, neytral va harakatni nazorat qiluvchi poyabzal"),
  width: A("/shoe-width-chart/", "poyabzal kengligi jadvali"),
  size: A("/shoe-size-conversion-chart/", "o'lchamlarni o'girish jadvali"),
  ins: A("/best-insoles-for-flat-feet/", "yassi tovon uchun eng yaxshi ichki tagliklar"),
  adr: A("/shoe-reviews/brooks-adrenaline-gts-review/", "Brooks Adrenaline GTS sharhi"),
  kay: A("/shoe-reviews/asics-gel-kayano-review/", "ASICS Gel-Kayano sharhi"),
  dress: A("/best-dress-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi klassik tuflilar"),
  gym: A("/best-gym-shoes-flat-feet/", "yassi tovon uchun eng yaxshi sport zali poyabzallari"),
  metcon: A("/shoe-reviews/nike-metcon-review/", "Nike Metcon sharhi"),
  g: {
    cascadia: A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "Brooks Cascadia 20"),
    speedgoat: A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7"),
    peregrine: A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16")
  }
};

const fitStd = (extra) => `${P(extra)}
${P(`Ikkala oyog'ingizni o'lchang va ${L.size} bilan solishtiring; eng uzun barmog'ingiz oldida taxminan bosh barmoq qalinligicha joy qoldiring. Oyog'ingiz keng bo'lsa, ${L.width}ni va e'londagi kenglik variantlarini tekshiring. Ichki taglik qo'shsangiz, avval poyabzalning o'z tagligini chiqarib oling. Variantlar uchun ${L.ins} sahifasiga qarang.`)}`;

const mk = (o) => ({
  lang: "uz",
  path: "uz/guides/" + o.slug,
  crumbs: CRUMBS,
  crumbName: `${o.name} yassi tovon uchun yaxshimi?`,
  date: DATE,
  title: o.title,
  description: o.description,
  eyebrow: o.eyebrow,
  h1: `${o.name} yassi tovon uchun yaxshimi?`,
  lede: o.lede,
  ogImage: SITE + o.img,
  jump: JUMP,
  sections: [
    { id: "verdict", h2: "Qisqa xulosa", html: `${HERO(o.href, o.img, o.heroAlt)}${UL([`<strong>Mos keladi:</strong> ${o.good}`, `<strong>O'ylab ko'ring, agar:</strong> ${o.twice}`, `<strong>Xulosa:</strong> ${o.bottom}`])}\n${NOTE(o.name)}` },
    { id: "glance", h2: `${o.name}: bir qarashda`, html: table(["Savol", "Qisqa javob"], o.glance) },
    { id: "support", h2: "Uning tayanchi yassi tovonda qanday ishlaydi", html: o.support },
    ...(o.extra || []),
    { id: "who", h2: "Kimga mos va kimga mos emas", html: `        <h3>Sizga mos, agar</h3>\n${UL(o.suits)}\n        <h3>Boshqasini qidiring, agar</h3>\n${UL(o.elsewhere)}` },
    { id: "fit", h2: "Moslik va o'lcham bo'yicha izohlar", html: o.fit },
    { id: "alternatives", h2: "Ko'rib chiqishga arziydigan muqobillar", html: UL(o.alts) },
    { id: "try", h2: "Pulni behuda sarflamasdan qanday sinab ko'rish kerak", html: `${P(`Nimaga e'tibor berishni bilsangiz, ${o.name}ni bir necha daqiqada baholash oson.`)}\n${o.tryList || TRY_RUN}\n${P(o.tryMore)}` }
  ],
  shop: { h2: SHOP_H2, ids: o.ids, all: o.all },
  faq: o.faq
});

const TRAIL_ALL = ["/guides/best-trail-running-shoes-for-flat-feet/", "Barcha treyl tanlovlarini ko'rish &rarr;"];

const PAGES = [
  // ---------------------------------------------------------------- ECCO Helsinki 2.0
  mk({
    slug: "is-ecco-helsinki-2-good-for-flat-feet",
    name: "ECCO Helsinki 2.0",
    href: "https://link.amazon/B0j97RJDZ",
    img: "/assets/images/products/ecco-helsinki-2-plain-toe.webp",
    heroAlt: "ECCO Helsinki 2.0 Plain Toe Tie erkaklar klassik tuflisi",
    title: "ECCO Helsinki 2.0 yassi tovon uchun yaxshimi? 3 model",
    description: "ECCO Helsinki 2.0 yassi tovon uchun yaxshimi? Plain Toe, Bike Toe va Apron Toe taqqoslandi: qulaylik, gumbaz tayanchi, ortopedik taglik va qaysi birini tanlash.",
    eyebrow: "Klassik poyabzal",
    lede: "Ofisda qulay tufli kerak bo'lgan yengil yassi tovon uchun, ha. ECCO Helsinki 2.0 erkaklar uchun charm klassik tufli bo'lib, amortizatsiyali, egiluvchan tagchaga qurilgan, shuning uchun qattiq polda uzun kunlar an'anaviy qotib qolgan oksfordga qaraganda ancha yengil o'tadi. Bu tuzatuvchi poyabzal emas, shuning uchun kuchliroq ortiqcha pronatsiyada ichiga ortopedik taglik kerak bo'ladi. U uch ko'rinishda chiqadi: Plain Toe, Bike Toe va Apron Toe.",
    good: "ofis kunlari, to'ylar va tadbirlar, kechga borib gumbazni qiynamaydigan klassik tufli istagan yengil yassi tovonli erkaklar.",
    twice: "kuchli ortiqcha pronatsiyangiz bo'lib, haqiqiy harakat nazorati kerak bo'lsa yoki sizga keng qolip kerak bo'lib, standart kenglik allaqachon tor tuyulsa.",
    bottom: "yassi tovon uchun qulayroq klassik tuflilardan biri. Ko'proq gumbaz tayanchi kerak bo'lsa, ingichka ortopedik taglik qo'shing.",
    glance: [
      ["Toifa", "Erkaklar uchun charm klassik tufli (bog'ichli)"],
      ["Tayanch usuli", "Amortizatsiyali, egiluvchan tagcha va charm qoplamali taglik; stabillik tizimi yo'q"],
      ["His", "An'anaviy charm tagli oksforddan yumshoqroq va egiluvchanroq"],
      ["Kimga mos", "Ofis, rasmiy tadbirlar, qattiq polda uzoq tik turiladigan kunlar"],
      ["Modellar", "Plain Toe Tie, Bike Toe Tie va Easy Slip Apron Toe Tie"],
      ["Ortopedik taglik", "Unga tayanishdan oldin ichki taglik olinadigan ekanini e'londan tekshiring"]
    ],
    support: `${P("Ko'pchilik klassik tuflilar yassi tovon uchun ikki sababga ko'ra og'ir: har bir qadamni o'tkazadigan yupqa, qattiq tagcha va gumbazga tayanadigan hech narsa bermaydigan tekis ichki taglik. Helsinki 2.0 birinchi muammoni hal qiladi. ECCO uni qattiq charm emas, amortizatsiyali, egiluvchan rezina turidagi tagchaga quradi, shuning uchun tufli oyog'ingiz bukiladigan joyda bukiladi va tosh hamda kafel poldagi zarbning bir qismini yutadi.")}
${P(`Ikkinchi muammo bo'yicha u kamroq yordam beradi. Unda medial ustun yoki yo'naltiruvchi tizim yo'q, shuning uchun tufli kuchli cho'kadigan gumbazni to'xtatmaydi. Buning uchun odatda ingichka ortopedik taglik yechim bo'ladi; ${L.ins} qo'llanmamizda klassik tuflilarga sig'adigan past hajmli variantlar bor.`)}`,
    extra: [{ id: "styles", h2: "Plain Toe, Bike Toe yoki Apron Toe: qaysi birini tanlash", html: `${table(["Model", "Ko'rinishi", "Nima bilan kiyiladi", "Yassi tovon uchun izoh"], [
      ["<strong>Plain Toe Tie</strong>", "Toza, silliq tumshuq; uchalasining eng rasmiysi", "Kostyumlar, suhbatlar, to'ylar", "Boshqalari bilan bir xil tagcha va moslik; rasmiy kiyimga eng oson moslashadi"],
      ["<strong>Bike Toe Tie</strong>", "Tumshuq ustida tikilgan chok, biroz sportivroq", "Biznes-kejual, chinos shimlar, blazerlar", "Qulaylik bir xil; chok uni kamroq rasmiy ko'rsatadi"],
      ["<strong>Easy Slip Apron Toe Tie</strong>", "Tumshuq atrofida \"fartuk\" chok; ECCO uni kiyish va yechish osonroq deb taqdim etadi", "Smart-kejual, kundalik ofis", "Bog'ich bog'lash uchun egilish noqulay bo'lsa qulay; sinab ko'rganda poshna qanday ushlanishini tekshiring"]
    ])}
${P(`Uchalasi ham bir xil qulaylik g'oyasiga ega, shuning uchun kunlaringiz qanchalik rasmiy ekaniga qarab tanlang. Faqat bitta juft olsangiz, Plain Toe eng ko'p vaziyatga mos keladi. Kuchliroq ortiqcha pronatsiya uchun biror narsa kerakmi? ${L.dress} sharhimizdagi tanlovlar bilan solishtiring.`)}` }],
    suits: [
      "Kun bo'yi klassik tufli kiyasiz va tushdan keyin gumbazlaringiz og'riydi.",
      "Yassi tovoningiz yengil yoki o'rtacha va sizga tuzatishdan ko'ra qulaylik muhimroq.",
      "Ichiga ingichka ortopedik taglik qo'sha oladigan tufli istaysiz."
    ],
    elsewhere: [
      `Sizga qattiq harakat nazorati kerak. Tayanchli poyabzal va maxsus ortopedik taglik yaxshiroq reja; ${A("/guides/custom-vs-otc-orthotics/", "maxsus va tayyor ortopedik tagliklar")} sahifasiga qarang.`,
      `Sizga keng yoki juda keng qolip kerak; avval ${A("/shoe-width-chart/", "poyabzal kengligi jadvali")}ni va e'lonni tekshiring.`,
      `Ayollar klassik poyabzalini qidiryapsiz. ${A("/guides/vionic-uptown-loafer-for-flat-feet/", "Vionic Uptown Loafer")} sahifasiga qarang.`
    ],
    fit: fitStd("ECCO odatda EU o'lchamlarida o'lchaydi, shuning uchun ehtiyotkorlik bilan o'giring va e'londagi o'lcham jadvalini tekshiring. Charm klassik tufli oyoqning eng keng joyida zich, lekin tor bo'lmasligi kerak; u biroz yumshaydi, lekin uzaymaydi."),
    alts: [
      `${A("/best-dress-shoes-for-flat-feet/", "Yassi tovon uchun eng yaxshi klassik tuflilar")}: to'liq ro'yxat, jumladan Clarks Tilden va Rockport Style Leader.`,
      `${A("/guides/best-sandals-clogs-and-dress-shoes-for-flat-feet-2026/", "Sandallar, klog va klassik tuflilar 2026")}: Rockport Total Motion va kundalik variantlar.`,
      `${A("/guides/how-to-lace-shoes-for-flat-feet/", "Yassi tovonda poyabzal bog'ichini qanday bog'lash")}: har qanday bog'ichli poyabzalda oyoqni yaxshiroq ushlash uchun.`
    ],
    tryList: TRY_DRESS,
    tryMore: `Hali klassik tufli tanlayotgan bo'lsangiz, ${L.dress} sharhimizdan boshlang.`,
    ids: [["eccoHelsinki2PlainToe", "Plain Toe Tie: eng rasmiy"], ["eccoHelsinki2BikeToe", "Bike Toe Tie: biznes-kejual"], ["eccoHelsinki2ApronToe", "Apron Toe Tie: oson kiyiladi va yechiladi"], ["clarksTildenPlain", "Muqobil: Clarks Tilden Plain"]],
    all: ["/best-dress-shoes-for-flat-feet/", "Boshqa klassik tuflilarni ko'rish &rarr;"],
    faq: [
      { q: "ECCO Helsinki 2.0 yassi tovon uchun yaxshimi?", a: "Yengil yassi tovon uchun, ha. Uning amortizatsiyali, egiluvchan tagchasi gumbazga qattiq charm tagchadan ancha yengil. Stabillik tizimi yo'q, shuning uchun kuchliroq ortiqcha pronatsiyada ichiga ortopedik taglik kerak." },
      { q: "Helsinki 2.0 Plain Toe, Bike Toe va Apron Toe o'rtasida qanday farq bor?", a: "Asosan ko'rinishda. Plain Toe eng rasmiysi, Bike Toe'da sportivroq ko'rinish uchun tumshuq ustida chok bor, Easy Slip Apron Toe esa \"fartuk\" chokli va kiyish-yechish osonroq deb taqdim etiladi." },
      { q: "ECCO Helsinki 2.0 ga ortopedik taglik solsa bo'ladimi?", a: "Klassik tuflilarda odatda ingichka, past hajmli ortopedik taglik eng yaxshi ishlaydi. Ichki taglik olinadigan ekanini e'londan tekshiring va o'zingiznikini qo'yishdan oldin uni chiqarib oling." },
      { q: "ECCO Helsinki 2.0 kun bo'yi tik turish uchun yaxshimi?", a: `Amortizatsiyali tagchasi tufayli u qattiq polda uzun kunlar uchun qulayroq klassik tuflilardan biri. Ko'proq maslahatlar uchun ${A("/guides/standing-all-day-with-flat-feet/", "yassi tovon bilan kun bo'yi tik turish")} haqidagi qo'llanmamizni o'qing.` }
    ]
  }),

  // ---------------------------------------------------------------- Brooks Cascadia 20
  mk({
    slug: "is-brooks-cascadia-20-good-for-flat-feet",
    name: "Brooks Cascadia 20",
    href: "https://link.amazon/B09qJyVlM",
    img: "/assets/images/products/brooks-cascadia-20.webp",
    heroAlt: "Brooks Cascadia 20 erkaklar treyl yugurish poyabzali",
    title: "Brooks Cascadia 20 yassi tovon uchun yaxshimi? Halol javob",
    description: "Brooks Cascadia 20 yassi tovon uchun yaxshimi? Stabil treyl platformasi, kimga mosligi, Cascadia 19 bilan farqi va o'lcham tanlash bo'yicha aniq javob.",
    eyebrow: "Treyl yugurish",
    lede: "Ha, notekis tog' yo'llarida (treyllarda) yassi tovonli ko'pchilik uchun Brooks Cascadia 20 xavfsizroq tanlovlardan biri. Bu neytral treyl poyabzali, lekin Brooks uni himoyalovchi, stabil universal model sifatida quradi: qattiq platforma va oyoq ostidagi himoya oyoqni tosh va ildizlarda barqaror ushlaydi. Agar sizga haqiqiy ortiqcha pronatsiya nazorati kerak bo'lsa, tayanchli ichki taglik qo'shishni rejalashtiring.",
    good: "texnik yoki toshloq treyllardagi yassi tovon, botinka o'rniga yengil poyabzal istagan sayyohlar va tezlikdan ko'ra barqarorlikni qadrlaydigan yuguruvchilar.",
    twice: "sizga GuideRails'li maxsus stabil poyabzal kerak bo'lsa yoki asosan silliq, tez shag'al yo'llarda yugursangiz, u yerda yengilroq poyabzal mantiqliroq.",
    bottom: "yassi tovonga yaxshi mos keladigan barqaror, himoyalovchi treyl poyabzali. Cascadia 19 ko'rib chiqishga arziydigan arzonroq oldingi versiya.",
    glance: [
      ["Toifa", "Neytral treyl yugurish poyabzali, barqarorlik va himoya uchun qurilgan"],
      ["Tayanch usuli", "Medial ustun emas, barqaror, qattiq platforma va oyoq ostidagi himoya"],
      ["His", "Himoyalovchi va yerga mustahkam turadi, yumshoqdan ko'ra barqarorroq"],
      ["Kimga mos", "Toshloq va texnik treyllar, uzun treyl yugurishlar, tez sayohat"],
      ["Versiyalar", "Cascadia 20 (joriy) va Cascadia 19 (oldingi), quyidagi havolalarda"],
      ["Kengliklar", "Brooks ko'pincha keng versiyalarni taklif qiladi; e'lonni tekshiring"]
    ],
    support: `${P("Treylda yassi tovon yo'ldagidan boshqacha muammoga duch keladi. Yer notekis, shuning uchun oyoq doimo turli tomonlarga og'diriladi. Qattiq, barqaror platformali poyabzal bu yerda ishning katta qismini bajaradi, chunki u tosh yoki ildizning oyoqni ichkariga burishiga yo'l qo'ymaydi. Cascadia'ning kuchli tomoni shu: Brooks uni notekis yerga moslashib, barqaror qoladigan, oyoq ostida o'tkir toshlardan himoyasi bor qilib loyihalaydi.")}
${P(`Shunday bo'lsa-da, bu neytral poyabzal. Unda ${L.adr}da bo'lgani kabi GuideRails yo'q, shuning uchun tekis yerda gumbazingiz kuchli cho'ksa, gumbazni qo'llab-quvvatlovchi ichki taglik qo'shing. ${L.vs} qo'llanmamiz sizga qancha tayanch kerakligini qanday aniqlashni tushuntiradi.`)}`,
    extra: [{ id: "vs-19", h2: "Cascadia 20 va Cascadia 19", html: `${P("Cascadia 20 joriy versiya, Cascadia 19 esa undan oldingisi. Ikkalasining g'oyasi bir xil: himoyalovchi, barqaror treyl poyabzali. Brooks yildan-yilga ustki qism, ko'pik va tashqi tagcha tafsilotlarini yangilaydi, lekin poyabzal xarakteri deyarli o'zgarmaydi.")}
${UL([
  "<strong>Cascadia 20 ni tanlang,</strong> agar eng so'nggi versiyani va o'lcham hamda ranglarning eng keng tanlovini istasangiz.",
  "<strong>Cascadia 19 ni tanlang,</strong> agar uni o'z o'lchamingizda yaxshi chegirma bilan topsangiz. Yassi tovon uchun farq kichik; versiya raqamidan ko'ra moslik muhimroq."
])}` }],
    suits: [
      "Toshloq, ildizli yoki texnik treyllarda yugurasiz yoki sayohat qilasiz.",
      "Yassi tovoningiz bor va sakrovchi emas, yerga mustahkam turadigan poyabzal istaysiz.",
      "Tez sayohat uchun ham yaraydigan bitta treyl poyabzali istaysiz."
    ],
    elsewhere: [
      `Uzun tushishlar uchun maksimal amortizatsiya istaysiz; ${A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7")} ga qarang.`,
      `Yerni yaxshiroq his qiladigan yengilroq, pastroq poyabzal istaysiz; ${A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16")} ga qarang.`,
      `Sizga kuchli nazorat kerak; oson treyllarda ${A("/guides/best-motion-control-and-stability-shoes-for-flat-feet-2026/", "harakatni nazorat qiluvchi va stabil poyabzallar sharhimiz")}dagi yo'l uchun stabil poyabzal va qattiq ichki taglik sizga ko'proq mos kelishi mumkin.`
    ],
    fit: fitStd("Brooks odatda o'lchamiga to'g'ri keladi. Treylda ko'pchilik yarim o'lcham kattaroq oladi, chunki uzun yugurishda oyoq shishadi va tushishda barmoqlar oldinga uriladi. Qiyalikdan pastga yurganingizda poshna mahkam turishiga ishonch hosil qiling."),
    alts: [
      `${A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7")}: yumshoqroq, ko'proq amortizatsiyali treyl poyabzali uchun.`,
      `${A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16")}: yengilroq, chaqqonroq variant uchun.`,
      `${A("/guides/best-trail-running-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi treyl yugurish poyabzallari")}: to'liq treyl sharhi.`
    ],
    tryList: TRY_TRAIL,
    tryMore: `Hali treyl poyabzallarini solishtiryapsizmi? ${L.trail} sharhimizga qarang.`,
    ids: [["brooksCascadia20", "Brooks Cascadia 20: joriy versiya"], ["brooksCascadia19", "Brooks Cascadia 19: oldingi versiya"], ["hokaSpeedgoat7", "Muqobil: Hoka Speedgoat 7"], ["sauconyPeregrine16", "Muqobil: Saucony Peregrine 16"]],
    all: TRAIL_ALL,
    faq: [
      { q: "Brooks Cascadia 20 yassi tovon uchun yaxshimi?", a: "Notekis treyllardagi ko'pchilik yassi tovon uchun, ha. Uning barqaror, himoyalovchi platformasi oyoqni notekis yerda barqaror ushlaydi. U neytral, shuning uchun kuchli ortiqcha pronatsiyada ichki taglik qo'shing." },
      { q: "Brooks Cascadia stabil poyabzalmi?", a: "Yo'q. Bu neytral treyl poyabzali, lekin notekis yerda barqaror his berish uchun qurilgan, bu esa ko'p yassi tovonlarga mos keladi." },
      { q: "Cascadia 19 ni olaymi yoki Cascadia 20 ni?", a: "Xarakteri jihatidan ikkalasi yaqin. Eng so'nggi versiya uchun 20 ni, o'lchamingizda arzonroq topsangiz 19 ni oling." },
      { q: "Brooks Cascadia'da sayohat qilsa bo'ladimi?", a: `Ha. Ko'pchilik undan yengil sayohat poyabzali sifatida foydalanadi. Og'ir yuk yoki nam yer uchun ${A("/best-hiking-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi sayohat (hayking) poyabzallari")} qo'llanmamizga qarang.` }
    ]
  }),

  // ---------------------------------------------------------------- Hoka Speedgoat 7
  mk({
    slug: "is-hoka-speedgoat-7-good-for-flat-feet",
    name: "Hoka Speedgoat 7",
    href: "https://link.amazon/B0eDjsgK2",
    img: "/assets/images/products/hoka-speedgoat-7.webp",
    heroAlt: "Hoka Speedgoat 7 erkaklar treyl yugurish poyabzali",
    title: "Hoka Speedgoat 7 yassi tovon uchun yaxshimi? Halol javob",
    description: "Hoka Speedgoat 7 yassi tovon uchun yaxshimi? Amortizatsiyali treyl platformasi, yerni ushlashi, kimga mos va kimga mos emasligi hamda o'lcham bo'yicha javob.",
    eyebrow: "Treyl yugurish",
    lede: "Uzun treyl masofalarida og'riydigan yassi tovon uchun Hoka Speedgoat 7 yaxshi tanlov. Bu keng asosli va yaxshi ushlaydigan tagchali, yuqori amortizatsiyali treyl poyabzali, shuning uchun u qattiq, toshloq yerni yumshatadi va balandligiga nisbatan ancha barqaror qoladi. Bu neytral poyabzal, shuning uchun kuchli ortiqcha pronatsiyasi borlarga ichki taglik kerak bo'lishi mumkin.",
    good: "uzun treyl yugurishlar va ultramarafonlar, zarbdan og'riydigan yassi tovon va amortizatsiya oyoqlarni asraydigan ko'p tushishli yo'nalishlar.",
    twice: "texnik yerda yerni yaqindan his qilishni istasangiz yoki baland, yumshoq poyabzallar sizga beqaror tuyulsa.",
    bottom: "treyl poyabzallarimiz ichidagi qulaylik tanlovi. Keng asosi tufayli u amortizatsiyasidan kutilganidan barqarorroq.",
    glance: [
      ["Toifa", "Amortizatsiyali neytral treyl yugurish poyabzali"],
      ["Tayanch usuli", "Medial ustun emas, keng platforma, rocker shakl va chuqurroq poshna o'rni"],
      ["His", "Yumshoq va himoyalovchi, oldinga dumalovchi qadam bilan"],
      ["Kimga mos", "Uzun treyl yugurishlar, ultramarafonlar, toshloq tushishlar"],
      ["Ushlash", "Bo'rtiqli tashqi tagcha; Hoka Speedgoat seriyasida Vibram rezinasidan foydalanadi"],
      ["Kengliklar", "Hoka ko'pincha keng versiyasini taklif qiladi; e'lonni tekshiring"]
    ],
    support: `${P("Hoka'ning barqarorlikka yondashuvi asosan geometriyaga tayanadi. Speedgoat keng platformada turadi, oyoq esa o'rta tagchaning ustida emas, biroz ichiga botib turadi. Ikkalasi ham poyabzal yumshoq bo'lsa-da, yassi oyoqning markazda qolishiga yordam beradi. Rocker shakl oyoqning cho'kkan gumbaz orqali kuchli itarilmasdan oldinga dumalashiga yordam beradi.")}
${P(`Buning evaziga balandlik bor. Tik, yon qiyalikli treyllarda baland, yumshoq poyabzal pastroq poyabzalga qaraganda kamroq aniq tuyulishi mumkin. Bu sizni xavotirga solsa, qattiqroq ${L.g.cascadia} yoki pastroq ${L.g.peregrine} bilan solishtiring.`)}`,
    suits: [
      "Oyog'ingiz beqarorlikdan ko'ra ko'proq zarbdan og'riydi.",
      "Treyllarda uzun masofalarga yugurasiz yoki ultramarafonlarda qatnashasiz.",
      "Qattiq zichlangan yo'llarda uzun sayohatlar uchun ham yaraydigan treyl poyabzali istaysiz."
    ],
    elsewhere: [
      "Juda texnik, toshloq yerda yugurasiz va oyoqni aniq qo'yishni istaysiz.",
      "Sizga qattiq ortiqcha pronatsiya nazorati kerak; ichki taglik qo'shing yoki yo'l uchun stabil poyabzalga qarang.",
      `Yerni ko'proq his qiladigan past, qattiq poyabzalni afzal ko'rasiz; ${A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16")} ga qarang.`
    ],
    fit: fitStd("Hoka'ning o'rta qismdagi mosligi ko'pincha mahkam yoki zich deb ta'riflanadi. Oyog'ingiz keng bo'lsa, e'londa keng versiyani qidiring. Uzun tushishlarda yugursangiz, yarim o'lcham kattaroq oling."),
    alts: [
      `${A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "Brooks Cascadia 20")}: qattiqroq, yerga mustahkamroq turadigan his uchun.`,
      `${A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16")}: pastroq, chaqqonroq poyabzal uchun.`,
      `${A("/shoe-reviews/hoka-bondi-review/", "Hoka Bondi sharhi")}: Hoka amortizatsiyasini asfalt va yo'laklarda istasangiz.`
    ],
    tryList: TRY_TRAIL,
    tryMore: `Uni ${L.trail} sharhimizdagi boshqa tanlovlar bilan solishtiring.`,
    ids: [["hokaSpeedgoat7", "Hoka Speedgoat 7: eng amortizatsiyali"], ["brooksCascadia20", "Muqobil: Brooks Cascadia 20"], ["sauconyPeregrine16", "Muqobil: Saucony Peregrine 16"], ["brooksCascadia19", "Muqobil: Brooks Cascadia 19"]],
    all: TRAIL_ALL,
    faq: [
      { q: "Hoka Speedgoat 7 yassi tovon uchun yaxshimi?", a: "Uzun treyl yugurishlarda amortizatsiya kerak bo'lgan yassi tovon uchun, ha. Keng asosi uni ancha barqaror qiladi. U neytral, shuning uchun kuchli ortiqcha pronatsiyasi borlarga ichki taglik kerak bo'lishi mumkin." },
      { q: "Speedgoat 7 stabil poyabzalmi?", a: "Yo'q. Bu neytral treyl poyabzali, barqarorligi qattiq medial ustundan emas, keng asosi va shaklidan keladi." },
      { q: "Hoka Speedgoat sayohat uchun yaxshimi?", a: `Ha, ko'pchilik unda sayohat qiladi, ayniqsa uzun, qattiq zichlangan treyllarda. Og'ir yuk yoki nam yer uchun sayohat poyabzali sizga ko'proq mos kelishi mumkin; ${A("/best-hiking-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi sayohat (hayking) poyabzallari")} qo'llanmamizga qarang.` },
      { q: "Speedgoat 7 keng o'lchamda chiqadimi?", a: "Hoka Speedgoat'ning keng versiyalarini chiqargan. O'lchamingiz uchun kenglik variantlarini e'londan tekshiring." }
    ]
  }),

  // ---------------------------------------------------------------- Saucony Peregrine 16
  mk({
    slug: "is-saucony-peregrine-16-good-for-flat-feet",
    name: "Saucony Peregrine 16",
    href: "https://link.amazon/B0bvIvxuH",
    img: "/assets/images/products/saucony-peregrine-16.webp",
    heroAlt: "Saucony Peregrine 16 erkaklar treyl yugurish poyabzali",
    title: "Saucony Peregrine 16 yassi tovon uchun yaxshimi? Halol javob",
    description: "Saucony Peregrine 16 yassi tovon uchun yaxshimi? Chaqqon treyl poyabzali, kimga mosligi, Peregrine 12 bilan farqi va o'lcham tanlash bo'yicha aniq javob.",
    eyebrow: "Treyl yugurish",
    lede: "Yassi tovoningiz yengil bo'lsa va yerni his qilishni yoqtirsangiz, bo'lishi mumkin. Saucony Peregrine 16 yerga yaqinroq, universal, kuchli ushlaydigan treyl poyabzali. Past poyabzal tabiiy ravishda barqaror, lekin Peregrine gumbazga deyarli o'rnatilgan tayanch bermaydi, shuning uchun yassi tovonli ko'p yuguruvchilar uni ichki taglik bilan kiyadi.",
    good: "yengil yassi tovon, qisqaroq va tezroq treyl yugurishlar, ushlash eng muhim bo'lgan loyli yoki bo'sh yer.",
    twice: "uzun yugurishlarda gumbazlaringiz og'risa yoki kuchli ortiqcha pronatsiyangiz bo'lib, o'rnatilgan tayanch kerak bo'lsa.",
    bottom: "chaqqon, yaxshi ushlaydigan treyl poyabzali. Yengil yassi tovon uchun yaxshi, undan og'irrog'ida ichki taglik bilan eng yaxshi.",
    glance: [
      ["Toifa", "Universal neytral treyl yugurish poyabzali"],
      ["Tayanch usuli", "Pastroq, barqaror platforma; stabillik tizimi yo'q"],
      ["His", "Chaqqon, yerni yaxshi his qiladi"],
      ["Kimga mos", "Qisqaroq treyl yugurishlar, loy va bo'sh yer, aralash yer"],
      ["Versiyalar", "Peregrine 16 (joriy) va Peregrine 12 (eskiroq), quyidagi havolalarda"],
      ["Kengliklar", "E'londagi kenglik variantlarini tekshiring"]
    ],
    support: `${P("Balandlik barqarorlik uchun muhim. Pastroq turadigan poyabzalning og'ib ketishi qiyinroq, shuning uchun Peregrine stabillik xususiyatlari bo'lmasa ham notekis yerda ishonchli tuyuladi. Bo'rtiqli tashqi tagchasi loy va bo'sh tuproqda yaxshi ushlaydi, bu esa oyoqni zo'riqtiradigan sirpanishlar kamroq bo'ladi degani.")}
${P(`Unda yetishmaydigan narsa uzun kunlar uchun gumbaz tuzilmasi va amortizatsiya. Yassi oyoq pastroq, qattiqroq poyabzalda tezroq charchashi mumkin. ${L.ins} qo'llanmamizdagi treylga mos ichki taglik buning ko'p qismini hal qiladi; avval standart tagligini chiqarib oling.`)}`,
    extra: [{ id: "vs-12", h2: "Peregrine 16 va Peregrine 12", html: `${P("Peregrine 12 bir necha versiya eskiroq. O'shandan beri Saucony ko'pik, ustki qism va tashqi tagcha tafsilotlarini o'zgartirgan, lekin Peregrine yengil, yaxshi ushlaydigan, hamma narsaga yaraydigan treyl poyabzali rolini saqlab qolgan.")}
${UL([
  "<strong>Peregrine 16 ni tanlang:</strong> joriy dizayn va o'lchamlarning eng yaxshi mavjudligi uchun.",
  "<strong>Peregrine 12 ni tanlang,</strong> agar uni o'lchamingizda ancha arzonroq topsangiz va zaxira yoki loy uchun poyabzal istasangiz. Eski zaxira cheklangan bo'lishi mumkin, shuning uchun o'lchamlarni tekshiring."
])}` }],
    suits: [
      "Yassi tovoningiz yengil va yerga yaqin, javob beruvchi hisni yoqtirasiz.",
      "Ushlash muhim bo'lgan loyli, bo'sh yoki aralash treyllarda yugurasiz.",
      "O'zingizning ichki tagligingizdan foydalanishni rejalashtiryapsiz."
    ],
    elsewhere: [
      `Maksimal amortizatsiya istaysiz; ${A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7")} ga qarang.`,
      `Himoyalovchiroq, yerga mustahkamroq turadigan poyabzal istaysiz; ${A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "Brooks Cascadia 20")} ga qarang.`,
      "Egiluvchan poyabzalda qisqa yugurishlardan keyin gumbazlaringiz og'riydi. Tuzilmaliroq poyabzal tanlang."
    ],
    fit: fitStd("Saucony odatda o'lchamiga yaqin keladi. Pastroq poyabzal ko'pincha oyoqni zichroq o'raydi, shuning uchun pastga tushishda barmoqlar uchun joyni tekshiring."),
    alts: [
      `${A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "Brooks Cascadia 20")}: ko'proq himoya va barqarorlik uchun.`,
      `${A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7")}: ko'proq amortizatsiya uchun.`,
      `${A("/guides/best-trail-running-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi treyl yugurish poyabzallari")}: to'liq treyl sharhi.`
    ],
    tryList: TRY_TRAIL,
    tryMore: `Treyl poyabzallari orasida tanlayotgan bo'lsangiz, ${L.trail} sharhimizdan boshlang.`,
    ids: [["sauconyPeregrine16", "Saucony Peregrine 16: joriy versiya"], ["sauconyPeregrine12", "Saucony Peregrine 12: eskiroq, ko'pincha arzonroq"], ["brooksCascadia20", "Muqobil: Brooks Cascadia 20"], ["hokaSpeedgoat7", "Muqobil: Hoka Speedgoat 7"]],
    all: TRAIL_ALL,
    faq: [
      { q: "Saucony Peregrine 16 yassi tovon uchun yaxshimi?", a: "Yengil yassi tovon uchun, ha. U past va barqaror, ushlashi a'lo, lekin o'rnatilgan gumbaz tayanchi kam, shuning uchun yassi tovonli ko'p yuguruvchilar ichki taglik qo'shadi." },
      { q: "Saucony Peregrine stabil poyabzalmi?", a: "Yo'q. Bu neytral treyl poyabzali. Uning barqarorligi yerga yaqin turishidan keladi." },
      { q: "Peregrine 12 mi yoki Peregrine 16 mi?", a: "16 joriy dizayn, o'lchamlari ko'proq mavjud. 12 eskiroq va agar o'lchamingiz hali sotuvda bo'lsa, arzonroq bo'lishi mumkin." },
      { q: "Peregrine'ga ortopedik taglik solsa bo'ladimi?", a: "Odatda ha. Avval standart ichki taglikni chiqarib oling va poshnangiz poyabzalda hali ham chuqur o'tirishini tekshiring." }
    ]
  }),

  // ---------------------------------------------------------------- Reebok Nano X5
  mk({
    slug: "is-reebok-nano-x5-good-for-flat-feet",
    name: "Reebok Nano X5",
    href: "https://link.amazon/B0im68Cgl",
    img: "/assets/images/products/reebok-nano-x5.webp",
    heroAlt: "Reebok Nano X5 erkaklar mashg'ulot poyabzali",
    title: "Reebok Nano X5 yassi tovon uchun yaxshimi? (Nano Gym bilan)",
    description: "Reebok Nano X5 yassi tovon uchun yaxshimi? Og'irlik ko'tarish uchun tekis, barqaror asos, Nano Gym bilan taqqoslash va o'lcham tanlash bo'yicha aniq javob.",
    eyebrow: "Sport zali va mashg'ulot",
    lede: "Ha, sport zalidagi mashg'ulotlar uchun Reebok Nano X5 yassi tovonga yaxshi mos keladi. Bu kross-trening poyabzali: qattiq, tekis, barqaror asosi shtanga ostida oyoqning cho'kishi yoki ag'darilishiga yo'l qo'ymaydi, keng tumshuq qismi esa barmoqlarga yoyilishga imkon beradi. Bu uzun masofalar uchun yugurish poyabzali emas va gumbazga deyarli o'rnatilgan tayanch bermaydi.",
    good: "og'irlik ko'tarish, CrossFit uslubidagi mashg'ulotlar, HIIT va zal sxemalari, barmoqlar uchun joy yoqadigan keng yoki yassi oyoqlar.",
    twice: "bir necha kilometrdan uzun yugurish uchun poyabzal istasangiz yoki kun bo'yi haqiqiy gumbaz tayanchi kerak bo'lsa.",
    bottom: "yassi tovon uchun eng yaxshi sport zali poyabzallaridan biri. Masofa uchun yo'l yugurish poyabzalidan foydalaning, gumbazingiz og'risa ichki taglik qo'shing.",
    glance: [
      ["Toifa", "Kross-trening va sport zali poyabzali"],
      ["Tayanch usuli", "Qattiq, tekis, keng asos va barqaror poshna; gumbaz tayanchi tizimi yo'q"],
      ["His", "Barqaror va yerga mustahkam, qisqa yugurishlar uchun biroz amortizatsiya bilan"],
      ["Kimga mos", "Og'irlik ko'tarish, guruh mashg'ulotlari, sxemalar, mashg'ulot ichidagi qisqa yugurishlar"],
      ["Versiyalar", "Nano X5 va zalga yo'naltirilgan Nano Gym 1.0, quyidagi havolalarda"],
      ["Tumshuq qismi", "Keng; Reebok'ning Nano seriyasi shu bilan mashhur"]
    ],
    support: `${P("Og'ir yuk ostida yumshoq poyabzal yassi oyoqning cho'kishiga va tizzaning ichkariga og'ishiga yo'l qo'yadi. Mashg'ulot poyabzali aksincha ishlaydi: qattiq, tekis tagcha oyoqqa mustahkam platforma beradi, shuning uchun butun oyoq bilan bosib, gumbazni faol ushlab turishingiz mumkin. Shu sababli yassi tovonli og'ir atletlar ko'pincha amortizatsiyali yugurish poyabzalidan ko'ra Nano'da o'zini yaxshiroq his qiladi.")}
${P(`Keng tumshuq qismi ham yordam beradi, chunki yoyilgan barmoqlar kengroq tayanch asosini beradi. Nano qilmaydigan narsa cho'kayotgan gumbazni ushlab turish. Bu kerak bo'lsa, past profilli ichki taglik qo'shing; ${L.ins} sahifasiga qarang. ${L.gym} qo'llanmamizda boshqa variantlar bor, ${L.metcon} esa yaqin raqibni solishtiradi.`)}`,
    extra: [{ id: "vs-gym", h2: "Nano X5 va Nano Gym", html: `${table(["", "Nano X5", "Nano Gym 1.0"], [
      ["Nima uchun yaratilgan", "Universal mashg'ulot: og'irlik ko'tarish, guruh mashg'ulotlari, qisqa yugurishlar", "Sport zali mashg'ulotlari va og'irlik ko'tarish"],
      ["His", "Barqaror, yugurish uchun biroz amortizatsiya bilan", "Barqaror va oddiy"],
      ["Yassi tovon uchun eng yaxshisi, agar", "Og'irlik ko'tarishni yugurish va sakrash bilan aralashtirsangiz", "Asosan og'irlik ko'tarsangiz va oddiy zal poyabzali istasangiz"],
      ["Narx", "Odatda ikkalasining qimmatrog'i", "Odatda arzonroq; e'lonni tekshiring"]
    ])}
${P("Ikkalasida ham Nano g'oyasi bor: tekis, barqaror asos va keng old qism. Mashg'ulotlaringizda yugurish yoki ko'p sakrash bo'lsa X5 ni tanlang; asosan og'irlik ko'tarsangiz va kamroq sarflamoqchi bo'lsangiz Nano Gym ni tanlang.")}` }],
    suits: [
      "Og'irlik ko'tarasiz, CrossFit uslubidagi mashg'ulotlar yoki HIIT bilan shug'ullanasiz.",
      "Yassi oyoqlaringiz keng va tor krossovkalar barmoqlaringizni siqadi.",
      "Ko'p zal mashg'ulotlaringiz uchun bitta poyabzal istaysiz."
    ],
    elsewhere: [
      `Bir martada bir necha kilometrdan ko'proq yugurasiz. Yo'l yugurish poyabzalidan foydalaning; ${A("/best-running-shoes-flat-feet/", "yassi tovon uchun eng yaxshi yugurish poyabzallari")} sahifasiga qarang.`,
      "Kun bo'yi yurish uchun gumbaz tayanchi kerak.",
      "Og'ir olimpiya shtangasi bilan shug'ullanasiz va poshnasi ko'tarilgan maxsus poyabzal istaysiz."
    ],
    fit: fitStd("Nano seriyasi odatda o'lchamiga yaqin keladi va tumshuq qismi keng. Ikki o'lcham orasida bo'lsangiz va ichki taglik ishlatsangiz, kattarog'ini sinab ko'ring."),
    alts: [
      `${A("/shoe-reviews/nike-metcon-review/", "Nike Metcon sharhi")}: eng mashhur raqib.`,
      `${A("/best-gym-shoes-flat-feet/", "yassi tovon uchun eng yaxshi sport zali poyabzallari")}: to'liq zal ro'yxati.`,
      `${A("/guides/best-gym-and-hiking-shoes-for-flat-feet-2026/", "Sport zali va sayohat poyabzallari 2026")}: ko'proq mashg'ulot tanlovlari.`
    ],
    tryMore: `Uni ${L.gym} sharhimizdagi boshqa tanlovlar bilan solishtiring.`,
    ids: [["reebokNanoX5", "Reebok Nano X5: universal mashg'ulot"], ["reebokNanoGym", "Reebok Nano Gym 1.0: og'irlik ko'tarish, arzonroq"], ["nikeMetcon", "Muqobil: Nike Metcon"], ["superfeetBlue", "Qo'shimcha: Superfeet Blue ichki tagliklari"]],
    all: ["/best-gym-shoes-flat-feet/", "Boshqa sport zali poyabzallarini ko'rish &rarr;"],
    faq: [
      { q: "Reebok Nano X5 yassi tovon uchun yaxshimi?", a: "Sport zali mashg'ulotlari uchun, ha. Uning qattiq, tekis, keng asosi yuk ostida yassi oyoqni barqaror ushlaydi, keng tumshuq qismi ham yordam beradi. U uzun yugurishlar uchun yaratilmagan." },
      { q: "Reebok Nano X5 da yugursa bo'ladimi?", a: "Mashg'ulot ichidagi qisqa yugurishlar uchun bo'ladi. Uzunroq yugurishlar uchun yaxshi amortizatsiya va tayanchli yugurish poyabzalidan foydalaning." },
      { q: "Nano X5 mi yoki Nano Gym mi?", a: "X5 aralash mashg'ulotlar uchun universal model. Nano Gym og'irlik ko'tarish va zal mashg'ulotlari uchun oddiyroq, odatda arzonroq poyabzal." },
      { q: "Yassi tovon bilan Nano'da ichki taglik kerakmi?", a: "Har doim emas. Ko'p atletlarga tekis asos shundayligicha yoqadi. Gumbazingiz og'risa, past profilli gumbaz tayanchli ichki taglik qo'shing." }
    ]
  }),

  // ---------------------------------------------------------------- Brooks Addiction GTS 15
  mk({
    slug: "is-brooks-addiction-gts-15-good-for-flat-feet",
    name: "Brooks Addiction GTS 15",
    href: "https://link.amazon/B02alObQm",
    img: "/assets/images/products/brooks-addiction-gts-15.webp",
    heroAlt: "Brooks Addiction GTS 15 erkaklar yugurish poyabzali",
    title: "Brooks Addiction GTS 15 yassi tovon uchun yaxshimi? Javob",
    description: "Brooks Addiction GTS 15 yassi tovon uchun yaxshimi? Brooks'ning maksimal tayanchli poyabzali: GuideRails, keng o'lchamlar, kimga mosligi va o'lcham tanlash.",
    eyebrow: "Maksimal tayanch",
    lede: "Ha, Brooks Addiction GTS 15 kuchli ortiqcha pronatsiyali yassi tovon uchun eng mashhur poyabzallardan biri. Bu Brooks'ning yugurish va yurish uchun maksimal tayanchli poyabzali: ortiqcha harakatni cheklovchi GuideRails va keng, qattiq platformaga ega. U odatiy krossovkadan og'irroq va qattiqroq, va aynan shu uning maqsadi.",
    good: "kuchli yassi tovon va kuchli ortiqcha pronatsiya, og'irroq yuguruvchilar va yuruvchilar, kun bo'yi tik turadigan va keng o'lcham kerak bo'lgan odamlar.",
    twice: "yassi tovoningiz yengil va egiluvchan bo'lsa yoki yengil, yumshoq, tez poyabzal istasangiz.",
    bottom: "ishonchli maksimal tayanchli poyabzal. Kamroq nazorat kerak bo'lsa, Adrenaline GTS yumshoqroq.",
    glance: [
      ["Toifa", "Yugurish va yurish uchun maksimal tayanchli poyabzal"],
      ["Tayanch usuli", "Poshna bo'ylab GuideRails va keng, qattiq platforma"],
      ["His", "Qattiq, barqaror va himoyalovchi"],
      ["Kimga mos", "Yurish, kun bo'yi tik turish, kuchli ortiqcha pronatsiya bilan yengil yugurish"],
      ["Kengliklar", "Brooks odatda uni keng (wide) va juda keng (extra-wide) variantlarda chiqaradi; e'lonni tekshiring"],
      ["Vazn", "Odatiy krossovkadan og'irroq"]
    ],
    support: `${P("GuideRails poshnaning ikki tomonidagi qattiqroq tayanchlardir. Ular oyoqni bitta holatga majburlamaydi: poshna va tizza haddan tashqari siljiy boshlaganda ularni ushlab qoladi, yassi oyoq ortiqcha pronatsiya qilganda aynan shu sodir bo'ladi. Addiction ularni keng, qattiq platforma bilan birlashtiradi, shuning uchun oyoq ostida uning ichkariga og'ishini to'xtatadigan ko'proq poyabzal bo'ladi.")}
${P(`Shuncha tayanch kerakligiga ishonchingiz komil bo'lmasa, ${L.vs} haqida o'qing. Yengil yassi tovonli ko'p odamlar xuddi shu GuideRails'ni yengilroq poyabzalda ishlatadigan Adrenaline GTS'dan ko'proq mamnun (${L.adr}ga qarang). Brooks faqat yurish uchun charm versiyasini ham chiqaradi: ${A("/best-walking-shoes-flat-feet/", "Addiction Walker")}.`)}`,
    suits: [
      "To'piqlaringiz ichkariga sezilarli og'adi va yuk ostida gumbazlaringiz butunlay yassilanadi.",
      "Siz og'irroq yuguruvchi yoki yuruvchisiz.",
      "Sizga keng yoki juda keng o'lcham kerak."
    ],
    elsewhere: [
      `Yassi tovoningiz yengil; ${A("/shoe-reviews/brooks-adrenaline-gts-review/", "Brooks Adrenaline GTS sharhi")}ni o'qing.`,
      "Tezlik mashg'ulotlari uchun yengil, egiluvchan poyabzal istaysiz.",
      `Juda yumshoq amortizatsiya istaysiz; Hoka Gaviota kabi yumshoqroq variantlar uchun ${A("/guides/best-max-support-shoes-for-flat-feet/", "eng yaxshi maksimal tayanchli poyabzallar")} sahifasiga qarang.`
    ],
    fit: fitStd("Brooks odatda o'lchamiga to'g'ri keladi. Addiction erkin mosligi va kengliklarning keng tanlovi bilan tanilgan, shuning uchun oyog'ingiz yonlarini siqmaydigan kenglikni tanlang."),
    alts: [
      `${A("/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "Brooks Beast GTS 24")}: Brooks'ning boshqa maksimal tayanchli poyabzali.`,
      `${A("/shoe-reviews/brooks-adrenaline-gts-review/", "Brooks Adrenaline GTS sharhi")}: yengilroq, yumshoqroq variant uchun.`,
      `${A("/guides/is-new-balance-1540v4-good-for-flat-feet/", "New Balance 1540v4")}: boshqa brenddan harakatni nazorat qilish uchun.`
    ],
    tryMore: `Avval bir nechta modelni solishtirmoqchi bo'lsangiz, ${L.max} ro'yxatimizdan boshlang.`,
    ids: [["brooksAddictionGts15", "Brooks Addiction GTS 15: maksimal tayanch"], ["brooksBeastGts24", "Muqobil: Brooks Beast GTS 24"], ["brooksAdrenaline", "Muqobil: Brooks Adrenaline GTS"], ["brooksAddictionWalker2", "Yurish versiyasi: Addiction Walker 2"]],
    all: ["/guides/best-max-support-shoes-for-flat-feet/", "Barcha maksimal tayanchli tanlovlarni ko'rish &rarr;"],
    faq: [
      { q: "Brooks Addiction GTS 15 yassi tovon uchun yaxshimi?", a: "Ha, ayniqsa kuchli ortiqcha pronatsiyada. Bu Brooks'ning GuideRails va keng, qattiq asosli maksimal tayanchli poyabzali, odatda keng va juda keng o'lchamlarda chiqadi." },
      { q: "Addiction GTS 15 yurish uchun yaxshimi?", a: "Ha. Ko'pchilik uni yurish va kun bo'yi tik turish uchun sotib oladi. Brooks faqat yurish uchun charm Addiction Walker'ni ham chiqaradi." },
      { q: "Addiction GTS 15 mi yoki Adrenaline GTS mi?", a: "Addiction tayanchliroq va qattiqroq. Adrenaline yengilroq va yumshoqroq, yengil va o'rtacha yassi tovonga mos." },
      { q: "Addiction GTS 15 keng o'lchamlarda chiqadimi?", a: "Brooks odatda uni keng va juda keng variantlarda chiqaradi. O'lchamingiz uchun variantlarni e'londan tekshiring." }
    ]
  }),

  // ---------------------------------------------------------------- ASICS Gel-Kayano 31
  mk({
    slug: "is-asics-gel-kayano-31-good-for-flat-feet",
    name: "ASICS Gel-Kayano 31",
    href: "https://link.amazon/B03EAuaSx",
    img: "/assets/images/products/asics-gel-kayano-31-women.webp",
    heroAlt: "ASICS Gel-Kayano 31 ayollar yugurish poyabzali",
    title: "ASICS Gel-Kayano 31 yassi tovon uchun yaxshimi? Halol javob",
    description: "ASICS Gel-Kayano 31 yassi tovon uchun yaxshimi? 4D Guidance System, kimga mosligi, ayollar modeli o'lchamlari va muqobillar bo'yicha aniq, halol javob.",
    eyebrow: "Stabil yugurish",
    lede: "Ha, yengil va o'rtacha ortiqcha pronatsiyali yassi tovon uchun ASICS Gel-Kayano 31 oqilona tanlov. Bu ASICS'ning premium stabil poyabzali: yumshoq, amortizatsiyali yurish va yumshoq tayanch beruvchi 4D Guidance System bilan. ASICS o'shandan beri yangi Kayano versiyalarini chiqargan, shuning uchun 31 ni ko'pincha arzonroq topish mumkin.",
    good: "kundalik yugurish va yurish, qattiq his qilmasdan barqarorlik istagan yassi tovon va uzun, oson masofalar.",
    twice: "sizga qattiq, maksimal nazorat kerak bo'lsa yoki yengil, tez poyabzal istasangiz.",
    bottom: "yassi tovon uchun yumshoq, tayanchli kundalik poyabzal. Endi eng yangi Kayano emasligi uchun narxi juda qulay.",
    glance: [
      ["Toifa", "Amortizatsiyali stabil yugurish poyabzali"],
      ["Tayanch usuli", "4D Guidance System: qattiq medial ustun o'rniga oyoqni yo'naltiradigan kengroq, shakllangan asos"],
      ["His", "Yumshoq va amortizatsiyali, yumshoq yo'naltirish bilan"],
      ["Kimga mos", "Kundalik yugurishlar, uzun oson masofalar, yurish"],
      ["Versiya", "Quyidagi xarid havolasida ayollar modeli"],
      ["Kengliklar", "ASICS ko'pincha keng versiyalarni taklif qiladi; e'lonni tekshiring"]
    ],
    support: `${P("Eski Kayano'larda oyoqning ichkariga aylanishini sekinlashtirish uchun ichki tomonda qattiq ko'pik bo'lagi bor edi. Yangi Kayano'lar ASICS 4D Guidance System deb ataydigan yechimdan foydalanadi: oyoqni yumshoqroq yo'naltiradigan kengroq, shakllangan o'rta tagcha. Ko'p yassi tovonlar uchun bu yumshoq amortizatsiya bilan birga deyarli sezilmaydigan tayanch degani.")}
${P(`Kayano seriyasi haqida ko'proq bilish uchun poyabzal yillar davomida qanday o'zgarganini yorituvchi ${L.kay}ni va ${A("/comparisons/asics-gel-kayano-vs-hoka-bondi/", "Gel-Kayano va Hoka Bondi")} taqqoslashini o'qing.`)}`,
    suits: [
      "Sizda yassi yoki past gumbaz bor va yengil yoki o'rtacha ortiqcha pronatsiya qilasiz.",
      "Yumshoq, amortizatsiyali yurishni yoqtirasiz.",
      "Ishonchli kundalik poyabzal istaysiz va sizga eng yangi versiya shart emas."
    ],
    elsewhere: [
      `Sizga eng qattiq nazorat kerak; ${A("/guides/best-max-support-shoes-for-flat-feet/", "eng yaxshi maksimal tayanchli poyabzallar")} sahifasiga qarang.`,
      "Tezlik mashg'ulotlari uchun yengil, tez poyabzal istaysiz.",
      `Qattiqroq, an'anaviyroq stabil hisni afzal ko'rasiz; ${A("/guides/is-asics-gt-2000-14-good-for-flat-feet/", "ASICS GT-2000 14")} ga qarang.`
    ],
    fit: fitStd("Kayano odatda o'lchamiga to'g'ri keladi, qulay, yumshoq qoplamali moslik bilan. Oyog'i keng ayollar e'londa keng versiyani tekshirishi kerak."),
    alts: [
      `${A("/guides/is-asics-gt-2000-14-good-for-flat-feet/", "ASICS GT-2000 14")}: ASICS'ning yengilroq, arzonroq stabil poyabzali.`,
      `${A("/guides/is-brooks-beast-gts-24-good-for-flat-feet/", "Brooks Ariel GTS 24")}: ko'proq tayanch uchun.`,
      `${A("/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/", "Hoka Gaviota 5 va Brooks Beast GTS 24")}: yumshoqroq maksimal tayanchli variantlar uchun.`
    ],
    tryMore: `Avval bir nechta modelni solishtirmoqchi bo'lsangiz, ${L.hub}dan boshlang.`,
    ids: [["asicsKayano31Women", "ASICS Gel-Kayano 31 (ayollar)"], ["asicsGt2000Women", "Muqobil: ASICS GT-2000 14 (ayollar)"], ["brooksArielGts24", "Muqobil: Brooks Ariel GTS 24"], ["hokaGaviota5Women", "Muqobil: Hoka Gaviota 5 (ayollar)"]],
    all: ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "Barcha stabil tanlovlarni ko'rish &rarr;"],
    faq: [
      { q: "ASICS Gel-Kayano 31 yassi tovon uchun yaxshimi?", a: "Yengil va o'rtacha yassi tovon uchun, ha. Bu ASICS 4D Guidance System'li yumshoq stabil poyabzal. Kuchli ortiqcha pronatsiyada qattiqroq maksimal tayanchli poyabzalni tanlang." },
      { q: "4D Guidance System nima?", a: "Bu ASICS'ning yangi Kayano'lardagi shakllangan, kengroq o'rta tagcha uchun nomi: u ichki tomondagi qattiq ko'pik bo'lagi o'rniga oyoqni yumshoq yo'naltiradi." },
      { q: "Kayano 31 ni hali ham sotib olishga arziydimi?", a: "Ha. Yangi Kayano'lar chiqqan, lekin 31 hali ham qobiliyatli stabil poyabzal va ko'pincha arzonroq." },
      { q: "Kayano 31 ning erkaklar versiyasi bormi?", a: `Ha. Bu sahifadagi havola ayollar versiyasiga olib boradi; erkaklar Kayano'si haqida ${A("/shoe-reviews/asics-gel-kayano-review/", "ASICS Gel-Kayano sharhi")}mizda yozilgan.` }
    ]
  }),

  // ---------------------------------------------------------------- Trail roundup
  {
    lang: "uz",
    path: "uz/guides/best-trail-running-shoes-for-flat-feet",
    crumbs: CRUMBS,
    crumbName: "Yassi tovon uchun eng yaxshi treyl yugurish poyabzallari",
    date: DATE,
    title: "Yassi tovon uchun eng yaxshi treyl poyabzallar 2026: 5 tanlov",
    description: "2026-yilda yassi tovon uchun eng yaxshi treyl yugurish poyabzallari: Brooks Cascadia 20, Hoka Speedgoat 7 va Saucony Peregrine 16 hamda arzonroq eski versiyalar.",
    eyebrow: "Treyl yugurish",
    h1: "Yassi tovon uchun eng yaxshi treyl yugurish poyabzallari (2026)",
    lede: "Tog' yo'llari (treyllar) yassi tovon uchun og'ir: har bir tosh va ildiz oyoqni og'diradi, uzun tushishlar esa gumbazga yuk beradi. To'g'ri treyl poyabzali barqaror asos, ishonsa bo'ladigan ushlash va masofaga yetarli amortizatsiya beradi. Quyida bizning tanlovlarimiz va har biri qanday yassi tovonga mosligi.",
    ogImage: "https://flatfeetshoeguide.com/assets/images/products/brooks-cascadia-20.webp",
    jump: JUMP,
    sections: [
      {
        id: "verdict", h2: "Tezkor tanlovlar",
        html: `${HERO("https://link.amazon/B09qJyVlM", "/assets/images/products/brooks-cascadia-20.webp", "Brooks Cascadia 20 treyl yugurish poyabzali")}${UL([
  `<strong>Eng barqaror universal model:</strong> ${L.g.cascadia}, toshloq yerda himoyalovchi va mustahkam.`,
  `<strong>Eng amortizatsiyali:</strong> ${L.g.speedgoat}, muammo zarbda bo'lganda uzun yugurishlar va ultramarafonlar uchun.`,
  `<strong>Eng chaqqon:</strong> ${L.g.peregrine}, loy va qisqaroq yugurishlar uchun past va yaxshi ushlaydigan.`,
  "<strong>Eng yaxshi narx:</strong> oldingi Brooks Cascadia 19 yoki eskiroq Saucony Peregrine 12, agar ularni o'lchamingizda topsangiz."
])}\n${NOTE_LIST}`
      },
      {
        id: "compare", h2: "Tanlovlar solishtirilgan",
        html: table(["Poyabzal", "His", "Yassi tovon uchun barqarorlik", "Kimga mos"], [
          [L.g.cascadia, "Himoyalovchi, mustahkam", "<strong>Eng yuqori</strong>: qattiq, barqaror platforma", "Toshloq, texnik treyllar, tez sayohat"],
          [L.g.speedgoat, "<strong>Eng amortizatsiyali</strong>, dumalovchi", "Yaxshi: balandligiga nisbatan keng asos", "Uzun yugurishlar, ultramarafonlar, tushishlar"],
          [L.g.peregrine, "Chaqqon, yerga yaqin", "Yaxshi: past platforma, gumbaz tayanchi kam", "Loy, bo'sh yer, qisqaroq yugurishlar"],
          ["Brooks Cascadia 19", "Cascadia 20 ga yaqin", "Yuqori", "20 bilan bir xil, ko'pincha arzonroq"],
          ["Saucony Peregrine 12", "Eskiroq Peregrine dizayni", "Yaxshi", "Tejamkor zaxira yoki loy uchun poyabzal"]
        ])
      },
      {
        id: "what", h2: "Yassi tovonga treyl poyabzalida nima kerak",
        html: `${UL([
  "<strong>Keng, qattiq asos.</strong> Notekis yer oyoqni doimo ichkariga itaradi. Treylda keng, barqaror platforma yassi tovon uchun har qanday alohida gumbaz xususiyatidan ko'ra ko'proq foyda beradi.",
  "<strong>Mahkam ushlaydigan poshna.</strong> Tushishlarda sirpanuvchi poshna oyoqning ag'darilishiga va barmoqlarning oldinga urilishiga yo'l qo'yadi.",
  "<strong>Ishonsa bo'ladigan ushlash.</strong> Har bir sirpanish to'piq va gumbazning keskin burilishi demak. Chuqurroq bo'rtiqlar loy va bo'sh tuproqda yordam beradi.",
  "<strong>Masofangizga mos amortizatsiya.</strong> Uzunroq yugurishlarga ko'proq amortizatsiya kerak; qisqa, texnik yugurishlarda pastroq poyabzal foydaliroq.",
  "<strong>Ichki taglik uchun joy.</strong> Ko'pchilik treyl poyabzallari neytral. Ortiqcha pronatsiya qilsangiz, gumbaz tayanchli ichki taglik yetishmayotgan tayanchni qo'shadi."
])}
${P(`Sizga qancha tayanch kerakligini bilmaysizmi? ${L.vs} haqida va ${A("/guides/running-with-flat-feet/", "yassi tovon bilan yugurish")} qo'llanmamizni o'qing.`)}`
      },
      {
        id: "picks", h2: "Tanlovlar batafsil",
        html: `        <h3>Brooks Cascadia 20: eng barqaror universal model</h3>
${P(`Brooks Cascadia'ni notekis yerda barqaror qolishi uchun quradi, oyoq ostida o'tkir toshlardan himoyasi bor. U neytral, lekin qattiq, mustahkam platformasi texnik treyllarda chayqaladigan yassi tovonga mos keladi va yengil sayohat poyabzali bo'lib ham xizmat qiladi. To'liq javob: ${A("/guides/is-brooks-cascadia-20-good-for-flat-feet/", "Brooks Cascadia 20 yassi tovon uchun yaxshimi?")}`)}
        <h3>Hoka Speedgoat 7: eng amortizatsiyali</h3>
${P(`Keng asosli, bo'rtiqli tashqi tagchali yumshoq, yuqori amortizatsiyali treyl poyabzali. Uzun yugurishlarda oyog'ingiz zarbdan og'risa, uni tanlang. Juda texnik yerda balandligi uni kamroq aniq his qildirishi mumkin. To'liq javob: ${A("/guides/is-hoka-speedgoat-7-good-for-flat-feet/", "Hoka Speedgoat 7 yassi tovon uchun yaxshimi?")}`)}
        <h3>Saucony Peregrine 16: eng chaqqon</h3>
${P(`Pastroq va yengilroq, kuchli ushlash bilan. Past poyabzal tabiiy ravishda barqaror, lekin gumbazga kam yordam beradi, shuning uchun yassi tovoningiz yengildan kuchliroq bo'lsa, uni ichki taglik bilan kiying. To'liq javob: ${A("/guides/is-saucony-peregrine-16-good-for-flat-feet/", "Saucony Peregrine 16 yassi tovon uchun yaxshimi?")}`)}
        <h3>Pulni tejang: Cascadia 19 va Peregrine 12</h3>
${P("Oldingi versiyalar joriy poyabzal xarakterini saqlaydi va ko'pincha chegirmada bo'ladi. Cascadia 19 20-versiyaga juda yaqin. Peregrine 12 bir necha versiya eskiroq, shuning uchun unga tejamkor yoki zaxira juft sifatida qarang va o'lchamingiz hali sotuvda borligini tekshiring.")}`
      },
      {
        id: "insoles", h2: "Treyl yugurish uchun ichki tagliklar va o'lcham",
        html: UL([
          `<strong>Yarim o'lcham kattaroq oling,</strong> agar uzun tushishlarda yugursangiz. Oyoq shishadi, barmoqlar esa hech qachon oldinga urilmasligi kerak. O'lchamlarni o'girish uchun ${L.size}dan foydalaning.`,
          `<strong>Ortiqcha pronatsiya qilsangiz, ichki taglik qo'shing.</strong> Avval standart tagligini chiqarib oling. ${L.ins} sahifasiga qarang.`,
          `<strong>Bog'ichni tushish uchun bog'lang.</strong> "Poshna qulfi" usulida bog'lash oyoqni orqada ushlab turadi; ${A("/guides/how-to-lace-shoes-for-flat-feet/", "yassi tovonda poyabzal bog'ichini qanday bog'lash")} sahifasiga qarang.`,
          `<strong>Og'ir yuk bilan sayohat qilasizmi?</strong> Sayohat poyabzali yoki botinka sizga ko'proq mos kelishi mumkin; ${L.hike} sahifasiga qarang.`
        ])
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["brooksCascadia20", "Eng barqaror: Brooks Cascadia 20"], ["hokaSpeedgoat7", "Eng amortizatsiyali: Hoka Speedgoat 7"], ["sauconyPeregrine16", "Eng chaqqon: Saucony Peregrine 16"], ["brooksCascadia19", "Yaxshi narx: Brooks Cascadia 19"], ["sauconyPeregrine12", "Tejamkor: Saucony Peregrine 12"], ["superfeetBlue", "Qo'shimcha: Superfeet Blue ichki tagliklari"]],
      all: ["/best-hiking-shoes-for-flat-feet/", "Yassi tovon uchun sayohat poyabzallarini ko'rish &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun eng yaxshi treyl yugurish poyabzali qaysi?", a: "Ko'pchilik yassi tovon uchun Brooks Cascadia 20, chunki uning qattiq, barqaror platformasi oyoqni notekis yerda barqaror ushlaydi. Uzun yugurishlar uchun Hoka Speedgoat 7 ko'proq amortizatsiya qo'shadi." },
      { q: "Stabil treyl yugurish poyabzallari bormi?", a: "Bir nechtasi bor, lekin ko'pchilik treyl poyabzallari neytral. Yassi tovonli treyl yuguruvchilar odatda barqaror platforma va gumbaz tayanchli ichki taglikka tayanadi." },
      { q: "Treyl yugurish uchun kattaroq o'lcham olish kerakmi?", a: "Ko'pincha yarim o'lcham, chunki uzun yugurishlarda oyoq shishadi va tushishlarda barmoqlar oldinga uriladi. Har doim qiyalikda barmoqlar uchun joyni tekshiring." },
      { q: "Treyl yugurish poyabzallarini sayohat uchun ishlatsa bo'ladimi?", a: "Ha, yengil yuk bilan bir kunlik sayohatlar uchun. Og'ir yuk yoki nam yer uchun odatda sayohat poyabzali yoki botinka yaxshiroq." }
    ]
  }
];

module.exports = { PAGES };
