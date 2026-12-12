/*
 * Uzbek (Latin script) translations of the new comparison pages (batch 2026-12-12)
 * defined in scripts/new-pages-en-1.js and scripts/new-pages-en-2.js.
 * Built by scripts/gen-reference-pages.js.
 */
"use strict";

const { table } = require("../reference-tables");

const DATE = "2026-12-12";
const CRUMBS = [{ name: "Taqqoslashlar", path: "uz/comparisons/" }];
const EYEBROW = "Taqqoslash";
const SHOP_H2 = "Joriy narxlarni tekshiring";
const ALL = ["/best-shoes-for-flat-feet/", "Yassi tovon uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"];

const PAGES = [
  /* 1 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts",
    crumbs: CRUMBS,
    crumbName: "Hoka Arahi 9 va Brooks Adrenaline GTS",
    date: DATE,
    title: "Hoka Arahi 9 va Brooks Adrenaline GTS: yassi tovon uchun",
    description: "Yassi tovon uchun Hoka Arahi 9 yoki Brooks Adrenaline GTS? J-Frame va GuideRails tayanchi, amortizatsiya hissi, moslik va kimga qaysi biri mosligi tahlili.",
    eyebrow: EYEBROW,
    h1: "Hoka Arahi 9 va Brooks Adrenaline GTS: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Ikkalasi ham gumbazi ichkariga cho'kadigan odamlar uchun mo'ljallangan ommabop stabil yugurish poyabzallari. Brooks Adrenaline GTS an'anaviyroq, yo'naltiruvchi hissi bor ishonchli universal tanlov. Hoka Arahi 9 esa yumshoqroq, dumaloq (rocker) yurishni va ichki tomonda mustahkam tayanch ramkasini istaganlar uchun. Yassi tovon uchun ikkalasi ham yomon tanlov emas: farq his-tuyg'uda.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Brooks Adrenaline GTS ni tanlang,</strong> agar eng sinalgan, oldindan bashorat qilish mumkin bo'lgan stabil poyabzal, ko'p kenglik variantlari va yugurish, yurish va tik turish uchun bitta juftlik kerak bo'lsa.</li>
          <li><strong>Hoka Arahi 9 ni tanlang,</strong> agar Hoka'ning amortizatsiyali, dumaloq yurishi yoqsa, lekin baribir ichki tayanch kerak bo'lsa va oyog'ingiz Hoka shakliga mos kelsa.</li>
          <li><strong>Ikkilanyapsizmi?</strong> Adrenaline GTS dan boshlang. Uni biz o'zimiz kiyib sinab ko'rganmiz: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">to'liq sharhni o'qing</a>.</li>
        </ul>
        <p class="muted">Shaffoflik haqida eslatma: bu tadqiqotga asoslangan taqqoslash. U ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining umumiy xususiyatlariga tayanadi. Men Arahi 9 ni kiymaganman. Adrenaline GTS ning alohida amaliy sharhi bor (yuqoridagi havola), lekin u bu yilgi versiyani qamrab olmaydi, shuning uchun joriy tafsilotlarni e'londan tekshiring.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `        <p>Faqat sifat jihatidan taqqoslash: aniq vazn, ko'tarilish farqi (drop) va tagligi balandligi versiyadan versiyaga o'zgaradi, shuning uchun ularni mahsulot sahifasida tekshiring.</p>
${table(["", "Hoka Arahi 9", "Brooks Adrenaline GTS"], [
  ["<strong>Turkum</strong>", "Stabil yugurish poyabzali", "Stabil yugurish poyabzali"],
  ["<strong>Tayanch usuli</strong>", "J-Frame: poshna va o'rta qismning ichki tomonini o'rab turuvchi mustahkam tuzilma", "GuideRails: ortiqcha ichkariga aylanishni cheklovchi yon tayanchlar"],
  ["<strong>Oyoq ostidagi his</strong>", "<strong>Yumshoqroq va dumaloqroq (rocker)</strong>", "Muvozanatli, biroz qattiqroq va an'anaviyroq"],
  ["<strong>Stabillik xususiyati</strong>", "Amortizatsiyali platforma ichidagi mustahkam ramka", "<strong>Gumbazni ko'tarmaydi, butun oyoqni yo'naltiradi</strong>"],
  ["<strong>Kenglik variantlari</strong>", "Bir nechta kenglikda chiqariladi; mavjudligini tekshiring", "<strong>Tarixan eng keng kenglik qatorlaridan biri</strong>; mavjudligini tekshiring"],
  ["<strong>Bu yerda amaliy sharh</strong>", "Yo'q", "<strong>Bor</strong> (oldingi versiya)"]
])}
        <p>Qalin harf yuqoridagi tavsiflarga ko'ra yassi tovon uchun kuchliroq ko'rinadigan katakni bildiradi.</p>`
      },
      {
        id: "support", h2: "Tayanch: J-Frame va GuideRails",
        html: `        <p>Ikki poyabzal ortiqcha pronatsiyani turlicha hal qiladi. Hoka'ning <strong>J-Frame</strong> tuzilmasi "J" shaklidagi mustahkamroq ko'pik bo'lagi bo'lib, poshna va gumbazning ichki tomoni bo'ylab o'tadi, shu tufayli atrofidagi yumshoq oraliq taglik suyanadigan qattiq tayanchga ega bo'ladi. Natijada yumshoq, ammo ichkariga cho'kishga qarshilik qiladigan poyabzal hosil bo'ladi.</p>
        <p>Brooks'ning <strong>GuideRails</strong> tizimi boshqacha ishlaydi. U gumbazni pastdan itarmaydi: poshna yonida joylashib, oyoq yon tomonga qanchalik siljishini cheklaydi. Oyog'ingiz tabiiyroq yo'ldan yuradi, normal harakatlanadigan oyoqqa esa xalaqit berilmaydi. Yassi tovonli ko'p yuguruvchilar buni kamroq bezovta qiluvchi deb topadi, chunki gumbaz ostida "pandus" hissi bo'lmaydi. Turkumlarni tushunmoqchi bo'lsangiz, <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzallar</a> haqidagi qo'llanmamizni o'qing.</p>`
      },
      {
        id: "feel", h2: "Amortizatsiya va yurish hissi",
        html: `        <p>Hoka poyabzallari odatda balandroq, yumshoqroq oraliq taglikka va sizni oldinga dumalatadigan rocker shakliga ega. Arahi seriyasi ham shu yo'ldan boradi, lekin Hoka'ning maksimal amortizatsiyali stabil modelidan yengilroq. Yumshoqroq qo'nishni istasangiz, Arahi buni berishi ehtimoli kattaroq.</p>
        <p>Adrenaline GTS o'rtacha amortizatsiyali poyabzal. U eski qattiq stabil poyabzallardan yumshoqroq, lekin Hoka'dan pastroq va yerga yaqinroq. Oylar davomida qanday bardosh berishini <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS sharhidan</a> ko'ring. Yumshoqroq yoki yerga yaqinroq bo'lishi yaxshiroqmi, bu asosan shaxsiy tanlov, lekin juda yumshoq platforma notekis yerda kamroq ishonchli seziladi. Ikkalasini qanday tortishni <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> maqolasida topasiz.</p>`
      },
      {
        id: "fit", h2: "Moslik va kenglik",
        html: `        <p>Brooks'ning mosligi odatda o'rtacha hajmli, barmoqlar qismi biroz erkinroq, qatori esa uzoq vaqtdan beri bir nechta kenglik bilan tanilgan. Hoka'ning stabil poyabzallari o'rta qismni mahkam ushlaydi, old qismi esa keng, lekin tuzilmali. Yassi tovonlar ko'pincha kengroq va tekisroq bo'lgani uchun, ikkalasining kenglik variantlarini e'londan tekshiring, o'lchamlar orasida qolsangiz <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a> va <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun tanlovlar</a> sahifasidan foydalaning. Maxsus yoki qalin ortopedik taglik ishlatsangiz, har bir poyabzaldagi olinadigan taglikni ham tekshiring; <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi tagliklar</a> sahifasiga qarang.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Eng bashorat qilinadigan, keng tavsiya etiladigan stabil poyabzal istasangiz", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Ichki tayanchi mustahkam, yumshoqroq va dumaloq yurishni afzal ko'rsangiz", "<strong>Hoka Arahi 9</strong>"],
  ["Kengroq moslik yoki bir nechta kenglik varianti kerak bo'lsa", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Asosan qisqa va o'rta masofani bemalol tezlikda yugursangiz", "Ikkalasi ham mos"],
  ["Kun bo'yi tik tursangiz yoki yursangiz", "Ikkalasi ham mos; qulayligini sinab ko'ring"]
])}
        <p>Agar ikkalasi ham to'g'ri kelmasa, <a href="/best-running-shoes-flat-feet/">yassi tovon uchun eng yaxshi yugurish poyabzallari</a> va <a href="/best-shoes-for-overpronation/">ortiqcha pronatsiya uchun tanlovlar</a> ko'proq variant beradi, <a href="/shoe-finder/">poyabzal tanlagich</a> esa ularni ehtiyojingizga qarab toraytiradi. Boshqa taqqoslashlar uchun <a href="/comparisons/">barcha taqqoslashlarni</a> ko'ring yoki <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 va Gaviota 5</a>, <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Arahi 9 va Hurricane 25</a> hamda <a href="/guides/is-hoka-arahi-9-good-for-flat-feet/">Arahi 9 yassi tovon uchun yaxshimi?</a> maqolalarini o'qing.</p>`
      },
      {
        id: "notes", h2: "Xarid bo'yicha eslatmalar",
        html: `        <p>Modellar har yili yangilanadi. Bu sahifa har bir poyabzalning shu versiyasini taqqoslaydi; yangisi chiqqan bo'lsa, mantiq o'sha-o'sha qoladi, lekin nima o'zgarganini tekshiring. Qaysi birini tanlamang, yangi stabil poyabzalni uzoq yugurishdan oldin bir hafta qisqaroq kiyib ko'ring va yugurish poyabzalini ko'pik yassilanib bo'lmasidan almashtiring. Davomli gumbaz, poshna yoki tizza og'rig'ida podiatrga murojaat qiling; bu sahifa umumiy ma'lumot, tibbiy maslahat emas. Umuman yassi tovoningiz borligiga ishonchingiz komil bo'lmasa, <a href="/guides/how-to-tell-if-you-have-flat-feet/">yassi tovoningiz borligini qanday bilish mumkin</a> maqolasidan boshlang.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaArahi9", "Hoka Arahi 9 (erkaklar uchun)"], ["brooksAdrenaline", "Brooks Adrenaline GTS"]],
      all: ALL
    },
    faq: [
      { q: "Yassi tovon uchun Hoka Arahi 9 yaxshimi yoki Brooks Adrenaline GTS?", a: "Ikkalasi ham ortiqcha pronatsiya uchun mo'ljallangan stabil poyabzal. Adrenaline GTS ko'proq sinalgan, universal va kenglik variantlari ko'proq tanlov; Arahi 9 esa mustahkam ichki tayanchli yumshoqroq, dumaloq Hoka yurishini istaganlarga mos." },
      { q: "Hoka Arahi 9 stabil poyabzalmi?", a: "Ha. Hoka Arahi ni o'zining yengil stabil poyabzali sifatida taqdim etadi va ichkariga aylanishni cheklash uchun oyoq ichki tomoni bo'ylab mustahkam J-Frame tuzilmasidan foydalanadi." },
      { q: "Arahi 9 va Adrenaline GTS dan qaysi biri yumshoqroq?", a: "Hoka poyabzallari odatda yumshoqroq va dumaloqroq seziladi, shuning uchun Arahi ikkalasidan ko'ra yumshoqroq bo'lishi ehtimoli katta. His-tuyg'u har kimda har xil, imkon bo'lsa ikkalasini sinab ko'ring." },
      { q: "Hoka va Brooks stabil poyabzallari ortopedik tagliklar bilan mos keladimi?", a: "Ikkala brend ham odatda olinadigan tagliklardan foydalanadi, shuning uchun ko'pchilik maxsus yoki tayyor ortopedik taglik qo'yadi. E'lonni tekshiring va o'zingizning taglik haqida podiatringizdan so'rang." },
      { q: "Hoka Arahi 9 ni kiyib ko'rganmisiz?", a: "Yo'q. Bu taqqoslash tadqiqotga asoslangan: ishlab chiqaruvchi tavsiflari va model seriyasining umumiy xususiyatlaridan tuzilgan. Brooks Adrenaline GTS ning bu saytda alohida amaliy sharhi bor." }
    ]
  },

  /* 2 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24",
    crumbs: CRUMBS,
    crumbName: "Hoka Gaviota 5 va Brooks Beast GTS 24",
    date: DATE,
    title: "Hoka Gaviota 5 va Brooks Beast/Ariel GTS 24: yassi tovon",
    description: "Hoka Gaviota 5 va Brooks Beast GTS 24 (erkaklar) hamda Ariel GTS 24 (ayollar): kuchli ortiqcha pronatsiya va yassi tovon uchun ikki maksimal tayanchli poyabzal.",
    eyebrow: EYEBROW,
    h1: "Hoka Gaviota 5 va Brooks Beast GTS 24 (ayollar uchun Ariel): maksimal tayanch taqqoslandi",
    lede: "Oddiy stabil poyabzal yetarli bo'lmay qolganda aynan shu ikkitasiga qarash kerak. Hoka Gaviota 5 juda amortizatsiyali, ramkali platforma beradi. Brooks Beast GTS 24 (erkaklar) va Ariel GTS 24 (ayollar) esa katta yoki kuchli ortiqcha pronatsiyali oyoqlar uchun yaratilgan keng, qattiq, tuzilmali yurishni beradi. Yumshoq tayanch uchun Gaviota, yerga mahkamroq turadigan, tuzilmali his uchun Beast yoki Ariel ni tanlang.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Hoka Gaviota 5 ni tanlang,</strong> agar ko'p amortizatsiyali, Hoka'ning eng yuqori darajadagi tayanchi kerak bo'lsa; u erkaklar va ayollar versiyasida mavjud.</li>
          <li><strong>Brooks Beast GTS 24 (erkaklar) yoki Ariel GTS 24 (ayollar) ni tanlang,</strong> agar pronatsiyani kuchli nazorat qiladigan qattiqroq, kengroq, tuzilmali poyabzal kerak bo'lsa.</li>
          <li><strong>Avval tekshiring:</strong> sizga shuncha poyabzal kerakmi? Yassi tovonli ko'pchilik <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS</a> kabi oddiy stabil poyabzalda yaxshiroq yuradi.</li>
        </ul>
        <p class="muted">Shaffoflik haqida eslatma: bu tadqiqotga asoslangan taqqoslash. U ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining umumiy xususiyatlariga tayanadi. Men Gaviota 5, Beast GTS 24 yoki Ariel GTS 24 ni kiymaganman, shuning uchun shaxsiy kiyish tajribasini emas, xarakter va dizaynni tasvirlayapman.</p>`
      },
      {
        id: "table", h2: "Bir qarashda",
        html: `${table(["", "Hoka Gaviota 5", "Brooks Beast / Ariel GTS 24"], [
  ["<strong>Kimga mo'ljallangan</strong>", "Tayanch bilan birga maksimal amortizatsiya istagan ortiqcha pronatsiyalilar", "Maksimal tuzilma istagan og'irroq yoki kuchli ortiqcha pronatsiyali oyoqlar"],
  ["<strong>Modellar</strong>", "Gaviota 5 (erkaklar va ayollar)", "Beast GTS 24 (erkaklar), Ariel GTS 24 (ayollar)"],
  ["<strong>Tayanch usuli</strong>", "H-Frame: poshna va gumbazni o'rab turuvchi mustahkam tuzilma", "GuideRails va keng, tuzilmali platforma"],
  ["<strong>Yurish hissi</strong>", "<strong>Yumshoqroq va dumaloqroq (rocker)</strong>", "Qattiqroq, yerga mahkamroq, an'anaviyroq"],
  ["<strong>Stabillik hissi</strong>", "Keng asos, tayanchli ramka", "<strong>Ikkalasidan eng tuzilmali va nazorat qiluvchisi</strong>"],
  ["<strong>Kenglik variantlari</strong>", "E'londan tekshiring", "<strong>Brooks keng kenglik qatorlari bilan tanilgan</strong>; e'londan tekshiring"]
])}
        <p>Qalin harf yuqoridagi tavsiflarga ko'ra shu belgi bo'yicha kuchliroq mosligini bildiradi. Vazn, ko'tarilish farqi va tagligi balandligi versiyaga qarab o'zgaradi, shuning uchun ularni e'londan tekshiring.</p>`
      },
      {
        id: "support", h2: "Tayanch: H-Frame va GuideRails",
        html: `        <p>Gaviota'ning <strong>H-Frame</strong> tuzilmasi poshnani o'rab, gumbaz bo'ylab cho'zilgan mustahkam qism bo'lib, yuqoridagi yumshoq ko'pikka suyanish uchun qattiqroq skelet beradi. Hoka uni ichkariga aylanishni nazorat qilishda yordam kerak yuguruvchilar uchun eng tayanchli poyabzali sifatida taqdim etadi, uning ustida esa qalin amortizatsiya qatlami bor.</p>
        <p>Beast va Ariel Brooks'ning <strong>GuideRails</strong> tizimiga (nomdagi "GTS" Go-To Support degani) va keng, qattiq platformaga tayanadi. Gaviota amortizatsiyali beshikka o'xshasa, Beast va Ariel barqaror poydevor kabi seziladi. Shu keng asos ularni yirikroq yuguruvchilar va oyog'i kuchli ichkariga aylanadiganlar orasida ommabop qiladi. Pronatsiya haqida ko'proq bilish uchun <a href="/guides/supination-vs-overpronation/">supinatsiya va ortiqcha pronatsiya</a> maqolasini o'qing.</p>`
      },
      {
        id: "ride", h2: "Yurish hissi, vazn va kundalik foydalanish",
        html: `        <p>Maksimal tayanchli poyabzallar kamdan-kam yengil bo'ladi. Uchalasi ham salmoqli seziladi deb o'ylang. Gaviota'ning yumshoq ko'pigi va rocker shakli odatda uning ustidan dumalab o'tishni osonlashtiradi; Beast va Ariel esa tezlikdan ko'ra barqarorlikka qaratilgan. Ikkala yondashuv ham yurish, ish smenalari va sekin yugurish uchun yaxshi. Agar yugurishdan ko'ra kundalik kiyish muhimroq bo'lsa, <a href="/best-walking-shoes-flat-feet/">yassi tovon uchun eng yaxshi yurish poyabzallari</a> sahifasini, ko'proq variant uchun esa <a href="/guides/best-max-support-shoes-for-flat-feet/">maksimal tayanchli poyabzallar qo'llanmasini</a> ko'ring.</p>`
      },
      {
        id: "fit", h2: "Moslik, kenglik va ortopedik tagliklar",
        html: `        <p>Yuqori tayanchli poyabzallarni ko'pincha qo'shimcha joy ham kerak bo'lgan odamlar sotib oladi, shuning uchun aniq modelingiz uchun kenglik variantlarini tekshiring: ular erkaklar va ayollar versiyasida farq qiladi va yildan yilga o'zgaradi. <a href="/shoe-width-chart/">Poyabzal kengligi jadvali</a> va <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun tanlovlarimizdan</a> foydalaning. Agar retsept bo'yicha ortopedik taglik ishlatsangiz, olinadigan taglik yetarli chuqurlik qoldirishini tekshiring; <a href="/best-insoles-for-flat-feet/">taglik qo'llanmamizda</a> tayyor tagliklar haqida ma'lumot bor.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Eng yumshoq, eng amortizatsiyali tayanchli poyabzal istasangiz", "<strong>Hoka Gaviota 5</strong>"],
  ["Eng qattiq, eng nazorat qiluvchi platforma istasangiz", "<strong>Brooks Beast / Ariel GTS 24</strong>"],
  ["Keng asos kerak bo'lgan og'irroq yuguruvchi yoki piyoda bo'lsangiz", "<strong>Brooks Beast / Ariel GTS 24</strong>"],
  ["Bo'g'imlaringiz sezgir bo'lib, yumshoq qo'nishni istasangiz", "<strong>Hoka Gaviota 5</strong>"],
  ["Ortiqcha pronatsiyangiz faqat yengil bo'lsa", "Adrenaline GTS kabi oddiy stabil poyabzal"]
])}
        <p>Qo'shimcha o'qish uchun: <a href="/guides/is-brooks-beast-gts-24-good-for-flat-feet/">Beast GTS 24 yassi tovon uchun yaxshimi?</a>, <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 va Gaviota 5</a>, neytral maksimal amortizatsiyali muqobil uchun <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi sharhi</a> va <a href="/comparisons/">barcha taqqoslashlar</a>.</p>`
      },
      {
        id: "notes", h2: "Xarid bo'yicha eslatmalar",
        html: `        <p>Modellar har yili yangilanadi, shuning uchun bu sahifa har bir poyabzalning shu versiyasini qamrab oladi. Oyoq biroz shishgan tushdan keyin o'lchab ko'ring, barmoq uchida bosh barmoq kengligicha joy qoldiring va imkon bo'lsa qattiq polda yurib ko'ring. Bu umumiy ma'lumot, tibbiy maslahat emas; og'riq davom etsa, podiatrga murojaat qiling. Maksimal tayanch kerakmi-yo'qmi, ishonchingiz komil emasmi? <a href="/guides/how-to-choose-shoes-for-flat-feet/">Yassi tovon uchun poyabzalni qanday tanlash</a> maqolasi qarorni bosqichma-bosqich ko'rsatadi.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [
        ["hokaGaviota5Men", "Hoka Gaviota 5 (erkaklar uchun)"],
        ["hokaGaviota5Women", "Hoka Gaviota 5 (ayollar uchun)"],
        ["brooksBeastGts24", "Brooks Beast GTS 24 (erkaklar uchun)"],
        ["brooksArielGts24", "Brooks Ariel GTS 24 (ayollar uchun)"]
      ],
      all: ALL
    },
    faq: [
      { q: "Brooks Ariel Beast ning ayollar versiyasimi?", a: "Ha. Brooks'ning maksimal tayanchli stabil poyabzali erkaklar uchun Beast GTS 24, ayollar uchun Ariel GTS 24 deb ataladi." },
      { q: "Kuchli ortiqcha pronatsiya uchun qaysi biri yaxshiroq: Gaviota 5 yoki Beast GTS 24?", a: "Ikkalasi ham shunga mo'ljallangan. Beast va Ariel qattiqroq va tuzilmaliroq seziladi; Gaviota 5 yumshoqroq. Soatlab chidab turadigan hisga qarab tanlang." },
      { q: "Hoka Gaviota 5 stabil poyabzalmi?", a: "Ha. Bu Hoka'ning eng tayanchli stabil modeli: u H-Frame tuzilmasini mo'l amortizatsiya bilan birlashtiradi." },
      { q: "Yassi tovon uchun maksimal tayanchli poyabzal kerakmi?", a: "Har doim ham emas. Yassi tovonli ko'pchilik odam oddiy stabil poyabzalda yaxshi yuradi. Oddiy stabil poyabzalda ham gumbazingiz cho'kishda davom etsa yoki bo'g'imlaringiz og'risa, maksimal tayanchni sinab ko'rishga arziydi." },
      { q: "Bu poyabzallarni sinab ko'rganmisiz?", a: "Yo'q. Bu ishlab chiqaruvchi tavsiflari va model seriyasining umumiy xususiyatlariga asoslangan, tadqiqotga tayangan taqqoslash. Men ularni kiymaganman." }
    ]
  },

  /* 3 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14",
    crumbs: CRUMBS,
    crumbName: "Brooks Adrenaline GTS va ASICS GT-2000 14",
    date: DATE,
    title: "Brooks Adrenaline GTS va ASICS GT-2000 14: yassi tovon",
    description: "Yassi tovon uchun Brooks Adrenaline GTS va ASICS GT-2000 14: ikki klassik kundalik stabil poyabzal tayanch usuli, his, moslik va kimga mosligi bo'yicha taqqoslandi.",
    eyebrow: EYEBROW,
    h1: "Brooks Adrenaline GTS va ASICS GT-2000 14: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Bu ikki stabil poyabzal ko'pincha yonma-yon qo'yiladi va bunga sabab bor: ikkalasi ham o'rtacha amortizatsiyali kundalik poyabzal bo'lib, ichkariga aylanishga qarshi o'rnatilgan yordamga ega. Adrenaline GTS oyoqni yon tayanchlar bilan yo'naltiradi va kenglik jihatidan ko'proq odamga to'g'ri keladi. GT-2000 14 esa ASICS'ning o'z tayanch tuzilmasidan foydalanadi va odatda biroz qattiqroq hamda aniqroq seziladi.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Brooks Adrenaline GTS ni tanlang,</strong> agar kechirimli, o'rtacha his va eng ko'p kenglik tanlovi sizga muhim bo'lsa. Shuningdek, bu yerda amaliy sharhi bor yagona poyabzal: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS sharhi</a>.</li>
          <li><strong>ASICS GT-2000 14 ni tanlang,</strong> agar biroz qattiqroq, aniqroq stabil yurishni afzal ko'rsangiz yoki ASICS'ning mosligi (masalan, Kayano va Gel seriyasi) oyog'ingizga allaqachon to'g'ri kelsa.</li>
          <li>Yassi tovonli ko'pchilik uchun eng yaxshi poyabzal oyoq shaklingizga bosim nuqtalarisiz mos keladigani.</li>
        </ul>
        <p class="muted">Shaffoflik haqida eslatma: bu taqqoslash tadqiqotga asoslangan, ishlab chiqaruvchilarning tavsiflari va model seriyalarining umumiy xususiyatlaridan tuzilgan. Men GT-2000 14 ni kiymaganman. Bu saytdagi Adrenaline GTS sharhi oldingi versiyani qamrab oladi, shuning uchun joriy xususiyatlarni e'londan tekshiring.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "Brooks Adrenaline GTS", "ASICS GT-2000 14"], [
  ["<strong>Turkum</strong>", "Kundalik stabil poyabzal", "Kundalik stabil poyabzal"],
  ["<strong>Tayanch usuli</strong>", "GuideRails yon tayanchlari", "O'rta qism bo'ylab ASICS yo'naltiruvchi tuzilmasi"],
  ["<strong>His</strong>", "Yumshoqroq, kechirimliroq", "<strong>Biroz qattiqroq, aniqroq</strong>"],
  ["<strong>Kenglik variantlari</strong>", "<strong>Odatda bir nechta</strong>; e'londan tekshiring", "Odatda standart va keng; e'londan tekshiring"],
  ["<strong>Ko'p maqsadlilik</strong>", "<strong>Yugurish, yurish, tik turish</strong>", "Yugurish, yurish, tik turish"],
  ["<strong>Bu yerda amaliy sharh</strong>", "<strong>Bor (oldingi versiya)</strong>", "Yo'q"]
])}
        <p>Qalin harf shu qatorda ehtimoliy ustunlikni bildiradi. Bular o'lchovlar emas, seriyalar qanday tavsiflanishiga asoslangan moyilliklar.</p>`
      },
      {
        id: "support", h2: "Har biri yassi oyoqni qanday qo'llab-quvvatlaydi",
        html: `        <p><strong>Adrenaline GTS</strong> ning GuideRails tizimi gumbazni ko'tarmaydi, balki yon tomonga harakatni cheklab, poshna va tizzaning ichkariga og'ishiga yo'l qo'ymaydi. Gumbaz ostida qattiq his yoqmaydiganlarga bu ko'pincha ma'qul keladi.</p>
        <p>ASICS yo'naltirishni oraliq taglikka, ichki tomondagi qattiqroq tuzilma ko'rinishida kiritadi; bu dizayn an'anasi <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano</a> da ham uchraydi. Odatda bu GT-2000 ga Adrenaline'dan ko'ra seziladiganroq, biroz tuzilmaliroq tuyg'u beradi, ba'zi yassi tovonlilar buni "ushlab turilgandek" his qilgani uchun yoqtiradi. Turlar bilan tanishish uchun <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzallar</a> maqolasini o'qing.</p>`
      },
      {
        id: "fit", h2: "Moslik, kenglik va o'lcham",
        html: `        <p>Hech bir poyabzal har bir oyoqqa mos kelmaydi. Brooks ko'pincha biroz kengroq, qulayroq moslik deb ta'riflanadi, ASICS esa o'rta qismda biroz tangroq va tuzilmaliroq seziladi. Agar gumbazingiz past va oyog'ingiz keng bo'lsa, ikkalasining keng variantlarini tekshiring va <a href="/shoe-width-chart/">kenglik jadvalidan</a> foydalaning. <a href="/best-shoes-for-wide-flat-feet/">Keng yassi tovon qo'llanmamizda</a> muqobillar keltirilgan. Ikkala brend ham odatda olinadigan taglikka ega, shuning uchun taglik ishlatsangiz, <a href="/best-insoles-for-flat-feet/">yassi tovon uchun tagliklar</a> sahifasini ko'ring.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Kechirimli, muvozanatli stabil poyabzal istasangiz", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Qattiqroq, tuzilmaliroq o'rta qismni yoqtirsangiz", "<strong>ASICS GT-2000 14</strong>"],
  ["Bir nechta kenglik variantini ko'rishingiz kerak bo'lsa", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Allaqachon ASICS kiysangiz va moslik yoqsa", "<strong>ASICS GT-2000 14</strong>"],
  ["Asosan ishda yursangiz yoki tik tursangiz", "Ikkalasi ham mos; qulaylik va moslik hal qiladi"]
])}
        <p>Ko'proq istaysizmi? <a href="/best-running-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yugurish poyabzallari</a>, <a href="/guides/is-asics-gt-2000-14-good-for-flat-feet/">GT-2000 14 yassi tovon qo'llanmasi</a>, <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">GT-2000 14 va Hurricane 25</a> hamda <a href="/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14/">Wave Inspire 22 va GT-2000 14</a> taqqoslashlari va <a href="/guides/best-stability-running-shoes-for-flat-feet-2026/">2026-yilning eng yaxshi stabil yugurish poyabzallari</a> sahifasini ko'ring.</p>`
      },
      {
        id: "notes", h2: "Xarid bo'yicha eslatmalar",
        html: `        <p>Ikkala poyabzal ham har yili yangilanadi, shuning uchun tafsilotlar versiyalar orasida o'zgarishi mumkin. Har kuni yursangiz yoki yugursangiz, ikki juftlik orasida almashtirib kiying va oraliq taglik yassilanganini sezsangiz, yugurish poyabzalini almashtiring. Og'riq davom etsa, podiatr sizga stabil poyabzaldan ko'proq narsa kerakmi-yo'qmi, aytib beradi. Bu sahifa umumiy ma'lumot, tibbiy maslahat emas. Poyabzal tanlashning umumiy manzarasi uchun <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a> maqolasiga qarang.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [
        ["brooksAdrenaline", "Brooks Adrenaline GTS"],
        ["asicsGt2000Men", "ASICS GT-2000 14 (erkaklar uchun)"],
        ["asicsGt2000Women", "ASICS GT-2000 14 (ayollar uchun)"]
      ],
      all: ALL
    },
    faq: [
      { q: "Yassi tovon uchun Brooks Adrenaline GTS yaxshimi yoki ASICS GT-2000 14?", a: "Ikkalasi ham yassi tovonga mos kundalik stabil poyabzal. Adrenaline GTS odatda kechirimliroq seziladi va kenglik variantlari ko'proq; GT-2000 14 esa qattiqroq va tuzilmaliroq. Odatda moslik hal qiladi." },
      { q: "ASICS GT-2000 14 stabil poyabzalmi?", a: "Ha. GT-2000 ASICS'ning asosiy stabil poyabzali bo'lib, ichkariga aylanishni cheklashga mo'ljallangan yo'naltiruvchi tuzilmaga ega." },
      { q: "Ikkalasida ham kun bo'yi yura olamanmi?", a: "Ko'pchilik shunday qiladi. Ikkalasi ham o'rtacha amortizatsiya va tayanchga ega, shuning uchun yugurishdan tashqari yurish va tik turish uchun ham mos. Avval bir hafta qisqaroq kiyib ko'ring." },
      { q: "Qaysi birida kenglik variantlari ko'proq?", a: "Brooks tarixan keng kenglik qatorini taklif qilgan, lekin ikkala brend ham qatorlarini o'zgartiradi. O'lchamingiz uchun joriy e'lonni tekshiring." },
      { q: "GT-2000 14 ni kiyib ko'rganmisiz?", a: "Yo'q. Bu taqqoslash tadqiqotga asoslangan. Adrenaline GTS ning alohida amaliy sharhi bor, lekin GT-2000 14 kiyib sinab ko'rilmagan." }
    ]
  },

  /* 4 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25",
    crumbs: CRUMBS,
    crumbName: "ASICS GT-2000 14 va Saucony Hurricane 25",
    date: DATE,
    title: "ASICS GT-2000 14 va Saucony Hurricane 25: yassi tovon",
    description: "Yassi tovon uchun ASICS GT-2000 14 yoki Saucony Hurricane 25? Oddiy stabil poyabzal va yumshoqroq, amortizatsiyali stabil poyabzal tayanch, his va moslik bo'yicha.",
    eyebrow: EYEBROW,
    h1: "ASICS GT-2000 14 va Saucony Hurricane 25: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "GT-2000 14 o'rtacha amortizatsiyali, asosiy stabil kundalik poyabzal. Saucony Hurricane 25 esa yumshoqroq amortizatsiya ko'pigi va ichki tayanch asosida qurilgan, yumshoqroq variant. Agar barqaror, ortiqcha narsasiz yo'naltirish istasangiz, ASICS ga moyil bo'ling. Ichkariga aylanishga qarshilik qilib turadigan amortizatsiyali his istasangiz, Saucony ga.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>ASICS GT-2000 14 ni tanlang,</strong> agar kundalik yugurish, yurish va ish uchun muvozanatli, biroz qattiqroq stabil poyabzal kerak bo'lsa.</li>
          <li><strong>Saucony Hurricane 25 ni tanlang,</strong> agar oyoq ostida yumshoqroq his istasangiz va qulaylik uchun biroz qattiqlikdan voz kechishga tayyor bo'lsangiz.</li>
        </ul>
        <p class="muted">Shaffoflik haqida eslatma: bu tadqiqotga asoslangan taqqoslash. Men uni ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining odatiy xususiyatlaridan tuzdim; GT-2000 14 yoki Hurricane 25 ni kiymaganman. Saucony oilasi bu saytda boshqa model bo'lgan <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide sharhi</a> bilan ifodalangan.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "ASICS GT-2000 14", "Saucony Hurricane 25"], [
  ["<strong>Turkum</strong>", "Asosiy stabil poyabzal", "Amortizatsiyali stabil poyabzal"],
  ["<strong>Tayanch usuli</strong>", "ASICS yo'naltiruvchi tuzilmasi", "Yumshoq PWRRUN oilasidagi ko'pikka o'rnatilgan ichki tayanch"],
  ["<strong>His</strong>", "<strong>Muvozanatli, biroz qattiqroq</strong>", "Yumshoqroq, ko'proq amortizatsiyali"],
  ["<strong>Eng yaxshi foydalanish</strong>", "Kundalik yugurish va yurish", "Uzoqroq sekin masofalar, oyoqda o'tadigan kunlar"],
  ["<strong>Kenglik variantlari</strong>", "E'londan tekshiring", "E'londan tekshiring"],
  ["<strong>Erkaklar va ayollar</strong>", "Ikkalasi ham mavjud", "Ikkalasi ham mavjud"]
])}
        <p>Bu umumiy moyilliklar, o'lchovlar emas. Vazn, ko'tarilish farqi va tagligi balandligini shu versiyaning mahsulot sahifasida tekshiring.</p>`
      },
      {
        id: "support", h2: "Barqaror bo'lishning ikki yo'li",
        html: `        <p>ASICS GT-2000 ni o'zining ishonchli kundalik stabil poyabzali deb biladi: gumbaz cho'kishiga yo'l qo'ymaydigan tuzilmali o'rta qism, uning ustida o'rtacha amortizatsiya qatlami. Bu qatorda amortizatsiyali <a href="/shoe-reviews/asics-gel-kayano-review/">Gel-Kayano</a> va neytral poyabzallar orasida turadigan poyabzal.</p>
        <p>Saucony Hurricane brendning eng amortizatsiyali stabil poyabzali. U yumshoq, sakrovchi ko'pikni ichkariga aylanishga qarshilik qiladigan ichki tayanch bilan birlashtiradi. Hurricane tuzilmali qisqich kabi emas, balki sizni jimgina to'g'ri holatda ushlab turadigan yumshoq poyabzal kabi seziladi. Qaysi yondashuv yaxshiroqligi tayanchni sezishni istaysizmi yoki unutishni istaysizmi, shunga bog'liq. Bu muvozanat haqida ko'proq bilish uchun <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> maqolasini o'qing.</p>`
      },
      {
        id: "fit", h2: "Moslik va kundalik qulaylik",
        html: `        <p>Saucony odatda erkin-qulay barmoqlar qismiga va yumshoq poshnaga ega; ASICS esa o'rta qismda tangroq seziladi. Yassi tovonlar kengroq va tekisroq bo'lishi mumkin, shuning uchun buyurtma berishdan oldin e'londan kengliklarni tekshiring va o'lcham tanlashda <a href="/shoe-width-chart/">kenglik jadvalidan</a> foydalaning. Kun bo'yi tik turish uchun yumshoqroq poyabzal sakkizinchi soatga borib yaxshiroq tuyulishi mumkin, lekin notekis yerda kamroq barqaror seziladi. Taglik ishlatsangiz, <a href="/best-insoles-for-flat-feet/">eng yaxshi tagliklar</a> sahifasiga qarang.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Qattiq, ishonchli yo'naltirish istasangiz", "<strong>ASICS GT-2000 14</strong>"],
  ["Uzoqroq, sekinroq masofalar uchun amortizatsiyali stabil poyabzal istasangiz", "<strong>Saucony Hurricane 25</strong>"],
  ["Bo'g'imlaringiz og'rib, yumshoqroq qo'nishni istasangiz", "<strong>Saucony Hurricane 25</strong>"],
  ["Aniqroq, tuzilmaliroq o'rta qismni afzal ko'rsangiz", "<strong>ASICS GT-2000 14</strong>"],
  ["Uzoq smenalar uchun ish poyabzalini tanlayotgan bo'lsangiz", "Ikkalasini sinab ko'ring; qulaylik hal qiladi"]
])}
        <p>Yana o'qing: <a href="/guides/is-saucony-hurricane-25-good-for-flat-feet/">Hurricane 25 yassi tovon uchun yaxshimi?</a>, <a href="/comparisons/hoka-arahi-9-vs-saucony-hurricane-25/">Arahi 9 va Hurricane 25</a>, <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Adrenaline GTS va GT-2000 14</a>, <a href="/best-shoes-for-overpronation/">ortiqcha pronatsiya uchun eng yaxshi poyabzallar</a> va <a href="/comparisons/">barcha taqqoslashlar</a>.</p>`
      },
      {
        id: "notes", h2: "Xarid bo'yicha eslatmalar",
        html: `        <p>Modellar tez-tez yangilanadi, shuning uchun bu sahifa har bir poyabzalning shu versiyasi haqida. Yangi poyabzalni asta-sekin kiyib ko'nikib oling, masofani qanday oshirishni esa <a href="/guides/running-with-flat-feet/">yassi tovon bilan yugurish</a> maqolasidan o'qing. Belgilar davom etsa, podiatr bilan gaplashing. Bu sahifa umumiy ma'lumot, tibbiy maslahat emas. Qaysi turkum kerakligini bilmayapsizmi? <a href="/shoe-finder/">Poyabzal tanlagichni</a> sinab ko'ring.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [
        ["asicsGt2000Men", "ASICS GT-2000 14 (erkaklar uchun)"],
        ["asicsGt2000Women", "ASICS GT-2000 14 (ayollar uchun)"],
        ["sauconyHurricane25Men", "Saucony Hurricane 25 (erkaklar uchun)"],
        ["sauconyHurricane25Women", "Saucony Hurricane 25 (ayollar uchun)"]
      ],
      all: ALL
    },
    faq: [
      { q: "Yassi tovon uchun ASICS GT-2000 14 yaxshimi yoki Saucony Hurricane 25?", a: "Ikkalasi ham yassi tovonga mos stabil poyabzal. GT-2000 14 muvozanatliroq va tuzilmaliroq seziladi; Hurricane 25 yumshoqroq va amortizatsiyaliroq. Qanchalik yumshoqlik istashingizga qarab tanlang." },
      { q: "Saucony Hurricane stabil poyabzalmi?", a: "Ha. Bu Saucony'ning amortizatsiyali stabil poyabzali bo'lib, ichkariga aylanishni cheklash uchun ichki tayanchga ega." },
      { q: "Qaysi biri amortizatsiyaliroq?", a: "Hurricane 25 odatda yumshoqroq poyabzal, GT-2000 14 esa o'rtacha, biroz qattiqroq yurish beradi." },
      { q: "Ikkalasi ham erkaklar va ayollar versiyasida mavjudmi?", a: "Ha, ikkalasi ham erkaklar va ayollar modellarida ishlab chiqariladi. O'lchamingiz uchun mavjud kenglik variantlarini e'londan tekshiring." },
      { q: "Ularni kiyib ko'rganmisiz?", a: "Yo'q. Bu ishlab chiqaruvchi tavsiflari va model seriyasining umumiy xususiyatlariga asoslangan, tadqiqotga tayangan taqqoslash." }
    ]
  },

  /* 5 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts",
    crumbs: CRUMBS,
    crumbName: "New Balance 860 v14 va Brooks Adrenaline GTS",
    date: DATE,
    title: "New Balance 860 v14 va Brooks Adrenaline GTS: yassi tovon",
    description: "Yassi tovon uchun New Balance 860 v14 va Brooks Adrenaline GTS: medial post va GuideRails stabilligi, amortizatsiya hissi, kenglik tanlovi va kimga qaysi biri mosligi.",
    eyebrow: EYEBROW,
    h1: "New Balance 860 v14 va Brooks Adrenaline GTS: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "New Balance kenglik variantlari bilan, Brooks Adrenaline GTS esa yo'naltiruvchi stabilligi bilan tanilgan; bu yerda ular bir turkumda uchrashadi. 860 v14 tuzilmali, tayanchli his uchun medial post va Fresh Foam X amortizatsiyasidan foydalanadi. Adrenaline GTS esa GuideRails dan foydalanadi va odatda biroz kechirimliroq seziladi. Keng oyoqli xaridorlar ikkalasiga ham jiddiy qarashi kerak.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>New Balance 860 v14 ni tanlang,</strong> agar kenglik va an'anaviyroq, post bilan tayanch beriladigan stabil his sizga eng muhim bo'lsa.</li>
          <li><strong>Brooks Adrenaline GTS ni tanlang,</strong> agar yugurish, yurish va tik turish uchun moslashuvchan universal poyabzal kerak bo'lsa va o'qish uchun amaliy sharh bo'lishi muhim bo'lsa: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Adrenaline GTS sharhi</a>.</li>
        </ul>
        <p class="muted">Shaffoflik haqida eslatma: bu tadqiqotga asoslangan taqqoslash, ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining umumiy xususiyatlaridan tuzilgan. Men 860 v14 ni kiymaganman. Bu saytdagi Adrenaline GTS sharhi oldingi versiyani qamrab oladi. Yurish va kundalik kiyish turkumidagi New Balance uchun <a href="/shoe-reviews/new-balance-928-review/">928 sharhi</a> va <a href="/shoe-reviews/new-balance-990-review/">990 sharhiga</a> qarang.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "New Balance 860 v14", "Brooks Adrenaline GTS"], [
  ["<strong>Turkum</strong>", "Stabil yugurish poyabzali", "Stabil yugurish poyabzali"],
  ["<strong>Tayanch usuli</strong>", "Medial post va Fresh Foam X amortizatsiyasi", "GuideRails yon tayanchlari"],
  ["<strong>His</strong>", "<strong>Tuzilmaliroq, an'anaviyroq</strong>", "Silliqroq, kechirimliroq"],
  ["<strong>Kenglik variantlari</strong>", "<strong>New Balance bir nechta kenglik bilan tanilgan</strong>; e'londan tekshiring", "Odatda bir nechta; e'londan tekshiring"],
  ["<strong>Havola qilingan modellar</strong>", "Erkaklar modeli quyida", "Bitta model quyida"],
  ["<strong>Bu yerda amaliy sharh</strong>", "Yo'q", "<strong>Bor (oldingi versiya)</strong>"]
])}
        <p>Qalin harf tavsiflarga ko'ra shu qatorda ehtimoliy kuchliroq tomonni bildiradi. Vazn va ko'tarilish farqi kabi xususiyatlar versiyaga qarab o'zgaradi, shuning uchun e'londan tekshiring.</p>`
      },
      {
        id: "support", h2: "Medial post va GuideRails",
        html: `        <p><strong>Medial post</strong> oraliq taglikning ichki tomonidagi zichroq ko'pik bo'lagi. U oyoqning gumbaz tomonini tiraydi va ichkariga aylanishni sekinlashtiradi. Bu eskiroq, to'g'ridan-to'g'ri yondashuv bo'lib, oyoq "ushlab turilgan" hissini aniq beradi. 860 seriyasi uzoq vaqtdan beri New Balance'ning klassik stabil poyabzali bo'lib kelgan va v14 Fresh Foam X amortizatsiyasi bilan birga shu qiyofani saqlab qoladi.</p>
        <p><strong>GuideRails</strong> gumbaz ostidan itarmaydi. Ular poshna va tizza yon tomonga qanchalik adashishini cheklaydi, bu odatda kamroq bezovta qiladi. Postli poyabzallardan qizish nuqtalari yoki gumbaz bosimini sezgan odamlar ba'zan buni afzal ko'radi. Aniq tushuntirish uchun <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzallar</a> hamda <a href="/guides/supination-vs-overpronation/">supinatsiya va ortiqcha pronatsiya</a> maqolalarini o'qing.</p>`
      },
      {
        id: "fit", h2: "Moslik va kenglik",
        html: `        <p>Kenglik New Balance'ning vizit kartasi: uning qatorlari ko'pincha standart va kengdan ham ancha kengroq bo'lgan. Brooks ham bunda kuchli. Yassi tovonlar tez-tez keng bo'lgani uchun, boshqa narsani taqqoslashdan oldin har bir e'londa o'lchamingizda qaysi kengliklar borligini tekshiring va <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a> hamda <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun eng yaxshi poyabzallar</a> sahifasiga qarang. Maxsus ortopedik taglik kiysangiz, olinadigan taglik qanchalik chuqurligini tekshiring; faqat almashtirish kerak bo'lsa, <a href="/best-insoles-for-flat-feet/">taglik tanlovlari</a> mavjud.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Qattiqroq, post uslubidagi stabil hisni istasangiz", "<strong>New Balance 860 v14</strong>"],
  ["Silliqroq, kechirimliroq hisni istasangiz", "<strong>Brooks Adrenaline GTS</strong>"],
  ["Eng keng kenglik tanlovi kerak bo'lsa", "Ikkalasini tekshiring; New Balance kuchli nomzod"],
  ["Asosan ishda yursangiz yoki tik tursangiz", "Ikkalasi ham mos; qulaylik uchun sinab ko'ring"],
  ["Sotib olishdan oldin amaliy sharh o'qishni istasangiz", "<strong>Brooks Adrenaline GTS</strong>"]
])}
        <p>Aloqador: <a href="/guides/is-new-balance-860-v14-good-for-flat-feet/">860 v14 yassi tovon uchun yaxshimi?</a>, <a href="/best-walking-shoes-flat-feet/">yassi tovon uchun eng yaxshi yurish poyabzallari</a>, <a href="/best-running-shoes-flat-feet/">eng yaxshi yugurish poyabzallari</a>, <a href="/guides/best-stability-shoe-brands-for-flat-feet/">eng yaxshi stabil poyabzal brendlari</a> va <a href="/comparisons/">barcha taqqoslashlar</a>.</p>`
      },
      {
        id: "notes", h2: "Xarid bo'yicha eslatmalar",
        html: `        <p>Ikkala poyabzal ham har yili qayta ko'rib chiqiladi, shuning uchun bu sahifa faqat shu versiya haqida. Tushdan keyin xarid qiling, odatdagi paypog'ingizni kiying va qattiq polda yurib ko'ring. Yugurish poyabzalini ko'pik yassilanishidan oldin almashtiring. Davomli og'riq bo'lsa, podiatrga murojaat qiling; bu sahifa umumiy ma'lumot, tibbiy maslahat emas. Umumiy yondashuvni hali hal qilmagan bo'lsangiz, <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a> maqolasini o'qing.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["nb860v14", "New Balance 860 v14 (erkaklar uchun)"], ["brooksAdrenaline", "Brooks Adrenaline GTS"]],
      all: ALL
    },
    faq: [
      { q: "Yassi tovon uchun New Balance 860 v14 yaxshimi yoki Brooks Adrenaline GTS?", a: "Ikkalasi ham ortiqcha pronatsiya uchun stabil poyabzal. 860 v14 tuzilmaliroq, medial postli his va New Balance'ning kenglik obro'siga ega; Adrenaline GTS esa silliqroq va kechirimliroq seziladi. Moslik hal qiladi." },
      { q: "New Balance 860 stabil poyabzalmi?", a: "Ha. 860 New Balance'ning klassik stabil yugurish poyabzali bo'lib, medial post va Fresh Foam X amortizatsiyasidan foydalanadi." },
      { q: "Keng oyoq uchun qaysi biri yaxshiroq?", a: "Ikkala brend ham kenglik variantlari bilan tanilgan, New Balance ayniqsa. O'lchamingiz uchun taklif qilinadigan kengliklarni joriy e'londan tekshiring." },
      { q: "Bu poyabzallarda o'z ortopedik tagligimdan foydalana olamanmi?", a: "Ikkalasida ham odatda ortopedik taglikka almashtirish mumkin bo'lgan olinadigan taglik bor. E'lonni tekshiring va podiatringizdan so'rang." },
      { q: "860 v14 ni kiyib ko'rganmisiz?", a: "Yo'q. Bu tadqiqotga asoslangan: ishlab chiqaruvchi tavsiflari va 860 seriyasining umumiy xususiyatlaridan tuzilgan." }
    ]
  },

  /* 6 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14",
    crumbs: CRUMBS,
    crumbName: "Mizuno Wave Inspire 22 va ASICS GT-2000 14",
    date: DATE,
    title: "Mizuno Wave Inspire 22 va ASICS GT-2000 14: yassi tovon",
    description: "Yassi tovon uchun Mizuno Wave Inspire 22 yoki ASICS GT-2000 14? Tayanch, his, moslik va har bir kundalik stabil poyabzal kimga mosligi bo'yicha tahlil.",
    eyebrow: EYEBROW,
    h1: "Mizuno Wave Inspire 22 va ASICS GT-2000 14: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Ikkalasi ham gumbazi ichkariga cho'kadigan yuguruvchilar uchun kundalik stabil poyabzal. ASICS GT-2000 14 yassi tovonli ko'pchilik uchun tanishroq, silliqroq yuradigan tanlov; Mizuno Wave Inspire 22 esa oyoq ostida qattiqroq, tuzilmaliroq hisni yoqtirsangiz yaxshi muqobil. Bu sahifa uchun hech biri kiyib sinab ko'rilmagan, shuning uchun uni laboratoriya natijasi emas, tadqiqot deb biling.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>ASICS GT-2000 14 ni tanlang,</strong> agar birinchi yugurishdanoq tabiiy seziladigan, yurish va tik turish uchun ham yaroqli, keng tavsiya etiladigan muvozanatli stabil poyabzal kerak bo'lsa.</li>
          <li><strong>Mizuno Wave Inspire 22 ni tanlang,</strong> agar qattiqroq, mahkamroq yurishni afzal ko'rsangiz va ichkariga cho'kishga qarshilik qilish uchun oraliq taglikka o'rnatilgan plastina g'oyasi yoqsa.</li>
          <li><strong>Ikkalasi ham</strong> to'g'ri tanlov emas, agar sizga gumbaz cho'kishini jiddiy nazorat qilish (<a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> ga qarang) yoki maksimal yumshoqlik (<a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> ga qarang) kerak bo'lsa.</li>
        </ul>
        <p><strong>Bu sahifa qanday tayyorlangan:</strong> bu tadqiqotga asoslangan taqqoslash, ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining umumiy xususiyatlaridan tuzilgan. Men ikkalasini ham kiymaganman va asoslay olmaydigan ballar yoki o'lchovlarni keltirmayman.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "Mizuno Wave Inspire 22", "ASICS GT-2000 14"], [
  ["Turkum", "Kundalik stabil poyabzal", "Kundalik stabil poyabzal"],
  ["Tayanch usuli", "Oraliq tagliqdagi Wave plastinasi", "ASICS yo'naltiruvchi tuzilmasi (LITETRUSS uslubidagi tayanch)"],
  ["Odatiy his", "Qattiqroq, tuzilmaliroq", "<strong>Silliqroq, kengroq muvozanatli</strong>"],
  ["Yengil va o'rtacha ortiqcha pronatsiya uchun yaxshi", "Ha", "Ha"],
  ["Eng yaxshi foydalanish", "Yugurish, zal, yurish", "<strong>Yugurish, yurish, tik turish</strong>"],
  ["Kengliklar", "Joriy variantlarni e'londan tekshiring", "Joriy variantlarni e'londan tekshiring"]
])}
        <p class="muted">Faqat sifat jihatidan taqqoslash. Modellar har yili o'zgaradi, shuning uchun buyurtma berishdan oldin kenglik va o'lcham variantlarini joriy e'londan tekshiring.</p>`
      },
      {
        id: "support", h2: "Har biri yassi oyoqni qanday qo'llab-quvvatlaydi",
        html: `        <p><strong>Wave Inspire 22</strong> Mizuno'ning Wave plastinasiga tayanadi: bu oraliq taglik orasiga joylashtirilgan shakllangan qatlam. G'oya ichki chetda katta qattiq post qo'ymasdan tuzilma qo'shish va zarbani yoyishdir. Amalda shunday qurilgan poyabzallar qattiq va biroz sakrovchi seziladi, ba'zilar esa ularni yo'lda juda barqaror deb topadi.</p>
        <p><strong>GT-2000 14</strong> ASICS'ning stabil oilasiga kiradi. Uning tayanchi bitta qattiq xanjardan emas, o'rta qism atrofidagi yo'naltiruvchi tuzilmadan keladi, maqsad esa asta-sekin, kechirimli tuzatish. Shuning uchun ham GT-2000 modellari ko'pincha odamlar sinab ko'rgan birinchi stabil poyabzal bo'ladi. Umuman ortiqcha pronatsiyangiz bor-yo'qligiga ishonchingiz komil bo'lmasa, <a href="/guides/supination-vs-overpronation/">supinatsiya va ortiqcha pronatsiya</a> qo'llanmamiz buni qanday bilishni tushuntiradi.</p>
        <p>Bu turkum nega mavjudligini kengroq tushunish uchun <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzallar</a> maqolasini o'qing.</p>`
      },
      {
        id: "feel", h2: "Yurish hissi, moslik va kundalik kiyish",
        html: `        <p>Mizuno ikkalasidan ko'ra "bog'langanroq" seziladi deb kuting: kamroq yumshoqlik, ko'proq teskari aloqa. Agar yerni sezishni yoqtirsangiz va par kabi yumshoq poyabzal istamasangiz, bu sizga mos. ASICS odatda silliqroq va neytralroq seziladi: tayanch kerak bo'lganda bor, lekin o'zini ko'rsatmaydi.</p>
        <p>Moslik shaxsiy masala. Mizuno biroz aniqroq, torroq seziladigan o'rta qism bilan obro' qozongan, ASICS esa o'xshash o'lchamlarda ko'pincha biroz kengroq seziladi, lekin bu versiyaga qarab farq qiladi. Agar oyog'ingiz keng bo'lsa, buyurtma berishdan oldin har bir e'londagi kengliklarni tekshiring va <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon qo'llanmasi</a> hamda <a href="/shoe-width-chart/">poyabzal kengligi jadvalini</a> o'qing.</p>
        <p>Yassi tovonlarda gumbaz kun davomida ko'proq yassilanadi, shuning uchun poyabzalni tushdan keyin kechroq o'lchab ko'ring. Qulay turadigan moslikni tanlash bo'yicha maslahatlar uchun <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a> maqolasini ko'ring.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Eng ishonchli birinchi stabil poyabzalni istasangiz", "<strong>ASICS GT-2000 14</strong>"],
  ["Qattiq, javob beruvchi, kam yumshoq yurishni yoqtirsangiz", "<strong>Mizuno Wave Inspire 22</strong>"],
  ["Asosan ishda yursangiz yoki tik tursangiz", "<strong>ASICS GT-2000 14</strong>"],
  ["Oyog'ingiz tor yoki o'rtacha bo'lib, mahkam moslikni istasangiz", "<strong>Mizuno Wave Inspire 22</strong>"],
  ["Oyog'ingiz keng bo'lsa", "Ikkalasidagi kengliklarni tekshiring; e'lonlarni solishtiring"]
])}
        <p>Yassi tovonli ko'pchilik odam uchun ikkala poyabzalda ham gumbazni qo'llab-quvvatlovchi taglik foydali bo'ladi; <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi tagliklarga</a> qarang. Turkumni kengroq ko'rish uchun <a href="/best-running-shoes-flat-feet/">yassi tovon uchun eng yaxshi yugurish poyabzallari</a> va <a href="/shoe-finder/">poyabzal tanlagichni</a> ko'ring.</p>
        <p>Yana e'tiborga loyiq yaqin taqqoslashlar: <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14/">Brooks Adrenaline GTS va ASICS GT-2000 14</a> hamda <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 va Saucony Hurricane 25</a>. <a href="/guides/is-asics-gt-2000-14-good-for-flat-feet/">GT-2000 14 yassi tovon uchun yaxshimi?</a> qo'llanmasi ASICS haqida chuqurroq ma'lumot beradi.</p>`
      },
      {
        id: "pain", h2: "Og'riq va tibbiy maslahat haqida eslatma",
        html: `        <p>Poyabzal yassi tovonni qulayroq qilishi mumkin, lekin oyoq, to'piq yoki tizza og'rig'ini davolamaydi. Og'riq davom etsa yoki kuchaysa, shish bo'lsa yoki tuzilmaviy muammodan shubhalansangiz, podiatr yoki fizioterapevtga murojaat qiling. Bu yerdagi hech narsa tibbiy maslahat emas.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["mizunoInspire22Men", "Mizuno Inspire 22 (erkaklar uchun)"], ["mizunoInspire22Women", "Mizuno Inspire 22 (ayollar uchun)"], ["asicsGt2000Men", "ASICS GT-2000 14 (erkaklar uchun)"], ["asicsGt2000Women", "ASICS GT-2000 14 (ayollar uchun)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Mizuno Wave Inspire 22 yassi tovon uchun yaxshimi?", a: "Bu gumbazi ichkariga cho'kadigan yuguruvchilar uchun yaratilgan stabil poyabzal, shuning uchun yengil va o'rtacha yassi tovon uchun o'rinli tanlov, ayniqsa qattiqroq, tuzilmali yurishni yoqtirsangiz. Men uni kiymaganman, shuning uchun moslik va kenglikni e'londan tekshiring." },
      { q: "ASICS GT-2000 14 yassi tovon uchun yaxshimi?", a: "Ha, u yassi tovon uchun eng ko'p tavsiya etiladigan stabil poyabzallardan biri, chunki uning tayanchi keskin emas, asta-sekin ishlaydi. Ko'pchilik uchun bu xavfsiz boshlang'ich nuqta." },
      { q: "Qaysi biri amortizatsiyaliroq?", a: "Ikkalasi ham maksimal amortizatsiyali poyabzal emas. Mizuno qattiqroq va javob beruvchiroq seziladi; ASICS silliqroq. Yumshoqlik ustuvor bo'lsa, Hoka Bondi yoki Hoka Gaviota 5 ni solishtiring." },
      { q: "Menga baribir taglik kerakmi?", a: "Har doim ham emas. Yassi tovonli ba'zi odamlar faqat stabil poyabzalda ham qulay bo'ladi; boshqalar qo'shimcha tayanch uchun gumbazni qo'llab-quvvatlovchi taglik qo'shadi. Avval poyabzalni sinab ko'ring." },
      { q: "Yurish uchun qaysi biri yaxshiroq?", a: "Ikkalasi ham yurish uchun yaroqli. ASICS odatda kun bo'yi uchun tabiiyroq tanlov seziladi, lekin moslik brenddan muhimroq." }
    ]
  },

  /* 7 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/hoka-arahi-9-vs-hoka-gaviota-5",
    crumbs: CRUMBS,
    crumbName: "Hoka Arahi 9 va Hoka Gaviota 5",
    date: DATE,
    title: "Hoka Arahi 9 va Hoka Gaviota 5: yassi tovon uchun qaysi?",
    description: "Yassi tovon uchun Hoka Arahi 9 va Hoka Gaviota 5: yengil stabil poyabzal va yumshoqroq, tayanchliroq poyabzal. Kimga qaysi biri mosligi, yonma-yon jadval bilan.",
    eyebrow: EYEBROW,
    h1: "Hoka Arahi 9 va Hoka Gaviota 5: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Ikkalasi ham Hoka'ning stabil poyabzallari, lekin turli odamlar uchun yaratilgan. Arahi 9 yengilroq, tezroq, kundalik kiyishga qulayroq variant; Gaviota 5 esa yumshoqroq, tayanchliroq bo'lib, ko'proq masofa va qattiq polda maksimal qulaylik istaydiganlarga mo'ljallangan. Men ikkalasini ham kiymaganman, shuning uchun bu tadqiqotga asoslangan taqqoslash.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Hoka Arahi 9 ni tanlang,</strong> agar yugurish, fitnes uchun yurish va kundalik kiyish uchun yengilroq poyabzalda yumshoq stabillik kerak bo'lsa.</li>
          <li><strong>Hoka Gaviota 5 ni tanlang,</strong> agar oyoqda o'tadigan uzoq kunlar uchun ko'proq amortizatsiya va tuzilmaliroq, ishonchli his kerak bo'lsa yoki gumbazlaringiz sezilarli cho'ksa.</li>
        </ul>
        <p><strong>Halol eslatma:</strong> men ikkalasini ham kiymaganman. Taqqoslash Hoka'ning tavsiflari va har bir seriyaning umumiy xususiyatlaridan olingan (Arahi: J-Frame; Gaviota: H-Frame). Bu yerda vazn, tagligi balandligi yoki ko'tarilish farqini keltirmayman; ularni joriy e'londan tekshiring.</p>`
      },
      {
        id: "table", h2: "Bir qarashda",
        html: `${table(["", "Hoka Arahi 9", "Hoka Gaviota 5"], [
  ["Turkum", "Yengil stabil poyabzal", "Amortizatsiyali, tuzilmaliroq stabil poyabzal"],
  ["Tayanch ramkasi", "J-Frame", "H-Frame"],
  ["Umumiy his", "<strong>Yengilroq, chaqqonroq</strong>", "Yumshoqroq, yerga mahkamroq"],
  ["Tayanch darajasi", "Yengildan o'rtachagacha", "<strong>O'rtachadan qattiqqacha</strong>"],
  ["Amortizatsiya", "O'rtacha yumshoq", "<strong>Yumshoqroq, ko'proq</strong>"],
  ["Eng yaxshi foydalanish", "Yugurish va kundalik kiyish", "Uzoq smenalar, yurish, sekin yugurish"],
  ["Do'kon oynasidagi havolalar", "Erkaklar", "Erkaklar va ayollar"]
])}
        <p class="muted">Sifat jihatidan, Hoka har bir seriyani qanday taqdim etishiga asoslangan. Joriy kengliklarni e'lonlardan tekshiring.</p>`
      },
      {
        id: "frames", h2: "J-Frame va H-Frame",
        html: `        <p>Eng katta farq ko'pik emas, tayanch tuzilmasida. Arahi'dagi Hoka'ning <strong>J-Frame</strong> tuzilmasi poyabzalning ichki tomonini "J" shaklida o'rab, poyabzalni og'ir yoki qattiq qilmasdan ichki tomonda yo'naltirish beradi. Bu yumshoq yondashuv va u yengildan o'rtachagacha ichkariga aylanadigan yassi tovonlarga mos.</p>
        <p>Gaviota'dagi <strong>H-Frame</strong> esa ko'proq seziladigan, o'rab oluvchi tuzilma bo'lib, o'rta qism va poshnada ichkariga aylanishga qarshilik qilishga yordam beradi. U barqarorlik va mahkamroq hissni qo'shadi, gumbazi sezilarli cho'kkan ko'pchilik buni afzal ko'radi. Evaziga poyabzal biroz salmoqliroq seziladi.</p>
        <p>Bu tizimlar nima uchun kerakligini eslatib o'tish uchun <a href="/guides/stability-vs-neutral-vs-motion-control/">stabil, neytral va harakatni nazorat qiluvchi poyabzallar</a> maqolasiga qarang.</p>`
      },
      {
        id: "cushion", h2: "Amortizatsiya va kundalik qulaylik",
        html: `        <p>Gaviota juftlikdan yumshoqroq, amortizatsiyaliroq; agar qattiq polda soatlab tik tursangiz yoki yursangiz, shuni ko'rib chiqing. Bu muvozanat haqidagi kengroq fikrimiz <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> maqolasida.</p>
        <p>Arahi'da ko'pik kamroq va his yengilroq, ko'p yuguruvchilar buni yoqtiradi, u universal poyabzal sifatida ham yaxshi ishlaydi. Ruhan u <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> ga yaqinroq; bu taqqoslash uchun <a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Hoka Arahi 9 va Brooks Adrenaline GTS</a> sahifasiga qarang. Gaviota'ning Brooks qatoridagi eng yaqin raqibi Beast: <a href="/comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24/">Hoka Gaviota 5 va Brooks Beast GTS 24</a> ni ko'ring.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Yengildan o'rtachagacha ortiqcha pronatsiyaga ega bo'lib, yengil poyabzal istasangiz", "<strong>Hoka Arahi 9</strong>"],
  ["Gumbazingiz sezilarli cho'kib, ishonchli hisni istasangiz", "<strong>Hoka Gaviota 5</strong>"],
  ["Masofangizning ko'pini yugursangiz", "<strong>Hoka Arahi 9</strong>"],
  ["Kun bo'yi qattiq polda tik tursangiz yoki yursangiz", "<strong>Hoka Gaviota 5</strong>"],
  ["Eng yumshoq qo'nishni istasangiz", "<strong>Hoka Gaviota 5</strong>"],
  ["Oraliqda turib, ikkilansangiz", "Avval Arahi ni sinab ko'ring; kerak bo'lsa yuqoriga o'ting"]
])}
        <p>Agar buning o'rniga neytral, amortizatsiyaliroq poyabzal istasangiz, odatdagi boshlang'ich nuqta <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>. Tanlashda ko'proq yordam uchun <a href="/shoe-finder/">poyabzal tanlagichni</a> sinab ko'ring yoki <a href="/guides/running-with-flat-feet/">yassi tovon bilan yugurish</a> haqida o'qing. <a href="/guides/is-hoka-arahi-9-good-for-flat-feet/">Arahi 9 yassi tovon uchun yaxshimi?</a> qo'llanmasi yengilroq modelni chuqurroq ko'rib chiqadi.</p>`
      },
      {
        id: "fit", h2: "O'lcham, kenglik va moslik",
        html: `        <p>Hoka o'lchamlari model va versiyaga qarab farq qiladi, shuning uchun aniq moslik tafsilotlarini da'vo qilmayman. Siz nima qila olasiz: joriy e'londa qaysi kengliklar borligini tekshiring, <a href="/shoe-width-chart/">poyabzal kengligi jadvali</a> bilan solishtiring va eng uzun barmog'ingiz oldida bosh barmoq kengligicha joy qoldiring. Oyog'ingiz keng bo'lsa, <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon qo'llanmamizda</a> ko'rib chiqiladigan variantlar bor.</p>
        <p>Bu umumiy ma'lumot, tibbiy maslahat emas. Davomli oyoq yoki tizza og'rig'i podiatr yoki fizioterapevtga murojaat qilishga arziydi.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaArahi9", "Hoka Arahi 9 (erkaklar uchun)"], ["hokaGaviota5Men", "Hoka Gaviota 5 (erkaklar uchun)"], ["hokaGaviota5Women", "Hoka Gaviota 5 (ayollar uchun)"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun Hoka Arahi 9 yaxshimi yoki Gaviota 5?", a: "Gaviota 5 ikkalasidan ko'ra tayanchliroq va amortizatsiyaliroq, shuning uchun sezilarli gumbaz cho'kishi va qattiq polda uzoq kunlar uchun mos. Arahi 9 yengilroq va yumshoqroq, yengildan o'rtachagacha ortiqcha pronatsiya va yugurishga mos." },
      { q: "Yugurish uchun qaysi biri yaxshiroq?", a: "Ko'pchilik yuguruvchilar uchun yengilroq Arahi 9 yaxshiroq mos keladi. Agar ko'proq amortizatsiya yoqsa, Gaviota 5 sekin yoki uzoq yugurishlarda ishlashi mumkin." },
      { q: "Kun bo'yi tik turish uchun qaysi biri yaxshiroq?", a: "Gaviota 5, chunki u amortizatsiyaliroq va tuzilmaliroq variant." },
      { q: "J-Frame va H-Frame o'rtasida qanday farq bor?", a: "J-Frame yengilroq, yumshoqroq ichki tayanch; H-Frame esa qattiqroq, mahkamroq stabillik hissini beradigan ko'proq seziladigan tuzilma." },
      { q: "Ikkalasida ham taglik ishlata olamanmi?", a: "Odatda ha, avval zavod tagligini olib tashlasangiz. Agar poyabzalning o'zi yetarli bo'lmasa, Superfeet Green kabi gumbazni qo'llab-quvvatlovchi taglik qo'shimcha tayanch bera oladi." }
    ]
  },

  /* 8 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/hoka-arahi-9-vs-saucony-hurricane-25",
    crumbs: CRUMBS,
    crumbName: "Hoka Arahi 9 va Saucony Hurricane 25",
    date: DATE,
    title: "Hoka Arahi 9 va Saucony Hurricane 25: yassi tovon uchun",
    description: "Yassi tovon uchun Hoka Arahi 9 va Saucony Hurricane 25: yengilroq stabil poyabzal va yumshoq, tayanchli poyabzal. His, tayanch, moslik va kimga mosligini solishtiring.",
    eyebrow: EYEBROW,
    h1: "Hoka Arahi 9 va Saucony Hurricane 25: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Hoka Arahi 9 yengilroq, chaqqonroq stabil poyabzal. Saucony Hurricane 25 esa uzoq masofalar va uzoq kunlar uchun ko'proq tayanchli his beradigan, yumshoqroq, amortizatsiyaliroq poyabzal. Tezlik va kundalik ko'p qirralilik uchun Arahi ni, qulaylik va maksimal tayanch uchun Hurricane ni tanlang. Bu taqqoslash tadqiqotga asoslangan; men ikkalasini ham kiymaganman.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Hoka Arahi 9 ni tanlang,</strong> agar og'ir sezilmaydigan yumshoq tayanch kerak bo'lsa va poyabzalni yugurish, zal kunlari va umumiy kiyish uchun ishlatmoqchi bo'lsangiz.</li>
          <li><strong>Saucony Hurricane 25 ni tanlang,</strong> agar ko'proq masofa, yurish yoki tik turish uchun amortizatsiyaliroq, tayanchliroq stabil poyabzal kerak bo'lsa.</li>
        </ul>
        <p><strong>Shaffoflik:</strong> bu sahifa ishlab chiqaruvchilarning tavsiflari va har bir model seriyasining umumiy xarakteridan tuzilgan (Hoka J-Frame; Saucony medial tayanch va PWRRUN ko'pik oilasi). Bu kiyib sinash emas va men tasdiqlay olmaydigan vazn, ko'tarilish farqi yoki ballarni keltirmayman.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "Hoka Arahi 9", "Saucony Hurricane 25"], [
  ["Turkum", "Yengil stabil poyabzal", "Amortizatsiyali stabil poyabzal"],
  ["Qanday qo'llab-quvvatlaydi", "Ichki tomonda J-Frame yo'naltirishi", "PWRRUN oilasidagi ko'pik bilan medial tayanch"],
  ["His", "<strong>Yengilroq, tezroq</strong>", "Yumshoqroq, himoyaliroq"],
  ["Amortizatsiya", "O'rtacha", "<strong>Mo'lroq</strong>"],
  ["Tayanch darajasi", "Yengildan o'rtachagacha", "<strong>O'rtachadan qattiqqacha</strong>"],
  ["Eng yaxshi foydalanish", "Yugurish, kundalik kiyish", "Uzoq yugurish, yurish, tik turish"],
  ["Do'kon oynasidagi havolalar", "Erkaklar", "Erkaklar va ayollar"]
])}
        <p class="muted">Sifat jihatidan taqqoslash. O'lchamlar, kengliklar va shu versiyaning so'nggi tafsilotlarini joriy e'lonlardan tekshiring.</p>`
      },
      {
        id: "support", h2: "Tayanch: yumshoq yo'naltirish va yerga mahkamroq his",
        html: `        <p>Arahi'dagi Hoka'ning <strong>J-Frame</strong> tuzilmasi poyabzalning ichki tomonini hajm qo'shmasdan qo'llab-quvvatlaydi. Maqsad ortiqcha ichkariga aylanishga yo'l qo'ymaslik, poyabzalni esa yengil saqlash. Yengildan o'rtachagacha ortiqcha pronatsiya uchun ko'pincha shu yetarli.</p>
        <p><strong>Hurricane</strong> Saucony'ning amortizatsiyali stabil varianti. U oyoqning ichki tomonini qo'llab-quvvatlaydi va yumshoqroq, mo'lroq ko'pikdan foydalanadi, shuning uchun oyoq ostida yerga mahkamroq va himoyaliroq seziladi. Stabillik <em>va</em> yumshoq qo'nishni istaganlar ko'pincha shunga moyil bo'ladi. Agar oddiy <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> ni ko'rgan bo'lsangiz, Hurricane ni uning yumshoqroq aka-ukasi deb o'ylang.</p>
        <p>Bu turkumga yangimisiz? <a href="/guides/stability-vs-neutral-vs-motion-control/">Stabil, neytral va harakatni nazorat qiluvchi poyabzallar</a> haqidagi qo'llanmamiz farqlarni tushuntiradi.</p>`
      },
      {
        id: "daily", h2: "Kundalik foydalanish: yugurish, yurish, tik turish",
        html: `        <p><strong>Yugurish:</strong> Arahi odatda tez yugurish uchun osonroq poyabzal. Hurricane barqaror, qulay masofalarga mos. Agar boshlovchi bo'lsangiz, <a href="/guides/running-with-flat-feet/">yassi tovon bilan yugurish</a> qo'llanmamizda tezlik va poyabzal almashtirish bo'yicha maslahatlar bor.</p>
        <p><strong>Yurish va tik turish:</strong> qattiq polda Hurricane'ning qo'shimcha amortizatsiyasi afzallik. Arahi ham yaxshi ishlaydi, lekin qattiqroq, yengilroq hisni kuting. Ko'proq variantni <a href="/best-walking-shoes-flat-feet/">yassi tovon uchun eng yaxshi yurish poyabzallari</a> da solishtiring.</p>
        <p><strong>Vazn va hajm:</strong> Hurricane salmoqliroq seziladigan poyabzal; Arahi esa chaqqonroq. Ikkalasi ham <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> kabi qattiq, tuzatuvchi poyabzal emas.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Yengilroq poyabzal va yengildan o'rtachagacha tayanchni afzal ko'rsangiz", "<strong>Hoka Arahi 9</strong>"],
  ["Maksimal qulaylik va yumshoqroq qo'nishni istasangiz", "<strong>Saucony Hurricane 25</strong>"],
  ["Tezroq yugursangiz yoki zal va yo'l mashg'ulotlarini aralashtirsangiz", "<strong>Hoka Arahi 9</strong>"],
  ["Uzoq sekin yugurishlar qilsangiz yoki qattiq polda tik tursangiz", "<strong>Saucony Hurricane 25</strong>"],
  ["Bu taqqoslashda ayollarga mo'ljallangan versiya istasangiz", "<strong>Saucony Hurricane 25</strong> (ayollar havolasi bor)"]
])}
        <p>Boshqa aloqador taqqoslashlar: <a href="/comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts/">Hoka Arahi 9 va Brooks Adrenaline GTS</a>, <a href="/comparisons/hoka-arahi-9-vs-hoka-gaviota-5/">Arahi 9 va Gaviota 5</a> hamda <a href="/comparisons/asics-gt-2000-14-vs-saucony-hurricane-25/">ASICS GT-2000 14 va Saucony Hurricane 25</a>. <a href="/guides/is-hoka-arahi-9-good-for-flat-feet/">Arahi 9 yassi tovon uchun yaxshimi?</a> va <a href="/guides/is-saucony-hurricane-25-good-for-flat-feet/">Hurricane 25 yassi tovon uchun yaxshimi?</a> qo'llanmalarimiz har bir poyabzalni alohida ko'rib chiqadi.</p>`
      },
      {
        id: "fit", h2: "Moslik va amaliy jihatlar",
        html: `        <p>Har bir poyabzal uchun joriy e'londa qaysi kengliklar mavjudligini tekshiring va to'g'ri o'lchamni buyurtma qilayotganingizga ishonch hosil qilish uchun <a href="/shoe-width-chart/">poyabzal kengligi jadvalidan</a> foydalaning. Oyog'ingiz keng bo'lsa, avval <a href="/best-shoes-for-wide-flat-feet/">keng yassi tovon uchun eng yaxshi poyabzallar</a> ni o'qing.</p>
        <p>Ko'p versiyalarda ikkala poyabzalda ham olinadigan taglik bor, shuning uchun kerak bo'lsa ortopedik taglik yoki <a href="/best-insoles-for-flat-feet/">gumbazni qo'llab-quvvatlovchi taglik</a> qo'yishingiz mumkin. Bu umumiy ma'lumot, tibbiy maslahat emas; davomli og'riq bo'lsa, mutaxassisga murojaat qiling.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaArahi9", "Hoka Arahi 9 (erkaklar uchun)"], ["sauconyHurricane25Men", "Saucony Hurricane 25 (erkaklar uchun)"], ["sauconyHurricane25Women", "Saucony Hurricane 25 (ayollar uchun)"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun Hoka Arahi 9 yaxshimi yoki Saucony Hurricane 25?", a: "Hurricane 25 yumshoqroq va tayanchliroq, shuning uchun uzoq masofalar va qattiq polda yaxshiroq tanlov. Arahi 9 yengilroq va ko'p qirraliroq, yengildan o'rtachagacha ortiqcha pronatsiyaga mos." },
      { q: "Qaysi biri amortizatsiyaliroq?", a: "Saucony Hurricane 25 odatda ikkalasidan amortizatsiyaliroq." },
      { q: "Qaysi biri yengilroq?", a: "Arahi 9 odatda yengilroq seziladigan poyabzal. Aniq vaznni joriy e'londan tekshiring." },
      { q: "Ikkalasi ham ortiqcha pronatsiya uchun yaxshimi?", a: "Ikkalasi ham ortiqcha ichkariga aylanishni cheklash uchun yaratilgan stabil poyabzal. Hurricane tayanchliroq seziladi; Arahi yumshoqroq." },
      { q: "Ularni ortopedik taglik bilan kiyish mumkinmi?", a: "Odatda ha. Zavod tagligini olib tashlang va o'lchamni tanlashdan oldin ortopedik tagligingiz bilan moslikni tekshiring." }
    ]
  },

  /* 9 ------------------------------------------------------------------ */
  {
    lang: "uz",
    path: "uz/comparisons/superfeet-all-purpose-blue-vs-superfeet-green",
    crumbs: CRUMBS,
    crumbName: "Superfeet Blue va Superfeet Green",
    date: DATE,
    title: "Superfeet Blue va Green: yassi tovon uchun qaysi taglik?",
    description: "Yassi tovon uchun Superfeet All-Purpose Blue va Superfeet Green: Green ko'pchilik yassi tovonga, Blue yengil yoki moslashuvchan oyoqqa mos. Kimga qaysi biri.",
    eyebrow: EYEBROW,
    h1: "Superfeet Blue va Superfeet Green: yassi tovon uchun qaysi taglik yaxshiroq?",
    lede: "Yassi tovonli ko'pchilik odam uchun Superfeet Green yaxshiroq tanlov, chunki uning baland gumbaz profili mustahkam, tuzilmali tayanch beradi. Superfeet All-Purpose Blue esa o'rtacha gumbazli, universal taglik bo'lib, yengil yoki moslashuvchan yassi tovonga yoki yumshoqroq tayanch istaganlarga mos. Men ikkalasini ham kiymaganman, shuning uchun bu tadqiqotga asoslangan taqqoslash.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Superfeet Green ni tanlang,</strong> agar gumbazlaringiz aniq yassi yoki past bo'lsa, ortiqcha pronatsiyangiz bo'lsa yoki mustahkam tayanch istasangiz. Yassi tovonli xaridorlarning ko'pchiligiga u mos keladi.</li>
          <li><strong>Superfeet Blue ni tanlang,</strong> agar yassi tovoningiz yengil yoki moslashuvchan bo'lsa, Green juda keskin tuyulsa yoki shunchaki yumshoqroq, universal taglik istasangiz.</li>
        </ul>
        <p><strong>Bu nima va nima emas:</strong> men bu tagliklarni kiymaganman. Bu sahifa Superfeet o'z gumbaz profillarini qanday tavsiflashiga va seriya haqidagi umumiy bilimga asoslangan. Men tasdiqlay olmaydigan narxlar, qalinliklar yoki laboratoriya ko'rsatkichlarini keltirmayman.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "Superfeet All-Purpose Blue", "Superfeet Green"], [
  ["Gumbaz profili", "O'rtacha gumbaz, universal", "Baland gumbaz profili"],
  ["Tayanch hissi", "Yumshoqroq", "<strong>Qattiqroq, tuzilmaliroq</strong>"],
  ["Qaysi yassi tovonlarga eng mos", "Yengil yoki moslashuvchan", "<strong>O'rtachadan aniq ifodalanganigacha</strong>"],
  ["Birinchi kiyishdagi qulaylik", "<strong>Ko'nikish osonroq</strong>", "Bir necha kun keskin tuyulishi mumkin"],
  ["Odatiy foydalanish", "Kundalik poyabzal, umumiy qulaylik", "Krossovka, ish poyabzali, oyoqda o'tadigan uzoq kunlar"],
  ["Bizning sharhimiz", "Sharh yo'q", "<a href=\"/shoe-reviews/superfeet-green-review/\">Superfeet Green sharhi</a>"]
])}
        <p class="muted">Faqat sifat jihatidan. Ranglar va modellar vaqti-vaqti bilan yangilanadi, shuning uchun joriy mahsulot tafsilotlarini e'londan tasdiqlang.</p>`
      },
      {
        id: "why", h2: "Nega Green yassi tovon uchun asosiy tanlov",
        html: `        <p>Yassi oyoqning gumbazi past yoki cho'kkan bo'ladi, shuning uchun taglikning vazifasi bu bo'shliqni to'ldirish va oyoqni neytralroq holatda ushlab turishdir. Superfeet Green'ning mustahkam, baland gumbazi buni o'rtacha gumbazli modeldan ko'ra ishonchliroq bajaradi. Shuning uchun biz uni <a href="/shoe-reviews/superfeet-green-review/">Superfeet Green sharhida</a> ko'rib chiqdik va u <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi tagliklar</a> ro'yxatida uchraydi.</p>
        <p>Halol ogohlantirish: baland gumbaz boshida, ayniqsa ilgari gumbaz tayanchini kiymagan bo'lsangiz, oyog'ingiz ostida do'nglik kabi seziladi. Ko'pchilik birinchi hafta kuniga bir necha soatdan kiyib, asta-sekin ko'nikadi.</p>`
      },
      {
        id: "blue", h2: "Blue qachon ma'qulroq",
        html: `        <p>Blue o'rtacha gumbazli, universal model. U qattiq bosmasdan qo'llab-quvvatlaydi, shuning uchun quyidagi hollarda yaxshiroq mos keladi:</p>
        <ul>
          <li>tik turganingizda gumbazingiz faqat ozgina tushsa (moslashuvchan yassi tovon) va tovoningizni ko'tarsangiz yoki oyoq uchida tursangiz qaytib ko'tarilsa;</li>
          <li>qattiq taglikni sinab ko'rib, noqulay deb topgan bo'lsangiz;</li>
          <li>kuchli tuzatish emas, bir necha juft poyabzalda kundalik qulaylik istasangiz.</li>
        </ul>
        <p>Qaysi turdagi oyog'ingiz borligiga ishonchingiz komil emasmi? <a href="/guides/how-to-tell-if-you-have-flat-feet/">Yassi tovoningiz borligini qanday bilish mumkin</a> qo'llanmasida uyda bajariladigan oddiy tekshiruvlar bor. Agar Blue ikki hafta o'tgach juda yumshoq tuyulsa, Green ga o'tish tabiiy keyingi qadam.</p>`
      },
      {
        id: "fit", h2: "Moslik, kesish va qancha xizmat qilishi",
        html: `        <p>Ikkalasi ham o'lcham oralig'ida sotiladi va odatda poyabzalning o'z tagligiga moslab kesish kerak bo'ladi. Zavod tagligini olib tashlang, uni andoza sifatida ishlating va asta-sekin, ozgina-ozgina kesing. Poshnangiz taglikning poshna chuqurchasiga o'tirishini va barmoqlaringizga hali joy qolishini tekshiring.</p>
        <p>Tagliklar kiyilgan sari eskiradi. <a href="/guides/how-long-do-insoles-last/">Tagliklar qancha xizmat qiladi</a> qo'llanmamiz almashtirish vaqti kelganini ko'rsatuvchi belgilarni tushuntiradi. Tagliklar bilan yaxshi uyg'unlashadigan poyabzal tanlash uchun <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> hamda <a href="/guides/how-to-choose-shoes-for-flat-feet/">yassi tovon uchun poyabzalni qanday tanlash</a> maqolalariga qarang. Ko'proq variantni <a href="/best-insoles-for-flat-feet/">yassi tovon uchun eng yaxshi tagliklar</a> da ko'ring yoki boshqa tanlovlarni <a href="/compare/">taqqoslash</a> sahifasida solishtiring.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Gumbazlaringiz aniq yassi bo'lsa yoki ortiqcha pronatsiyangiz bo'lsa", "<strong>Superfeet Green</strong>"],
  ["Yassi tovoningiz yengil yoki moslashuvchan bo'lsa", "<strong>Superfeet Blue</strong>"],
  ["Qattiq poyabzalda kun bo'yi tik tursangiz yoki yursangiz", "<strong>Superfeet Green</strong>"],
  ["Hech qachon gumbaz tayanchini kiymagan bo'lsangiz", "<strong>Superfeet Blue</strong>, yoki Green ni sekin ko'nikish bilan"],
  ["Yumshoqroq, universal qulaylikni istasangiz", "<strong>Superfeet Blue</strong>"]
])}
        <p>Bu umumiy ma'lumot, tibbiy maslahat emas. Davomli poshna, gumbaz yoki tizza og'rig'i mutaxassis fikriga arziydi; ba'zi hollarda maxsus ortopedik tagliklar o'rinli bo'lishi mumkin.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["superfeetGreen", "Superfeet Green (baland gumbaz profili)"], ["superfeetBlue", "Superfeet All-Purpose Blue (o'rtacha gumbaz)"]],
      all: ["/best-insoles-for-flat-feet/", "Yassi tovon uchun eng yaxshi tagliklardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun qaysi Superfeet taglik yaxshiroq: Blue yoki Green?", a: "Ko'pchilik yassi tovon uchun Green, chunki uning baland gumbaz profili mustahkamroq tayanch beradi. Blue yengil yoki moslashuvchan yassi tovon uchun yoki yumshoqroq tayanch istaganlar uchun yaxshiroq." },
      { q: "Yassi tovon uchun Superfeet Blue yetarlimi?", a: "Yassi tovoningiz yengil yoki moslashuvchan bo'lsa, yetarli bo'lishi mumkin. Agar gumbazingiz past va cho'kayotgan bo'lsa yoki og'riq sezsangiz, odatda Green yaxshiroq tanlov." },
      { q: "Superfeet Green juda baland tuyulmaydimi?", a: "Birinchi bir necha kun shunday bo'lishi mumkin. Boshida bir vaqtning o'zida bir necha soatdan kiyish oyoqlaringizning ko'nikishiga yordam beradi." },
      { q: "Ularni istalgan poyabzalda ishlata olamanmi?", a: "Olinadigan tagligi bor ko'pchilik poyabzalda ha. Ularni kesish va poshnangiz hamon mahkam o'tirishini tekshirish kerak bo'lishi mumkin." },
      { q: "Menga stabil poyabzal ham kerakmi?", a: "Shart emas. Ba'zi odamlar neytral poyabzalda taglik ishlatadi; boshqalari uni stabil poyabzal bilan birga kiyadi. Qanday qaror qilishni stabil va neytral poyabzallar haqidagi qo'llanmamizdan ko'ring." }
    ]
  },

  /* 10 ----------------------------------------------------------------- */
  {
    lang: "uz",
    path: "uz/comparisons/hoka-ora-recovery-slide-3-vs-oofos-ooahh",
    crumbs: CRUMBS,
    crumbName: "Hoka Ora Recovery Slide 3 va OOFOS OOahh",
    date: DATE,
    title: "Hoka Ora Recovery Slide 3 va OOFOS OOahh: yassi tovon",
    description: "Yassi tovon uchun Hoka Ora Recovery Slide 3 va OOFOS OOahh: ikki tiklanish shippagi gumbaz hissi, amortizatsiya, moslik va kimga mosligi bo'yicha, jadval bilan.",
    eyebrow: EYEBROW,
    h1: "Hoka Ora Recovery Slide 3 va OOFOS OOahh: yassi tovon uchun qaysi tiklanish shippagi yaxshiroq?",
    lede: "Ikkalasi ham yugurishdan yoki uzoq kundan keyin charchagan oyoqlar uchun amortizatsiyali tiklanish shippaklari (slide). Agar gumbaz konturi ko'zga tashlanishini istasangiz, biz avval OOFOS OOahh ni tavsiya qilardik, chunki uning oyoq osti qismi gumbaz atrofida shakllangan. Hoka Ora Recovery Slide 3 esa qalinroq, rocker shaklli, amortizatsiyaliroq seziladigan shippak. Men ikkalasini ham kiymaganman, shuning uchun bu kiyib sinash emas, tadqiqot.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>OOFOS OOahh ni tanlang,</strong> agar gumbaz konturi siz uchun eng muhim bo'lsa. Gumbazga qarab shakllanadigan shippak istaganlar orasida u ko'proq tanilgan variant.</li>
          <li><strong>Hoka Ora Recovery Slide 3 ni tanlang,</strong> agar butun oyoq ostida yumshoq ko'pik uyumiday seziladigan qalin, amortizatsiyali, rocker uslubidagi shippak istasangiz.</li>
        </ul>
        <p><strong>Halollik haqida eslatma:</strong> men ikkala shippakni ham kiymaganman. Bu ishlab chiqaruvchilarning tavsiflari va har bir seriya haqidagi umumiy bilimga asoslangan. Men qalinlik, vazn yoki narxlarni keltirmayman.</p>`
      },
      {
        id: "table", h2: "Yonma-yon",
        html: `${table(["", "Hoka Ora Recovery Slide 3", "OOFOS OOahh"], [
  ["Turi", "Amortizatsiyali tiklanish shippagi", "Tiklanish shippagi"],
  ["Oyoq osti g'oyasi", "Rocker shaklidagi qalin ko'pik", "Gumbaz atrofida shakllangan OOfoam oyoq osti"],
  ["Gumbaz hissi", "Yumshoqroq, kamroq aniq", "<strong>Aniqroq gumbaz konturi</strong>"],
  ["Oyoq ostidagi his", "<strong>Qalinroq, amortizatsiyaliroq</strong>", "Yumshoq, lekin shakllangan"],
  ["Tasma uslubi", "Ochiq shippak", "Ochiq shippak"],
  ["Eng yaxshi foydalanish", "Yugurishdan va smenadan keyin dam olish", "Tiklanish va gumbaz qulayligi"],
  ["Bizning sharhimiz", "Sharh yo'q", "<a href=\"/shoe-reviews/oofos-ooahh-review/\">OOFOS OOahh sharhi</a>"]
])}
        <p class="muted">Sifat jihatidan taqqoslash. Modellar yangilanadi, shuning uchun o'lcham va o'lcham bo'yicha eslatmalarni joriy e'londan tekshiring.</p>`
      },
      {
        id: "arch", h2: "Shippakdagi gumbaz tayanchi: nimani kutish kerak",
        html: `        <p>Real bo'lgan yaxshi. Shippak tiklanish mahsuloti, stabil poyabzal emas. Qattiq poyabzalda soatlab yurgandan keyin u ajoyib seziladi, lekin tuzilmali krossovka kabi ortiqcha pronatsiyani nazorat qilmaydi. <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh sharhimiz</a> uning gumbaz konturi qanday sezilishini batafsil ko'rib chiqadi.</p>
        <p>OOahh'ning oyoq osti qismi gumbazni o'rab turish uchun shakllangan, past gumbazlilarning ko'pchiligi buni qulay deb topadi. Ora Recovery Slide 3 esa oyoqdagi bosimni kamaytirish uchun qalin, yumshoq ko'pik va rocker profiliga tayanadi, lekin uning oyoq osti qismi unchalik aniq konturga ega emas. Agar gumbazlaringiz juda yassi bo'lsa va shu shaklni istasangiz, OOFOS yaqinroq mos keladi. Agar shunchaki eng yumshoq, eng qalin shippakni istasangiz, Hoka yaxshiroq tuyulishi mumkin.</p>`
      },
      {
        id: "use", h2: "Aslida qanday ishlatasiz",
        html: `        <ul>
          <li><strong>Yugurish yoki zal mashg'ulotidan keyin:</strong> ikkalasi ham ishlaydi; qalinroq Hoka erkalovchiroq, OOFOS esa tayanchliroq seziladi.</li>
          <li><strong>Uy atrofida:</strong> yassi tovonli ko'p odamlar noqulay deb topadigan qattiq polda yalang oyoq yurishga yaxshi muqobil.</li>
          <li><strong>Qisqa ishlar:</strong> qisqa chiqishlar uchun yaxshi, lekin ochiq shippaklarda poshna tasmasi yo'q va ular uzoq yurish uchun mo'ljallanmagan. Buning uchun <a href="/best-walking-shoes-flat-feet/">yassi tovon uchun eng yaxshi yurish poyabzallari</a> ga qarang.</li>
          <li><strong>Issiq havoda kiyish:</strong> uzoqroq kiyish uchun tasmali sandal istasangiz, <a href="/best-sandals-for-flat-feet/">yassi tovon uchun eng yaxshi sandallar</a> va <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona sharhini</a> o'qing.</li>
        </ul>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `${table(["Agar siz...", "Tanlov"], [
  ["Aniq gumbaz konturini istasangiz", "<strong>OOFOS OOahh</strong>"],
  ["Eng qalin, eng yumshoq hisni istasangiz", "<strong>Hoka Ora Recovery Slide 3</strong>"],
  ["Oyog'ingiz juda yassi bo'lib, yumshoq ko'pikni shaklsiz deb topsangiz", "<strong>OOFOS OOahh</strong>"],
  ["Yugurishdan yoki uzoq smenadan charchagan bo'lsangiz", "Ikkalasi ham mos; gumbaz afzalligingizga qarab tanlang"],
  ["Uzoq yurish uchun biror narsa istasangiz", "Hech biri; tayanchli poyabzal yoki tasmali sandal tanlang"]
])}
        <p>Ko'proq variantni <a href="/guides/best-recovery-sandals-and-slides-for-flat-feet/">yassi tovon uchun eng yaxshi tiklanish sandallari va shippaklari</a> qo'llanmamizda solishtiring yoki <a href="/best-sandals-for-flat-feet/">yassi tovon uchun eng yaxshi sandallar</a> va <a href="/comparisons/">barcha taqqoslashlarni</a> ko'ring. Kunning qolgan qismi uchun shippaklarni munosib stabil poyabzal bilan birlashtiring; <a href="/best-shoes-for-flat-feet/">yassi tovon uchun eng yaxshi poyabzallar</a> va <a href="/shoe-finder/">poyabzal tanlagichga</a> qarang.</p>`
      },
      {
        id: "fit", h2: "O'lcham va parvarish",
        html: `        <p>Ko'pikli shippaklar ko'pincha odatdagi poyabzal o'lchamingizga aynan mos kelmaydigan o'lchamlarda sotiladi va ba'zilari uniseks. Joriy e'londagi o'lcham jadvalini tekshiring va o'lchamlar orasida qolsangiz, poshnangiz va barmoqlaringizning qanchasi chetdan chiqib turishini xohlashingizni o'ylab ko'ring. <a href="/shoe-width-chart/">Poyabzal kengligi jadvalimiz</a> oyoq uzunligi va kengligini aniqlashda yordam beradi. Bu umumiy ma'lumot, tibbiy maslahat emas; davomli oyoq og'rig'ini mutaxassis tekshirishi kerak.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaOraSlide3", "Hoka Ora Recovery Slide 3"], ["oofosOoahh", "OOFOS OOahh"]],
      all: ["/best-sandals-for-flat-feet/", "Yassi tovon uchun eng yaxshi sandallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun qaysi biri yaxshiroq: Hoka Ora Recovery Slide 3 yoki OOFOS OOahh?", a: "Aniq gumbaz shakli uchun OOFOS OOahh. Qalin, yumshoq amortizatsiya uchun Hoka Ora Recovery Slide 3. Ikkalasi ham tiklanish shippagi, stabil poyabzal emas." },
      { q: "Ikkalasida ham uzoq masofa yura olamanmi?", a: "Ular buning uchun mo'ljallanmagan. Ular tiklanish va qisqa kiyish uchun eng yaxshi. Uzoqroq yurish uchun tayanchli poyabzal yoki tasmali sandal tanlang." },
      { q: "Ulardan biri ortiqcha pronatsiyani nazorat qiladimi?", a: "Yo'q. Shippaklar oyoqni yumshatadi va dam oldiradi, lekin stabil poyabzal tuzilmasini bermaydi." },
      { q: "Yugurishdan keyin yaxshimi?", a: "Ha, asosiy maqsadi shu. Ko'pchilik yugurishdan yoki uzoq smenadan keyin ularni kiyishni yoqtiradi." },
      { q: "Ularni uy poyabzali sifatida ishlatsam bo'ladimi?", a: "Ha. Amortizatsiyali shippaklar qattiq polda yalang oyoq yurishga keng tarqalgan muqobil." }
    ]
  }
];

module.exports = { PAGES };
