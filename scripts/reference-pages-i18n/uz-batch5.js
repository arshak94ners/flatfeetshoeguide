/*
 * Uzbek (Latin script) translations of the batch-5 pages defined in
 * scripts/new-pages-en-11.js (5 "Is the X good for flat feet?" guides, 4 comparisons and the
 * weightlifting shoe roundup). Built by scripts/gen-reference-pages.js.
 * Research-based: none of these shoes were worn or tested by the author.
 */
"use strict";

const { table } = require("../reference-tables");
const { HERO: HERO_EN10, ogOf } = require("../new-pages-en-10");
const { DUO } = require("../new-pages-en-11");

const DATE = "2026-12-17";
const CRUMBS = [{ name: "Qo'llanmalar", path: "uz/guides/" }];
const CRUMBS_VS = [{ name: "Taqqoslashlar", path: "uz/comparisons/" }];
const SHOP_H2 = "Joriy narxlarni tekshiring";
const JUMP = "Joriy narxlarga o'tish &darr;";
const HERO_UZ = { caption: "Ko'rsatilgan rang e'londagidan farq qilishi mumkin.", cta: "Amazon'da narxni ko'rish", newTab: " (yangi oynada ochiladi)" };
const DUO_UZ = { cta: "Narxini ko'rish", newTab: " (yangi oynada ochiladi)", caption: "Ko'rsatilgan ranglar e'lonlardagidan farq qilishi mumkin." };
const HERO = (id, alt) => HERO_EN10(id, alt, HERO_UZ);

const NOTE = (name) => `        <p><strong>Bu sahifa qanday tayyorlangan:</strong> u tadqiqotga asoslangan. Ma'lumotlar ishlab chiqaruvchining tavsiflari va ${name} haqida e'lon qilingan sharhlardan olingan. Men uni kiyib ko'rmaganman, shuning uchun bu yerdagi hech narsa kiyib sinash natijasi emas. Modellar har yili yangilanadi, shuning uchun sotib olishdan oldin e'londagi joriy kenglik va o'lcham variantlarini tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas; og'riq o'tmasa, ortoped-podiatrga murojaat qiling.</p>`;
const NOTE_LIST = `        <p><strong>Bu sahifa qanday tayyorlangan:</strong> u tadqiqotga asoslangan. Ma'lumotlar ishlab chiqaruvchilarning tavsiflari va shu sahifadagi poyabzallar haqida e'lon qilingan sharhlardan olingan. Men ularni kiyib ko'rmaganman, shuning uchun bu yerdagi hech narsa kiyib sinash natijasi emas. Modellar har yili yangilanadi, shuning uchun sotib olishdan oldin e'londagi joriy kenglik va o'lcham variantlarini tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas; og'riq o'tmasa, ortoped-podiatrga murojaat qiling.</p>`;
const NOTE_VS = (a, b) => `        <p><strong>Bu sahifa qanday tayyorlangan:</strong> men ikkala poyabzalni ham kiyib ko'rmaganman. Bu taqqoslash ishlab chiqaruvchilarning tavsiflari hamda ${a} va ${b} haqida e'lon qilingan sharhlar asosida tuzilgan, shuning uchun bu yerdagi hech narsa kiyib sinash natijasi emas. Joriy o'lcham va kengliklarni e'lonlarda tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas.</p>`;

const TRY_RUN = `        <ol>
          <li>Uni kun oxirida, yugurish yoki mashg'ulotda kiyadigan paypog'ingiz bilan va agar ishlatsangiz, o'zingizning ichki taglik yoki ortopedik tagligingiz bilan sinab ko'ring.</li>
          <li>Poshna qopqog'ini siqib ko'ring, so'ng poyabzalni sochiqday buring. Tayanchli poyabzal ikkalasiga ham qarshilik qiladi.</li>
          <li>Tik turing va gumbazingizning ichki cheti qattiq bosilmayotganini, yurganda poshnangiz ko'tarilmayotganini tekshiring.</li>
          <li>Avval uyda bir necha daqiqa yuring yoki yengil yuguring, shunda uni hali qaytarish mumkin bo'ladi. Haqiqiy kiyishning birinchi haftasidagi og'riq poyabzalni "o'rgatish" uchun emas, qaytarish uchun sababdir.</li>
          <li>Qaytarish muddati yaxshi bo'lgan sotuvchidan xarid qiling va qutini saqlab qo'ying.</li>
        </ol>`;
const TRY_LIFT = `        <ol>
          <li>Ularni mashg'ulotda kiyadigan paypog'ingiz bilan va agar ishlatmoqchi bo'lsangiz, ortopedik tagligingiz bilan sinab ko'ring.</li>
          <li>O'z vazningiz bilan bir necha marta sekin o'tirib-turing. Poshnalaringiz yerda qolishi, tizzalaringiz barmoqlaringiz yo'nalishida harakatlanishi, poyabzal esa poshna ostida bukilmasligi yoki ezilmasligi kerak.</li>
          <li>Tasmani yoping va old qismni tekshiring: barmoqlar bukilmasdan tekis yotishi kerak. Og'ir atletika poyabzallari qattiq va deyarli cho'zilmaydi.</li>
          <li>Ishonch hosil qilmaguningizcha ularni faqat xonada va toza gilamchada kiying, shunda ularni hali qaytarish mumkin bo'ladi.</li>
          <li>Bir necha mashg'ulot davomida yengil yuk bilan boshlang. Balandroq poshna o'tirib-turishingizni o'zgartiradi, shuning uchun og'ir yukka o'tishdan oldin texnikangiz moslashib olsin.</li>
        </ol>`;

const UL = (a) => `        <ul>\n${a.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const P = (s) => `        <p>${s}</p>`;
const A = (href, t) => `<a href="${href}">${t}</a>`;

const L = {
  vs: A("/guides/stability-vs-neutral-vs-motion-control/", "stabil, neytral va harakatni nazorat qiluvchi poyabzal"),
  width: A("/shoe-width-chart/", "poyabzal kengligi jadvali"),
  size: A("/shoe-size-conversion-chart/", "o'lchamlarni o'girish jadvali"),
  ins: A("/best-insoles-for-flat-feet/", "yassi tovon uchun eng yaxshi ichki tagliklar"),
  gym: A("/best-gym-shoes-flat-feet/", "yassi tovon uchun eng yaxshi sport zali poyabzallari"),
  lift: A("/guides/best-weightlifting-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi og'ir atletika poyabzallari"),
  max: A("/guides/best-max-support-shoes-for-flat-feet/", "eng yaxshi maksimal tayanchli poyabzallar"),
  stab: A("/guides/best-stability-running-shoes-for-flat-feet-2026/", "2026-yilning eng yaxshi stabil yugurish poyabzallari"),
  cush: A("/guides/arch-support-vs-cushioning/", "gumbaz tayanchi va amortizatsiya"),
  rails: A("/guides/guiderails-and-guide-shoes-for-flat-feet/", "GuideRails qanday ishlaydi"),
  ex: A("/guides/flat-feet-exercises-and-stretches/", "yassi tovon uchun mashqlar va cho'zilishlar"),
  adr: A("/shoe-reviews/brooks-adrenaline-gts-review/", "Brooks Adrenaline GTS sharhi"),
  kay: A("/shoe-reviews/asics-gel-kayano-review/", "ASICS Gel-Kayano sharhi"),
  metcon: A("/shoe-reviews/nike-metcon-review/", "Nike Metcon sharhi"),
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
    lift: A("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 va Adipower 3"),
    gly: A("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 va Adrenaline GTS"),
    nike: A("/comparisons/nike-structure-plus-vs-nike-structure-25/", "Structure Plus va Structure 25"),
    ariel: A("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 va Gel-Kayano 31")
  }
};

// Why lifting shoes help flat feet (shared by the lifting guides and the roundup).
const LIFT_FLAT = `${P("Og'ir atletika poyabzallari yassi tovonga yugurish poyabzallaridan boshqacha yordam beradi. Ular qadamni amortizatsiya qilmaydi va yo'naltirmaydi. Ular sizga ikki narsa beradi: og'ir shtanga ostida ezilmaydigan qattiq tagcha va chuqur o'tirganda to'pig'ingiz qanchalik bukilishi kerakligini kamaytiradigan ko'tarilgan poshna. O'tirib-turish (squat) bo'yicha tadqiqotlar yumshoq yoki beqaror yuza siz hosil qila oladigan kuchni kamaytirishini ko'rsatadi, shuning uchun og'ir atletika poyabzallari ataylab qattiq qilinadi.")}
${P(`Ular qilmaydigan narsa gumbazingizni ko'tarib turish. Yassi tovon ko'pincha og'ir o'tirib-turishda tizzalarning ichkariga og'ishi bilan birga keladi va buni poyabzalning o'zi tuzatmaydi. Ikki narsa yordam beradi: poyabzalning ichki tagligi olinadigan bo'lsa, gumbaz tayanchli ichki taglik hamda oyoq va son-chanoq mushaklari uchun kuch mashqlari. ${L.ex} sahifamizga qarang.`)}`;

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
  ogImage: ogOf(o.ids[0][0]),
  jump: JUMP,
  sections: [
    { id: "verdict", h2: "Qisqa xulosa", html: `${HERO(o.ids[0][0], o.heroAlt)}${UL([`<strong>Mos keladi:</strong> ${o.good}`, `<strong>O'ylab ko'ring, agar:</strong> ${o.twice}`, `<strong>Xulosa:</strong> ${o.bottom}`])}\n${NOTE(o.name)}` },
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

const mkVs = (o) => ({
  lang: "uz",
  path: "uz/comparisons/" + o.slug,
  crumbs: CRUMBS_VS,
  crumbName: `${o.a} va ${o.b}`,
  date: DATE,
  title: o.title,
  description: o.description,
  eyebrow: "Taqqoslash",
  h1: `${o.a} va ${o.b}: yassi tovon uchun qaysi biri yaxshiroq?`,
  lede: o.lede,
  ogImage: ogOf(o.ids[0][0]),
  jump: JUMP,
  sections: [
    { id: "verdict", h2: "Qisqa xulosa", html: `${DUO(o.ids[0][0], o.ids[1][0], DUO_UZ)}${UL(o.verdict)}\n${NOTE_VS(o.a, o.b)}` },
    { id: "table", h2: "Bir qarashda", html: `${table(["", o.a, o.b], o.glance)}\n        <p class="muted">Ishlab chiqaruvchilarning tavsiflari va e'lon qilingan sharhlar asosida. Joriy kenglik va o'lchamlarni e'lonlarda tasdiqlang.</p>` },
    ...o.sections,
    { id: "who", h2: "Kimga qaysi biri", html: `${table(["Agar siz...", "Tanlovingiz"], o.who)}\n${P(o.whoMore)}` }
  ],
  shop: { h2: SHOP_H2, ids: o.ids, all: o.all },
  faq: o.faq
});

const LIFT_ALL = ["/guides/best-weightlifting-shoes-for-flat-feet/", "Barcha og'ir atletika poyabzallarini ko'rish &rarr;"];
const STAB_ALL = ["/guides/best-stability-running-shoes-for-flat-feet-2026/", "Barcha stabil poyabzallarni ko'rish &rarr;"];

const PAGES = [
  // ---------------------------------------------------------------- adidas Powerlift 5
  mk({
    slug: "is-adidas-powerlift-5-good-for-flat-feet",
    name: "adidas Powerlift 5",
    heroAlt: "adidas Powerlift 5 og'ir atletika poyabzali",
    title: "adidas Powerlift 5 yassi tovon uchun yaxshimi? Halol javob",
    description: "adidas Powerlift 5 yassi tovon uchun yaxshimi? Qattiq, biroz ko'tarilgan poshna, olinadigan ichki taglik, tor qolip va Adipower 3 o'rniga kim tanlashi kerak.",
    eyebrow: "Sport zali va og'ir atletika",
    lede: "Ha, o'tirib-turish (squat) va umumiy kuch mashg'ulotlari uchun adidas Powerlift 5 yassi tovonga yaxshi va hamyonbop tanlov. Uning qattiq tagchasi og'ir shtanga ostida tekis qoladi, mo'tadil ko'tarilgan poshnasi chuqur o'tirishni osonlashtiradi, tasma esa oyoqning o'rta qismini mahkamlaydi. Ichki tagligi olinadi, shuning uchun gumbaz tayanchini qo'shishingiz mumkin. Kamchiligi: tumshuq qismi tor.",
    good: "o'tirib-turish, oyoq bilan press (leg press) va umumiy kuch mashg'ulotlari; birinchi og'ir atletika poyabzalini olayotgan yangi boshlovchilar; barqaror asos va ortopedik taglik uchun joy kerak bo'lgan yassi oyoqlar.",
    twice: "oyog'ingiz keng bo'lsa, yulqib va siltab ko'tarish bilan shug'ullanib, balandroq poshna istasangiz yoki og'irlik ko'tarish va yugurish uchun bitta poyabzal kerak bo'lsa.",
    bottom: "barqaror, narxiga arziydigan og'ir atletika poyabzali. O'tirib-turishda gumbazlaringiz cho'ksa, gumbaz tayanchli ichki taglik qo'shing.",
    glance: [
      ["Toifa", "Boshlang'ich darajadagi og'ir atletika va pauerlifting poyabzali"],
      ["Poshna", "Mo'tadil ko'tarilgan: adidas og'ir atletika seriyasidagi eng past poshna (adidas taxminan 15 mm ko'tarilishni ko'rsatadi)"],
      ["O'rta tagcha", "Qattiq, yuqori zichlikdagi EVA (qimmatroq modellardagi qattiqroq TPU emas)"],
      ["Mahkamlash", "Bog'ich va oyoqning o'rta qismi ustidagi yopishqoq tasma (lipuchka)"],
      ["Ichki taglik", "Olinadigan, shuning uchun ortopedik taglik qo'yish mumkin"],
      ["Moslik", "Tor tumshuq qismi; ba'zi sharhlovchilar yarim o'lcham kattaroq olishni maslahat beradi"],
      ["Nima uchun emas", "Yugurish, sakrash yoki uzoq kardio mashg'ulotlari"]
    ],
    support: `${LIFT_FLAT}
${P("Powerlift 5 ning tagchasi qattiq, yuqori zichlikdagi EVA'dan qilingan. Sharhlovchilar uni buralishga qarshi ham, poshna qopqog'ida ham juda qattiq deb baholaydi, aynan shu yuk ostida yassi oyoqning ag'darilishiga yo'l qo'ymaydi. Uning poshnasi maxsus klassik og'ir atletika poyabzalidagidan pastroq va buni ko'p pauerlifterlar hamda yangi boshlovchilar afzal ko'radi: u sizni oldinga og'dirmasdan chuqurroq o'tirishga yordam beradi. O'rta qismdagi tasma bog'ichdan tashqari oyoqni mahkamlaydigan ikkinchi nuqtani qo'shadi.")}`,
    suits: [
      "O'tirib-turish, hamla (lunge) va leg press qilasiz hamda barqaror, tekis tagli asos istaysiz.",
      "Birinchi og'ir atletika poyabzalingizni qimmat narx to'lamasdan olmoqchisiz.",
      "Ortopedik taglik ishlatasiz va olinadigan ichki taglik kerak."
    ],
    elsewhere: [
      `Oyog'ingiz keng; tumshuq qismi tor. Uning o'rniga kengroq ${L.g.nano} ni sinab ko'ring.`,
      `Yulqib va siltab ko'tarish bilan shug'ullanasiz va balandroq poshna istaysiz; ${L.g.adipower} ga qarang.`,
      `Og'irlik ko'tarish va funksional mashg'ulotlar uchun bitta poyabzal istaysiz; ${L.gym} sahifasiga qarang.`
    ],
    fit: fitStd("Sharhlovchilar tumshuq qismi o'rtachadan torroq ekanida yakdil. Ulardan biri o'lchab, poyabzal biroz kichikroq chiqishini aniqlagan va yarim o'lcham kattaroq olishni maslahat beradi; boshqasi uni o'lchamiga to'g'ri keladi deydi, lekin keng oyoq uchun yarim o'lcham kattaroqni tavsiya qiladi. Ortopedik taglik qo'shmoqchi bo'lsangiz, sinab ko'rishga uni ham olib boring."),
    alts: [
      `${L.g.adipower}: yulqib va siltab ko'tarish hamda juda chuqur o'tirish uchun balandroq, qattiqroq poshna.`,
      `${L.g.nano}: aralash mashg'ulotlar uchun tekis, kengroq kross-trening poyabzali.`,
      `${L.lift}: barcha tanlovlarimiz solishtirilgan.`,
      `${L.vsx.lift}: ikki adidas poyabzali yonma-yon.`
    ],
    tryList: TRY_LIFT,
    tryMore: `Hali qaror qilmadingizmi? Barcha variantlarni ${L.lift} sharhimizda solishtiring.`,
    ids: [["adidasPowerlift5", "Barqaror, narxiga arziydigan og'ir atletika poyabzali"], ["adidasAdipower3", "Yuqori daraja: yulqib va siltab ko'tarish uchun balandroq poshna"], ["reebokNanoX5", "Kengroq muqobil: Reebok Nano X5"]],
    all: LIFT_ALL,
    faq: [
      { q: "adidas Powerlift 5 yassi tovon uchun yaxshimi?", a: "Og'irlik ko'tarish uchun, ha. Qattiq tagchasi va o'rta qismdagi tasmasi yuk ostida yassi oyoqni barqaror ushlaydi, olinadigan ichki tagligi esa gumbaz tayanchini qo'shishga imkon beradi. Bu yugurish poyabzali emas va tumshuq qismi tor." },
      { q: "adidas Powerlift 5 ga ortopedik taglik solsa bo'ladimi?", a: "Ha. Ichki taglik olinadi, shuning uchun uni gumbaz tayanchli ichki taglik bilan almashtirishingiz mumkin. Poyabzalni ortopedik taglik bilan sinab ko'ring, chunki tumshuq qismi shundoq ham tor." },
      { q: "Powerlift 5 o'tirib-turish (squat) uchun yaxshimi?", a: "Ha. Ko'pchilik o'tirib-turish uchun aynan qattiq tagcha va mo'tadil ko'tarilgan poshnani istaydi. Balandroq poshna istagan og'ir atletikachilar ko'pincha Adipower 3 ni afzal ko'radi." },
      { q: "adidas Powerlift 5 da yugursa bo'ladimi?", a: "Yo'q. Bu yugurish uchun amortizatsiyasi bo'lmagan qattiq, bukilmas og'ir atletika poyabzali. Uni og'irlik ko'tarish uchun kiying, kardio uchun poyabzalni almashtiring." }
    ]
  }),

  // ---------------------------------------------------------------- adidas Adipower 3
  mk({
    slug: "is-adidas-adipower-3-good-for-flat-feet",
    name: "adidas Adipower 3",
    heroAlt: "adidas Adipower Weightlifting 3 og'ir atletika poyabzali",
    title: "adidas Adipower 3 yassi tovon uchun yaxshimi? Halol javob",
    description: "adidas Adipower Weightlifting 3 yassi tovon uchun yaxshimi? Baland, qattiq poshna, tasma, tor qolip va uni arzonroq Powerlift 5 o'rniga kim tanlashi kerak.",
    eyebrow: "Sport zali va og'ir atletika",
    lede: "Yulqib va siltab ko'tarish hamda chuqur o'tirib-turish uchun, ha. adidas Adipower Weightlifting 3 adidas'ning yuqori darajadagi og'ir atletika poyabzali: Powerlift'nikidan balandroq va qattiqroq poshnaga hamda juda barqaror asosga ega. Yassi oyoq uchun bu yuk ostida bo'shashmaydigan mustahkam platforma demak. U o'z-o'zidan gumbaz tayanchi qo'shmaydi, tor qolipi esa keng oyoqqa mos kelmaydi.",
    good: "yulqib va siltab ko'tarish, shtanga oldinda turadigan (front) va chuqur high-bar o'tirib-turish; balandroq poshna kerak bo'lgan, to'pig'i qotgan (harakati cheklangan) atletlar.",
    twice: "oyog'ingiz keng bo'lsa, asosan low-bar o'tirib-turish bilan pauerlifting qilsangiz yoki endi boshlayotgan bo'lib, arzonroq birinchi juft istasangiz.",
    bottom: "sotib olish mumkin bo'lgan eng barqaror og'ir atletika poyabzallaridan biri. Yuk ostida gumbazlaringiz cho'ksa, uni gumbaz tayanchli ichki taglik bilan kiying.",
    glance: [
      ["Toifa", "Yulqib va siltab ko'tarish uchun yuqori darajadagi og'ir atletika poyabzali"],
      ["Poshna", "Baland: sharhlovchilar samarali poshnani taxminan 22 mm deb o'lchaydi, bu Powerlift 5 nikidan baland"],
      ["O'rta tagcha", "Mustahkamlangan, biroz kengaygan poshnali qattiq TPU"],
      ["Mahkamlash", "Bog'ich va yopishqoq tasma (lipuchka)"],
      ["Ustki qism", "Ripstop mato, oldingi Adipower II nikidan mustahkamroq"],
      ["Moslik", "O'lchamiga to'g'ri keladi, tumshuq qismi biroz tor"],
      ["Narx toifasi", "Yuqori: taxminan Powerlift 5 dan ikki baravar qimmat"]
    ],
    support: `${LIFT_FLAT}
${P("Adipower 3 og'ir atletikadagi eng chuqur holatlar uchun yaratilgan. Uning poshnasi Powerlift 5 nikidan baland, bu esa to'pig'ingiz qotgan bo'lsa ham gavdani tikroq tutib, chuqur o'tirishga imkon beradi. Poshna va o'rta tagcha qattiq TPU'dan, shuning uchun og'ir shtangani siltab qabul qilganingizda hech narsa siqilmaydi. Sharhlovchilar uni mavjud eng barqaror og'ir atletika poyabzallaridan biri deb ta'riflaydi, uchinchi versiyada esa Adipower II ga qaraganda mustahkamroq ripstop ustki qism bor.")}
${P("Yassi oyoq uchun asosiy foyda barqaror platformada. Gumbaz tayanchi ichki taglikdan kelishi kerak, shuning uchun qaror qilishdan oldin poyabzalni ortopedik tagligingiz bilan tekshiring.")}`,
    suits: [
      "Yulqib va siltab ko'tarish yoki chuqur front va high-bar o'tirib-turish bilan shug'ullanasiz.",
      "To'piqlaringiz qotgan va tekis poyabzalda yetarlicha chuqur o'tira olmaysiz.",
      "Eng barqaror asosni istaysiz va buning uchun to'lashga tayyorsiz."
    ],
    elsewhere: [
      `Oyog'ingiz keng. Sharhlovchilar yarim o'lcham kattaroq olishni yoki ${L.g.nano} kabi kengroq poyabzalni tanlashni maslahat beradi.`,
      `Asosan low-bar o'tirib-turish yoki o'lik tortish (deadlift) qilasiz; sizga pastroq poshna ko'proq mos keladi. ${L.g.powerlift} ga qarang.`,
      "Og'irlik ko'tarish va kardio uchun bitta poyabzal istaysiz; buni hech bir haqiqiy og'ir atletika poyabzali yaxshi uddalamaydi."
    ],
    fit: fitStd("Sharhlovchilar uni o'lchamiga to'g'ri keladi, tumshuq qismi biroz tor deydi va keng old qism uchun yarim o'lcham kattaroqni tavsiya qiladi. Og'ir atletika poyabzali zich o'tirishi kerak, chunki oyoq ichida qimirlamasligi lozim, lekin barmoqlaringiz bukilib qolmasligi kerak."),
    alts: [
      `${L.g.powerlift}: pastroq poshna, yumshoqroq narx, pauerlifting va yangi boshlovchilar uchun yaxshi.`,
      `${L.g.nano}: tekis va kengroq, aralash zal mashg'ulotlari uchun.`,
      `${L.lift}: to'liq qisqa ro'yxatimiz.`,
      `${L.vsx.lift}: qaysi adidas poyabzalini tanlash kerak.`
    ],
    tryList: TRY_LIFT,
    tryMore: `Shuncha baland poshna kerakligiga ishonchingiz komil emasmi? Avval ${L.vsx.lift} taqqoslashini o'qing.`,
    ids: [["adidasAdipower3", "Yuqori daraja: yulqib va siltab ko'tarish, chuqur o'tirish"], ["adidasPowerlift5", "Arzonroq narx, pastroq poshna"], ["reebokNanoX5", "Aralash mashg'ulotlar uchun tekis muqobil"]],
    all: LIFT_ALL,
    faq: [
      { q: "adidas Adipower 3 yassi tovon uchun yaxshimi?", a: "Og'irlik ko'tarish uchun, ha. Qattiq, barqaror poshnasi va tasmasi yassi oyoqqa yuk ostida qimirlamaydigan platforma beradi. O'tirib-turishda gumbazlaringiz cho'ksa, gumbaz tayanchli ichki taglik qo'shing." },
      { q: "Yassi tovon uchun Adipower 3 mi yoki Powerlift 5 mi?", a: "Ikkalasi ham barqaror. Adipower 3 da yulqib va siltab ko'tarish hamda chuqur o'tirish uchun balandroq, qattiqroq poshna bor; Powerlift 5 arzonroq, poshnasi pastroq va ichki tagligi olinishi tasdiqlangan. Powerlift 5 va Adipower 3 taqqoslashimizga qarang." },
      { q: "adidas Adipower 3 ning poshnasi qanchalik baland?", a: "Sharhlovchilar samarali poshnani taxminan 22 mm deb o'lchaydi, bu Powerlift 5 nikidan baland. Rasmiy ko'rsatkichni e'londan tekshiring." },
      { q: "Adipower 3 keng oyoq uchun yaxshimi?", a: "Ideal emas. Sharhlovchilar tumshuq qismini biroz tor deb ta'riflaydi va keng old qism uchun yarim o'lcham kattaroq olishni maslahat beradi." }
    ]
  }),

  // ---------------------------------------------------------------- Brooks Glycerin GTS 23
  mk({
    slug: "is-brooks-glycerin-gts-23-good-for-flat-feet",
    name: "Brooks Glycerin GTS 23",
    heroAlt: "Brooks Glycerin GTS 23 erkaklar yugurish poyabzali",
    title: "Brooks Glycerin GTS 23 yassi tovon uchun yaxshimi? Javob",
    description: "Brooks Glycerin GTS 23 yassi tovon uchun yaxshimi? Brooks'ning eng amortizatsiyali stabil poyabzali: GuideRails, DNA Tuned ko'pik, moslik va taqqoslash.",
    eyebrow: "Stabil yugurish",
    lede: "Ha, yengil va o'rtacha ortiqcha pronatsiya hamda maksimal qulaylik istaganlar uchun Brooks Glycerin GTS 23 eng yaxshi tanlovlardan biri. Bu Brooks'ning eng amortizatsiyali stabil poyabzali: GuideRails tizza va poshnalarning chetga siljishiga yo'l qo'ymaydi, azot bilan boyitilgan yumshoq ko'pik esa uzun yugurishlar va uzun kunlardagi zarbni yumshatadi. Kuchli ortiqcha pronatsiya uchun Brooks'da qattiqroq variantlar bor.",
    good: "uzun, yengil yugurishlar, kun bo'yi yurish va tik turish hamda yumshoq amortizatsiya bilan birga yumshoq tayanch istagan yassi tovonli yuguruvchilar.",
    twice: "gumbazlaringiz kuchli cho'kib, qattiq nazorat kerak bo'lsa yoki tezlik mashg'ulotlari uchun yengil, tez poyabzal istasangiz.",
    bottom: "yassi tovonning ko'pchiligiga mos keladigan yumshoq, tayanchli kundalik poyabzal. Kuchli ortiqcha pronatsiyada Addiction yoki Beast ga qarang.",
    glance: [
      ["Toifa", "Maksimal amortizatsiyali stabil yugurish poyabzali"],
      ["Tayanch tizimi", "GuideRails: poshna va tizzaning ortiqcha harakatini cheklovchi qattiqroq yon devorlar"],
      ["Ko'pik", "DNA Tuned, azot bilan boyitilgan: poshnada kattaroq, old qismda kichikroq hujayralar"],
      ["Drop (ko'tarilish farqi)", "Taxminan 8 mm, oldingi Glycerin'lardan pastroq (sotuvchilar va sharhlovchilar ma'lumotlari)"],
      ["His", "Yumshoq, silliq va himoyalovchi"],
      ["Kimga mos", "Yengil sur'atdagi kilometrlar, uzun yugurishlar, yurish, uzun smenalar"],
      ["Narx toifasi", "Yuqori; Adrenaline GTS Brooks'ning arzonroq stabil poyabzali"]
    ],
    support: `${P(`Brooks'ning stabil poyabzallari qattiq medial ustun o'rniga GuideRails'dan foydalanadi. Bu poshnaning ichki va tashqi tomonidagi qattiqroq ko'pik devorlari bo'lib, faqat oyoq va tizza haddan tashqari chetga siljiy boshlaganda ishga tushadi. Ko'p vaqt ularni sezmaysiz. Shu sababli tayanch yumshoq bo'ladi va bu yengil hamda o'rtacha ortiqcha pronatsiyaga mos keladi. Tafsilotlar uchun ${L.rails} sahifasini o'qing.`)}
${P(`Glycerin GTS GuideRails'ni Brooks'ning eng yumshoq amortizatsiyasi bilan birlashtiradi. DNA Tuned ko'pigi yumshoqroq qo'nish uchun poshna ostida kattaroq hujayralardan, javobliroq itarilish uchun old qism ostida esa kichikroq hujayralardan foydalanadi. Sharhlovchilar yurishni silliq va yumshoq deb ta'riflaydi, tayanch esa "bor, lekin bezovta qilmaydi". Yassi oyoqlaringiz asosan zarb va charchoqdan og'risa, bu kuchli kombinatsiya; ${L.cush} sahifasiga qarang.`)}`,
    extra: [{ id: "vs-adrenaline", h2: "Glycerin GTS 23 mi yoki Adrenaline GTS mi?", html: `${P(`Ikkalasida ham GuideRails bor, shuning uchun tayanch o'xshash. Farq amortizatsiya va narxda. Glycerin GTS yumshoqroq, balandroq va uzun yugurishlarda ko'proq himoya qiladi; Adrenaline GTS esa qattiqroq, yengilroq tuyuladi va arzonroq, u klassik kundalik "ishchi ot". To'liq taqqoslash uchun ${L.vsx.gly} va ${L.adr} sahifalariga qarang.`)}` }],
    suits: [
      "Yengil yoki o'rtacha ortiqcha pronatsiya qilasiz va eng avvalo qulaylik istaysiz.",
      "Yengil sur'atda yugurasiz yoki qattiq polda soatlab yurasiz va tik turasiz.",
      "Oyoqlaringiz faqat gumbaz cho'kishidan emas, zarbdan ham og'riydi."
    ],
    elsewhere: [
      `Gumbazlaringiz butunlay cho'kadi; ${L.g.addiction} yoki ${L.max} sahifasiga qarang.`,
      "Tempo yugurishlar va musobaqalar uchun yengilroq, tezroq poyabzal istaysiz.",
      "Juda yumshoq, baland poyabzal yoqmaydi; Adrenaline GTS qattiqroq."
    ],
    fit: fitStd("Ko'pchilik sharhlovchilar Brooks o'lchamiga to'g'ri keladi deb hisoblaydi. Bir sharhlovchi oyoqni mahkamlashni sozlashda qiynalgan (old qism ustida bosim yoki poshnaning biroz sirpanishi), shuning uchun turli bog'lash usullarini sinab ko'ring; poshna qulfi usuli ko'pincha sirpanishni bartaraf etadi. Keng variantlarni e'londan tekshiring."),
    alts: [
      `${L.adr}: qattiqroq, arzonroq Brooks stabil poyabzali.`,
      `${L.g.plus}: Nike'ning eng amortizatsiyali stabil poyabzali.`,
      `${L.g.addiction}: kuchli ortiqcha pronatsiya uchun maksimal tayanch.`,
      `Ko'proq variantlar uchun: ${L.stab}.`
    ],
    tryMore: `Amortizatsiyali stabil poyabzallarni solishtiryapsizmi? ${L.vsx.gly} taqqoslashini va ${L.stab} sharhimizni o'qing.`,
    ids: [["brooksGlycerinGts23", "Brooks'ning eng amortizatsiyali stabil poyabzali"], ["brooksAdrenaline", "Arzonroq, qattiqroq: Adrenaline GTS"], ["nikeStructurePlus", "Raqib: Nike Structure Plus"]],
    all: STAB_ALL,
    faq: [
      { q: "Brooks Glycerin GTS 23 yassi tovon uchun yaxshimi?", a: "Ha, yengil va o'rtacha ortiqcha pronatsiyada. GuideRails yumshoq tayanch beradi, DNA Tuned ko'pigi esa maksimal amortizatsiya beradi. Kuchli ortiqcha pronatsiyada qattiqroq Addiction yoki Beast kerak bo'lishi mumkin." },
      { q: "Glycerin 23 va Glycerin GTS 23 o'rtasida qanday farq bor?", a: "GTS versiyasiga Brooks'ning tayanch tizimi GuideRails qo'shilgan. Oddiy Glycerin neytral. Ortiqcha pronatsiya qiladigan yassi oyoq uchun GTS ni tanlang." },
      { q: "Glycerin GTS 23 kun bo'yi yurish va tik turish uchun yaxshimi?", a: "Ha. Yumshoq amortizatsiyasi va yumshoq tayanchi uni hamshiralar, o'qituvchilar va soatlab oyoqda turadigan har bir kishi uchun mashhur tanlovga aylantiradi." },
      { q: "Yassi tovon uchun Glycerin GTS 23 mi yoki Adrenaline GTS mi?", a: "Ikkalasida ham bir xil turdagi tayanch bor. Maksimal amortizatsiya uchun Glycerin GTS ni, qattiqroq va arzonroq kundalik poyabzal uchun Adrenaline GTS ni tanlang." }
    ]
  }),

  // ---------------------------------------------------------------- Nike Structure Plus
  mk({
    slug: "is-nike-structure-plus-good-for-flat-feet",
    name: "Nike Structure Plus",
    heroAlt: "Nike Structure Plus erkaklar yo'l yugurish poyabzali",
    title: "Nike Structure Plus yassi tovon uchun yaxshimi? Halol javob",
    description: "Nike Structure Plus yassi tovon uchun yaxshimi? Nike'ning eng amortizatsiyali stabil poyabzali: ZoomX va ReactX ko'pigi, yumshoq tayanch va juda keng o'lcham.",
    eyebrow: "Stabil yugurish",
    lede: "Ha, yengil va o'rtacha ortiqcha pronatsiyada Nike Structure Plus qulay va tayanchli tanlov. Nike uni o'zining eng amortizatsiyali stabil poyabzali deb ataydi: ReactX ustida ZoomX ko'pigi qatlami, poshna va gumbazni o'rab turuvchi tayanch tizimi va baland yon devorlar. Qattiq medial ustun yo'q, shuning uchun tayanch yumshoq seziladi. U juda keng (extra-wide) variantda ham chiqadi.",
    good: "kundalik kilometrlar, uzun yengil yugurishlar va yurish, ayniqsa yumshoq tayanch bilan birga yumshoq amortizatsiya istasangiz; juda keng varianti tufayli keng oyoqlar.",
    twice: "kuchli ortiqcha pronatsiya uchun qattiq nazorat kerak bo'lsa yoki yengil, tez poyabzal istasangiz.",
    bottom: "yengil va o'rtacha ortiqcha pronatsiyali yassi tovon uchun yumshoq, barqaror kundalik poyabzal.",
    glance: [
      ["Toifa", "Maksimal amortizatsiyali stabil yugurish poyabzali"],
      ["Ko'pik", "ReactX ustida ZoomX"],
      ["Tayanch", "Poshna va gumbazni o'rab turuvchi o'rta qism tayanch tizimi va katta yon devorlar; medial ustun yo'q"],
      ["Drop (ko'tarilish farqi)", "10 mm (Nike)"],
      ["Kengliklar", "Oddiy va juda keng (Nike)"],
      ["Ichki taglik", "RunRepeat laboratoriya sharhiga ko'ra olinadigan"],
      ["His", "Yumshoq va himoyalovchi; tez poyabzaldan og'irroq"]
    ],
    support: `${P(`Structure Plus yassi oyoqni qattiq ustun bilan emas, shakli bilan qo'llab-quvvatlaydi. Nike'ning o'rta qism tayanch tizimi poshna va gumbazni o'rab turadi, katta yon devorlar esa oyoqni keng platforma markazida ushlaydi. Sharhlovchilar stabillikni bezovta qilmaydigan deb ta'riflaydi: u charchaganingizda yordamga keladi, lekin gumbazni itarmaydi. Yengil va o'rtacha ortiqcha pronatsiyali ko'pchilik aynan shunday tayanchni afzal ko'radi. Sizga qancha tayanch kerakligini bilmasangiz, ${L.vs} haqidagi qo'llanmaga qarang.`)}
${P("Amortizatsiya ikkinchi yarmi. Nike'ning eng yumshoq va eng sakrovchan ko'pigi ZoomX qatlami chidamliroq ReactX ustida joylashgan. Sharhlovchilar uning uzun yugurishlardagi zarbni yutishini maqtaydi, evaziga esa poyabzal yengilroq modellardan og'irroq va bo'g'iqroq tuyuladi.")}`,
    extra: [{ id: "vs-25", h2: "Structure Plus mi yoki Structure 25 mi?", html: `${P(`Structure 25 Nike'ning oddiy stabil poyabzali: qattiqroq, pastroq va arzonroq, Cushlon ko'pigi va old qismda Zoom Air bloki bilan. Structure Plus esa ZoomX va ReactX'li yuqori darajadagi, yumshoqroq versiya. Keyinchalik Nike 25 ning vorisi sifatida Structure 26 ni chiqardi. ${L.vsx.nike} taqqoslashiga va ${L.g.s25} qo'llanmamizga qarang.`)}` }],
    suits: [
      "Yengil yoki o'rtacha ortiqcha pronatsiya qilasiz va yumshoq, amortizatsiyali poyabzal istaysiz.",
      "Oyog'ingiz keng va sizga juda keng variant kerak.",
      "Yengil sur'atda uzoq yugurasiz yoki ko'p yurasiz."
    ],
    elsewhere: [
      `Gumbazlaringiz kuchli cho'kadi; ${L.max} sahifasiga qarang.`,
      "Tezlik mashg'ulotlari uchun yengil poyabzal istaysiz.",
      "Qattiqroq, yerni ko'proq his qiladigan poyabzal yoqadi; Structure 25 yoki 26 qattiqroq."
    ],
    fit: fitStd("RunRepeat uni o'lchamiga to'g'ri keladi, tumshuq qismi esa biroz tor deb topgan. Bu sizni tashvishlantirsa, juda keng versiya haqiqiy variant. Nike o'lchamlari boshqa brendlardan farq qilishi mumkin, shuning uchun e'londagi o'lcham jadvalini tekshiring."),
    alts: [
      `${L.g.glycerin}: Brooks'ning eng amortizatsiyali stabil poyabzali.`,
      `${L.g.s25}: Nike'ning qattiqroq, arzonroq stabil poyabzali.`,
      `${L.kay}: ASICS'ning yumshoq stabil klassikasi.`,
      `Ko'proq variantlar uchun: ${L.stab}.`
    ],
    tryMore: `Hali tanlayapsizmi? ${L.vsx.nike} taqqoslashini yoki ${L.stab} sharhimizni o'qing.`,
    ids: [["nikeStructurePlus", "Nike'ning eng amortizatsiyali stabil poyabzali"], ["nikeStructure25", "Qattiqroq, arzonroq: Structure 25"], ["brooksGlycerinGts23", "Raqib: Brooks Glycerin GTS 23"]],
    all: STAB_ALL,
    faq: [
      { q: "Nike Structure Plus yassi tovon uchun yaxshimi?", a: "Ha, yengil va o'rtacha ortiqcha pronatsiyada. Keng platformasi, o'rta qism tayanch tizimi va yon devorlari yumshoq stabillik beradi, ZoomX va ReactX ko'pigi esa mo'l amortizatsiya beradi." },
      { q: "Nike Structure Plus stabil poyabzalmi?", a: "Ha. Nike uni o'zining eng amortizatsiyali stabil poyabzali deb ta'riflaydi. Stabillik qattiq medial ustundan emas, o'rta qism tayanch tizimi va yon devorlardan keladi." },
      { q: "Nike Structure Plus keng variantda chiqadimi?", a: "Nike uni oddiy va juda keng (extra-wide) kengliklarda taklif qiladi. O'lchamingizni e'londan tekshiring." },
      { q: "Yassi tovon uchun Structure Plus mi yoki Structure 25 mi?", a: "Yumshoqroq amortizatsiya va uzun yengil yugurishlar uchun Structure Plus ni, qattiqroq va arzonroq kundalik poyabzal uchun Structure 25 ni tanlang. Ikkalasi ham yumshoq tayanch beradi." }
    ]
  }),

  // ---------------------------------------------------------------- Brooks Ariel GTS 24
  mk({
    slug: "is-brooks-ariel-gts-24-good-for-flat-feet",
    name: "Brooks Ariel GTS 24",
    heroAlt: "Brooks Ariel GTS 24 ayollar yugurish poyabzali",
    title: "Brooks Ariel GTS 24 yassi tovon uchun yaxshimi? Ayollar uchun",
    description: "Brooks Ariel GTS 24 yassi tovon uchun yaxshimi? Brooks'ning ayollar uchun maksimal tayanchli poyabzali: GuideRails, keng asos, keng o'lchamlar va taqqoslash.",
    eyebrow: "Maksimal tayanch (ayollar)",
    lede: "Ha. Brooks Ariel GTS 24 sotib olish mumkin bo'lgan eng tayanchli ayollar poyabzallaridan biri, shuning uchun u kuchli ortiqcha pronatsiyali yassi tovon uchun kuchli tanlov. Bu Brooks Beast'ning ayollar versiyasi: GuideRails, keng, barqaror asos va yumshoq DNA Loft v3 amortizatsiyasi; oddiy, keng va juda keng o'lchamlarda sotiladi. Keyinchalik Brooks Ariel GTS 26 ni chiqardi, shuning uchun 24 ko'pincha arzonroq.",
    good: "kuchli ortiqcha pronatsiyali yassi tovonli ayollar, kun bo'yi yurish va tik turish hamda maksimal tayanch va amortizatsiya istagan yuguruvchilar.",
    twice: "ortiqcha pronatsiyangiz yengil bo'lib, yengilroq va egiluvchanroq poyabzal istasangiz yoki poshna va tumshuq orasidagi baland farq (drop) yoqmasa.",
    bottom: "yassi tovonga yaxshi mos keladigan, ayollar uchun maksimal tayanchli poyabzal, ayniqsa keng o'lchamlarda.",
    glance: [
      ["Toifa", "Ayollar uchun maksimal tayanchli yugurish va yurish poyabzali"],
      ["Erkaklar versiyasi", "Brooks Beast GTS 24"],
      ["Tayanch tizimi", "GuideRails va keng, barqaror asos"],
      ["Ko'pik", "DNA Loft v3, azot bilan boyitilgan"],
      ["Drop (ko'tarilish farqi)", "12 mm"],
      ["Kengliklar", "Sotuvchilar e'lonlariga ko'ra oddiy (B), keng (D) va juda keng (2E)"],
      ["Yangiroq versiya", "Ariel GTS 26"]
    ],
    support: `${P(`Ariel eng ko'p yordamga muhtoj oyoqlar uchun yaratilgan. Brooks poshna va tizzaning ortiqcha harakatini cheklovchi GuideRails'ni ichkariga og'dirish qiyin bo'lgan keng platforma bilan birlashtiradi. Brooks uni maksimal tayanch va kun bo'yi qulaylik istagan yuguruvchilar va yuruvchilar uchun, ayniqsa ortiqcha pronatsiya yoki egiluvchan gumbazlarda, deb ta'riflaydi va bu ko'plab yassi oyoqlarga to'g'ri keladigan ta'rif. Relslar qanday ishlashini ${L.rails} sahifasidan bilib oling.`)}
${P("DNA Loft v3 ko'pigi shuncha tuzilmaga qaramay uni yumshoq saqlaydi. 12 mm drop baland tomonda: bu Axilles payi va boldirlardagi zo'riqishni biroz kamaytiradi, lekin pastroq poyabzalga o'rganganlarga boshqacha tuyuladi. Foydalanuvchi sharhlari qulaylik haqida asosan ijobiy; ba'zilar poshnaning sirpanishi yoki g'ichirlashini eslatadi, kenglik haqidagi fikrlar esa turlicha, shuning uchun qaror qilishdan oldin sinab ko'ring.")}`,
    extra: [{ id: "vs-beast", h2: "Ariel GTS 24, Beast GTS 24 va Gel-Kayano 31 bilan solishtirganda", html: `${P(`Ariel va Beast bir xil g'oyadagi poyabzal bo'lib, ayollar va erkaklar qoliplarida qurilgan. Agar siz erkak bo'lsangiz va xuddi shunday tayanch qidirsangiz, ${L.g.beast} qo'llanmamizni o'qing.`)}\n${P(`ASICS Gel-Kayano 31 yumshoqroq tayanch va pastroq dropga ega, yumshoqroq va yengilroq muqobil. Gumbazlaringiz kuchli cho'ksa Ariel'ni, ortiqcha pronatsiyangiz o'rtacha bo'lsa Kayano'ni tanlang. ${L.vsx.ariel} taqqoslashiga qarang.`)}` }],
    suits: [
      "Kuchli ortiqcha pronatsiya qilasiz yoki gumbazlaringiz butunlay cho'kadi.",
      "Sizga ayollar uchun keng yoki juda keng poyabzal kerak.",
      "Uzoq soatlar yurasiz yoki tik turasiz va maksimal tayanch istaysiz."
    ],
    elsewhere: [
      `Ortiqcha pronatsiyangiz yengil; yengilroq stabil poyabzal yoqimliroq bo'ladi. ${L.stab} sahifasiga qarang.`,
      "Past dropli poyabzalni afzal ko'rasiz.",
      "Tezroq yugurish uchun yengil poyabzal istaysiz."
    ],
    fit: fitStd("Brooks odatda o'lchamiga to'g'ri keladi. Kenglik bo'yicha fikrlar ikkiga bo'lingan, shuning uchun ikki kenglik orasida bo'lsangiz, keng (D) versiyani sinab ko'ring. Brooks Ariel GTS 26 ni chiqargani uchun e'londa qaysi versiya sotilayotganini tekshiring."),
    alts: [
      `${L.g.kayano31}: yumshoqroq, yengilroq, yumshoqroq tayanch.`,
      `${L.g.beast}: erkaklar versiyasi.`,
      `${L.max}: barcha maksimal tayanchli tanlovlarimiz.`,
      `Kundalik variantlar uchun: ${A("/best-shoes-for-flat-feet-women/", "yassi tovon uchun eng yaxshi ayollar poyabzallari")}.`
    ],
    tryMore: `Maksimal tayanchli poyabzallarni solishtiryapsizmi? ${L.vsx.ariel} taqqoslashiga va ${L.max} ro'yxatimizga qarang.`,
    ids: [["brooksArielGts24", "Ayollar uchun maksimal tayanch, keng o'lchamlar"], ["asicsKayano31Women", "Yumshoqroq muqobil: Gel-Kayano 31"], ["hokaGaviota5Women", "Raqib: Hoka Gaviota 5 (ayollar)"]],
    all: ["/guides/best-max-support-shoes-for-flat-feet/", "Barcha maksimal tayanchli poyabzallarni ko'rish &rarr;"],
    faq: [
      { q: "Brooks Ariel GTS 24 yassi tovon uchun yaxshimi?", a: "Ha, ayniqsa kuchli ortiqcha pronatsiyada. U GuideRails'ni keng asos va yumshoq amortizatsiya bilan birlashtiradi hamda keng va juda keng o'lchamlarda chiqadi." },
      { q: "Brooks Ariel'ning erkaklar versiyasi qaysi?", a: "Brooks Beast. Ariel GTS 24 va Beast GTS 24 bir xil tayanch g'oyasiga ega, ayollar va erkaklar oyog'i uchun qurilgan." },
      { q: "Brooks Ariel GTS 24 keng o'lchamlarda chiqadimi?", a: "Sotuvchilar uni oddiy (B), keng (D) va juda keng (2E) kengliklarda ko'rsatadi. O'lchamingizni e'londan tekshiring." },
      { q: "Brooks Ariel'ning yangiroq versiyasi bormi?", a: "Ha, Brooks Ariel GTS 26 ni chiqardi. Zaxira tugaguncha Ariel GTS 24 arzonroq bo'lishi mumkin." }
    ]
  })
];

// ---------------------------------------------------------------- Comparisons
PAGES.push(
  mkVs({
    slug: "adidas-powerlift-5-vs-adidas-adipower-3",
    a: "adidas Powerlift 5",
    b: "adidas Adipower 3",
    title: "adidas Powerlift 5 va Adipower 3: yassi tovon uchun qaysi?",
    description: "adidas Powerlift 5 va Adipower 3 yassi tovon uchun: poshna balandligi, o'rta tagcha, moslik va narx solishtirildi, qaysi biri qaysi mashqqa mos. Jadval bilan.",
    lede: "Ikkalasi ham tasmali, qattiq va ko'tarilgan poshnali barqaror adidas og'ir atletika poyabzallari. Powerlift 5 pastroq poshnali hamyonbop universal model; Adipower 3 esa balandroq, qattiqroq poshnali, yulqib va siltab ko'tarish uchun yuqori darajadagi poyabzal. Yassi tovon uchun ikkalasi ham mustahkam asos beradi; tanlov qanday mashq qilishingizga bog'liq.",
    verdict: [
      "<strong>adidas Powerlift 5 ni tanlang,</strong> agar o'tirib-turish, pauerlifting yoki umumiy kuch mashg'ulotlari bilan shug'ullansangiz, pastroq poshna istasangiz yoki birinchi og'ir atletika poyabzalingizni olayotgan bo'lsangiz.",
      "<strong>adidas Adipower 3 ni tanlang,</strong> agar yulqib va siltab ko'tarish yoki juda chuqur o'tirib-turish bilan shug'ullansangiz, to'piqlaringiz qotgan bo'lsa yoki eng barqaror platformani istasangiz."
    ],
    glance: [
      ["Toifa", "Boshlang'ich darajadagi og'ir atletika poyabzali", "Yulqib va siltab ko'tarish uchun yuqori darajadagi poyabzal"],
      ["Poshna balandligi", "Pastroq (adidas taxminan 15 mm ko'tarilishni ko'rsatadi)", "<strong>Balandroq</strong> (sharhlovchilar taxminan 22 mm deb o'lchaydi)"],
      ["O'rta tagcha", "Qattiq, yuqori zichlikdagi EVA", "<strong>Qattiqroq TPU</strong>"],
      ["Mahkamlash", "Bog'ich va tasma", "Bog'ich va tasma"],
      ["Olinadigan ichki taglik", "<strong>Ha</strong> (tasdiqlangan)", "Tasdiqlanmagan"],
      ["Tumshuq qismi", "Tor", "Biroz tor"],
      ["Narx", "<strong>Pastroq</strong>", "Taxminan ikki baravar"]
    ],
    sections: [
      { id: "heel", h2: "Poshna balandligi: asosiy farq", html: `${P("Ko'tarilgan poshna o'tirib-turishning eng pastki nuqtasida to'pig'ingiz qanchalik bukilishi kerakligini kamaytiradi. Poshna qanchalik baland bo'lsa, gavdangiz shunchalik tik qolishi mumkin. Shuning uchun shtangani juda chuqur o'tirgan holda qabul qiladigan og'ir atletikachilar baland poshnadan foydalanadi. Pauerlifterlar va low-bar o'tirib-turish qiladiganlar ko'pincha pastroq poshnani afzal ko'radi, chunki baland poshna ularni oldinga itarishi mumkin.")}\n${P(`Powerlift 5 adidas assortimentining past tomonida, Adipower 3 esa baland tomonida turadi. Agar tekis poyabzalda poshnalaringizni yerdan uzmasdan yetarlicha chuqur o'tira olsangiz, odatda Powerlift yetarli. Poshnalaringiz ko'tarilsa yoki ko'kragingiz pastga tushsa, Adipower'ning balandligi ko'proq yordam beradi. Har holda, yassi tovonga to'piq harakatchanligi va oyoq kuchi ustida ishlash foyda beradi; ${L.ex} sahifasiga qarang.`)}` },
      { id: "flat", h2: "Yassi tovonli odamlar nimani bilishi kerak", html: `${P("Ikkala poyabzalda ham o'rnatilgan gumbaz tayanchi yo'q. Ular yassi oyoqqa qimirlamaydigan platforma beradi: qattiq tagcha va oyoqning o'rta qismini mahkamlaydigan tasma, shuning uchun oyoq yuk ostida osonlikcha ag'darila olmaydi.")}\n${UL([
  `<strong>Gumbaz tayanchi:</strong> o'tirib-turishda gumbazlaringiz cho'ksa, ichki taglik qo'shing. Powerlift 5 ning ichki tagligi olinishi tasdiqlangan; Adipower 3 nikini sinab ko'rganda tekshiring. ${L.ins} sahifasiga qarang.`,
  "<strong>Kenglik:</strong> ikkalasi ham tor. Keng oyoqlilar yarim o'lcham kattaroqni yoki kengroq sport zali poyabzalini sinab ko'rishi kerak.",
  "<strong>O'lik tortish (deadlift):</strong> ko'p atletlar o'lik tortishni tekis poyabzalda bajaradi, chunki ko'tarilgan poshna tortish masofasini uzaytiradi."
])}` }
    ],
    who: [
      ["Og'ir atletikaga yangi kirgan bo'lsangiz", "<strong>Powerlift 5</strong>"],
      ["Yulqib va siltab ko'tarish bilan shug'ullansangiz", "<strong>Adipower 3</strong>"],
      ["Low-bar o'tirib-turish yoki pauerlifting qilsangiz", "<strong>Powerlift 5</strong>"],
      ["To'piqlaringiz qotgan va chuqur o'tira olmasangiz", "<strong>Adipower 3</strong>"],
      ["Ortopedik taglik ishlatmoqchi bo'lsangiz", "<strong>Powerlift 5</strong> (ichki taglik olinishi tasdiqlangan)"],
      ["Oyog'ingiz keng bo'lsa", "Hech biri ideal emas; yarim o'lcham kattaroqni yoki Reebok Nano ni sinab ko'ring"]
    ],
    whoMore: `To'liq qo'llanmalarni o'qing: ${L.g.powerlift} va ${L.g.adipower} yoki barcha variantlarni ${L.lift} sahifasida ko'ring.`,
    ids: [["adidasPowerlift5", "Narxi qulay tanlov, pastroq poshna"], ["adidasAdipower3", "Yuqori darajadagi tanlov, balandroq poshna"]],
    all: LIFT_ALL,
    faq: [
      { q: "Yassi tovon uchun qaysi biri yaxshiroq: Powerlift 5 mi yoki Adipower 3 mi?", a: "Ikkalasi ham yassi oyoqqa barqaror asos beradi. Powerlift 5 umumiy kuch mashg'ulotlariga mos va ortopedik taglik uchun ichki tagligi olinishi tasdiqlangan; Adipower 3 esa balandroq, qattiqroq poshnasi bilan yulqib va siltab ko'tarishga mos." },
      { q: "Adipower 3 qo'shimcha pulga arziydimi?", a: "Agar yulqib va siltab ko'tarish yoki juda chuqur o'tirib-turish bilan shug'ullansangiz, ko'pincha ha: uning balandroq, qattiqroq poshnasi va mustahkamroq tuzilishi aynan shunga mo'ljallangan. Umumiy zal mashg'ulotlari uchun ko'pchilikka Powerlift 5 yetarli." },
      { q: "Yassi tovonim bo'lsa, og'ir atletika poyabzali kerakmi?", a: "Har doim emas. Ko'p atletlarga tekis, qattiq poyabzal ham yaraydi. Og'ir atletika poyabzali ko'proq chuqur o'tirsangiz va to'piqlaringiz qotgan bo'lsa yordam beradi." }
    ]
  }),

  mkVs({
    slug: "brooks-glycerin-gts-23-vs-brooks-adrenaline-gts",
    a: "Brooks Glycerin GTS 23",
    b: "Brooks Adrenaline GTS",
    title: "Brooks Glycerin GTS 23 va Adrenaline GTS: yassi tovon uchun",
    description: "Brooks Glycerin GTS 23 va Adrenaline GTS yassi tovon uchun: bir xil GuideRails tayanchi, turli amortizatsiya va narx. Qaysi biri sizga mos, jadval bilan.",
    lede: "Bular Brooks'ning eng mashhur ikki stabil poyabzali va ikkalasida ham GuideRails bor. Glycerin GTS 23 yuqori darajadagi, eng yumshoq versiya; Adrenaline GTS esa arzonroq, qattiqroq kundalik \"ishchi ot\". Yassi tovon uchun tayanch o'xshash, shuning uchun qancha amortizatsiya istashingiz va qancha sarflashingizga qarab tanlang.",
    verdict: [
      "<strong>Brooks Glycerin GTS 23 ni tanlang,</strong> agar uzun yugurishlar, yurish yoki qattiq polda uzun smenalar uchun maksimal amortizatsiya istasangiz.",
      "<strong>Brooks Adrenaline GTS ni tanlang,</strong> agar pastroq narxda qattiqroq, javobliroq kundalik poyabzal istasangiz."
    ],
    glance: [
      ["Daraja", "Yuqori, maksimal amortizatsiya", "O'rta narxdagi \"ishchi ot\""],
      ["Tayanch", "GuideRails", "GuideRails"],
      ["Ko'pik", "<strong>DNA Tuned</strong>, yumshoqroq", "DNA Loft v3, qattiqroq"],
      ["His", "<strong>Yumshoq</strong>, himoyalovchi", "Muvozanatli, javobliroq"],
      ["Drop (ko'tarilish farqi)", "Taxminan 8 mm", "So'nggi versiyalarda taxminan 10 mm"],
      ["Kimga mos", "Uzun yugurishlar, yurish, uzun smenalar", "Kundalik yugurish, universal foydalanish"]
    ],
    sections: [
      { id: "support", h2: "Tayanch: ikkalasida bir xil g'oya", html: `${P(`Ikkala poyabzal ham GuideRails'dan foydalanadi: poshna yonidagi qattiqroq ko'pik devorlari faqat oyoq va tizza haddan tashqari siljiganda ishga tushadi. Hech birida qattiq medial ustun yo'q, shuning uchun ikkalasi ham yengil va o'rtacha ortiqcha pronatsiyaga mos. Gumbazlaringiz kuchli cho'ksa, ikkalasi ham Brooks'ning eng tayanchli poyabzali emas: ${L.g.addiction} yoki ${L.g.beast} ga qarang. Batafsil: ${L.rails}.`)}` },
      { id: "cushion", h2: "Amortizatsiya va yurish hissi", html: `${P(`Glycerin GTS 23 Brooks'ning DNA Tuned ko'pigidan foydalanadi, yumshoqroq qo'nish uchun poshna ostida kattaroq hujayralar bor. Sharhlovchilar yurishni silliq va yumshoq deb ta'riflaydi. Adrenaline GTS DNA Loft v3 dan foydalanadi va qattiqroq, yerga yaqinroq tuyuladi, buni ko'p yuguruvchilar kundalik sur'at va tezroq kunlar uchun afzal ko'radi. Oyoqlaringiz zarbdan og'risa, Glycerin tomonga og'ing; murosani tushunish uchun ${L.cush} haqidagi qo'llanmani o'qing.`)}\n${P(`Brooks Adrenaline'ni har yili yangilaydi; eng yangi versiyasi Adrenaline GTS 26. Butun seriya ${L.adr}da yoritilgan.`)}` }
    ],
    who: [
      ["Uzun, yengil yugursangiz", "<strong>Glycerin GTS 23</strong>"],
      ["Cheklangan byudjetda hamma narsa uchun bitta poyabzal istasangiz", "<strong>Adrenaline GTS</strong>"],
      ["Qattiq polda kun bo'yi tik tursangiz yoki yursangiz", "<strong>Glycerin GTS 23</strong>"],
      ["Qattiqroq, javobliroq yurishni yoqtirsangiz", "<strong>Adrenaline GTS</strong>"],
      ["Maksimal tayanch kerak bo'lsa", "Hech biri: Addiction GTS 15 yoki Beast GTS 24 ga qarang"]
    ],
    whoMore: `To'liq qo'llanmalar: ${L.g.glycerin} va ${L.adr}. Ko'proq variantlar uchun ${L.stab} sahifasiga qarang.`,
    ids: [["brooksGlycerinGts23", "Eng yumshoq: Glycerin GTS 23"], ["brooksAdrenaline", "Eng yaxshi narx: Adrenaline GTS"]],
    all: STAB_ALL,
    faq: [
      { q: "Glycerin GTS Adrenaline GTS dan ko'ra tayanchliroqmi?", a: "Aslida yo'q. Ikkalasi ham GuideRails'dan foydalanadi, shuning uchun tayanch o'xshash. Glycerin GTS'da amortizatsiya ko'proq va yumshoqroq." },
      { q: "Yassi tovon bilan yurish uchun qaysi biri yaxshiroq?", a: "Ko'pchilik uzun yurishlar va smenalar uchun yumshoqroq amortizatsiyasi tufayli Glycerin GTS 23 ni afzal ko'radi. Adrenaline GTS ham yaxshi, arzonroq variant." },
      { q: "Yassi tovon bilan yugurish uchun qaysi biri yaxshiroq?", a: "Kundalik yugurish va tezroq kunlar uchun Adrenaline GTS. Qulaylik eng muhim bo'lgan uzun, yengil yugurishlar uchun Glycerin GTS 23." }
    ]
  }),

  mkVs({
    slug: "nike-structure-plus-vs-nike-structure-25",
    a: "Nike Structure Plus",
    b: "Nike Structure 25",
    title: "Nike Structure Plus va Structure 25: yassi tovon uchun qaysi?",
    description: "Nike Structure Plus va Structure 25 yassi tovon uchun: ZoomX va ReactX hamda Cushlon va Zoom Air, tayanch, yurish hissi va narx. Qaysi birini kim olishi kerak.",
    lede: "Ikkalasi ham o'rta qism tayanch tizimiga ega, qattiq medial ustunsiz Nike stabil poyabzallari. Structure Plus ZoomX va ReactX ko'pikli yuqori darajadagi, maksimal amortizatsiyali versiya; Structure 25 esa qattiqroq, arzonroq kundalik poyabzal. Yassi tovon uchun ikkalasida ham tayanch yumshoq, shuning uchun tanlov amortizatsiya, yurish hissi va narxga bog'liq.",
    verdict: [
      "<strong>Nike Structure Plus ni tanlang,</strong> agar uzun, yengil yugurishlar va yurish uchun yumshoq, chuqur amortizatsiya istasangiz.",
      "<strong>Nike Structure 25 ni tanlang,</strong> agar pastroq narxda qattiqroq, yerni ko'proq his qiladigan poyabzal istasangiz. Uning vorisi Structure 26 allaqachon sotuvda."
    ],
    glance: [
      ["Daraja", "Yuqori, maksimal amortizatsiya", "Kundalik stabillik"],
      ["Ko'pik", "<strong>ReactX ustida ZoomX</strong>", "Cushlon, old qismda Zoom Air bloki bilan"],
      ["Tayanch", "O'rta qism tayanch tizimi, yon devorlar", "O'rta qism tayanch tizimi, poshna qisqichi"],
      ["His", "<strong>Yumshoq</strong>, himoyalovchi", "Qattiqroq"],
      ["Kengliklar", "Oddiy va juda keng", "E'lonni tekshiring"],
      ["Narx", "Yuqoriroq", "<strong>Pastroq</strong>"]
    ],
    sections: [
      { id: "support", h2: "Yassi tovon uchun tayanch", html: `${P(`Hech bir poyabzalda qattiq ustun yo'q. Ikkalasi ham oyoqni markazda ushlash uchun Nike'ning o'rta qism tayanch tizimi va keng asosga tayanadi, sharhlovchilar esa tayanchni yumshoq deb ta'riflaydi. Bu yengil va o'rtacha ortiqcha pronatsiyaga mos. Gumbazlaringiz kuchli cho'ksa, ${L.max} sahifasiga qarang.`)}` },
      { id: "cushion", h2: "Amortizatsiya va yurish hissi", html: `${P(`Structure Plus ancha yumshoqroq. ZoomX Nike'ning eng sakrovchan ko'pigi va u chidamliroq ReactX qatlami ustida joylashgan. Sharhlovchilar uning zarbni yutishini maqtaydi, evaziga yurish og'irroq va bo'g'iqroq. Structure 25 old qism ostida Zoom Air blokli Cushlon ko'pigidan foydalanadi va sharhlovchilar uni, ayniqsa uzun yugurishlarda, qattiq deb topadi. Qanday tanlashni ${L.cush} haqidagi qo'llanmadan o'qing.`)}` }
    ],
    who: [
      ["Uzun, yengil yugursangiz", "<strong>Structure Plus</strong>"],
      ["Arzonroq kundalik stabil poyabzal istasangiz", "<strong>Structure 25</strong> (yoki yangiroq 26)"],
      ["Juda keng o'lcham kerak bo'lsa", "<strong>Structure Plus</strong> (juda keng varianti bor)"],
      ["Qattiqroq, yerga yaqinroq hisni afzal ko'rsangiz", "<strong>Structure 25</strong>"],
      ["Soatlab yursangiz yoki tik tursangiz", "<strong>Structure Plus</strong>"]
    ],
    whoMore: `To'liq qo'llanmalar: ${L.g.plus} va ${L.g.s25}. Boshqa brendlar uchun ${L.stab} sahifasiga qarang.`,
    ids: [["nikeStructurePlus", "Eng yumshoq: Structure Plus"], ["nikeStructure25", "Narxi qulay: Structure 25"]],
    all: STAB_ALL,
    faq: [
      { q: "Nike Structure Plus Structure 25 dan ko'ra tayanchliroqmi?", a: "Ikkalasida ham tayanch bir xil ishlaydi: ustun emas, o'rta qism tayanch tizimi. Plus'ga yon devorlar va ancha ko'p amortizatsiya qo'shilgan." },
      { q: "Yassi tovon uchun qaysi Nike stabil poyabzali eng yaxshi?", a: "Yengil va o'rtacha ortiqcha pronatsiya hamda qulaylik uchun Structure Plus. Qattiqroq, arzonroq variant uchun Structure 25 yoki uning vorisi Structure 26." },
      { q: "Nike Structure 25 ning yangiroq versiyasi bormi?", a: "Ha, Nike Structure 26 ni chiqardi. Zaxira tugaguncha Structure 25 ko'pincha arzonroq." }
    ]
  }),

  mkVs({
    slug: "brooks-ariel-gts-24-vs-asics-gel-kayano-31",
    a: "Brooks Ariel GTS 24",
    b: "ASICS Gel-Kayano 31",
    title: "Brooks Ariel GTS 24 va ASICS Gel-Kayano 31: yassi tovon",
    description: "Brooks Ariel GTS 24 va ASICS Gel-Kayano 31 (ayollar) yassi tovon uchun: maksimal tayanch va yumshoq yo'naltirish, drop, kengliklar va kimga qaysi biri mos.",
    lede: "Ayollar uchun eng mashhur ikki stabil poyabzal, turlicha qurilgan. Brooks Ariel GTS 24 GuideRails va keng asosli maksimal tayanchli poyabzal. ASICS Gel-Kayano 31 esa yumshoqroq va yengilroq, 4D Guidance System tufayli yo'naltirishi ham yumshoqroq. Yassi tovon uchun to'g'ri tanlov gumbazlaringiz qanchalik cho'kishiga bog'liq.",
    verdict: [
      "<strong>Brooks Ariel GTS 24 ni tanlang,</strong> agar gumbazlaringiz kuchli cho'ksa, sizga keng yoki juda keng o'lcham kerak bo'lsa yoki yurish va tik turish uchun maksimal tayanch istasangiz.",
      "<strong>ASICS Gel-Kayano 31 ni tanlang,</strong> agar ortiqcha pronatsiyangiz o'rtacha bo'lsa va pastroq dropli, yumshoqroq, yengilroq poyabzal istasangiz."
    ],
    glance: [
      ["Tayanch darajasi", "<strong>Maksimal</strong>", "O'rtacha"],
      ["Tayanch tizimi", "GuideRails va keng asos", "4D Guidance System, keng asos"],
      ["Ko'pik", "DNA Loft v3", "FF Blast+, poshnada PureGEL bilan"],
      ["His", "Barqaror, amortizatsiyali", "<strong>Yumshoqroq</strong>, yengilroq"],
      ["Drop (ko'tarilish farqi)", "12 mm", "10 mm"],
      ["Kengliklar", "Oddiy, keng va juda keng", "Oddiy, keng va juda keng"],
      ["Yangiroq versiya", "Ariel GTS 26", "Yangiroq Kayano'lar sotuvda"]
    ],
    sections: [
      { id: "support", h2: "Yassi oyoqni qo'llab-quvvatlashning ikki usuli", html: `${P(`Ariel ortiqcha harakatni to'sadi: poshnaning ikki tomonidagi GuideRails va keng asos oyoqning ichkariga ag'darilishini qiyinlashtiradi. Kayano 31 esa yo'naltiradi. Uning 4D Guidance System tizimi o'rta qismning ichki tomoni ostida yumshoqroq, sakrovchanroq ko'pikdan foydalanadi va u charchaganingiz sari moslashadi; Doctors of Running uni ustun kabi sezilmaydi deb ta'riflaydi. Bu o'rtacha ortiqcha pronatsiyaga va qattiq poyabzalni yoqtirmaydiganlarga mos. Sizga qaysi biri kerakligini aniqlash uchun ${L.vs} haqidagi qo'llanmani o'qing.`)}` },
      { id: "comfort", h2: "Qulaylik, vazn va drop", html: `${P("Sharhlovchilar Kayano'ni yumshoqroq va yengilroq deb topadi, RunRepeat esa Beast va Ariel'dan yumshoqroq yurish istagan yuguruvchilarni Kayano tomonga yo'naltiradi. Ariel'ning 12 mm dropi Kayano'ning 10 mm dropidan baland, bu boldir va Axilles payini yengillashtirishi mumkin, lekin oyoq ostida boshqacha seziladi. Ikkalasi ham tez-tez chegirmaga tushadi, chunki yangiroq versiyalari chiqqan.")}` }
    ],
    who: [
      ["Kuchli ortiqcha pronatsiyangiz yoki butunlay cho'kkan gumbazlaringiz bo'lsa", "<strong>Ariel GTS 24</strong>"],
      ["O'rtacha ortiqcha pronatsiya qilib, yumshoqlik istasangiz", "<strong>Gel-Kayano 31</strong>"],
      ["Kun bo'yi yursangiz yoki tik tursangiz", "<strong>Ariel GTS 24</strong>"],
      ["Muntazam yugurib, yengilroq poyabzal istasangiz", "<strong>Gel-Kayano 31</strong>"],
      ["Juda keng o'lcham kerak bo'lsa", "Ikkalasida ham bor; e'lonlarni tekshiring"]
    ],
    whoMore: `To'liq qo'llanmalar: ${L.g.ariel} va ${L.g.kayano31}. Ko'proq variantlar: ${L.max} va ${A("/best-shoes-for-flat-feet-women/", "yassi tovon uchun eng yaxshi ayollar poyabzallari")}.`,
    ids: [["brooksArielGts24", "Maksimal tayanch: Ariel GTS 24"], ["asicsKayano31Women", "Yumshoqroq: Gel-Kayano 31"]],
    all: ["/best-shoes-for-flat-feet-women/", "Ayollar uchun tanlovlarni ko'rish &rarr;"],
    faq: [
      { q: "Brooks Ariel ASICS Kayano'dan ko'ra tayanchliroqmi?", a: "Ha. Ariel GTS 24 maksimal tayanchli poyabzal. Gel-Kayano 31 o'rtacha, yumshoqroq yo'naltirish beradi." },
      { q: "Yassi tovonli ayollar uchun qaysi biri yaxshiroq?", a: "Kuchli ortiqcha pronatsiyada Ariel GTS 24. O'rtacha ortiqcha pronatsiya va yumshoqroq, yengilroq his uchun Gel-Kayano 31." },
      { q: "Ikkalasi ham keng o'lchamlarda chiqadimi?", a: "Ha, ikkalasi ham keng va juda keng versiyalarda sotiladi. O'lchamingizni e'lonlardan tekshiring." }
    ]
  })
);

// ---------------------------------------------------------------- Weightlifting roundup
PAGES.push({
  lang: "uz",
  path: "uz/guides/best-weightlifting-shoes-for-flat-feet",
  crumbs: CRUMBS,
  crumbName: "Yassi tovon uchun eng yaxshi og'ir atletika poyabzallari",
  date: DATE,
  title: "Yassi tovon uchun og'ir atletika poyabzallari 2026: 5 tanlov",
  description: "Yassi tovon uchun eng yaxshi og'ir atletika poyabzallari 2026: adidas Powerlift 5, Adipower 3, Reebok Nano va Nike Metcon, taglik va o'lcham maslahatlari.",
  eyebrow: "Sport zali va og'ir atletika",
  h1: "Yassi tovon uchun eng yaxshi og'ir atletika poyabzallari (2026)",
  lede: "Yumshoq yugurish poyabzalida o'tirib-turish (squat) yassi oyoq uchun og'ir: ko'pik eziladi, gumbaz ag'dariladi, tizzalar esa unga ergashadi. Yaxshi og'ir atletika poyabzali sizga qattiq, tekis platforma beradi, chuqur o'tirsangiz esa ko'tarilgan poshna ham. Quyida maxsus og'ir atletika poyabzallaridan kross-trening poyabzallarigacha bo'lgan tanlovlarimiz va har biri qanday yassi oyoqqa mosligi.",
  ogImage: ogOf("adidasPowerlift5"),
  jump: JUMP,
  sections: [
    {
      id: "verdict", h2: "Tezkor tanlovlar",
      html: `${HERO("adidasPowerlift5", "adidas Powerlift 5 og'ir atletika poyabzali")}${UL([
  `<strong>Narxi eng qulay og'ir atletika poyabzali:</strong> ${L.g.powerlift}: qattiq asos, mo'tadil poshna va olinadigan ichki taglik.`,
  `<strong>Yulqib va siltab ko'tarish uchun eng yaxshisi:</strong> ${L.g.adipower}: chuqur o'tirish uchun balandroq, qattiqroq poshna.`,
  `<strong>Aralash mashg'ulotlar uchun eng yaxshisi:</strong> ${L.g.nano}: keng tumshuq qismli tekis va barqaror poyabzal.`,
  `<strong>CrossFit uslubidagi mashg'ulotlar uchun ham a'lo:</strong> Nike Metcon; ${L.metcon}ga qarang.`,
  "<strong>Tejamkor tekis poyabzal:</strong> Reebok Nano Gym 1.0."
])}\n${NOTE_LIST}`
    },
    {
      id: "compare", h2: "Tanlovlar solishtirilgan",
      html: table(["Poyabzal", "Poshna", "Yassi tovon uchun barqarorlik", "Kimga mos"], [
        [L.g.powerlift, "Mo'tadil ko'tarilgan", "<strong>Yuqori</strong>: qattiq tagcha va tasma", "O'tirib-turish, pauerlifting, yangi boshlovchilar"],
        [L.g.adipower, "<strong>Eng baland</strong>", "<strong>Eng yuqori</strong>: qattiq TPU poshna va tasma", "Yulqib va siltab ko'tarish, chuqur o'tirish"],
        [L.g.nano, "Past", "Yuqori: keng, tekis asos", "Aralash mashg'ulotlar, keng moslik"],
        ["Nike Metcon", "Past", "Yuqori: qattiq poshna", "CrossFit uslubidagi mashg'ulotlar"],
        ["Reebok Nano Gym 1.0", "Past", "Yaxshi: tekis va qattiq", "Tejamkor, oddiy og'irlik ko'tarish"]
      ])
    },
    { id: "why", h2: "Og'ir atletika poyabzallari yassi tovonga qanday yordam beradi", html: LIFT_FLAT },
    {
      id: "what", h2: "Nimaga e'tibor berish kerak",
      html: `${UL([
  "<strong>Qattiq, ezilmaydigan tagcha.</strong> Yumshoq ko'pik yuk ostida oyoqning botishi va ag'darilishiga yo'l qo'yadi.",
  "<strong>Mashq uslubingizga mos poshna balandligi.</strong> Yulqib va siltab ko'tarish hamda chuqur o'tirish uchun balandroq, low-bar o'tirib-turish va umumiy mashg'ulotlar uchun pastroq, o'lik tortish uchun tekis.",
  "<strong>Tasma yoki mustahkam bog'ich.</strong> O'rta qismni mahkamlash gumbaz yassilanganda oyoqning sirpanishiga yo'l qo'ymaydi.",
  "<strong>Olinadigan ichki taglik.</strong> U gumbaz tayanchini qo'shishga imkon beradi. Powerlift 5 niki olinadi.",
  `<strong>Barmoqlar uchun yetarli joy.</strong> Muvozanat uchun barmoqlar yoyilishi kerak. Og'ir atletika poyabzallari tor tuyulsa, kengroq kross-trening poyabzali sizga ko'proq mos kelishi mumkin; ${L.width}ga qarang.`
])}`
    },
    {
      id: "picks", h2: "Tanlovlar batafsil",
      html: `        <h3>adidas Powerlift 5: narxi eng qulay</h3>
${P(`Qattiq, yuqori zichlikdagi EVA tagcha, mo'tadil poshna, tasma va olinadigan ichki taglik: yassi oyoqqa o'tirib-turish uchun kerak bo'lgan hamma narsa, boshlang'ich darajadagi narxda. Tumshuq qismi tor. To'liq javob: ${A("/guides/is-adidas-powerlift-5-good-for-flat-feet/", "adidas Powerlift 5 yassi tovon uchun yaxshimi?")}`)}
        <h3>adidas Adipower 3: yulqib va siltab ko'tarish uchun eng yaxshisi</h3>
${P(`Balandroq, qattiqroq TPU poshna to'piqlaringiz qotgan bo'lsa ham gavdani tik tutib chuqur o'tirishga imkon beradi. Bu mavjud eng barqaror og'ir atletika poyabzallaridan biri va narxi ham shunga yarasha. To'liq javob: ${A("/guides/is-adidas-adipower-3-good-for-flat-feet/", "adidas Adipower 3 yassi tovon uchun yaxshimi?")}`)}
        <h3>Reebok Nano X5: aralash mashg'ulotlar uchun eng yaxshisi</h3>
${P(`Bu haqiqiy og'ir atletika poyabzali emas, lekin uning tekis, qattiq, keng asosi ko'pchilik mashqlar uchun barqaror, keng tumshuq qismi esa keng yassi oyoqlarga mos. U qisqa yugurish va sakrashlarni ham uddalaydi. To'liq javob: ${A("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5 yassi tovon uchun yaxshimi?")}`)}
        <h3>Nike Metcon: CrossFit uslubidagi mashg'ulotlar uchun</h3>
${P(`Og'irlik ko'tarish uchun qattiq poshna va funksional mashg'ulotlar uchun egiluvchan old qism. ${L.metcon} va ${A("/comparisons/nike-metcon-vs-asics-gel-quantum/", "Nike Metcon va ASICS Gel-Quantum")} taqqoslashini o'qing.`)}
        <h3>Ikki adidas poyabzali orasida tanlayapsizmi?</h3>
${P(`${L.vsx.lift} taqqoslashini o'qing.`)}`
    },
    {
      id: "insoles", h2: "Ichki tagliklar, o'lcham va texnika",
      html: `${UL([
  `<strong>Qattiq, past profilli ichki taglikdan foydalaning,</strong> agar shtanga ostida gumbazlaringiz cho'ksa. Avval standart ichki taglikni chiqarib oling. ${L.ins} sahifasiga qarang.`,
  "<strong>Zich o'tiradigan o'lcham tanlang.</strong> Oyoq qimirlamasligi kerak, lekin barmoqlaringiz tekis yotishi lozim. Old qismingiz keng bo'lsa yoki ortopedik taglik qo'shsangiz, yarim o'lcham kattaroqni sinab ko'ring.",
  "<strong>Tizzalaringizni kuzating.</strong> Og'ir o'tirib-turishda ular ichkariga og'sa, yukni kamaytiring va ularni barmoqlaringiz ustidan tashqariga itarishga e'tibor bering.",
  `<strong>Oyoqlaringizni mashq qildiring.</strong> "Qisqa oyoq" mashqlari va oyoq uchida ko'tarilish gumbazning shaklini saqlashga yordam beradi; ${L.ex} sahifasiga qarang.`,
  `<strong>O'lik tortishni tekis poyabzalda bajaring.</strong> Ko'p atletlar tekis poyabzalda yoki paypoqda tortadi, chunki ko'tarilgan poshna masofani uzaytiradi. ${L.gym} sahifasiga qarang.`
])}`
    }
  ],
  shop: {
    h2: SHOP_H2,
    ids: [["adidasPowerlift5", "Narxi eng qulay: adidas Powerlift 5"], ["adidasAdipower3", "Yulqib va siltab ko'tarish: adidas Adipower 3"], ["reebokNanoX5", "Aralash mashg'ulotlar: Reebok Nano X5"], ["nikeMetcon", "CrossFit uslubi: Nike Metcon"], ["reebokNanoGym", "Tejamkor: Reebok Nano Gym 1.0"]],
    all: ["/best-gym-shoes-flat-feet/", "Yassi tovon uchun sport zali poyabzallarini ko'rish &rarr;"]
  },
  faq: [
    { q: "Yassi tovon uchun eng yaxshi og'ir atletika poyabzallari qaysilar?", a: "Ko'pchilik uchun adidas Powerlift 5: qattiq, barqaror, hamyonbop va gumbaz tayanchi uchun ichki tagligi olinadi. Yulqib va siltab ko'tarish bilan shug'ullanuvchilar ko'pincha poshnasi balandroq adidas Adipower 3 ni afzal ko'radi." },
    { q: "Og'ir atletika poyabzallarida gumbaz tayanchi bormi?", a: "Odatda juda kam. Ularning yordami qattiq tagcha va tasmadan keladi. Gumbazlaringiz cho'ksa, ichki tagligi olinadigan poyabzalga gumbaz tayanchli ichki taglik qo'shing." },
    { q: "Yassi tovonim bo'lsa, yugurish poyabzalida o'tirib-turish qilsam bo'ladimi?", a: "Og'ir o'tirib-turish uchun buni qilmagan ma'qul. Yumshoq yugurish ko'pigi yuk ostida eziladi va gumbazning ag'darilishiga yo'l qo'yadi. Tekis, qattiq poyabzal yoki og'ir atletika poyabzali barqarorroq." },
    { q: "Og'ir atletika poyabzallari o'lik tortish (deadlift) uchun yaxshimi?", a: "Ko'pchilik atletlar o'lik tortishni tekis poyabzalda bajaradi, chunki ko'tarilgan poshna tortish masofasini uzaytiradi. Og'ir atletika poyabzallari asosan o'tirib-turish hamda yulqib va siltab ko'tarish uchun." }
  ]
});

module.exports = { PAGES };
