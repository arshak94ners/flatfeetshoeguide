/*
 * Uzbek (Latin script) translations of new-pages-en-3.js and new-pages-en-4.js.
 * Built by scripts/gen-reference-pages.js. Research-based: none of the shoes
 * were wear-tested by the author (except the Adrenaline GTS where stated).
 */
"use strict";

const { table } = require("../reference-tables");

const DATE = "2026-12-12";
const SHOP_H2 = "Joriy narxlarni tekshiring";

// ---------------------------------------------------------------- en-3 helpers
const NOTE = (name) => `        <p><strong>Bu sahifa qanday tayyorlangan:</strong> u tadqiqotga asoslangan. Ma'lumotlar ishlab chiqaruvchining tavsiflari va ${name} seriyasining umumiy xususiyatlaridan olingan. Men uni kiyib ko'rmaganman, shuning uchun bu yerdagi hech narsa kiyib sinash natijasi emas. Modellar har yili yangilanadi, shuning uchun quyidagilar aynan shu versiyaga tegishli. Sotib olishdan oldin e'londagi joriy kenglik va o'lcham variantlarini tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas; og'riq o'tmasa, ortoped-podiatrga murojaat qiling.</p>`;
const TRY = `        <ol>
          <li>Uni kun oxirida, asosiy mashg'ulotingizda kiyadigan paypoq bilan va agar ishlatsangiz, o'zingizning ichki taglik yoki ortopedik tagligingiz bilan sinab ko'ring.</li>
          <li>Poshna qopqog'ini siqib ko'ring, so'ng poyabzalni sochiqday buring. Tayanchli poyabzal ikkalasiga ham qarshilik qiladi.</li>
          <li>Tik turing va gumbazingizning ichki cheti qattiq bosilmayotganini, yurganda poshnangiz ko'tarilmayotganini tekshiring.</li>
          <li>Bir necha daqiqa yuring yoki yengil yuguring. Haqiqiy kiyishning birinchi haftasidagi og'riq poyabzalni "o'rgatish" uchun emas, qaytarish uchun sababdir.</li>
          <li>Qaytarish muddati yaxshi bo'lgan sotuvchidan xarid qiling va qutini saqlab qo'ying.</li>
        </ol>`;

const mk = (o) => ({
  lang: "uz",
  path: "uz/guides/" + o.slug,
  crumbs: [{ name: "Qo'llanmalar", path: "uz/guides/" }],
  crumbName: o.crumbName,
  date: DATE,
  title: o.title,
  description: o.description,
  eyebrow: "Yassi tovon akademiyasi",
  h1: o.h1,
  lede: o.lede,
  sections: [
    { id: "verdict", h2: "Qisqa xulosa", html: `${o.verdict}\n${NOTE(o.name)}` },
    { id: "glance", h2: `${o.name}: bir qarashda`, html: table(["Savol", "Qisqa javob"], o.glance) },
    ...o.body,
    { id: "alternatives", h2: "Ko'rib chiqishga arziydigan muqobillar", html: o.alts },
    { id: "try", h2: "Pulni behuda sarflamasdan qanday sinab ko'rish kerak", html: `${o.tryIntro}\n${TRY}\n${o.tryOutro}` }
  ],
  shop: o.shop,
  faq: o.faq
});

// ---------------------------------------------------------------- en-4 helpers
const NOTE4 = (what) => `        <p class="muted">Tadqiqotga asoslangan: ${what} Bu yerdagi hamma narsa ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining umumiy xususiyatlaridan olingan. Modellar har yili yangilanadi, shuning uchun bu aynan shu versiyaga tegishli; joriy kenglik va o'lchamlarni e'londa tekshiring. Bu umumiy ma'lumot, tibbiy maslahat emas.</p>`;
const G = [{ name: "Qo'llanmalar", path: "uz/guides/" }];
const EY = "Yassi tovon akademiyasi";

const PAGES = [
  // ================================================================ en-3
  // ---------------------------------------------------------------- Hoka Arahi 9
  mk({
    slug: "is-hoka-arahi-9-good-for-flat-feet",
    crumbName: "Hoka Arahi 9 yassi tovon uchun yaxshimi?",
    name: "Hoka Arahi 9",
    title: "Hoka Arahi 9 yassi tovon uchun yaxshimi? Halol javob",
    description: "Hoka Arahi 9 yassi tovon uchun yaxshimi? J-Frame tayanchi, kimga mos va kimga mos emasligi, moslik bo'yicha izohlar va muqobillar haqida aniq javob.",
    h1: "Hoka Arahi 9 yassi tovon uchun yaxshimi?",
    lede: "Ha, yengil va o'rtacha darajada ichkariga aylanadigan yassi tovonli ko'pchilik uchun Hoka Arahi 9 oqilona tanlov. Bu amortizatsiyali stabil poyabzal bo'lib, Hoka'ning J-Frame tuzilmasidan, ya'ni qattiqroq ichki konstruksiyadan foydalanadi: u qotib qolgan his bermasdan ichkariga aylanishni cheklaydi. Agar sizga juda qattiq, maksimal tuzatuvchi tayanch yoki keng qolip kerak bo'lsa, u kuchsizroq tanlov.",
    verdict: `        <ul>
          <li><strong>Mos keladi:</strong> yengil va o'rtacha ortiqcha pronatsiyali yassi tovon, kundalik yugurish va yurish, an'anaviy stabil poyabzaldan yengilroq his qiladigan tayanchli poyabzal istaganlar.</li>
          <li><strong>O'ylab ko'ring, agar:</strong> sizga eng qattiq tayanch kerak bo'lsa, oldingi qismingiz keng bo'lib, e'londa kengliklar kam bo'lsa yoki yumshoqroq neytral yurishni xohlasangiz.</li>
          <li><strong>Xulosa:</strong> yaxshi o'rta darajadagi stabil poyabzal. Agar gumbazingiz aylanishdan ko'ra ko'proq zarbdan og'riyotgan bo'lsa ham u ishlaydi; agar to'pig'ingiz ichkariga qattiq yiqilsa, qattiqroq modelga o'ting.</li>
        </ul>`,
    glance: [
      ["Toifa", "Amortizatsiyali stabil yugurish poyabzali"],
      ["Tayanch usuli", "<strong>J-Frame</strong>: ichki tomon va poshna bo'ylab qattiqroq tuzilma"],
      ["His", "Amortizatsiyali, lekin yo'naltirilgan; maksimal amortizatsiyali neytral poyabzaldan kamroq yumshoq"],
      ["Eng yaxshi mashg'ulotlar", "Kundalik yugurish, yurish, yengil tik turish"],
      ["Bog'langan model", "Erkaklar versiyasi pastdagi xarid havolasida"],
      ["Kengliklar", "Joriy kenglik variantlarini e'londa tekshiring"]
    ],
    body: [
      {
        id: "support", h2: "Uning tayanchi yassi tovonda qanday ishlaydi",
        html: `        <p>Arahi seriyasi Hoka'ning stabil modelidir. Qattiq plastik ustun o'rniga u J-Frame'ga tayanadi: bu o'rta tagchaning qattiqroq, shakllangan qismi bo'lib, poshnani o'rab oladi va poyabzalning gumbaz tomoni bo'ylab o'tadi. Maqsad yerga tushgandan keyin oyoq ichkariga qanchalik tez aylanishini sekinlashtirish, aynan shu harakat yassi gumbazlarni charchatadi, ya'ni poyabzal oyoqni majburlamasdan, yumshoq yo'naltiradi.</p>
        <p>Bu muhim, chunki yassi tovonlarning ko'pchiligiga maksimal tuzatish kerak emas. <a href="/guides/stability-vs-neutral-vs-motion-control/">Stabil, neytral va harakatni nazorat qiluvchi poyabzal</a> qo'llanmamiz yengil stabillik nega odatda eng yaxshi boshlang'ich nuqta ekanini tushuntiradi, Arahi aynan shu yerda turadi. Hoka'ning baland, egilgan (rocker) tagchalari zarbni ham yumshatadi, bu qattiq polda yuradigan yassi tovonli odamlarga yoqadi.</p>
        <p>U nima qilmaydi: ichki taglikni almashtirmaydi. Standart ichki taglik umumiy maqsadli, agar siz maxsus yoki tayyor ortopedik taglik ishlatsangiz, uni solib, mosligini tekshiring. Variantlar uchun <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi ichki tagliklar</a> sahifasiga qarang.</p>`
      },
      {
        id: "who", h2: "Kimga mos va kimga mos emas",
        html: `        <h3>Sizga mos, agar</h3>
        <ul>
          <li>Sizda yassi yoki past gumbaz bor va yeyilish izlaringiz yengil ichkariga aylanishni ko'rsatadi.</li>
          <li>Og'ir yoki qattiq his bermaydigan stabil poyabzal istaysiz.</li>
          <li>Vaqtingizni yugurish va yurishga bo'lasiz yoki bitta kundalik poyabzal xohlaysiz.</li>
        </ul>
        <h3>Boshqasini qidiring, agar</h3>
        <ul>
          <li>Siz og'irroqsiz yoki kuchli ortiqcha pronatsiyangiz bor va qattiqroq, tuzilmaliroq poyabzal istaysiz, masalan, <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast GTS 24</a>.</li>
          <li>Oyog'ingiz keng va mos kenglik topa olmayapsiz. <a href="/shoe-width-chart/">Poyabzal kengligi jadvali</a>ni o'qing va buyurtma berishdan oldin har bir ko'rsatilgan kenglikni tekshiring.</li>
          <li>Eng yumshoq yurishni istaysiz; <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi sharhi</a>ga qarang.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Moslik va o'lcham bo'yicha izohlar",
        html: `        <p>Hoka'ning amortizatsiyali poyabzallari odatda o'rta qismda keng, yumaloq his beradi, lekin aniq moslik versiya va kenglikka qarab farq qiladi. Yassi oyoqlar yuk ostida kengayishga moyil bo'lgani uchun, poyabzalni tushdan keyin sinab ko'ring va ikkala oyoqni tik turgan holda o'lchang; <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzal tanlash ro'yxati</a>da to'liq tartib bor. Eng uzun barmog'ingiz oldida bosh barmoq qalinligicha joy qoldiring va poshna sirpanmasligiga ishonch hosil qiling, chunki bo'sh poshna J-Frame'ning ishini buzadi.</p>
        <p>Bu sahifadagi xarid havolasi erkaklar versiyasi uchun. Ayollar modelini qidirsangiz, uni sotuvchida topib, kengliklarini alohida tekshiring.</p>`
      },
      {
        id: "vs", h2: "Stabil poyabzallar orasida uning o'rni",
        html: `        <p>An'anaviy yo'naltiruvchi stabil poyabzal, masalan, <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> bilan solishtirganda, Arahi o'xshash yengil tayanch bilan yengilroq, ko'proq amortizatsiyali his beradi. <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> bilan solishtirganda u amortizatsiyaga ko'proq moyil. ASICS seriyasiga nisbatan oyoq ostida kamroq tuzilmali. To'g'ridan-to'g'ri taqqoslash uchun <a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Hoka Arahi 9 va Brooks Adrenaline GTS</a>, <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 va Gaviota 5</a> hamda <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Arahi 9 va Saucony Hurricane 25</a> sahifalariga qarang.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Hoka Gaviota 5</a>, agar shu brenddan ko'proq tayanch va tuzilma xohlasangiz.</li>
          <li><a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Brooks Adrenaline GTS</a>, o'zini oqlagan yo'naltiruvchi stabil kundalik poyabzal. <a href="/shoe-reviews/brooks-adrenaline-gts-review/">To'liq sharh</a>ni ko'ring.</li>
          <li><a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Saucony Hurricane 25</a>, yumshoqroq stabil yurish uchun.</li>
          <li><a href="/best-running-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yugurish poyabzallari</a> yoki <a href="/comparisons/">taqqoslashlar</a> bo'limini ko'rib chiqing.</li>
        </ul>`,
    tryIntro: `        <p>Nimaga e'tibor berishni bilsangiz, Arahi'ni bir necha daqiqada baholash oson.</p>`,
    tryOutro: `        <p>Sizga stabillik kerakligiga ishonchingiz komil emasmi? <a href="/shoe-finder/">Poyabzal tanlash testi</a>dan o'ting yoki <a href="/guides/running-with-flat-feet/">yassi tovon bilan yugurish</a> haqida o'qing.</p>`,
    shop: {
      h2: SHOP_H2,
      ids: [["hokaArahi9", "Hoka Arahi 9 (erkaklar)"], ["brooksAdrenaline", "Muqobil: Adrenaline GTS"], ["hokaGaviota5Men", "Muqobil: Gaviota 5 (erkaklar)"], ["hokaGaviota5Women", "Muqobil: Gaviota 5 (ayollar)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallarini ko'ring &rarr;"]
    },
    faq: [
      { q: "Hoka Arahi 9 yassi tovon uchun yaxshimi?", a: "Ha, yengil va o'rtacha ortiqcha pronatsiya uchun. Uning J-Frame tuzilmasi amortizatsiyali yurish bilan yumshoq stabillik beradi. Kuchli ortiqcha pronatsiya yoki juda qattiq tayanch kerak bo'lsa, tuzilmaliroq poyabzal mosroq." },
      { q: "Hoka Arahi 9 stabil poyabzalmi?", a: "Ha. Bu Hoka'ning stabil modeli bo'lib, qattiq plastik ustun o'rniga J-Frame'dan foydalanadi. U oyoqni eski uslubdagi stabil poyabzallarga qaraganda yumshoqroq yo'naltiradi." },
      { q: "Hoka Arahi 9 bilan ichki taglik kerakmi?", a: "Har doim emas. Agar ortopedik taglik ishlatsangiz, standart ichki taglikni almashtirib, mosligini qayta tekshiring. Aks holda uni bir-ikki hafta shundayligicha sinab ko'ring va gumbazingiz og'rishda davom etsa, tayanch qo'shing." },
      { q: "Arahi 9 yurish va tik turish uchun yaxshimi?", a: "Bo'lishi mumkin. Amortizatsiya va yo'naltiruvchi asos yurishga mos, garchi ba'zilar kun bo'yi tik turish uchun kengroq, tekisroq poyabzalni afzal ko'rsa-da. Qaror qilishdan oldin uni qattiq polda sinab ko'ring." },
      { q: "Arahi 9 keng o'lchamlarda chiqadimi?", a: "Kenglik variantlari versiya va sotuvchiga qarab farq qiladi. Joriy variantlarni e'londa tekshiring va avval oyoqlaringizni o'lchang." }
    ]
  }),

  // ---------------------------------------------------------------- Brooks Beast / Ariel
  mk({
    slug: "is-brooks-beast-gts-24-good-for-flat-feet",
    crumbName: "Brooks Beast GTS 24 yassi tovon uchun yaxshimi?",
    name: "Brooks Beast GTS 24 va Ariel GTS 24",
    title: "Brooks Beast GTS 24 yassi tovon uchun yaxshimi? (+ Ariel)",
    description: "Brooks Beast GTS 24 yassi tovon uchun yaxshimi? Maksimal tayanchli poyabzal va uning ayollar versiyasi Ariel GTS 24: moslik, kimga kerak, muqobillar.",
    h1: "Brooks Beast GTS 24 yassi tovon uchun yaxshimi? (Ariel GTS 24 ham shu yerda)",
    lede: "Ha, agar yassi tovoningiz kuchli ichkariga aylansa yoki maksimal, tuzilmali tayanch xohlasangiz. Brooks Beast GTS 24 (erkaklar) va Ariel GTS 24 (ayollar) Brooks'ning eng tayanchli kundalik stabil poyabzallari bo'lib, GuideRails bilan keng, qattiq asosda yaratilgan. Ular yengil holatlar uchun ortiqcha, yengil va egiluvchan yurish istasangiz esa yomon tanlov.",
    verdict: `        <ul>
          <li><strong>Mos keladi:</strong> o'rtacha va kuchli ortiqcha pronatsiya, og'irroq yuguruvchilar va yuruvchilar, Adrenaline GTS kabi yengil stabil poyabzaldan o'sib chiqqan har kim.</li>
          <li><strong>O'ylab ko'ring, agar:</strong> ortiqcha pronatsiyangiz yengil bo'lsa, qattiqroq, tuzilmaliroq yurishni yoqtirmasangiz yoki tez yugurish uchun yengil poyabzal xohlasangiz.</li>
          <li><strong>Xulosa:</strong> Beast va Ariel <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a> dan yuqoridagi "ko'proq tayanch" bosqichi. Ularni ko'proq tayanch xavfsizroq tuyulgani uchun emas, aynan shu bosqich kerakligi uchun tanlang.</li>
        </ul>`,
    glance: [
      ["Toifa", "Maksimal tayanchli stabil yugurish va yurish poyabzali"],
      ["Tayanch usuli", "<strong>GuideRails</strong> yaxlit tayanchi va keng, tuzilmali asos"],
      ["Erkaklar / ayollar", "Beast GTS 24 erkaklar modeli; Ariel GTS 24 ayollar modeli"],
      ["His", "Yengil stabil poyabzallarga qaraganda qattiqroq va tuzilmaliroq"],
      ["Eng yaxshi mashg'ulotlar", "Yurish, tik turish, sokin sur'atda barqaror yugurish"],
      ["Kengliklar", "Brooks ko'p modellarda bir necha kenglik taklif qiladi; shu versiya uchun ko'rsatilganini tekshiring"]
    ],
    body: [
      {
        id: "support", h2: "GuideRails yassi tovonga nima beradi",
        html: `        <p>Brooks'ning GuideRails tuzilmasi poshnaning ikki yonidagi qattiqroq tayanchlar bo'lib, gumbazni ko'tarish o'rniga ortiqcha harakatni nazorat ostida ushlab turish uchun mo'ljallangan. Agar oyog'ingiz ichkariga aylansa, ichki rels uning qanchalik borishini cheklaydi. Tizzangiz ichkariga og'sa, relslar uni to'g'ri holatda ushlashga yordam beradi. Bu "to'siq" usuli, aniq gumbaz do'ngi emas, va u past gumbazga botmagani uchun yassi tovonga yaxshi mos keladi.</p>
        <p>Beast va Ariel bu g'oyani kengroq platforma, qattiqroq o'rta tagcha hissi va Adrenaline'ga qaraganda mustahkamroq umumiy tuzilma bilan kuchaytiradi. Shuning uchun ular ko'plab "kuchli ortiqcha pronatsiya uchun eng yaxshi poyabzallar" ro'yxatida uchraydi. Kengroq kontekst uchun <a href="/best-shoes-for-overpronation/">ortiqcha pronatsiya uchun eng yaxshi poyabzallar</a> va <a href="/guides/supination-vs-overpronation/">supinatsiya va ortiqcha pronatsiya</a> sahifalarini o'qing.</p>`
      },
      {
        id: "who", h2: "Kimga mos va kimga mos emas",
        html: `        <h3>Yaxshi mos keladi</h3>
        <ul>
          <li>Ichkariga aniq aylanadigan, tushga borib gumbazi charchaydigan yoki tayanchliroq poyabzalda yo'qoladigan boldir va tizza og'riqlari bor yassi tovon.</li>
          <li>Og'irroq kiyuvchilar: ular o'rta tagcha va gumbazga ko'proq yuk beradi.</li>
          <li>Kun bo'yi oyoqda yuradigan, barqaror va kechirimli asos istaganlar. <a href="/best-walking-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yurish poyabzallari</a>ga qarang.</li>
        </ul>
        <h3>Yomon mos keladi</h3>
        <ul>
          <li>Og'riqsiz yengil yassi tovon. Odatda yengil stabil yoki neytral poyabzal yetarli, ortiqcha tayanch esa cheklovchi tuyulishi mumkin.</li>
          <li>Tempo mashg'ulotlari uchun tez, yengil poyabzal istagan yuguruvchilar.</li>
          <li>Yumshoq, sakrab turuvchi his istaydiganlar. Qo'shimcha tuzilma neytral maksimal amortizatsiyali poyabzalga qaraganda qattiqroq his bilan keladi.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Moslik, kenglik va o'lcham",
        html: `        <p>Bu poyabzallar oddiy sport poyabzalidan kengroq qilingan va Brooks stabil seriyasida qo'shimcha kengliklarni taklif qilishi bilan mashhur. Bu keng yassi tovon uchun haqiqiy ustunlik; buyurtma berishdan oldin shu versiya uchun ko'rsatilgan variantlarni tasdiqlang va <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a> hamda <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun eng yaxshi poyabzallar</a>ni o'qing. Uzunroq o'lcham emas, to'g'ri kenglikni oling.</p>
        <p>Erkaklar Beast GTS 24 ni, ayollar Ariel GTS 24 ni ko'rishi kerak. Ikkalasi ham pastdagi xarid blokida bor. Ularni odatdagi paypoq va ishlatadigan ichki taglikingiz bilan sinab ko'ring, poshna ichki to'piq suyagiga bosim qilmasdan mahkam turishini tekshiring.</p>`
      },
      {
        id: "step", h2: "Beast va Adrenaline: qaysi bosqich kerak?",
        html: `        <p>Adrenaline GTS Brooks'ning yengildan o'rtachagacha stabil poyabzali; Beast va Ariel esa qattiqroq keyingi bosqich. Agar <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzal</a> qo'llanmasini o'qigan bo'lsangiz-u, chegaraning qaysi tomonida ekaningizga ishonchingiz komil bo'lmasa, Adrenaline'dan boshlang. Agar Adrenaline'da ham gumbaz yoki tizza og'rishda davom etsa yoki yeyilish izlaringiz ichki chetning kuchli yeyilganini ko'rsatsa, Beast yoki Ariel'ga o'ting. Hoka muqobili bilan to'g'ridan-to'g'ri taqqoslash uchun <a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5 va Brooks Beast GTS 24</a> sahifasiga qarang.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5</a>, amortizatsiyali, tuzilmali Hoka muqobili.</li>
          <li><a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a>, agar Beast yoki Ariel haddan tashqari tuyulsa.</li>
          <li><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">ASICS GT-2000 14</a>, yo'naltiruvchi stabillikka boshqacha yondashuv.</li>
          <li><a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>, amortizatsiyali, tuzilmali tayanch uchun.</li>
          <li>Barcha variantlar: <a href="/best-shoes-for-flat-feet/">yassi tovon uchun eng yaxshi poyabzallar</a> va <a href="/comparisons/">taqqoslashlar</a>.</li>
        </ul>`,
    tryIntro: `        <p>Bu poyabzallar qattiqroq bo'lgani uchun, do'konda qisqa tekshiruv ko'p narsani aytib beradi.</p>`,
    tryOutro: `        <p>Agar to'g'ri tayanchli poyabzal kiyganingizga bir-ikki hafta bo'lsa-yu, og'riq yengillashmasa, yana poyabzal qo'shishdan ko'ra ortoped-podiatrga murojaat qiling. Tegishli o'qish: <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a>.</p>`,
    shop: {
      h2: SHOP_H2,
      ids: [["brooksBeastGts24", "Beast GTS 24 (erkaklar)"], ["brooksArielGts24", "Ariel GTS 24 (ayollar)"], ["brooksAdrenaline", "Muqobil: Adrenaline GTS"], ["hokaGaviota5Men", "Muqobil: Gaviota 5 (erkaklar)"], ["hokaGaviota5Women", "Muqobil: Gaviota 5 (ayollar)"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Brooks Beast GTS 24 yassi tovon uchun yaxshimi?", a: "Ha, ayniqsa o'rtacha va kuchli ortiqcha pronatsiya yoki og'irroq kiyuvchilar uchun. Uning GuideRails tuzilmasi va keng, tuzilmali asosi ichkariga aylanishni cheklaydi. Yengil yassi tovon uchun odatda yengilroq stabil poyabzal yetarli." },
      { q: "Brooks Beast'ning ayollar versiyasi qaysi?", a: "Ariel GTS 24. Bu Brooks'ning ayollar uchun maksimal tayanchli stabil poyabzali bo'lib, Beast bilan bir xil yondashuvga ega." },
      { q: "Beast yoki Ariel Adrenaline GTS dan yaxshiroqmi?", a: "U ko'proq tayanch beradi, lekin o'z-o'zidan yaxshiroq emas. Agar Adrenaline simptomlaringizni nazorat qilsa, yuqoriga o'tish shart emas. Ko'proq tuzilma kerak bo'lsa, Beast yoki Ariel'ni tanlang." },
      { q: "Beast GTS 24 ga ortopedik taglik qo'ysam bo'ladimi?", a: "Odatda ha; ko'pchilik Brooks stabil poyabzallarida ichki taglik olinadi. Uni ortopedik tagligingizga almashtirib, mosligini tekshiring, shuningdek yassi tovon uchun ichki tagliklar qo'llanmamizga qarang." },
      { q: "Beast GTS 24 keng o'lchamlarda chiqadimi?", a: "Brooks stabil seriyasida odatda bir necha kenglik bor. Buyurtma berishdan oldin shu versiya uchun ko'rsatilgan variantlarni tekshiring." }
    ]
  }),

  // ---------------------------------------------------------------- ASICS GT-2000 14
  mk({
    slug: "is-asics-gt-2000-14-good-for-flat-feet",
    crumbName: "ASICS GT-2000 14 yassi tovon uchun yaxshimi?",
    name: "ASICS GT-2000 14",
    title: "ASICS GT-2000 14 yassi tovon uchun yaxshimi? Aniq javob",
    description: "ASICS GT-2000 14 yassi tovon uchun yaxshimi? Uning yo'naltiruvchi tayanchi, kimga eng mos, kimga kerak emasligi, o'lcham va muqobillar haqida aniq javob.",
    h1: "ASICS GT-2000 14 yassi tovon uchun yaxshimi?",
    lede: "Ha, yengil va o'rtacha ortiqcha pronatsiya uchun. ASICS GT-2000 14 oyoqni ichki tomondagi qattiqroq tuzilma va tayanchli poshna bilan yo'naltiradigan ommabop stabil poyabzal; katta, og'ir poyabzalsiz tayanch istasangiz, yassi tovon uchun ishonchli tanlov. U juda kuchli ortiqcha pronatsiya yoki yumshoq, plush qo'nishni istaganlar uchun kamroq mos.",
    verdict: `        <ul>
          <li><strong>Mos keladi:</strong> ichkariga yengil va o'rtacha aylanadigan yassi tovon, kundalik yuguruvchilar va yuruvchilar, oddiy, yaxshi tanilgan stabil poyabzal istaganlar.</li>
          <li><strong>O'ylab ko'ring, agar:</strong> sizga eng tuzilmali tayanch kerak bo'lsa, maksimal amortizatsiya xohlasangiz yoki e'londa yo'q juda keng qolip kerak bo'lsa.</li>
          <li><strong>Xulosa:</strong> stabil toifadagi ishonchli universal poyabzal. Bu hayajonli emas, ishlaydigan narsa kerak bo'lganda tanlanadigan poyabzal.</li>
        </ul>`,
    glance: [
      ["Toifa", "Kundalik stabil yugurish poyabzali"],
      ["Tayanch usuli", "O'rta qism va poshnada <strong>yo'naltiruvchi</strong> tuzilma; ichki tomonda qattiqroq"],
      ["His", "Muvozanatli: tayanchli va o'rtacha amortizatsiyali"],
      ["Eng yaxshi mashg'ulotlar", "Kundalik yugurish, yurish, tik turish"],
      ["Erkaklar / ayollar", "Ikkala versiya ham xarid blokida bor"],
      ["Kengliklar", "Joriy kenglik variantlarini e'londa tekshiring"]
    ],
    body: [
      {
        id: "support", h2: "GT-2000 yassi gumbazni qanday qo'llab-quvvatlaydi",
        html: `        <p>GT-2000 ASICS'ning ommabop stabil seriyasi: u amortizatsiyani oyoqning ichkariga haddan tashqari aylanishiga to'sqinlik qiladigan tuzilma bilan birlashtiradi. Tayanch bitta qattiq ustunga emas, o'rta tagcha va o'rta qism hududiga qurilgan, shuning uchun oyoq ostida qattiq seziladi, lekin korsetdek emas. Bunday dizayn tuzatishni emas, yo'naltirishni talab qiladigan yassi tovonga mos.</p>
        <p>ASICS'ning mosligi bo'yicha ham uzoq tarixi bor, yassi tovonli ko'p xaridorlar uni qulay deb topadi: ishonchli poshna va o'rtacha keng old qism. Agar ASICS'ning amortizatsiyali, tuzilmaliroq tayanchini ko'rmoqchi bo'lsangiz, <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano sharhi</a>ni o'qing; GT-2000 uning ostidagi yengilroq his beradigan, kundalikroq bosqich.</p>
        <p>Bu toifadagi har bir poyabzal kabi, u ichki taglik uchun yaxshi asos, lekin uning o'rnini bosmaydi. <a href="/best-insoles-for-flat-feet/">Yassi tovon uchun eng yaxshi ichki tagliklar</a>ga qarang.</p>`
      },
      {
        id: "who", h2: "Kim sotib olishi kerak",
        html: `        <ul>
          <li><strong>Yengil va o'rtacha ortiqcha pronatsiyali odamlar</strong>, uzoq yugurish yoki yurishdan keyin gumbazi charchaydiganlar.</li>
          <li><strong>Birinchi marta stabil poyabzal olayotganlar.</strong> Bu boshlash uchun oqilona joy, <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzal</a> qo'llanmamiz esa nimani tanlayotganingizni tushuntiradi.</li>
          <li><strong>Yuruvchilar va oyoqda ko'p turadiganlar</strong>, oddiy neytral poyabzaldan qattiqroq, barqarorroq asos istaganlar. <a href="/best-walking-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yurish poyabzallari</a>ga qarang.</li>
        </ul>
        <h3>Boshqasini qidirish kerak bo'lganlar</h3>
        <ul>
          <li>Kengroq, qattiqroq platforma istagan og'ir yoki kuchli ortiqcha pronatsiyali odamlar: <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast yoki Ariel GTS 24</a> ni sinab ko'ring.</li>
          <li>Juda yumshoq, rocker uslubidagi amortizatsiya istaganlar: <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>ga qarang.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Moslik bo'yicha izohlar",
        html: `        <p>ASICS poyabzallari odatda mahkam ushlaydigan poshna va o'rtacha kenglikdagi qolipga ega, garchi aniq his versiyaga qarab o'zgarsa-da. Kengroq oyoqlar qaysi kengliklar borligini tekshirib, <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a>ga qarashi kerak; <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun eng yaxshi poyabzallar</a> qo'llanmamizda kengroq variantlar bor. Ikkala oyoqni tik turgan holda o'lchang, barmoqlar oldida bosh barmoq qalinligicha joy qoldiring va o'zingizning ichki taglikingiz bilan sinang. Agar oyog'ingizda bunion (bosh barmoq do'ngi) yoki hajmli old qism bo'lsa, do'konda ustki qismga alohida e'tibor bering.</p>
        <p>Erkaklar va ayollar versiyalari alohida modellar bo'lib, har biri pastda bog'langan. Biri ikkinchisining o'lcham jadvaliga mos keladi deb o'ylamang va e'londagi joriy o'lcham izohlarini doim tekshiring.</p>`
      },
      {
        id: "vs", h2: "Odatiy raqiblar bilan taqqoslash",
        html: `        <p><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS</a> bilan solishtirganda, GT-2000 yengil stabillikdagi ikkinchi klassik kundalik poyabzal; tanlov ko'pincha moslik va shaxsiy hisga bog'liq. <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">Saucony Hurricane 25</a> bilan solishtirganda GT-2000 kundalikroq va muvozanatliroq, Hurricane esa yumshoqroqqa moyil. <a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Mizuno Wave Inspire 22</a> bilan solishtirganda esa Mizuno Wave plastinasidan foydalanib, boshqacha, qattiqroq seziladigan stabillik beradi.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS</a>, yengil stabil poyabzallar orasidagi etalon.</li>
          <li><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">Saucony Hurricane 25</a>, ko'proq amortizatsiya uchun.</li>
          <li><a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Mizuno Wave Inspire 22</a>, plastinaga asoslangan yondashuv uchun.</li>
          <li><a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>, ko'proq amortizatsiya va tuzilma uchun.</li>
          <li>Boshqa tanlovlar: <a href="/best-running-shoes-flat-feet/">yassi tovon uchun eng yaxshi yugurish poyabzallari</a>.</li>
        </ul>`,
    tryIntro: `        <p>Qisqa sinov seansi GT-2000 ning qattiqligi gumbazingizga mosligini ko'rsatadi.</p>`,
    tryOutro: `        <p>Gumbaz turingizga umuman ishonchingiz komil emasmi? <a href="/guides/how-to-tell-if-you-have-flat-feet/">Yassi tovoningiz borligini qanday bilish</a> haqida o'qing yoki <a href="/shoe-finder/">poyabzal tanlash testi</a>dan o'ting.</p>`,
    shop: {
      h2: SHOP_H2,
      ids: [["asicsGt2000Men", "GT-2000 14 (erkaklar)"], ["asicsGt2000Women", "GT-2000 14 (ayollar)"], ["brooksAdrenaline", "Muqobil: Adrenaline GTS"], ["sauconyHurricane25Men", "Muqobil: Hurricane 25 (erkaklar)"], ["sauconyHurricane25Women", "Muqobil: Hurricane 25 (ayollar)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallarini ko'ring &rarr;"]
    },
    faq: [
      { q: "ASICS GT-2000 14 yassi tovon uchun yaxshimi?", a: "Ha, yengil va o'rtacha ortiqcha pronatsiya uchun. U ommabop qolipda yo'naltiruvchi tayanch va o'rtacha amortizatsiya beradi. Kuchli ortiqcha pronatsiya uchun qattiqroq, kengroq poyabzal kerak bo'lishi mumkin." },
      { q: "GT-2000 stabil poyabzalmi?", a: "Ha. GT-2000 ASICS'ning kundalik stabil seriyasi bo'lib, ortiqcha ichkariga aylanishni cheklash uchun yaratilgan." },
      { q: "GT-2000 14 yurish uchun yaxshimi?", a: "Barqaror asosi va ishonchli poshnasi tufayli u yurish va yengil tik turish uchun yaxshi ishlaydi. Amortizatsiya sizga mosligini tasdiqlash uchun uni qattiq polda sinab ko'ring." },
      { q: "GT-2000 14 ga ortopedik taglik qo'ysam bo'ladimi?", a: "Odatda ha. Standart ichki taglikni oling, ortopedik tagligingizni soling va uzoq kiyishdan oldin poshna va barmoqlar joyini tekshiring." },
      { q: "GT-2000 14 tor qolipdami?", a: "Moslik versiya va kenglikka qarab farq qiladi. Buyurtma berishdan oldin ko'rsatilgan kenglik variantlarini tekshiring va oyoqlaringizni tik turgan holda o'lchang." }
    ]
  }),

  // ---------------------------------------------------------------- Saucony Hurricane 25
  mk({
    slug: "is-saucony-hurricane-25-good-for-flat-feet",
    crumbName: "Saucony Hurricane 25 yassi tovon uchun yaxshimi?",
    name: "Saucony Hurricane 25",
    title: "Saucony Hurricane 25 yassi tovon uchun yaxshimi? Javob",
    description: "Saucony Hurricane 25 yassi tovon uchun yaxshimi? Amortizatsiyali stabil poyabzal haqida aniq javob: tayanch, moslik, kimga mos, kimga kerak emas, muqobillar.",
    h1: "Saucony Hurricane 25 yassi tovon uchun yaxshimi?",
    lede: "Ha, agar yumshoq yurish bilan tayanch istasangiz. Saucony Hurricane 25 Saucony'ning yumshoq PWRRUN oilasidagi ko'pikka medial tayanch qo'shadigan amortizatsiyali stabil poyabzal, bu ichkariga aylanishdan tashqari zarbdan ham og'riydigan yassi tovonga mos. Agar sizga qattiq, past profilli poyabzal yoki eng qattiq tuzatish kerak bo'lsa, u to'g'ri tanlov emas.",
    verdict: `        <ul>
          <li><strong>Mos keladi:</strong> yengil va o'rtacha ortiqcha pronatsiyali yassi tovon, qattiq sirtlardan og'riydigan, charchagan oyoqlar; uzoq sokin yugurish va yurish.</li>
          <li><strong>O'ylab ko'ring, agar:</strong> qattiq, yerga yaqin yurishni afzal ko'rsangiz, maksimal ichkariga aylanishga qarshi tuzilma kerak bo'lsa yoki oyog'ingiz juda keng, kenglik variantlari esa cheklangan bo'lsa.</li>
          <li><strong>Xulosa:</strong> Hurricane bu ro'yxatdagi "avval qulaylik" stabil poyabzali. U tayanch beradi, lekin yumshoq his ustuvor.</li>
        </ul>`,
    glance: [
      ["Toifa", "Amortizatsiyali stabil yugurish poyabzali"],
      ["Tayanch usuli", "Yumshoq PWRRUN oilasidagi o'rta tagchaga qurilgan <strong>medial tayanch</strong>"],
      ["His", "Ko'pchilik stabil poyabzallardan yumshoqroq va amortizatsiyaliroq"],
      ["Eng yaxshi mashg'ulotlar", "Sokin va uzoq yugurish, yurish, tik turish"],
      ["Erkaklar / ayollar", "Ikkala versiya ham xarid blokida bor"],
      ["Kengliklar", "Joriy kenglik variantlarini e'londa tekshiring"]
    ],
    body: [
      {
        id: "support", h2: "Hurricane tayanchi aslida nima qiladi",
        html: `        <p>Saucony Hurricane'ni yengilroq Guide'ning amortizatsiyali, tayanchli juftligi sifatida yaratadi. Qattiq plastik ustun o'rniga tayanch yumshoq o'rta tagcha ichiga o'rnatilgan qattiqroq medial qism va shakllangan poshnadan keladi. Maqsad qo'nishlarni kechirimli qoldirib, oyoq ichkariga qanchalik aylanishini cheklash. Poyabzal klassik stabil poyabzallardan yumshoqroq seziladi, shuning uchun qulaylik va tayanch bir xil narsa emasligini eslab qoling; <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> qo'llanmamiz farqni tushuntiradi.</p>
        <p>Yassi tovon uchun bu birikma yaxshi mos kelishi mumkin: amortizatsiya qattiq sirtlarning zarbini yumshatadi, medial tayanch esa charchagan sari gumbazning yiqilishini oldini oladi. Yengilroq tayanchli variantlar orasida <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> bor, Hurricane esa bir pog'ona amortizatsiyaliroq.</p>`
      },
      {
        id: "who", h2: "Kimga mos",
        html: `        <ul>
          <li><strong>Zarbga sezgir yassi tovon:</strong> asfalt yoki betonda og'riydiganlar.</li>
          <li><strong>Uzoq yugurish va uzoq yurish</strong> bilan shug'ullanuvchilar, tez, chaqqon yurishdan ko'ra yumshoq yurishni qadrlaydiganlar.</li>
          <li><strong>Neytral amortizatsiyali poyabzaldan o'tayotganlar,</strong> qattiq his bermaydigan ozgina tayanch istaganlar.</li>
        </ul>
        <h3>Kimga kerak emas</h3>
        <ul>
          <li>Qattiqroq, kengroq tuzilma kerak bo'lgan kuchli ortiqcha pronatsiyali yoki og'irroq kiyuvchilar; <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast yoki Ariel GTS 24</a> ga qarang.</li>
          <li>Tezroq mashg'ulotlar uchun qattiq, javobgar his istagan yuguruvchilar.</li>
          <li>Yumshoq o'rta tagchalarni beqaror deb topadiganlar. Qaror qilishdan oldin qattiq polda sinab ko'ring.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Moslik va kenglik",
        html: `        <p>Saucony'ning amortizatsiyali poyabzallari odatda oyoqqa ishonchli, o'rtacha keng moslik beradi, lekin alohida versiyalar farq qiladi va kenglik takliflari modelga qarab o'zgaradi. Keng yassi tovon shu versiya uchun ko'rsatilgan kenglikka qarashi, <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a>ni o'qishi va <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun eng yaxshi poyabzallar</a>ni ko'rishi kerak. Odatdagi paypoq bilan sinab ko'ring va barmoqlar oldida bosh barmoq qalinligicha joy qoldiring.</p>
        <p>Erkaklar va ayollar versiyalari pastda bog'langan. Agar oyog'ingiz ikki o'lcham o'rtasida bo'lsa, old qismni siqmasdan poshnani mahkam ushlaydigan o'lchamni tanlang.</p>`
      },
      {
        id: "vs", h2: "U boshqalar bilan qanday solishtiriladi",
        html: `        <p><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14</a> bilan solishtirganda Hurricane yumshoqroq, ASICS esa muvozanatliroq. <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Hoka Arahi 9</a> bilan solishtirganda ikkalasi ham amortizatsiyali stabil poyabzal, tanlov odatda har birining oyog'ingizda qanday sezilishiga bog'liq. <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> bilan solishtirganda Hurricane yumshoqroq va kamroq yo'naltiradi.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14</a>, muvozanatli kundalik stabil poyabzal.</li>
          <li><a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Hoka Arahi 9</a>, yana bir amortizatsiyali stabil variant.</li>
          <li><a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a>, yengilroq va arzonroq tayanch uchun.</li>
          <li><a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>, neytral maksimal amortizatsiya uchun.</li>
          <li>Yana: <a href="/best-shoes-for-flat-feet/">yassi tovon uchun eng yaxshi poyabzallar</a>, <a href="/comparisons/">barcha taqqoslashlar</a>.</li>
        </ul>`,
    tryIntro: `        <p>Yumshoq poyabzalni do'konda faqat qulaylikka emas, stabillikka ham tekshirish kerak.</p>`,
    tryOutro: `        <p>Tayanch darajasini hali tanlay olmayapsizmi? <a href="/shoe-finder/">Poyabzal tanlash testi</a>dan o'ting yoki <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a> sahifasini qayta ko'rib chiqing.</p>`,
    shop: {
      h2: SHOP_H2,
      ids: [["sauconyHurricane25Men", "Hurricane 25 (erkaklar)"], ["sauconyHurricane25Women", "Hurricane 25 (ayollar)"], ["sauconyGuide", "Muqobil: Saucony Guide"], ["asicsGt2000Men", "Muqobil: GT-2000 14 (erkaklar)"], ["asicsGt2000Women", "Muqobil: GT-2000 14 (ayollar)"], ["hokaArahi9", "Muqobil: Arahi 9 (erkaklar)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallarini ko'ring &rarr;"]
    },
    faq: [
      { q: "Saucony Hurricane 25 yassi tovon uchun yaxshimi?", a: "Ha, yengil va o'rtacha ortiqcha pronatsiya uchun, ayniqsa yumshoq, amortizatsiyali yurish xohlasangiz. U medial tayanchni plush ko'pik bilan birlashtiradi. Kuchli ortiqcha pronatsiya uchun u kamroq mos." },
      { q: "Hurricane 25 stabil poyabzalmi?", a: "Ha. Bu Saucony'ning amortizatsiyali stabil poyabzali bo'lib, tayanchni qattiq ustun emas, qattiqroq medial qism va poshna orqali beradi." },
      { q: "Yassi tovon uchun Hurricane yoki Guide?", a: "Hurricane yumshoqroq; Guide yengilroq va yengilroq tayanch beradi. Zarbga sezgirlik uchun Hurricane'ni, yengilroq, arzonroq variant uchun Guide'ni tanlang." },
      { q: "Hurricane 25 ga o'z ichki tagligimni qo'ysam bo'ladimi?", a: "Odatda ha. Standart ichki taglikni oling, ortopedik taglikni sinab ko'ring va poshna hamda barmoqlar joyini tekshiring. Juda qalin ortopedik taglik qolipni siqiq qilishi mumkin." },
      { q: "Hurricane 25 yurish uchun mosmi?", a: "Ha, ko'p yuruvchilarga amortizatsiya va barqaror asos yoqadi. Yumshoqlik sizga mosligini bilish uchun uni qattiq polda sinab ko'ring." }
    ]
  }),

  // ---------------------------------------------------------------- New Balance 860 v14
  mk({
    slug: "is-new-balance-860-v14-good-for-flat-feet",
    crumbName: "New Balance 860 v14 yassi tovon uchun yaxshimi?",
    name: "New Balance 860 v14",
    title: "New Balance 860 v14 yassi tovon uchun yaxshimi? Javob",
    description: "New Balance 860 v14 yassi tovon uchun yaxshimi? Medial ustun, Fresh Foam X amortizatsiyasi, keng o'lchamlar, kimga mos va muqobillar haqida aniq javob.",
    h1: "New Balance 860 v14 yassi tovon uchun yaxshimi?",
    lede: "Ha, yengil va o'rtacha ortiqcha pronatsiya uchun, oyog'ingiz keng bo'lsa, ayniqsa e'tibor berishga arziydi. New Balance 860 v14 medial ustunni Fresh Foam X amortizatsiyasi bilan birlashtiradigan stabil poyabzal, New Balance esa bir necha kenglik taklif qilishi bilan tanilgan. U eng yengil yoki eng qattiq variant emas, shuning uchun kuchli ortiqcha pronatsiya yoki tez yugurish uchun yomon tanlov.",
    verdict: `        <ul>
          <li><strong>Mos keladi:</strong> ichkariga yengil va o'rtacha aylanadigan yassi tovon, keng old qism, kundalik yurish va sokin yugurish.</li>
          <li><strong>O'ylab ko'ring, agar:</strong> sizga maksimal tuzilma kerak bo'lsa, yengil va tez poyabzal xohlasangiz yoki juda yumshoq, plush yurishni afzal ko'rsangiz.</li>
          <li><strong>Xulosa:</strong> amaliy, tayanchli kundalik poyabzal bo'lib, kengroq oyoqlarga ko'plab raqiblardan yaxshiroq mos keladi. Bu sahifadagi havola erkaklar modeli.</li>
        </ul>`,
    glance: [
      ["Toifa", "Kundalik stabil yugurish va yurish poyabzali"],
      ["Tayanch usuli", "Fresh Foam X amortizatsiyasi bilan <strong>medial ustun</strong>"],
      ["His", "Qattiqroq tayanch, o'rtacha, bir tekis amortizatsiya"],
      ["Eng yaxshi mashg'ulotlar", "Yurish, tik turish, sokin yugurish"],
      ["Bog'langan model", "Erkaklar versiyasi xarid havolasida"],
      ["Kengliklar", "New Balance odatda bir necha kenglik taklif qiladi; shu versiya variantlarini tekshiring"]
    ],
    body: [
      {
        id: "support", h2: "U yassi gumbazni qanday qo'llab-quvvatlaydi",
        html: `        <p>860 seriyasi New Balance'ning uzoq yillik stabil poyabzali. Uning tayanchi medial ustunga tayanadi: bu ichki tomondagi zichroq o'rta tagcha ko'pigi bo'lib, ichkariga yiqilishga qarshilik qiladi. Uning ustida brendning amortizatsiyali o'rta tagcha ko'pigi Fresh Foam X turadi, shuning uchun poyabzal qattiq bo'lmasdan tayanch beradi. Bu stabillikni qo'shishning guide-rail tizimiga qaraganda an'anaviyroq usuli bo'lib, ichkariga aylanishga moyil yassi tovon uchun ishonchli qattiq asos beradi.</p>
        <p>Agar <a href="/shoe-reviews/new-balance-928-review/">New Balance 928 sharhi</a>mizni o'qigan bo'lsangiz, 860 boshqa joyni egallaydi: u yugurish uslubidagi stabil poyabzal, 928 esa yurish poyabzali. Ikkalasi ham, agar ortopedik taglik ishlatsangiz, olinadigan ichki tagliqdan foyda ko'radi.</p>`
      },
      {
        id: "who", h2: "Kimga mos va kimga mos emas",
        html: `        <h3>Mos keladi</h3>
        <ul>
          <li>Yetarli joyli stabil poyabzal topishda qiynaladigan keng yassi tovon. <a href="/best-shoes-for-wide-flat-feet/">Keng yassi tovon uchun eng yaxshi poyabzallar</a>ga qarang.</li>
          <li>Barqaror tayanch istagan yuruvchilar va yengil yuguruvchilar. <a href="/best-walking-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yurish poyabzallari</a>ga qarang.</li>
          <li>Qattiqroq, an'anaviyroq stabil hisni yoqtiradiganlar.</li>
        </ul>
        <h3>Mos emas</h3>
        <ul>
          <li>Kengroq, tuzilmaliroq poyabzal kerak bo'lgan kuchli ortiqcha pronatsiyali odamlar: <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Brooks Beast yoki Ariel GTS 24</a> ni sinab ko'ring.</li>
          <li>Tez yugurish uchun yengil, sakrovchi poyabzal istaganlar.</li>
          <li>Juda plush, yumshoq yurishni xohlaganlar.</li>
        </ul>`
      },
      {
        id: "fit", h2: "Moslik, kengliklar va o'lcham",
        html: `        <p>New Balance odatda uzunroq o'lcham emas, kenglikni tanlash uchun eng yaxshi brendlardan biri. Yuk ostida kengayadigan yassi oyoq uchun bu muhim: kenglik uchun bir o'lcham katta olsangiz, poyabzal uzunroq bo'ladi, lekin deyarli kengaymaydi. Kengligingizni aniqlash uchun <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a>dan foydalaning, so'ng buyurtma berishdan oldin shu versiya uchun qaysi kengliklar ko'rsatilganini tekshiring. Bu yerdagi xarid havolasi erkaklar 860 v14 uchun; agar ayollar versiyasini qidirsangiz, uni sotuvchida alohida tekshiring.</p>
        <p>O'z paypog'ingiz va ichki taglikingiz bilan sinang, barmoqlar oldida bosh barmoq qalinligicha joy qoldiring va poshna ichki to'piqni siqmasdan ushlab turishini tekshiring.</p>`
      },
      {
        id: "vs", h2: "Odatiy muqobillar bilan taqqoslash",
        html: `        <p><a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">860 v14 va Brooks Adrenaline GTS</a> taqqoslashi eng yaqin raqibni ko'rib chiqadi: Adrenaline'ning GuideRails tuzilmasi oyoqni faolroq yo'naltiradi, 860 ning medial ustuni esa an'anaviyroq. Boshqa brendning yondashuvi uchun <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 va Saucony Hurricane 25</a> ni ko'rib chiqishga arziydi. Yugurish uslubidagi poyabzal emas, kundalik krossovka kerak bo'lsa, <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> qattiqroq, premium muqobil.</p>`
      }
    ],
    alts: `        <ul>
          <li><a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">Brooks Adrenaline GTS</a>, asosiy stabil raqib.</li>
          <li><a href="/shoe-reviews/new-balance-928-review/">New Balance 928</a>, maxsus yurish poyabzali uchun.</li>
          <li><a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a>, premium kundalik krossovka uchun.</li>
          <li><a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">ASICS GT-2000 14 yoki Mizuno Wave Inspire 22</a>, boshqa ommabop stabil variantlar uchun.</li>
          <li>Yana: <a href="/best-shoes-for-flat-feet/">yassi tovon uchun eng yaxshi poyabzallar</a>, <a href="/comparisons/">taqqoslashlar</a>.</li>
        </ul>`,
    tryIntro: `        <p>Agar bu poyabzalni kengligi uchun tanlayotgan bo'lsangiz, mosligini ehtiyotkorlik bilan sinab ko'ring.</p>`,
    tryOutro: `        <p>Ehtiyojlaringiz bo'yicha ikkinchi fikr kerakmi? <a href="/shoe-finder/">Poyabzal tanlash testi</a>dan o'ting yoki <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a> haqida o'qing.</p>`,
    shop: {
      h2: SHOP_H2,
      ids: [["nb860v14", "New Balance 860 v14 (erkaklar)"], ["brooksAdrenaline", "Muqobil: Adrenaline GTS"], ["newBalance928", "Muqobil: NB 928 (yurish)"], ["newBalance990", "Muqobil: NB 990"]],
      all: ["/best-shoes-for-wide-flat-feet/", "Keng yassi tovon uchun eng yaxshi poyabzallarni ko'ring &rarr;"]
    },
    faq: [
      { q: "New Balance 860 v14 yassi tovon uchun yaxshimi?", a: "Ha, yengil va o'rtacha ortiqcha pronatsiya uchun, ayniqsa oyog'ingiz keng bo'lsa. U medial ustunni Fresh Foam X amortizatsiyasi bilan birlashtiradi." },
      { q: "860 v14 stabil poyabzalmi?", a: "Ha. Bu New Balance'ning stabil seriyasi bo'lib, ichkariga aylanishni cheklash uchun medial ustundan foydalanadi." },
      { q: "860 v14 keng o'lchamlarda chiqadimi?", a: "New Balance odatda bir necha kenglik taklif qiladi. Shu versiya uchun ko'rsatilgan variantlarni tekshiring va avval oyoqlaringizni tik turgan holda o'lchang." },
      { q: "Yassi tovon uchun 860 yoki 928?", a: "860 yugurish uslubidagi stabil poyabzal; 928 esa maxsus yurish poyabzali. Yugursangiz yoki yengilroq his xohlasangiz, 860 ni, yurish va tik turish uchun 928 ni tanlang." },
      { q: "860 v14 ga ortopedik taglik qo'ysam bo'ladimi?", a: "Odatda ha. Standart ichki taglikni oling, ortopedik taglikni sinab ko'ring va uzoq kiyishdan oldin mosligini tekshiring." }
    ]
  }),

  // ================================================================ en-4
  {
    lang: "uz",
    path: "uz/comparisons/vionic-tide-ii-vs-birkenstock-arizona",
    crumbs: [{ name: "Taqqoslashlar", path: "uz/comparisons/" }],
    crumbName: "Vionic Tide II va Birkenstock Arizona",
    date: DATE,
    title: "Vionic Tide II va Birkenstock Arizona: yassi tovon uchun",
    description: "Barmoq oralig'idagi tasmami yoki ikki tasmami? Ayollar Vionic Tide II va Birkenstock Arizona yassi tovon uchun: tayanch, moslik, o'rganish, kimga qaysi biri.",
    eyebrow: "Taqqoslash",
    h1: "Vionic Tide II va Birkenstock Arizona: yassi tovon uchun qaysi sandal yaxshiroq?",
    lede: "Ikkala sandalda ham shakllangan taglik bor, lekin ular oyoqni turlicha ushlaydi. Vionic Tide II ortopedik uslubdagi taglikka ega ayollar uchun barmoq oralig'idan tasmali sandal. Birkenstock Arizona esa chuqur pluta-lateks tagligi bor ikki tasmali sandal. Agar barmoqlar orasidagi tasmani yoqtirmasangiz, Arizona oson tanlov; agar yengilroq, egiluvchanroq sandal xohlasangiz, Tide II ni sinab ko'ring.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Birkenstock Arizona ni tanlang,</strong> agar qattiq, tuzilmali taglik, sozlanadigan tasmalar va vaqt o'tishi bilan oyog'ingizga moslashadigan sandal istasangiz.</li>
          <li><strong>Vionic Tide II ni tanlang,</strong> agar barmoq oralig'idan tasmali (flip-flop uslubidagi) sandalni yoqtirib, unda gumbaz tayanchi ham istasangiz va yengilroq, egiluvchanroq narsa kerak bo'lsa. Bu ayollar uslubi.</li>
          <li>Hech biri uzoq yurish uchun tayanchli poyabzal o'rnini bosmaydi. Kun bo'yi kiyish uchun <a href="/best-sandals-for-flat-feet/">yassi tovon uchun eng yaxshi sandallar</a>ga qarang.</li>
        </ul>
${NOTE4("men ikkala sandalni brendlarning o'zlari ular haqida aytganiga qarab tavsiflayapman va birortasini ham kiyib ko'rmaganman.")}`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "Vionic Tide II", "Birkenstock Arizona"], [
          ["Uslub", "Barmoq oralig'idan tasmali sandal", "Ikki tasmali sandal"],
          ["Taglik", "Shakllangan, ortopedik uslubda", "<strong>Chuqurroq, qattiqroq pluta-lateks taglik</strong>"],
          ["Oyoqni ushlash", "Barmoq oralig'idagi tasma", "<strong>Ikkita sozlanadigan to'qali tasma</strong>"],
          ["Vazn va egiluvchanlik", "<strong>Yengilroq, egiluvchanroq</strong>", "Og'irroq, qattiqroq"],
          ["O'rganish", "<strong>Odatda qisqa</strong>", "Uzoqroq, taglik haftalar davomida moslashadi"],
          ["O'lcham", "Faqat ayollar uchun", "<strong>Erkaklar va ayollar, oddiy va tor kengliklar</strong>"],
          ["Eng yaxshi", "Oddiy kunlar, sayohat, uy atrofida", "Ishlar, yengil yurish, issiq ob-havo kunlari"]
        ])}`
      },
      {
        id: "support", h2: "Har biri yassi oyoqni qanday qo'llab-quvvatlaydi",
        html: `        <p><strong>Arizona</strong> o'z tagligiga tayanadi: ko'tarilgan gumbaz hududi, chuqur poshna o'yig'i va qattiq asos. Ikki tasma uni old qism va ustki qism bo'ylab tortishga imkon beradi, shunda oyoq gumbazda o'tirib, oldinga sirpanmaydi. Yassi tovonli ko'p odamlarga shakl avval qattiq tuyuladi, shuning uchun hukm qilishdan oldin unga vaqt bering. Juda baland, qattiq gumbaz egiluvchan, to'liq yiqilgan oyoqda ham noqulay bo'lishi mumkin.</p>
        <p><strong>Tide II</strong> barmoq oralig'idagi tasma atrofida qurilgan. Bunday uslub oyoqni barmoqlar bilan ushlab turadi, ba'zilar buni charchatadigan deb topadi, bosh barmoq yoki old qism og'rig'i bor ba'zilar esa umuman qochadi. Tagligida gumbaz tayanchi va poshna o'yig'i bor, bu uni tekis flip-floplardan bir pog'ona yuqori qiladi. U odatda Arizona'dan kamroq tuzilmali.</p>
        <p>Qattiqroq yoki yumshoqroq gumbaz kerakligiga ishonchingiz komil bo'lmasa, <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> qo'llanmamiz farqni tushuntiradi.</p>`
      },
      {
        id: "fit", h2: "Moslik, tasmalar va kundalik qulaylik",
        html: `        <ul>
          <li><strong>Tasmalar:</strong> Arizona'ning to'qalari shishish yoki kengroq old qismga moslashtirishga imkon beradi. Tide II da tasmani sozlab bo'lmaydi, shuning uchun u barmoq oralig'idagi tasma sizga qulay ekaniga bog'liq.</li>
          <li><strong>Kenglik:</strong> yassi oyoqlar ko'pincha kengroq bo'ladi. Arizona bir nechta kenglikda taklif etiladi, e'londa nima ko'rsatilganini tekshiring. <a href="/shoe-width-chart/">Poyabzal kengligi jadvali</a> va <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun eng yaxshi poyabzallar</a>ga qarang.</li>
          <li><strong>O'rganish:</strong> Arizona avval qattiq va biroz g'alati sezilishini kuting. Tide II odatda tezroq qulay bo'ladi.</li>
          <li><strong>Yurish masofasi:</strong> ikkalasi ham qisqa yo'llar uchun yaxshi. Hech birida krossovkaning poshna va o'rta qism nazorati yo'q, shuning uchun ikkalasida ham kun bo'yi sayohat qilishni rejalashtirmang.</li>
        </ul>
        <p>Arizona'ning to'liq sharhi: <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona</a>. Yumshoqroq variant: <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a>. Tiklanish uchun ko'proq tanlovlar: <a href="/guides/best-recovery-sandals-and-slides-for-flat-feet/">eng yaxshi tiklanish sandallari va shippaklari</a>.</p>`
      },
      {
        id: "who", h2: "Kim qaysi birini olishi kerak",
        html: `${table(["Agar siz...", "Tanlang"], [
          ["Barmoqlar orasidagi har qanday narsani yoqtirmasangiz", "<strong>Birkenstock Arizona</strong>"],
          ["Tortish yoki bo'shatish mumkin bo'lgan sandal istasangiz", "<strong>Birkenstock Arizona</strong>"],
          ["Ozgina gumbaz tayanchli yengil, egiluvchan sandal istasangiz", "<strong>Vionic Tide II</strong>"],
          ["Erkaklar o'lchami kerak bo'lsa", "<strong>Birkenstock Arizona</strong>"],
          ["Tez o'rganishni istasangiz", "<strong>Vionic Tide II</strong>"],
          ["Eng qattiq tayanch kerak bo'lsa", "<strong>Birkenstock Arizona</strong>"]
        ])}`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["vionicTide2", "Vionic Tide II (ayollar)"], ["birkenstockArizona", "Birkenstock Arizona"]],
      all: ["/best-sandals-for-flat-feet/", "Yassi tovon uchun eng yaxshi sandallardagi barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun Vionic Tide II yoki Birkenstock Arizona yaxshiroqmi?", a: "Qattiqroq, tuzilmaliroq gumbaz tayanchi va tasmani sozlash uchun Birkenstock Arizona. Gumbaz tayanchli yengilroq barmoq oralig'idan tasmali sandal va tezroq o'rganish uchun Vionic Tide II." },
      { q: "Vionic Tide II faqat ayollar sandalimi?", a: "Ha, Tide II ayollar sandali sifatida sotiladi. Arizona esa erkaklar va ayollar o'lchamlarida bor." },
      { q: "Birkenstock Arizona ga o'rganish kerakmi?", a: "Odatda ha. Pluta-lateks taglik avval qattiq bo'ladi va haftalar davomida oyog'ingizga moslashadi. Kuniga bir necha soatdan boshlang." },
      { q: "Ikkalasida ham uzoq masofa yura olamanmi?", a: "Ideal emas. Ikkalasi ham qisqa yo'llar va oddiy kunlarga mos. Uzoq yurish uchun tayanchli poyabzal yaxshiroq tanlov. <a href=\"/best-walking-shoes-flat-feet/\">yassi tovon uchun yurish poyabzallari</a> qo'llanmamizga qarang." }
    ]
  },

  {
    lang: "uz",
    path: "uz/guides/best-stability-running-shoes-for-flat-feet-2026",
    crumbs: G,
    crumbName: "Yassi tovon uchun eng yaxshi stabil yugurish poyabzallari (2026)",
    date: DATE,
    title: "Yassi tovon uchun eng yaxshi stabil yugurish poyabzali (2026)",
    description: "2026-yilda yassi tovon uchun stabil yugurish poyabzallari: Hoka Arahi 9 va Gaviota 5, Brooks Beast va Ariel GTS 24, Mizuno Wave Inspire 22, ASICS GT-2000 14 va boshqalar.",
    eyebrow: EY,
    h1: "Yassi tovon uchun eng yaxshi stabil yugurish poyabzallari (2026)",
    lede: "Ortiqcha pronatsiyali yassi tovonli yuguruvchilarning ko'pchiligi uchun stabil poyabzal to'g'ri boshlang'ich nuqta. Yengilroq, zamonaviyroq his uchun Hoka Arahi 9 dan boshlang. Tayanch bilan ko'proq amortizatsiya uchun Hoka Gaviota 5 yoki Saucony Hurricane 25. An'anaviy yo'naltirish uchun Brooks Adrenaline GTS yoki ASICS GT-2000 14. Faqat Adrenaline GTS ni men kiyib ko'rganman.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Eng yaxshi universal:</strong> <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a>, bu yerda men haqiqatan yugurgan yagona poyabzal.</li>
          <li><strong>Eng yengil his:</strong> Hoka Arahi 9.</li>
          <li><strong>Tayanchli eng yumshoq yurish:</strong> Hoka Gaviota 5 va Saucony Hurricane 25.</li>
          <li><strong>Eng tuzilmali:</strong> Brooks Beast / Ariel GTS 24 va <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>.</li>
          <li><strong>Qattiqroq, an'anaviy stabillik:</strong> ASICS GT-2000 14, Mizuno Wave Inspire 22 va New Balance 860 v14.</li>
        </ul>
${NOTE4("Adrenaline GTS dan tashqari, bu poyabzallarni men kiyib ko'rmaganman.")}`
      },
      {
        id: "table", h2: "Poyabzallar bir qarashda",
        html: `${table(["Poyabzal", "Tayanch usuli", "His", "Kimga mos"], [
          ["Hoka Arahi 9", "J-Frame: ichki tomonda qattiqroq ko'pik", "<strong>Yengil, javobgar</strong>", "Yengil va o'rtacha ortiqcha pronatsiya, kundalik masofalar"],
          ["Hoka Gaviota 5", "H-Frame, keng asos", "Yumshoq, yuqori amortizatsiya", "Uzoq yugurish, og'irroq yuguruvchilar"],
          ["Brooks Adrenaline GTS", "GuideRails", "Muvozanatli", "Yassi tovonli yuguruvchilarning ko'pchiligi"],
          ["Brooks Beast / Ariel GTS 24", "GuideRails, keng asos", "Qattiq, himoyalovchi", "Og'irroq yuguruvchilar, kuchli yassi tovon"],
          ["ASICS GT-2000 14", "Yo'naltiruvchi tuzilma", "O'rtacha", "Kundalik mashg'ulot"],
          ["Mizuno Wave Inspire 22", "Wave plastinasi", "<strong>Qattiqroq, sakrovchi</strong>", "Qattiq yurishni yoqtiradigan yuguruvchilar"],
          ["New Balance 860 v14", "Medial ustun", "O'rtacha, tanish", "Kundalik mashg'ulot, kengroq qolip"],
          ["Saucony Hurricane 25", "Medial tayanch, plush ko'pik", "Yumshoq, amortizatsiyali", "Uzoq yugurish, amortizatsiyani yoqtiruvchilar"],
          ["ASICS Gel-Kayano", "Tuzilmali yo'naltirish", "Qattiq, tayanchli", "O'rtacha va kuchli ortiqcha pronatsiya"]
        ])}`
      },
      {
        id: "picks", h2: "Tanlovlar birma-bir",
        html: `        <h3>Hoka Arahi 9 (erkaklar havolasi)</h3>
        <p>Hoka'ning yengilroq stabil poyabzali: qattiq plastik ustun o'rniga ichki tomondagi qattiqroq ko'pik qismidan (J-Frame) foydalanadi. U an'anaviy stabil poyabzallarga qaraganda zamonaviyroq va kamroq tuzatuvchi seziladi. Yengil va o'rtacha ortiqcha pronatsiya uchun yaxshi boshlanish. Bog'langan model erkaklar versiyasi.</p>
        <h3>Hoka Gaviota 5 (erkaklar va ayollar)</h3>
        <p>Hoka'ning H-Frame tuzilmasidan, ya'ni poshna atrofidagi tayanchli konstruksiyadan foydalanadigan, ko'proq amortizatsiyali stabil variant. Uzoq yugurish uchun yumshoq, himoyalovchi poyabzal xohlasangiz, shuni tanlang.</p>
        <h3>Brooks Adrenaline GTS</h3>
        <p>Men kiygan yagona poyabzal. U qotib qolgan his bermasdan, ortiqcha ichkariga aylanishni cheklash uchun GuideRails'dan foydalanadi va yassi tovon uchun mening asosiy tavsiyam. <a href="/shoe-reviews/brooks-adrenaline-gts-review/">To'liq sharh</a>ni o'qing.</p>
        <h3>Brooks Beast GTS 24 (erkaklar) va Ariel GTS 24 (ayollar)</h3>
        <p>Brooks'ning maksimal tayanchli stabil poyabzallari: keng asos, GuideRails va tuzilmaliroq his, og'irroq yuguruvchilar va kuchli yassi tovonli odamlar uchun mo'ljallangan. <a href="/guides/best-max-support-shoes-for-flat-feet/">Maksimal tayanch qo'llanmasi</a>ga qarang.</p>
        <h3>ASICS GT-2000 14 (erkaklar va ayollar)</h3>
        <p>ASICS seriyasidagi kundalik stabil poyabzal, oyoqni to'g'ri yo'naltirish uchun mo'ljallangan yo'naltiruvchi tuzilmasi bor. Gel-Kayano'dan bir pog'ona kam tuzilmali va ko'pincha u bilan yashash osonroq.</p>
        <h3>Mizuno Wave Inspire 22 (erkaklar va ayollar)</h3>
        <p>Mizuno'ning Wave plastinasi atrofida qurilgan stabil poyabzali. U odatda Hoka yoki Saucony variantlaridan qattiqroq va sakrovchiroq seziladi. Bog'langanroq yurishni yoqtirsangiz, sinab ko'ring.</p>
        <h3>New Balance 860 v14 (erkaklar havolasi)</h3>
        <p>Fresh Foam X amortizatsiyali klassik medial ustunli stabil poyabzal. Kenglik variantlari uchun e'lonni tekshiring, chunki New Balance ko'pincha bir nechtasini taklif qiladi. Bog'langan model erkaklar versiyasi.</p>
        <h3>Saucony Hurricane 25 (erkaklar va ayollar)</h3>
        <p>Medial tayanch va yumshoq ko'pikli Saucony'ning amortizatsiyali stabil poyabzali. Qattiq yurishsiz tayanch xohlasangiz, yaxshi tanlov. Shu brendning yengilroq varianti <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a>.</p>
        <h3>ASICS Gel-Kayano</h3>
        <p>Bu ro'yxatdagi eng tuzilmali poyabzal, o'rtacha va kuchli ortiqcha pronatsiya uchun yaratilgan. <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano sharhi</a>ni o'qing. Arzonroq variant qidirayotgan ayollar <a href="/guides/is-asics-gel-kayano-31-good-for-flat-feet/">Gel-Kayano 31</a> ga e'tibor bersin: u endi eng yangi Kayano emas, shuning uchun ko'pincha arzonroq, tayanchi esa ASICS'ning yumshoqroq 4D Guidance tizimiga asoslangan.</p>
        <h3>Brooks Addiction GTS 15</h3>
        <p>Brooks'ning maksimal tayanchli poyabzali: GuideRails, keng va qattiq asos, keng (wide) va juda keng (extra-wide) o'lchamlar. Gumbazingiz butunlay yassilanib qolsa, uni Adrenaline'dan afzal ko'ring. <a href="/guides/is-brooks-addiction-gts-15-good-for-flat-feet/">Brooks Addiction GTS 15 yassi tovon uchun yaxshimi?</a> sahifasiga qarang.</p>`
      },
      {
        id: "choose", h2: "Ular orasida qanday tanlash kerak",
        html: `        <ol>
          <li><strong>Qanchalik ortiqcha pronatsiyangiz bor?</strong> Yengil: Arahi 9 yoki GT-2000 14. O'rtacha: Adrenaline GTS, Wave Inspire 22 yoki 860 v14. Kuchli: Beast / Ariel GTS 24 yoki Gel-Kayano.</li>
          <li><strong>Qancha amortizatsiya xohlaysiz?</strong> Ko'proq: Gaviota 5 yoki Hurricane 25. Kamroq: Wave Inspire 22 yoki GT-2000 14.</li>
          <li><strong>Qanday kenglik kerak?</strong> Yassi oyoqlar ko'pincha kengroq bo'ladi. Keng variantlar uchun e'lonni tekshiring va <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a>dan foydalaning.</li>
          <li><strong>Ichki taglik ham kerakmi?</strong> Agar gumbazingiz og'rishda davom etsa, <a href="/shoe-reviews/superfeet-green-review/">Superfeet Green</a>ni sinab ko'ring yoki <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi ichki tagliklar</a>ga qarang.</li>
        </ol>
        <p>Umuman stabillik kerakligiga ishonchingiz komil emasmi? <a href="/guides/stability-vs-neutral-vs-motion-control/">Stabil, neytral va harakatni nazorat qiluvchi poyabzal</a> hamda <a href="/guides/running-with-flat-feet/">yassi tovon bilan yugurish</a> haqida o'qing. Sayt bo'ylab reytingli ro'yxat uchun <a href="/best-running-shoes-flat-feet/">yassi tovon uchun eng yaxshi yugurish poyabzallari</a>ga qarang yoki brendlarni <a href="/guides/best-stability-shoe-brands-for-flat-feet/">eng yaxshi stabil poyabzal brendlari</a>da solishtiring.</p>`
      },
      {
        id: "compare", h2: "Bevosita taqqoslashlar",
        html: `        <ul>
          <li><a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Hoka Arahi 9 va Brooks Adrenaline GTS</a></li>
          <li><a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Hoka Arahi 9 va Hoka Gaviota 5</a></li>
          <li><a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5 va Brooks Beast GTS 24</a></li>
          <li><a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS va ASICS GT-2000 14</a></li>
          <li><a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 va Saucony Hurricane 25</a></li>
          <li><a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Mizuno Wave Inspire 22 va ASICS GT-2000 14</a></li>
        </ul>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaArahi9", "Hoka Arahi 9 (erkaklar)"], ["hokaGaviota5Men", "Hoka Gaviota 5 (erkaklar)"], ["hokaGaviota5Women", "Hoka Gaviota 5 (ayollar)"], ["brooksAdrenaline", "Brooks Adrenaline GTS"], ["brooksBeastGts24", "Brooks Beast GTS 24 (erkaklar)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (ayollar)"], ["asicsGt2000Men", "ASICS GT-2000 14 (erkaklar)"], ["asicsGt2000Women", "ASICS GT-2000 14 (ayollar)"], ["mizunoInspire22Men", "Mizuno Wave Inspire 22 (erkaklar)"], ["mizunoInspire22Women", "Mizuno Wave Inspire 22 (ayollar)"], ["nb860v14", "New Balance 860 v14 (erkaklar)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 (erkaklar)"], ["sauconyHurricane25Women", "Saucony Hurricane 25 (ayollar)"], ["asicsGelKayano", "ASICS Gel-Kayano"], ["asicsKayano31Women", "ASICS Gel-Kayano 31 (ayollar)"], ["brooksAddictionGts15", "Brooks Addiction GTS 15 (erkaklar)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun eng yaxshi stabil yugurish poyabzali qaysi?", a: "Ko'pchilik uchun Brooks Adrenaline GTS, bu yerda men kiygan yagona poyabzal. Yengilroq narsa xohlasangiz, Hoka Arahi 9 ni sinab ko'ring. Ko'proq amortizatsiya uchun Gaviota 5 yoki Hurricane 25." },
      { q: "Yassi tovonli har bir yuguruvchiga stabil poyabzal kerakmi?", a: "Yo'q. Stabil poyabzal yassi tovon ortiqcha pronatsiya bilan birga kelganda eng ko'p yordam beradi. Yassi tovonli ba'zi yuguruvchilar tayanchli ichki taglik bilan neytral poyabzalda yaxshi yuguradi." },
      { q: "Qaysi stabil poyabzalda eng ko'p amortizatsiya bor?", a: "Ishlab chiqaruvchilarning tavsiflariga ko'ra, Hoka Gaviota 5 va Saucony Hurricane 25 bu ro'yxatdagi eng amortizatsiyali variantlar." },
      { q: "Kuchli yassi tovon uchun qaysi biri eng yaxshi?", a: "Brooks Beast GTS 24 (erkaklar) yoki Ariel GTS 24 (ayollar), yoki ASICS Gel-Kayano: bular bu yerdagi eng tuzilmali poyabzallar." },
      { q: "Bularning hammasini sinab ko'rganmisiz?", a: "Yo'q. Men faqat Adrenaline GTS ni kiyganman. Qolganlari tadqiqotga asoslangan, shuning uchun sotib olishdan oldin e'londagi joriy moslik va kenglik ma'lumotlarini tekshiring." }
    ]
  },

  {
    lang: "uz",
    path: "uz/guides/best-max-support-shoes-for-flat-feet",
    crumbs: G,
    crumbName: "Yassi tovon uchun eng yaxshi maksimal tayanchli poyabzallar",
    date: DATE,
    title: "Kuchli yassi tovon uchun eng yaxshi maksimal tayanchli poyabzal",
    description: "Kuchli yassi tovon va og'irroq yuguruvchilar uchun maksimal tayanchli poyabzallar: Brooks Beast, Ariel va Addiction GTS, Hoka Gaviota 5, Hurricane 25, Kayano va Bondi.",
    eyebrow: EY,
    h1: "Kuchli yassi tovon va og'irroq yuguruvchilar uchun eng yaxshi maksimal tayanchli poyabzallar",
    lede: "Agar gumbazlaringiz kuchli yiqilsa yoki siz og'irroq yuguruvchi bo'lsangiz, sizga keng asos, tuzilmali poshna va qattiq ichki tomon kerak. Brooks Beast GTS 24 (erkaklar) va Ariel GTS 24 (ayollar) aynan shu uchun yaratilgan. Hoka Gaviota 5, Saucony Hurricane 25 va ASICS Gel-Kayano yaxshi muqobillar, Hoka Bondi esa yurish va tik turish uchun mos.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Eng ko'p tayanch:</strong> Brooks Beast GTS 24 (erkaklar) yoki Ariel GTS 24 (ayollar).</li>
          <li><strong>Keng va juda keng o'lchamlarda maksimal tayanch:</strong> <a href="/guides/is-brooks-addiction-gts-15-good-for-flat-feet/">Brooks Addiction GTS 15</a>.</li>
          <li><strong>Yumshoqroq maksimal tayanch:</strong> Hoka Gaviota 5 yoki Saucony Hurricane 25.</li>
          <li><strong>Qattiq, tuzilmali his:</strong> <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>.</li>
          <li><strong>Yurish va tik turish uchun maksimal amortizatsiya:</strong> <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>.</li>
        </ul>
${NOTE4("bu poyabzallar ishlab chiqaruvchilar ma'lumotlariga ko'ra tavsiflangan, men ularni kiyib ko'rmaganman.")}`
      },
      {
        id: "table", h2: "Maksimal tayanchli tanlovlar solishtirilgan",
        html: `${table(["Poyabzal", "Qanday qo'llab-quvvatlaydi", "His", "Kimga mos"], [
          ["Brooks Beast / Ariel GTS 24", "<strong>Keng asos va GuideRails</strong>", "Qattiq, himoyalovchi", "Kuchli yassi tovon, og'irroq yuguruvchilar"],
          ["<a href=\"/guides/is-brooks-addiction-gts-15-good-for-flat-feet/\">Brooks Addiction GTS 15</a>", "GuideRails, keng qattiq asos", "Qattiq, barqaror", "Kuchli ortiqcha pronatsiya, yurish, keng oyoq"],
          ["Hoka Gaviota 5", "H-Frame, keng platforma", "Yumshoq", "Tayanchli uzoq yugurish"],
          ["Saucony Hurricane 25", "Medial tayanch, keng asos", "Yumshoq, amortizatsiyali", "Amortizatsiya va tayanch birga"],
          ["ASICS Gel-Kayano", "Tuzilmali yo'naltirish", "Qattiq", "O'rtacha va kuchli ortiqcha pronatsiya"],
          ["Hoka Bondi", "Juda keng platforma, maxsus stabillik tizimi yo'q", "<strong>Eng amortizatsiyali</strong>", "Qattiq polda yurish, tik turish"]
        ])}`
      },
      {
        id: "what", h2: "\"Maksimal tayanch\" aslida nimani anglatadi",
        html: `        <p>Bu bitta xususiyat emas. Amalda maksimal tayanchli poyabzallar to'rtta belgini bo'lishadi: ag'darilishga qarshi turuvchi keng platforma, orqa qismni ushlab turuvchi qattiq poshna hududi, ichkariga aylanishni sekinlashtiruvchi o'rta tagchaning qattiqroq yoki zichroq ichki tomoni va yurish qattiq tuyulmasligi uchun yetarli amortizatsiya. Brendlar bunga turlicha erishadi: Brooks'da guide rails, Hoka'da ramka tuzilma, Saucony'da medial ko'pik.</p>
        <p>Xavf haddan oshirib yuborishda. Agar yassi tovoningiz yengil va egiluvchan bo'lsa, maksimal tayanchli poyabzal haddan tashqari qattiq tuyulishi mumkin. Avval <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzal</a> haqida o'qing va <a href="/best-shoes-for-overpronation/">ortiqcha pronatsiya uchun eng yaxshi poyabzallar</a>ga qarang.</p>`
      },
      {
        id: "picks", h2: "Tanlovlar",
        html: `        <h3>Brooks Beast GTS 24 va Ariel GTS 24</h3>
        <p>Beast Brooks'ning erkaklar uchun maksimal tayanchli modeli, Ariel esa ayollar uchun. Ikkalasi ham GuideRails va keng asosdan foydalanadi. Ular standart <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a> dan ko'proq nazorat kerak bo'lgan yuguruvchilar uchun yaratilgan, men kiygan Adrenaline esa yumshoqroq poyabzal. Keng variantlar uchun e'lonni tekshiring.</p>
        <h3>Brooks Addiction GTS 15</h3>
        <p>Brooks'ning yana bir maksimal tayanchli poyabzali; uzoq yillardan beri kun bo'yi yurish va tik turish, shuningdek yengil yugurish uchun sevimli tanlov. GuideRails va keng, qattiq asos oyoqning ichkariga aylanishini cheklaydi, odatda keng va juda keng o'lchamlarda chiqadi. To'liq javob: <a href="/guides/is-brooks-addiction-gts-15-good-for-flat-feet/">Brooks Addiction GTS 15 yassi tovon uchun yaxshimi?</a></p>
        <h3>Hoka Gaviota 5</h3>
        <p>Hoka'ning H-Frame tuzilmali yuqori amortizatsiyali stabil poyabzali. U Beast'dan yumshoqroq seziladi. Erkaklar va ayollar versiyalarida mavjud.</p>
        <h3>Saucony Hurricane 25</h3>
        <p>Medial tayanchli plush ko'pik istagan yuguruvchilar uchun amortizatsiyali stabil poyabzal. Erkaklar va ayollar versiyalari mavjud.</p>
        <h3>ASICS Gel-Kayano</h3>
        <p>Uzoq yillik tuzilmali stabil poyabzal. <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano sharhi</a>, <a href="/guides/is-asics-gel-kayano-31-good-for-flat-feet/">Gel-Kayano 31 qo'llanmamiz</a> (ayollar modeli, ko'pincha chegirmada) va <a href="/comparisons/asics-gel-kayano-vs-hoka-bondi/">Gel-Kayano va Hoka Bondi</a> taqqoslashini o'qing.</p>
        <h3>Hoka Bondi</h3>
        <p>Qat'iy ma'noda stabil poyabzal emas, lekin uning juda keng, baland platformasi barqaror seziladi va qattiq polda uzoq soatlar o'tkazadigan odamlarning sevimlisi. <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi sharhi</a>ga qarang.</p>
        <p>Yengilroq stabil variantlar uchun <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">yassi tovon uchun eng yaxshi stabil yugurish poyabzallari</a> sahifasiga qayting.</p>`
      },
      {
        id: "tips", h2: "Og'irroq yoki kengroq oyoqlar uchun moslik maslahatlari",
        html: `        <ul>
          <li><strong>Avval kenglik bo'yicha tanlang.</strong> Kengroq oyoqqa ko'pincha uzunroq o'lchamdan ko'ra keng variant kerak. <a href="/shoe-width-chart/">Poyabzal kengligi jadvali</a> va <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun tanlovlar</a>ga qarang.</li>
          <li><strong>Ularni o'z vaqtida almashtiring.</strong> Og'irroq yuguruvchilar o'rta tagchani tezroq ezadi. Ko'pik yassi seziladigan yoki poyabzal qiyshaysa, yangi juft vaqti keldi.</li>
          <li><strong>Ichki taglikni faqat kerak bo'lsa qo'shing.</strong> Avval poyabzalni o'zini sinab ko'ring. Agar yana ko'proq kerak bo'lsa, <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi ichki tagliklar</a> va <a href="/guides/how-long-do-insoles-last/">ichki tagliklar qancha xizmat qiladi</a> sahifalariga qarang.</li>
          <li><strong>Doimiy og'riq bo'lsa, tekshiruvdan o'ting.</strong> Oyoq yoki tizzangiz og'rishda davom etsa, faqat poyabzalga tayanmasdan ortoped-podiatrga murojaat qiling.</li>
        </ul>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["brooksBeastGts24", "Brooks Beast GTS 24 (erkaklar)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (ayollar)"], ["hokaGaviota5Men", "Hoka Gaviota 5 (erkaklar)"], ["hokaGaviota5Women", "Hoka Gaviota 5 (ayollar)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 (erkaklar)"], ["sauconyHurricane25Women", "Saucony Hurricane 25 (ayollar)"], ["brooksAddictionGts15", "Brooks Addiction GTS 15 (erkaklar)"], ["asicsGelKayano", "ASICS Gel-Kayano"], ["asicsKayano31Women", "ASICS Gel-Kayano 31 (ayollar)"], ["hokaBondi", "Hoka Bondi"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallardagi barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Kuchli yassi tovon uchun eng yaxshi poyabzal qaysi?", a: "Brooks Beast GTS 24 (erkaklar) yoki Ariel GTS 24 (ayollar) kabi maksimal tayanchli stabil poyabzal, yoki ASICS Gel-Kayano. Moslik va kenglik modeldek muhim." },
      { q: "Maksimal tayanchli poyabzallar og'irroq yuguruvchilar uchun yaxshimi?", a: "Ko'pincha ha. Keng asos, qattiq poshna va kuchli ichki tomon tayanchi harakatni nazorat qilishga yordam beradi. Og'irroq yuguruvchilar ularni ham tezroq almashtirishi kerak." },
      { q: "Hoka Bondi stabil poyabzalmi?", a: "Qat'iy ma'noda emas. Unda maxsus stabillik tizimi yo'q, lekin keng platformasi barqaror seziladi. U ortiqcha pronatsiyani tuzatishdan ko'ra yurish va tik turish uchun mosroq." },
      { q: "Maksimal tayanchli poyabzal haddan tashqari bo'lishi mumkinmi?", a: "Ha. Yengil, egiluvchan yassi tovon bilan juda tuzilmali poyabzal qattiq tuyulishi mumkin. Adrenaline GTS kabi yengilroq stabil poyabzal qulayroq bo'lishi mumkin." },
      { q: "Bularning hammasini kiyib ko'rganmisiz?", a: "Yo'q, bu sahifa tadqiqotga asoslangan. E'londagi joriy kenglik va o'lchamlarni tekshiring." }
    ]
  },

  {
    lang: "uz",
    path: "uz/guides/best-recovery-sandals-and-slides-for-flat-feet",
    crumbs: G,
    crumbName: "Yassi tovon uchun eng yaxshi tiklanish sandallari va shippaklari",
    date: DATE,
    title: "Yassi tovon uchun eng yaxshi tiklanish sandallari va shippaklari",
    description: "Yassi tovon uchun tiklanish sandallari va shippaklari: Hoka Ora Slide 3, OOFOS OOahh, Vionic Tide II va Birkenstock Arizona tayanch va moslik bo'yicha solishtirilgan.",
    eyebrow: EY,
    h1: "Yassi tovon uchun eng yaxshi tiklanish sandallari va shippaklari",
    lede: "Yugurishdan yoki oyoqda o'tgan uzoq kundan keyin ozgina gumbaz shakliga ega tiklanish shippagi tekis flip-flopdan yaxshiroq seziladi. Hoka Ora Recovery Slide 3 va OOFOS OOahh yumshoq, amortizatsiyali tanlovlar. Birkenstock Arizona va Vionic Tide II qattiqroq va tuzilmaliroq. Hech biri uzoq yurish uchun emas.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Eng yumshoq tiklanish:</strong> <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a>.</li>
          <li><strong>Rocker shaklli tiklanish:</strong> Hoka Ora Recovery Slide 3.</li>
          <li><strong>Eng tuzilmali gumbaz:</strong> <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona</a>.</li>
          <li><strong>Ayollar uchun barmoq oralig'idan tasmali variant:</strong> Vionic Tide II.</li>
        </ul>
${NOTE4("bu sandallar ishlab chiqaruvchilar ma'lumotlariga ko'ra tavsiflangan, men ularni kiyib ko'rmaganman.")}`
      },
      {
        id: "table", h2: "Bir qarashda solishtirish",
        html: `${table(["Sandal", "Uslub", "His", "Gumbaz tayanchi"], [
          ["Hoka Ora Recovery Slide 3", "Shippak", "<strong>Yumshoq, rocker shaklli</strong>", "O'rtacha, yumshoq shakl"],
          ["OOFOS OOahh", "Shippak", "<strong>Juda yumshoq, zarbni yutadi</strong>", "Yengil, shakllangan"],
          ["Vionic Tide II", "Barmoq oralig'idan tasmali (ayollar)", "Yengil, egiluvchan", "O'rtacha, ortopedik uslubda"],
          ["Birkenstock Arizona", "Ikki tasmali", "Qattiq", "<strong>Eng yuqori, chuqur taglik</strong>"]
        ])}`
      },
      {
        id: "what", h2: "Tiklanish poyabzali nima qilishi kerak",
        html: `        <p>Tiklanish sandallari mashq qilmaydigan soatlar uchun. Yassi oyoqqa tinch holatda ham ozgina gumbaz shakli va poshnani ushlash kerak, aks holda gumbaz charchashi mumkin. Yumshoqroq ko'pik qattiq zarbdan keyin yordam beradi, lekin hech qanday shaklsiz juda yumshoq shippak gumbazga suyanish uchun hech narsa qoldirmasligi mumkin.</p>
        <p>Shakllangan taglik, tekis bo'lmagan poshna, oyog'ingizni haqiqatan ushlab turadigan shippak yoki tasma va yetarli kenglikni qidiring. Yumshoqlik va tayanch o'rtasidagi kelishuv uchun <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a>ni o'qing.</p>`
      },
      {
        id: "picks", h2: "Tanlovlar",
        html: `        <h3>Hoka Ora Recovery Slide 3</h3>
        <p>Sizni oldinga aylantiradigan rocker shaklli, amortizatsiyali shippak. Agar Hoka'ning hissini allaqachon yoqtirsangiz, birinchi tiklanish shippagi sifatida yaxshi. O'lchamlar uchun e'lonni tekshiring.</p>
        <h3>OOFOS OOahh</h3>
        <p>Zarbni yutish uchun mo'ljallangan, OOFOS'ning o'ziga xos ko'pigidan yasalgan juda yumshoq shippak. Oyog'i og'riydigan ko'pchilik uni yoqtiradi. <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh sharhi</a>ni o'qing.</p>
        <h3>Vionic Tide II</h3>
        <p>Shakllangan taglikli, ayollar uchun barmoq oralig'idan tasmali sandal. Uni <a href="/comparisons/vionic-tide-ii-vs-birkenstock-arizona/">Vionic Tide II va Birkenstock Arizona</a> sahifasida to'g'ridan-to'g'ri solishtiring.</p>
        <h3>Birkenstock Arizona</h3>
        <p>To'rttasining eng qattiq va eng tuzilmalisi, sozlanadigan tasmalari bor. Unga o'rganish biroz vaqt oladi. <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona sharhi</a>ga qarang.</p>
        <p>Ikki shippakni bevosita solishtirish uchun <a href="/comparisons/hoka-ora-recovery-slide-3-vs-oofos-ooahh/">Hoka Ora Recovery Slide 3 va OOFOS OOahh</a> sahifasiga qarang.</p>`
      },
      {
        id: "tips", h2: "Ulardan qanday foydalanish kerak",
        html: `        <ul>
          <li>Ularni uy atrofida, mashqdan keyin va qisqa yumushlarda kiying, uzoq yurishda emas.</li>
          <li>Shippaklarda poshna tasmasi yo'q, shuning uchun barmoqlar ushlab turishi mumkin. Agar bu sizni charchatsa, Arizona kabi tasmali uslubni tanlang.</li>
          <li>Agar oyog'ingiz hamon og'risa, kundalik kiyish uchun tayanchli poyabzal qo'shing: <a href="/best-walking-shoes-flat-feet/">yassi tovon uchun yurish poyabzallari</a> yoki ko'proq <a href="/best-sandals-for-flat-feet/">yassi tovon uchun sandallar</a>.</li>
          <li>Agar poshna yoki gumbaz og'rig'i bo'lsa, <a href="/guides/how-to-choose-shoes-for-flat-feet/">poyabzal tanlash ro'yxati</a>mizga qarang va mutaxassis bilan gaplashing.</li>
        </ul>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaOraSlide3", "Hoka Ora Recovery Slide 3"], ["oofosOoahh", "OOFOS OOahh"], ["vionicTide2", "Vionic Tide II (ayollar)"], ["birkenstockArizona", "Birkenstock Arizona"]],
      all: ["/best-sandals-for-flat-feet/", "Yassi tovon uchun eng yaxshi sandallardagi barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun eng yaxshi tiklanish shippagi qaysi?", a: "Yumshoqlik uchun OOFOS OOahh yoki rocker hissi uchun Hoka Ora Recovery Slide 3. Gumbaz tuzilmasi ko'proq kerak bo'lsa, Birkenstock Arizona." },
      { q: "Tiklanish shippaklari yassi tovon uchun yaxshimi?", a: "Gumbaz shakli bo'lsa va yaxshi mos tushsa, yaxshi bo'lishi mumkin. Qochish kerak bo'lganlar tekis, yupqa flip-floplar." },
      { q: "Tiklanish shippaklarida uzoq masofa yura olamanmi?", a: "Tavsiya etilmaydi. Ular qisqa kiyish va tiklanish uchun yaratilgan. Uzoq yurish uchun tayanchli poyabzaldan foydalaning." },
      { q: "Vionic Tide II erkaklar uchun bormi?", a: "Bu yerdagi Tide II ayollar sandali. Erkaklar erkaklar o'lchamida bor Birkenstock Arizona'ni ko'rib chiqishi mumkin." },
      { q: "Ularni kiyib ko'rganmisiz?", a: "Yo'q. Bu sahifa tadqiqotga asoslangan. E'londagi joriy o'lchamlarni tekshiring." }
    ]
  },

  {
    lang: "uz",
    path: "uz/guides/best-stability-shoe-brands-for-flat-feet",
    crumbs: G,
    crumbName: "Yassi tovon uchun eng yaxshi stabil poyabzal brendlari",
    date: DATE,
    title: "Yassi tovon uchun eng yaxshi stabil poyabzal brendlari",
    description: "Hoka, Brooks, ASICS, Saucony, New Balance va Mizuno stabillikka qanday yondashadi va qaysi brend qaysi yassi oyoqqa mos: amortizatsiya, tuzilma, moslik, kengliklar.",
    eyebrow: EY,
    h1: "Yassi tovon uchun eng yaxshi stabil poyabzal brendlari: Hoka, Brooks, ASICS, Saucony, New Balance, Mizuno",
    lede: "Har bir yirik brend ortiqcha pronatsiyaga turlicha yondashadi: Brooks yo'naltiradi, ASICS tuzilma beradi, Hoka ramka quradi, Saucony yumshatadi, New Balance klassik ustun ishlatadi, Mizuno esa plastina. Xavfsiz boshlanish uchun Brooks'ni sinab ko'ring. Yumshoq yurish uchun Hoka yoki Saucony. Qattiq uchun ASICS yoki Mizuno.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Eng oson boshlanish:</strong> Brooks (GuideRails).</li>
          <li><strong>Eng yumshoq yurish:</strong> Hoka va Saucony.</li>
          <li><strong>Eng tuzilmali:</strong> ASICS.</li>
          <li><strong>Qattiq va sakrovchi:</strong> Mizuno.</li>
          <li><strong>Klassik qolip va kengroq variantlar uchun eng yaxshi:</strong> New Balance.</li>
        </ul>
${NOTE4("men faqat Brooks'ni kiyganman. Boshqa brendlar ularning o'z ma'lumotlari va har bir seriyaning umumiy xususiyatlariga ko'ra tavsiflangan.")}`
      },
      {
        id: "table", h2: "Oltita brend bir qarashda",
        html: `${table(["Brend", "Stabillikka yondashuv", "His", "Kimga mos"], [
          ["Brooks", "<strong>GuideRails</strong>, poshna va tizzadagi ortiqcha harakatni cheklaydi", "Muvozanatli", "Yassi tovonli yuguruvchilar va yuruvchilarning ko'pchiligi"],
          ["ASICS", "Yo'naltiruvchi tuzilma, qattiq ichki tomon", "Qattiq, tuzilmali", "O'rtacha va kuchli ortiqcha pronatsiya"],
          ["Hoka", "J-Frame va H-Frame, keng asos", "Yumshoq, yengil", "Uzoq yugurish, amortizatsiyani yoqtiruvchilar"],
          ["Saucony", "Medial tayanch, PWRRUN oilasidagi ko'pik", "Yumshoq, amortizatsiyali", "Qattiq yurishsiz tayanch"],
          ["New Balance", "Fresh Foam X bilan medial ustun", "O'rtacha", "Kengroq oyoqlar, tanish qolip"],
          ["Mizuno", "Wave plastinasi", "Qattiq, sakrovchi", "Bog'langan hissi yoqadigan yuguruvchilar"]
        ])}`
      },
      {
        id: "brands", h2: "Har bir brend stabillikka qanday yondashadi",
        html: `        <h3>Brooks</h3>
        <p>GuideRails gumbazni qotirish o'rniga poshna va tizzaning ortiqcha harakatini cheklaydigan yon tayanchlar. <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a> standart model, Beast (erkaklar) va Ariel (ayollar) GTS 24 esa maksimal tayanchli variant. Keng kengliklar uchun e'lonni tekshiring.</p>
        <h3>ASICS</h3>
        <p>Yo'naltiruvchi tuzilmalar va qattiqroq ichki tomon materiallaridan foydalanadi. GT-2000 14 kundalik model; <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano</a> eng tuzilmali. <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Adrenaline GTS va GT-2000 14</a> sahifasiga qarang.</p>
        <h3>Hoka</h3>
        <p>Arahi 9 yengilroq stabil his uchun J-Frame'dan, Gaviota 5 esa amortizatsiyaliroq tayanch uchun H-Frame'dan foydalanadi. Hoka'ning baland, keng tagliklari barqaror seziladi, lekin o'rganishga vaqt ketishi mumkin. <a href="/shoe-reviews/hoka-bondi-review/">Bondi</a> stabillik tizimisiz maksimal amortizatsiyali poyabzal. <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 va Gaviota 5</a> sahifasiga qarang.</p>
        <h3>Saucony</h3>
        <p>Hurricane 25 medial tayanchli amortizatsiyali stabil poyabzal, <a href="/shoe-reviews/saucony-guide-review/">Guide</a> esa yengilroq variant. <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">GT-2000 14 va Hurricane 25</a> sahifasiga qarang.</p>
        <h3>New Balance</h3>
        <p>860 v14 kabi an'anaviy medial ustunli stabillik, Fresh Foam X amortizatsiyasi bilan. New Balance ko'pincha bir necha kenglik taklif qiladi. <a href="/shoe-reviews/new-balance-928-review/">928</a> va <a href="/shoe-reviews/new-balance-990-review/">990</a> sharhlariga hamda <a href="/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts/">860 v14 va Adrenaline GTS</a> sahifasiga qarang.</p>
        <h3>Mizuno</h3>
        <p>Wave Inspire 22 stabillik uchun Wave plastinasidan foydalanadi va qattiqroq, sakrovchiroq his beradi. <a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Wave Inspire 22 va GT-2000 14</a> sahifasiga qarang.</p>`
      },
      {
        id: "pick", h2: "Avval qaysi brendni sinab ko'rish kerak?",
        html: `${table(["Agar siz...", "Sinab ko'ring"], [
          ["Eng xavfsiz birinchi stabil poyabzalni istasangiz", "<strong>Brooks</strong>"],
          ["Ko'p tuzilma kerak bo'lsa", "<strong>ASICS</strong> yoki Brooks Beast / Ariel"],
          ["Yumshoq, yengil stabillikni istasangiz", "<strong>Hoka</strong> yoki <strong>Saucony</strong>"],
          ["Keng oyog'ingiz bo'lib, tanlov istasangiz", "<strong>New Balance</strong> yoki Brooks"],
          ["Qattiq, javobgar yurishni yoqtirsangiz", "<strong>Mizuno</strong>"]
        ])}
        <p>Moslik brend va modelga qarab farq qiladi, shuning uchun sinab ko'ring yoki qaytarish oson bo'lgan sotuvchidan foydalaning. <a href="/shoe-width-chart/">Poyabzal kengligi jadvali</a>ni tekshiring va tanlovni toraytirish uchun <a href="/shoe-finder/">poyabzal tanlash testi</a>dan foydalaning. To'liq ro'yxat uchun <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">yassi tovon uchun eng yaxshi stabil yugurish poyabzallari</a>ga qarang.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["brooksAdrenaline", "Brooks Adrenaline GTS"], ["asicsGt2000Men", "ASICS GT-2000 14 (erkaklar)"], ["asicsGt2000Women", "ASICS GT-2000 14 (ayollar)"], ["hokaArahi9", "Hoka Arahi 9 (erkaklar)"], ["hokaGaviota5Men", "Hoka Gaviota 5 (erkaklar)"], ["hokaGaviota5Women", "Hoka Gaviota 5 (ayollar)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 (erkaklar)"], ["sauconyHurricane25Women", "Saucony Hurricane 25 (ayollar)"], ["nb860v14", "New Balance 860 v14 (erkaklar)"], ["mizunoInspire22Men", "Mizuno Wave Inspire 22 (erkaklar)"], ["mizunoInspire22Women", "Mizuno Wave Inspire 22 (ayollar)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun qaysi brend eng yaxshi?", a: "Brooks eng oson boshlanish, ko'proq tuzilma uchun ASICS, yumshoqroq tayanch uchun Hoka yoki Saucony. To'g'ri brend moslik va amortizatsiya xohishingizga bog'liq." },
      { q: "Qaysi brendda eng yumshoq stabil poyabzallar bor?", a: "Hoka va Saucony, ularning Gaviota 5 va Hurricane 25 tavsiflariga ko'ra." },
      { q: "Keng yassi tovon uchun qaysi brend eng yaxshi?", a: "New Balance va Brooks odatda bir necha kenglik taklif qiladi. Joriy variantlar uchun har bir e'lonni tekshiring." },
      { q: "Stabil poyabzal yassi tovonli hamma uchun to'g'rimi?", a: "Yo'q. Ular yassi tovon ortiqcha pronatsiya bilan birga kelganda eng ko'p yordam beradi. Stabil, neytral va harakatni nazorat qiluvchi poyabzal haqidagi qo'llanmamizga qarang." },
      { q: "Oltita brendni ham kiyib ko'rganmisiz?", a: "Yo'q. Men faqat Brooks'ni kiyganman. Qolgani tadqiqotga asoslangan." }
    ]
  }
];

module.exports = { PAGES };
