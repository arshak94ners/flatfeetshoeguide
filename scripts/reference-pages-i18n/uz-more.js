/*
 * Uzbek (Latin script) translations of the guides in
 * scripts/reference-pages-guides2.js and the last two comparisons in
 * scripts/reference-pages-compare.js. Built by scripts/gen-reference-pages.js.
 */
"use strict";

const { DATE, SRC, CHOOSE_SHOES_SOURCES } = require("../reference-shared");
const { scoreTable } = require("../reference-tables");

const GUIDE_CRUMBS = [{ name: "Qo'llanmalar", path: "uz/guides/" }];
const GUIDE_EYEBROW = "Yassi tovon akademiyasi";

const CMP_CRUMBS = [{ name: "Taqqoslashlar", path: "uz/comparisons/" }];
const CMP_EYEBROW = "Taqqoslash";
const SHOP_H2 = "Joriy narxlarni tekshiring";

const ROWS = ["Stabillik", "Amortizatsiya", "Keng oyoqqa moslik", "Narx-sifat", "Chidamlilik", "Umumiy"];
const SCORES_NOTE = `        <p class="muted">Ballar 10 ballik shkalada berilgan va to'liq sharhlarimizdan olingan; har bir mahsulot bir xil usulda baholanadi (<a href="/shoe-database/">qanday baholaymiz</a>). Har bir qatordagi yuqoriroq ball qalin harf bilan ajratilgan.</p>`;

const PAGES = [
  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/how-to-choose-shoes-for-flat-feet",
    crumbs: GUIDE_CRUMBS,
    crumbName: "Yassi tovon uchun poyabzal tanlash",
    date: "2026-12-22",
    title: "Yassi tovon uchun poyabzal tanlash: 10 bandli ro'yxat",
    description: "Yassi tovon uchun poyabzalda nimaga qarash kerak: poshna qopqog'i, o'rta taglik, kenglik, drop, ichki taglik, moslik, do'kon testlari va xatolar.",
    eyebrow: GUIDE_EYEBROW,
    h1: "Yassi tovon uchun poyabzalni qanday tanlash kerak: 10 bandli tekshiruv ro'yxati",
    lede: "Yassi tovon uchun yaxshi poyabzal ortopedik ko'rinishi shart emas. Ularning barchasida istalgan do'konda ikki daqiqada tekshirsa bo'ladigan bir nechta umumiy xususiyat bor. Sotib olishdan oldin shu ro'yxatdan foydalaning, shunda javonning eng orqasida qolib ketadigan juftlarning ko'pchiligidan qochasiz.",
    sections: [
      {
        id: "checklist", h2: "10 bandli tekshiruv ro'yxati",
        html: `        <ol>
          <li><strong>Qattiq poshna qopqog'i.</strong> Poshnaning orqa qismini siqing. U shaklini saqlashi kerak. Yumshoq poshna yassi oyoqning ichkariga aylanishiga yo'l qo'yadi.</li>
          <li><strong>Buralishga chidamlilik.</strong> Poyabzalni poshna va tumshug'idan ushlab, kir siqqandek burang. U buralishga qarshilik qilishi kerak.</li>
          <li><strong>O'rtasidan emas, barmoqlar joyidan bukiladi.</strong> Tumshug'ini yuqoriga bosing. Poyabzal barmoqlaringiz bukiladigan joyda bukilishi, gumbaz ostida esa qattiq qolishi kerak.</li>
          <li><strong>Keng, stabil asos.</strong> Orqadan qarang: taglik ustki qismning poshnasidan tor emas, kamida unga teng kenglikda bo'lishi kerak.</li>
          <li><strong>Ichki tomonda tayanch,</strong> agar ortiqcha pronatsiyangiz bo'lsa: o'rta taglikning qattiqroq qismi, yo'naltiruvchi relslar yoki stabilizator. <a href="/guides/stability-vs-neutral-vs-motion-control/">Stabillik, neytral va harakat nazorati poyabzallari</a> sahifasini ko'ring.</li>
          <li><strong>To'g'ri kenglik.</strong> Yassi oyoqlar ko'pincha kengroq bo'ladi. O'lchang va uzunroq o'lcham emas, kerakli kenglikni oling. <a href="/shoe-width-chart/">Poyabzal kengligi jadvalidan</a> foydalaning.</li>
          <li><strong>Keng barmoqlar qismi.</strong> Barmoqlaringiz yon devorlarga tegmasdan yoyilishi kerak.</li>
          <li><strong>Olinadigan ichki taglik.</strong> Kerak bo'lsa, keyinroq gumbaz tayanchini qo'shishingiz uchun.</li>
          <li><strong>Yuzangizga yetarli amortizatsiya,</strong> tayanch o'rniga emas, uning ustiga. <a href="/guides/arch-support-vs-cushioning/">Gumbaz tayanchi va amortizatsiya</a> sahifasini ko'ring.</li>
          <li><strong>Birinchi kiyishdanoq qulay.</strong> Tayanchli poyabzal do'konda og'ritmasligi kerak. "Kiyila-kiyila o'rganib ketadi" degan gap yassi tovonda kamdan-kam to'g'ri chiqadi.</li>
        </ol>`
      },
      {
        id: "fit", h2: "To'g'ri moslikka erishish",
        html: `        <ul>
          <li><strong>Kunning oxirida xarid qiling</strong> va odatda kiyadigan paypog'ingizni kiying. Oyoqlar shishadi, yassi oyoqlar esa yuk ostida uzayadi.</li>
          <li><strong>Ikkala oyog'ingizni</strong> tik turgan holda o'lchang va kattarog'iga qarab tanlang. <a href="/guides/how-to-measure-your-feet/">Oyoqni qanday o'lchash</a> sahifasini ko'ring.</li>
          <li><strong>Eng uzun barmog'ingiz oldida taxminan bosh barmoq kengligida</strong> (1 dan 1,5 sm gacha) joy qoldiring.</li>
          <li><strong>Ortopedik tagligingizni olib keling</strong> va poyabzalni u bilan kiyib ko'ring.</li>
          <li><strong>Bir necha daqiqa yuring, yugurish poyabzali bo'lsa, yengil yuguring ham.</strong> Poshnangiz sirpanayotganini yoki gumbaz tayanchsiz qolayotganini kuzating.</li>
        </ul>`
      },
      {
        id: "by-activity", h2: "Poyabzalni faoliyatingizga moslang",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead><tr><th scope="col">Faoliyat</th><th scope="col">Nimaga ustuvorlik berish kerak</th><th scope="col">Shu yerdan boshlang</th></tr></thead>
            <tbody>
              <tr><td><strong>Yugurish</strong></td><td>Stabillik, amortizatsiya, mahkam poshna</td><td><a href="/best-running-shoes-flat-feet/">Yugurish poyabzallari</a></td></tr>
              <tr><td><strong>Yurish</strong></td><td>Stabil asos, rocker yoki egiluvchan old qism</td><td><a href="/best-walking-shoes-flat-feet/">Yurish poyabzallari</a></td></tr>
              <tr><td><strong>Ishda tik turish</strong></td><td>Keng asos, amortizatsiya, sirpanishga chidamlilik</td><td><a href="/best-work-shoes-flat-feet/">Ish poyabzallari</a></td></tr>
              <tr><td><strong>Sport zali</strong></td><td>Yassi, stabil taglik, yon tomondan tayanch</td><td><a href="/best-gym-shoes-flat-feet/">Sport zali poyabzallari</a></td></tr>
              <tr><td><strong>Kundalik</strong></td><td>Kenglik variantlari, qattiq o'rta taglik</td><td><a href="/best-shoes-for-flat-feet/">Barcha eng yaxshi tanlovlar</a></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "mistakes", h2: "Ko'p uchraydigan xatolar",
        html: `        <ul>
          <li><strong>Do'kondagi eng yumshoq poyabzalni olish.</strong> Yumshoqlik o'n daqiqa yoqimli tuyuladi, lekin o'n soat davomida yassi oyoqning cho'kishiga yo'l qo'yadi.</li>
          <li><strong>Kenglik uchun bir o'lcham kattasini olish.</strong> Bu poyabzalni uzunroq qiladi, lekin unchalik kengroq qilmaydi.</li>
          <li><strong>"Har ehtimolga qarshi" eng qattiq harakat nazorati poyabzalini tanlash.</strong> Ko'pchilik yassi oyoqlarga yengil stabillik yaxshiroq mos keladi.</li>
          <li><strong>Poyabzalni juda uzoq kiyish.</strong> O'rta taglik eskirgan ko'rinishidan oldinroq tayanchini yo'qotadi. <a href="/guides/how-to-read-shoe-wear-patterns/">Poyabzal yeyilishini qanday o'qish</a> sahifasini ko'ring.</li>
        </ul>
        <p>Nimadan boshlashni bilmayapsizmi? <a href="/shoe-finder/">Poyabzal tanlash testidan</a> o'ting.</p>`
      }
    ],
    shop: {
      h2: "Ko'p talablarga javob beradigan poyabzallar",
      ids: [["brooksAdrenaline", "Yugurish va kundalik"], ["newBalance928", "Yurish, eng keng o'lcham"], ["newBalance990", "Stabil kundalik krossovka"], ["nb990Marblehead", "New Balance 990, Reflection/Marblehead rangi"]],
      all: ["/best-shoes-for-flat-feet/", "Yassi tovon uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun poyabzalda nimaga e'tibor berish kerak?", a: [
        "Brend yoki narxdan ko'ra beshta xususiyat muhimroq. Ularning barchasini do'konda taxminan ikki daqiqada tekshirish mumkin:",
        `<ul>
              <li><strong>Poshna qopqog'i:</strong> poshnaning orqa qismini siqing. U shaklini saqlashi kerak, chunki yumshoq poshna yassi oyoqning ichkariga aylanishiga yo'l qo'yadi.</li>
              <li><strong>Buralishga qattiqlik:</strong> poyabzalni kir siqqandek burang. O'rta qismi buralishga qarshilik qilishi kerak.</li>
              <li><strong>Bukilish nuqtasi:</strong> tumshug'ini yuqoriga bosing. Poyabzal barmoqlaringiz bukiladigan joyda bukilishi va gumbaz ostida qattiq qolishi kerak.</li>
              <li><strong>Asos kengligi:</strong> orqadan qaraganda taglik ustki qismning poshnasidan kamida tor bo'lmasligi kerak.</li>
              <li><strong>Moslik va ichki taglik:</strong> faqat uzunlik emas, to'g'ri kenglik, keng barmoqlar qismi va keyinroq gumbaz tayanchini qo'shish uchun olinadigan ichki taglik.</li>
            </ul>`,
        "Ichki tomondagi tayanch (qattiqroq medial ustun, yo'naltiruvchi relslar yoki kengroq platforma) oltinchi xususiyat bo'lib, u faqat haqiqatan ortiqcha pronatsiyangiz yoki shikoyatlaringiz bo'lsa kerak. To'liq ro'yxat yuqoridagi <a href=\"#checklist\">10 bandli tekshiruv ro'yxatida</a>."
      ] },
      { q: "Yassi tovon qanchalik keng tarqalgan va u bor har bir kishiga maxsus poyabzal kerakmi?", a: [
        "Yassi tovon ko'p uchraydi. <em>Journal of Foot &amp; Ankle Surgery</em> jurnalida chop etilgan 2023 yilgi tizimli sharh taxminan 16 000 kishini qamragan 12 ta populyatsion tadqiqotni birlashtirib, umumiy tarqalishni <strong>15,6%</strong> deb topgan. StatPearls tibbiy ma'lumotnomasi gumbazi <em>qaysidir</em> darajada yassilangan odamlar ulushini 20% dan 37% gacha deb ko'rsatadi. Raqamlar farq qiladi, chunki tadqiqotlar gumbazni turli usullarda o'lchaydi.",
        "Ularning aksariyati <strong>egiluvchan</strong> yassi tovon: o'tirganda yoki oyoq uchida turganda gumbaz yana paydo bo'ladi. Cleveland Clinic ta'kidlashicha, egiluvchan yassi tovonli ko'plab kattalarda hech qanday shikoyat bo'lmaydi. Agar siz ham shundaysiz, sizga tuzatuvchi yoki \"ortopedik\" poyabzal kerak emas. Ro'yxatdagi talablarga javob beradigan, sifatli va qulay poyabzal yetarli. Maxsus stabillik poyabzallari va ichki tagliklar og'riq bo'lsa, pronatsiya sezilarli bo'lsa yoki uzoq vaqt tik tursangiz yoxud yugursangiz o'zini oqlaydi."
      ] },
      { q: "Yassi tovon uchun stabillik poyabzali har doim eng yaxshisimi?", a: [
        "Yo'q. Tadqiqotlar ikki tomonni ham ko'rsatadi va buning o'zi foydali:",
        `<ul>
              <li><strong>Yengil pronatsiya avtomatik ravishda muammo emas.</strong> Nielsen et al. (2014, <em>British Journal of Sports Medicine</em>) 927 nafar yangi boshlovchi yuguruvchiga bir xil neytral poyabzal berib, ularni bir yil kuzatgan. 252 kishi jarohat olgan, ammo o'rtacha pronatsiyali oyoqli yuguruvchilarda 250 km dan keyin jarohat xavfi neytral oyoqlilarnikidan yuqori <em>bo'lmagan</em>. Aksincha, pronatsiyali guruhda har 1 000 km ga neytral guruhdagidan 0,37 ta kam jarohat qayd etilgan.</li>
              <li><strong>Pronatsiyasi aniq bo'lganlar ko'proq tayanchdan foyda ko'radi.</strong> 372 nafar havaskor yuguruvchi ishtirok etgan ko'r randomizatsiyalangan sinovda (Malisoux et al., 2016, <em>BJSM</em>) harakat nazorati poyabzallari umumiy jarohat xavfini taxminan 45% ga kamaytirgan (xavf nisbati 0,55). Pronatsiyali oyoqli 94 nafar yuguruvchida xavf oddiy poyabzaldagiga nisbatan taxminan uchdan biriga teng bo'lgan (HR 0,34). Neytral oyoqlarda farq sezilarli bo'lmagan.</li>
            </ul>`,
        "Amaliy xulosa: agar oyoqlaringiz ko'rinarli darajada ichkariga aylansa, poyabzalingiz ichki chetidan yeyilsa yoki gumbaz, boldir yoki tizzada og'riq bo'lsa, stabillik poyabzali boshlash uchun oqilona tanlov. Agar yengil yassi tovoningiz bo'lib, og'riq sezmasangiz, eng qulay tayanchli poyabzalni tanlang va maksimal tuzatish uchun ortiqcha pul to'lamang. <a href=\"/guides/stability-vs-neutral-vs-motion-control/\">Stabillik, neytral va harakat nazorati poyabzallari</a> sahifasini ko'ring."
      ] },
      { q: "Ikkalasi ham ro'yxatdan o'tgan ikki poyabzal orasidan qanday tanlash kerak?", a: [
        "Qulayrog'ini tanlang. Bu shunchaki oson yo'l emas: Nigg va hamkasblari 2015 yilda <em>British Journal of Sports Medicine</em> jurnalidagi yugurish poyabzallari bo'yicha tadqiqotlar sharhida \"qulaylik filtri\"ni taklif qilgan. Ularning fikricha, yuguruvchilar o'z qulaylik hissiga tayanib, tanaga o'zi afzal ko'rgan yo'nalishda harakatlanishga imkon beradigan poyabzalni tanlashga moyil bo'ladi va bu faqat oyoq turiga qarab poyabzal tavsiya qilishdan yaxshiroq natija beradi.",
        "Taqqoslash adolatli bo'lishi uchun har bir oyog'ingizga bittadan poyabzal kiying, bir necha daqiqa yuring (yoki yengil yuguring), so'ng ularni almashtiring. Poshna sirpanishi, gumbaz ostidagi bosim va oyoqning ichki tomoni cho'kayotgandek tuyulishiga e'tibor bering. Qulaylik tuzilma tekshiruvlarining o'rnini bosmaydi, balki ulardan <em>keyingi</em> filtr hisoblanadi."
      ] },
      { q: "Yassi tovon uchun poyabzal keng bo'lishi kerakmi?", a: [
        "Ko'pincha ha, ayniqsa old qismida. Yassi gumbaz og'irlikni qabul qilganda oyoqni uzunroq va kengroq yoyadi, shuning uchun o'tirganingizda mos kelgan poyabzal tik turganingizda tor tuyulishi mumkin.",
        "Noto'g'ri moslik umuman juda keng tarqalgan. <em>Journal of Foot and Ankle Research</em> jurnalidagi 2018 yilgi sharh (Buldt &amp; Menz) u qamragan tadqiqotlarda odamlarning <strong>63% dan 72% gacha</strong> qismi oyog'ining uzunligi yoki kengligiga mos kelmaydigan poyabzal kiyganini aniqlagan. Noto'g'ri moslik oyoq og'rig'i, qadoqlar, qotgan teri va kichik barmoqlar deformatsiyalari bilan bog'liq bo'lgan.",
        "Kenglikni taxmin qilmang, o'lchang va bir o'lcham kattasini olish o'rniga keng (erkaklar uchun 2E, ayollar uchun D) yoki juda keng (erkaklar uchun 4E, ayollar uchun 2E) variantni oling. Uzunroq poyabzal bukilish nuqtasini barmoqlaringizdan uzoqlashtiradi va kenglikni deyarli oshirmaydi. <a href=\"/shoe-width-chart/\">Poyabzal kengligi jadvali</a> va <a href=\"/guides/how-to-measure-your-feet/\">oyoqni o'lchash</a> bo'yicha qo'llanmadan foydalaning."
      ] },
      { q: "Barmoqlar oldida qancha joy qoldirish kerak?", a: [
        "Tik turganingizda eng uzun barmog'ingiz bilan poyabzal uchi orasida taxminan bosh barmoq kengligida, ya'ni 1 dan 1,5 sm gacha (0,4 dan 0,6 dyuymgacha) joy qolishi kerak. Eng uzun barmog'ingiz bosh barmoq emas, ikkinchi barmoq bo'lishi ham mumkin.",
        "Ikkala oyog'ingizni tushdan keyin, kiyadigan paypog'ingiz bilan o'lchang va kattarog'iga qarab tanlang. Agar ortopedik taglik ishlatsangiz, uzunlikni baholashdan oldin uni poyabzalga soling: to'liq uzunlikdagi ichki taglik joy egallaydi va mos tuyulgan poyabzalni birdan kalta qilib qo'yishi mumkin."
      ] },
      { q: "Yassi tovon uchun poshna dropi muhimmi?", a: [
        "Reklamada aytilganchalik emas, lekin uni keskin o'zgartirish ahamiyatli bo'lishi mumkin. 553 nafar havaskor yuguruvchi ishtirokidagi randomizatsiyalangan sinovda (Malisoux et al., 2016, <em>American Journal of Sports Medicine</em>) 10 mm, 6 mm yoki 0 mm dropli poyabzallar olti oy davomida jarohat xavfida umumiy jihatdan sezilarli farq bermagan.",
        "Tajribaga qarab ajratilganda manzara boshqacha bo'lgan: past dropli poyabzallar vaqti-vaqti bilan yuguradiganlarda <em>pastroq</em> xavf (HR 0,48), muntazam yuguradiganlarda esa <em>yuqoriroq</em> xavf (HR 1,67) bilan bog'liq bo'lgan. Agar allaqachon muntazam yugursangiz, o'rganib qolgan dropingizga yaqinroq poyabzal tanlang va o'zgartirmoqchi bo'lsangiz, buni asta-sekin qiling. Yassi tovon uchun stabillik poyabzallarining aksariyatida drop 8–12 mm atrofida."
      ] },
      { q: "Menga individual ortopedik taglik kerakmi yoki do'kondagi ichki tagliklar yetarlimi?", a: [
        "Yaxshi poyabzaldan boshlang, keyin tayyor qattiq ichki taglikni sinab ko'ring. Egiluvchan yassi tovonda ortopedik tagliklar bo'yicha dalillar ko'pchilik o'ylaganidan kamroq: <em>Journal of Foot and Ankle Research</em> jurnalidagi 2014 yilgi tizimli sharh (Banwell et al.) 2 211 ta maqolani ko'rib chiqib, 13 ta yaroqli tadqiqot topgan va egiluvchan yassi tovonli kattalarda oyoq ortezlari uchun <strong>yuqori darajadagi dalil yo'q</strong> degan xulosaga kelgan. Ular og'riqni va oyoqning orqa qismi ichkariga aylanishini kamaytirishi haqida faqat past darajadagi dalillar bo'lgan.",
        "Bu ular yordam bermaydi degani emas: ko'pchilik aniq farqni sezadi. Bu shuni anglatadiki, individual juftga bir necha yuz dollar to'lashdan oldin $40 dan $60 gacha turadigan yarim qattiq ichki taglikni sinab ko'ring, og'riq bir necha haftadan keyin ham davom etsa, podiatrga murojaat qiling. Variantlarni <a href=\"/best-insoles-for-flat-feet/\">yassi tovon uchun eng yaxshi ichki tagliklar</a> sahifasida solishtiring."
      ] },
      { q: "Yassi tovon uchun poyabzalni qanchalik tez-tez almashtirish kerak?", a: [
        "Ko'pchilik o'ylaganidan ertaroq, chunki tayanch ustki qism eskirgan ko'rinishidan oldin yo'qoladi. Amerika ortopedik jarrohlar akademiyasi (AAOS) ma'lumotiga ko'ra, yugurish poyabzallaridagi EVA ko'pigi taxminan 190 km (120 mil) dan keyin tuzilmaviy shikastlanish belgilarini ko'rsatadi va <strong>800 km (500 mil) ga kelib zarba yutish qobiliyatining taxminan 45% ini yo'qotadi</strong>.",
        "AAOS oddiy qoida beradi: bir juft poyabzal necha mil yurishini bilish uchun 75 000 ni funtdagi tana vazningizga bo'ling. 68 kg (150 funt) vaznli yuguruvchi uchun bu taxminan 500 mil (800 km), 91 kg (200 funt) vaznli yuguruvchi uchun esa taxminan 375 mil (600 km). Yurish yoki ish poyabzallarini poshna qopqog'i yumshab qolganda, o'rta taglik ichki tomonida chuqur burmalar paydo bo'lganda yoki stol ustiga qo'yganingizda poyabzal ichkariga qiyshayganda almashtiring. <a href=\"/guides/how-to-read-shoe-wear-patterns/\">Poyabzal yeyilishini qanday o'qish</a> sahifasini ko'ring."
      ] },
      { q: "Yassi tovon uchun poyabzalga kiyib o'rganish kerakmi?", a: [
        "Yo'q. Tayanchli poyabzal birinchi kiyishdanoq qulay bo'lishi kerak. Charm ustki qism kiyilgan sari biroz yumshaydi, lekin o'rta taglik, poshna qopqog'i va gumbaz tayanchi noto'g'ri moslikni tuzatadigan darajada o'zgarmaydi. Agar poyabzal do'konda qissa, ishqalasa yoki gumbaz ostini qattiq bossa, demak bu noto'g'ri poyabzal yoki noto'g'ri kenglik.",
        "Vaqt talab qiladigan narsa esa odatlanganingizdan <em>ko'proq</em> tayanchga ko'nikish. Agar yassi, egiluvchan poyabzaldan stabillik poyabzaliga o'tsangiz yoki gumbaz tayanchli ichki taglik qo'shsangiz, avvaliga kuniga bir-ikki soat kiying va bir-ikki hafta ichida vaqtni asta-sekin oshiring."
      ] },
      { q: "Qachon shunchaki yangi poyabzal sotib olish o'rniga shifokorga borish kerak?", a: [
        "Poyabzal hamma narsani tuzata olmaydi. Quyidagilardan birini sezsangiz, qabulga yoziling:",
        `<ul>
              <li>To'piqning ichki tomonida bir-ikki haftadan ortiq davom etadigan og'riq yoki shish.</li>
              <li>Bir oyoq ikkinchisidan yassiroq bo'lib borayotgan bo'lsa yoki gumbaz oylar davomida pasayib borayotgan bo'lsa.</li>
              <li>Og'riyotgan tomonda bir oyoqda oyoq uchiga ko'tarila olmasangiz.</li>
              <li>O'tirganda yoki oyoq uchida turganda gumbazi qayta paydo bo'lmaydigan qattiq oyoq.</li>
              <li>Uvishish, chumoli o'rmalagandek his yoki yiqilish yoxud oyoq qayrilishidan keyingi og'riq.</li>
            </ul>`,
        "Amerika ortopedik jarrohlar akademiyasi bularni ko'pincha <a href=\"/guides/posterior-tibial-tendon-dysfunction/\">orqa katta boldir payi disfunksiyasi</a> sababli yuzaga keladigan progressiv cho'kuvchi oyoq deformatsiyasi belgilari sifatida sanab o'tadi. Erta aniqlansa, u davolashga yaxshi javob beradi."
      ] }
    ],
    sources: CHOOSE_SHOES_SOURCES
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/flat-feet-and-ankle-pain",
    crumbs: GUIDE_CRUMBS,
    crumbName: "Yassi tovon va to'piq og'rig'i",
    date: DATE,
    title: "Yassi tovon va to'piq og'rig'i: sabablar, belgilar, yechim",
    description: "Yassi tovon nega to'piqning ichki yoki tashqi tomonida og'riq berishi mumkin, qaysi belgilarda shifokor kerak, poyabzal, taglik va mashqlar yordami.",
    eyebrow: GUIDE_EYEBROW,
    h1: "Yassi tovon va to'piq og'rig'i: sabablar, ogohlantiruvchi belgilar va nima yordam beradi",
    lede: "Yassi gumbaz oyoqning ichkariga aylanishiga yo'l qo'yganda to'piqqa qo'shimcha zo'riqish tushadi. Qayer og'rishi, ichki yoki tashqi tomoni, sababi va qanchalik shoshilinch ekani haqida ko'p narsa aytadi.",
    sections: [
      {
        id: "inside", h2: "To'piqning ichki tomonidagi og'riq",
        html: `        <p>Yassi tovonda bu eng ko'p uchraydigan holat. Orqa katta boldir payi to'piqning ichki tomonidagi suyak bo'rtig'i orqasidan o'tadi va gumbazni ushlab turadi. Oyoq ichkariga aylanganda bu pay har bir qadamda ko'proq ishlaydi va yallig'lanishi mumkin.</p>
        <p>To'piqning ichki tomoni bo'ylab og'riq va shish, ayniqsa gumbazingiz yassilashib borayotgan bo'lsa yoki bir oyoq boshqasidan yassiroq bo'lsa, <a href="/guides/posterior-tibial-tendon-dysfunction/">orqa katta boldir payi disfunksiyasi</a> bo'lishi mumkin. Erta aniqlansa, u yaxshi davolanadi, shuning uchun kutib o'tirmasdan shifokorga murojaat qiling.</p>`
      },
      {
        id: "outside", h2: "To'piqning tashqi tomonidagi og'riq",
        html: `        <p>Yassi tovonda to'piqning tashqi tomonidagi og'riq kamroq uchraydi. Amerika ortopedik jarrohlar akademiyasi (AAOS) ma'lumotlariga ko'ra, cho'kib borayotgan yassi tovonning keyingi bosqichlarida poshna tashqariga siljiydi va tashqi to'piq suyagiga qisilishi mumkin. Tashqi to'piq og'rig'i eski cho'zilishlar va beqaror to'piqlardan ham kelib chiqishi mumkin, ularning gumbazga hech qanday aloqasi yo'q.</p>`
      },
      {
        id: "doctor", h2: "Qachon shifokorga murojaat qilish kerak",
        html: `        <ul>
          <li>To'piqning ichki tomonida bir-ikki haftadan ortiq davom etadigan og'riq yoki shish.</li>
          <li>Gumbaz yassilashib bormoqda yoki faqat bitta oyoq yassi.</li>
          <li>Og'riyotgan tomonda bir oyoqda barmoq uchida tura olmaysiz.</li>
          <li>Oyoq qayrilgandan yoki yiqilgandan keyingi og'riq yoki oyoqqa tayana olmaysiz.</li>
          <li>Uvishish, chimchilash yoki gumbaz hosil qilmaydigan qotib qolgan oyoq.</li>
        </ul>`
      },
      {
        id: "what-helps", h2: "Nima yordam beradi",
        html: `        <ul>
          <li><strong>Tayanchli poyabzal:</strong> qattiq poshna qopqog'i va ichki tomonda tayanchi bor, masalan, <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> yoki qattiqroq <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a>.</li>
          <li><strong>Gumbaz tayanchli ichki tagliklar</strong> gumbazni ushlab turadi va paydan yukni oladi. Cleveland Clinic ortopedik tagliklarni og'riqli yassi tovonni jarrohliksiz davolashning asosiy usullari qatorida sanab o'tadi. <a href="/best-insoles-for-flat-feet/">Eng yaxshi tagliklar</a> sahifasini ko'ring.</li>
          <li><strong>Og'riq bor ekan, yuqori zarbli mashg'ulotlardan dam oling</strong> va velosiped yoki suzishga o'ting.</li>
          <li><strong>Mustahkamlash va cho'zish</strong>: poshnada ko'tarilish, boldirni cho'zish va "qisqa oyoq" mashqi. <a href="/guides/flat-feet-exercises-and-stretches/">Mashqlar majmuamizni</a> ko'ring.</li>
          <li><strong>Tuzalguncha yassi, tuzilmasiz poyabzal va shippaklardan qoching.</strong> <a href="/guides/are-flip-flops-bad-for-flat-feet/">Shippaklar va yassi tovon</a> sahifasini ko'ring.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "To'piqdan yukni oladigan tayanch",
      ids: [["brooksAdrenaline", "Yo'naltiruvchi stabillik"], ["asicsGelKayano", "Qattiqroq tayanch"], ["superfeetGreen", "Qattiq gumbaz tayanchi"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon to'piq og'rig'iga sabab bo'lishi mumkinmi?", a: "Ha. Yassi, ichkariga aylanadigan oyoq to'piqning ichki tomonidagi paylarga, ayniqsa orqa katta boldir payiga zo'riqish beradi. Cho'kib borayotgan yassi tovonning keyingi bosqichlarida to'piqning tashqi tomoni ham og'rishi mumkin." },
      { q: "Yassi tovonda nega to'piqning ichki tomoni og'riydi?", a: "Ko'pincha ichki to'piq suyagi orqasidan o'tib, gumbazni ushlab turadigan orqa katta boldir payi ortiqcha zo'riqqani yoki yallig'langani sababli. Og'riq davom etsa yoki gumbazingiz yassilashib borsa, shifokorga murojaat qiling." },
      { q: "Tagliklar yassi tovondan kelib chiqqan to'piq og'rig'iga yordam beradimi?", a: "Ko'pincha ha: gumbaz tayanchlari oyoqni yaxshiroq holatda ushlab turadi va to'piq atrofidagi paylarga tushadigan zo'riqishni kamaytiradi." },
      { q: "Yassi tovonda to'piq og'rig'i qachon xavotirli?", a: "Agar u bir-ikki haftadan ortiq davom etsa, gumbaz yassilashib borsa, bir oyoqda barmoq uchiga ko'tarila olmasangiz yoki og'riq jarohatdan keyin boshlangan bo'lsa." }
    ],
    sources: [SRC.aaosPcfd, SRC.ccFlat]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/how-long-do-insoles-last",
    crumbs: GUIDE_CRUMBS,
    crumbName: "Tagliklar qancha xizmat qiladi?",
    date: DATE,
    title: "Tagliklar qancha xizmat qiladi? Almashtirishning 6 belgisi",
    description: "Gumbaz tayanchli tagliklar va ortopedik tagliklar qancha xizmat qiladi, ularni nima yeydi, almashtirishning olti belgisi va umrini qanday uzaytirish.",
    eyebrow: GUIDE_EYEBROW,
    h1: "Ichki tagliklar qancha xizmat qiladi? Ularni almashtirish vaqti kelganining 6 belgisi",
    lede: "Tagliklar sezdirmasdan eskiradi. Tayanch allaqachon yo'qolganidan keyin ham ular uzoq vaqt yaxshi ko'rinaveradi. Quyida turli turdagi tagliklar odatda qancha xizmat qilishi va siznikilar eskirganini qanday bilish haqida.",
    sections: [
      {
        id: "how-long", h2: "Turli tagliklar qancha xizmat qiladi",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead><tr><th scope="col">Turi</th><th scope="col">Misol</th><th scope="col">Har kuni kiyilganda odatiy xizmat muddati</th></tr></thead>
            <tbody>
              <tr><td><strong>Ko'pik va gelli amortizatsiya</strong></td><td><a href="/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/">Sof Sole</a></td><td>Eng qisqa: ko'pik va gel eng tez siqiladi</td></tr>
              <tr><td><strong>Ustki qismi yumshoq, yarim qattiq</strong></td><td><a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a></td><td>Taxminan 6 oy yoki undan ko'p (ishlab chiqaruvchi tavsiyasi)</td></tr>
              <tr><td><strong>Qattiq qobiq</strong></td><td><a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a></td><td>Eng uzoq: qobiq shaklini saqlaydi, birinchi bo'lib ustki qoplama yeyiladi</td></tr>
              <tr><td><strong>Individual ortopedik tagliklar</strong></td><td>Podiatr tomonidan tayyorlanadi</td><td>Qobiq ko'pincha bir necha yil xizmat qiladi, ustki qoplamalarni esa ertaroq almashtirish kerak</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Powerstep ma'lumotiga ko'ra, uning tagliklari odatdagi kiyishda kamida 6 oy xizmat qilishi kerak, bir juftni har kuni kiysangiz esa undan ham tezroq eskiradi. Yugurish, katta tana vazni, uzun smenalar va issiqlik bu muddatni qisqartiradi.</p>`
      },
      {
        id: "signs", h2: "Tagliklarni almashtirish kerakligining 6 belgisi",
        html: `        <ol>
          <li><strong>Gumbaz yassilashgan.</strong> Uni bosib ko'ring: oson bosilsa yoki endi qaytib chiqmasa, tayanch yo'qolgan.</li>
          <li><strong>Eski og'riqlar qaytib keladi</strong>: allaqachon qutulgan gumbaz, poshna, boldir yoki tizza og'rig'i.</li>
          <li><strong>Ustki qatlamda poshna va barmoqlaringizning chuqur izlari</strong> qolgan.</li>
          <li><strong>Yoriqlar, tirqishlar yoki ko'chayotgan ustki qoplama.</strong></li>
          <li><strong>Taglik poyabzal ichida sirpanadi</strong> yoki g'ijimlanib qoladi.</li>
          <li><strong>Yuvganda ham ketmaydigan hid.</strong></li>
        </ol>`
      },
      {
        id: "last-longer", h2: "Tagliklar umrini qanday uzaytirish mumkin",
        html: `        <ul>
          <li><strong>Har kuni kiysangiz, ikki juftni almashtirib kiying,</strong> shunda ko'pik tiklanishga ulguradi.</li>
          <li><strong>Har kiyishdan keyin shamollating.</strong> Poyabzal nam bo'lsa, ularni chiqarib qo'ying.</li>
          <li><strong>Yumshoq sovun bilan qo'lda ehtiyotkorlik bilan yuving</strong> va havoda quriting. Quritish mashinasi yoki radiator ishlatmang.</li>
          <li><strong>Ularni oyog'ingizga mos poyabzalda ishlating.</strong> Tor poyabzal taglikni bukadi va tezroq yeyadi.</li>
          <li><strong>Poyabzalni ham o'z vaqtida almashtiring.</strong> Eskirgan o'rta taglik ichki taglikka ko'proq yuk tushiradi. <a href="/guides/shoe-lifespan-and-rotation/">Poyabzal xizmat muddati kalkulyatorimizdan</a> foydalaning.</li>
        </ul>
        <p>Yangi juftmi? Qattiq tagliklarga asta-sekin o'rganing: <a href="/guides/how-to-break-in-orthotics/">ortopedik tagliklarga qanday o'rganish</a> sahifasini ko'ring.</p>`
      }
    ],
    shop: {
      h2: "Biz sharhlagan almashtiriladigan tagliklar",
      ids: [["superfeetGreen", "Eng uzoq xizmat qiladigan qobiq"], ["powerstepPinnacle", "Muvozanatli kundalik tayanch"], ["sofSole", "Arzon amortizatsiya"]],
      all: ["/best-insoles-for-flat-feet/", "Yassi tovon uchun eng yaxshi tagliklardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Gumbaz tayanchli tagliklar qancha xizmat qiladi?", a: "Bu turiga va qancha kiyishingizga bog'liq. Yumshoq ko'pik va gelli tagliklar eng tez eskiradi; Powerstep kabi yarim qattiq tagliklar odatdagi kiyishda kamida 6 oy xizmat qilishga mo'ljallangan; qattiq qobiqlar eng uzoq xizmat qiladi." },
      { q: "Tagliklarim eskirganini qanday bilaman?", a: "Gumbaz yassiroq yoki yumshoqroq tuyuladi, eski og'riqlar qaytadi, ustki qatlamda chuqur izlar yoki yoriqlar paydo bo'ladi yoki taglik poyabzal ichida sirpanadi." },
      { q: "Poyabzalni almashtirganda tagliklarni ham almashtirish kerakmi?", a: "Shart emas. Taglikda yeyilish belgilari bor-yo'qligini tekshiring. Qattiq taglik ko'pincha bir juft poyabzaldan uzoqroq xizmat qiladi; yumshoq taglik esa birinchi bo'lib eskirishi mumkin." },
      { q: "Tagliklarni yuvsa bo'ladimi?", a: "Ko'pchiligini yumshoq sovun va sovuq suv bilan qo'lda yuvib, havoda quritish mumkin. Kir yuvish mashinasi, quritish mashinasi va to'g'ridan-to'g'ri issiqlikdan qoching, ular tagliklarni qiyshaytirib yuborishi mumkin." }
    ],
    sources: [SRC.powerstepLife, SRC.powerstepSigns]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/comparisons/powerstep-pinnacle-vs-sof-sole-insoles",
    crumbs: CMP_CRUMBS,
    crumbName: "Powerstep Pinnacle va Sof Sole tagliklari",
    date: DATE,
    title: "Powerstep Pinnacle va Sof Sole tagliklari: yassi tovonga",
    description: "Yarim qattiq tayanchmi yoki arzon amortizatsiyami? Powerstep Pinnacle va Sof Sole Plantar Fasciitis tagliklari yassi tovon uchun: kimga qaysi biri.",
    eyebrow: CMP_EYEBROW,
    h1: "Powerstep Pinnacle va Sof Sole Plantar Fasciitis tagliklari: qaysi birini olish kerak?",
    lede: "Ikkalasi ham yassi tovon uchun birinchi taglik sifatida mashhur va ikkalasi ham individual ortopedik tagliklardan ancha arzon. Pinnacle yumshoq ustki qatlam ostida haqiqiy gumbaz tuzilmasini qo'shadi. Sof Sole esa asosan amortizatsiya, eng past narxda.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Powerstep Pinnacle ni tanlang,</strong> agar yengil va o'rtacha yassi tovon uchun har kuni kiyishda sezilarli gumbaz tayanchini istasangiz.</li>
          <li><strong>Sof Sole ni tanlang,</strong> agar yassi tovoningiz yengil bo'lsa, asosiy muammongiz charchagan yoki og'riyotgan poshnalar bo'lsa va taglikni eng arzon yo'l bilan sinab ko'rmoqchi bo'lsangiz.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("powerstepPinnacle", "sofSole", "uz", ["", "Powerstep Pinnacle", "Sof Sole"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "how", h2: "Ular qanday ishlaydi",
        html: `        <p><strong>Pinnacle</strong> da ikki qatlamli yumshoq ustki qoplama ostida yarim qattiq gumbaz qobig'i bor. U yumshoq amortizatsiyali taglik bilan <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> kabi qattiq ortopedik taglik o'rtasida turadi (stabillik bo'yicha 7, amortizatsiya bo'yicha 7).</p>
        <p><strong>Sof Sole</strong> poshna va gumbaz qismida gel qo'shimchalari bo'lgan ko'pik asosdan va o'rtacha gumbaz bo'rtig'idan iborat. U tuzatishdan ko'ra yumshatadi (stabillik bo'yicha 5, amortizatsiya bo'yicha 7,5).</p>`
      },
      {
        id: "practical", h2: "Narx, xizmat muddati va moslik",
        html: `        <ul>
          <li><strong>Narx:</strong> ikkisidan Sof Sole arzonroq (narx-sifat bo'yicha 9, Pinnacle da 8).</li>
          <li><strong>Xizmat muddati:</strong> Pinnacle qobig'i shaklini uzoqroq saqlaydi, lekin uning yumshoq ustki qoplamasi vaqt o'tishi bilan siqiladi (chidamlilik bo'yicha 6,5). Sof Sole ning ko'pigi va geli tezroq siqiladi (5,5). <a href="/guides/how-long-do-insoles-last/">Tagliklar qancha xizmat qiladi</a> sahifasini ko'ring.</li>
          <li><strong>Moslik:</strong> ikkalasini ham o'lchamga qarab qirqish mumkin va ular poyabzalning zavod tagligi o'rniga qo'yiladi.</li>
          <li><strong>O'rganish:</strong> Pinnacle ga o'rganish uchun bir necha kun kerak bo'lishi mumkin. <a href="/guides/how-to-break-in-orthotics/">Ortopedik tagliklarga qanday o'rganish</a> sahifasini ko'ring.</li>
        </ul>
        <p>To'liq sharhlar: <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> va <a href="/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/">Sof Sole</a>. Qattiqroq tayanch kerakmi? <a href="/comparisons/superfeet-green-vs-powerstep-pinnacle/">Superfeet GREEN va Powerstep Pinnacle</a> taqqoslashini ko'ring.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["powerstepPinnacle", "Yarim qattiq tayanch"], ["sofSole", "Arzon amortizatsiya"]],
      all: ["/best-insoles-for-flat-feet/", "Yassi tovon uchun eng yaxshi tagliklardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun Powerstep Pinnacle Sof Sole dan yaxshiroqmi?", a: "Gumbaz tayanchi bo'yicha ha: uning yarim qattiq qobig'i gumbazni yaxshiroq ushlab turadi. Sof Sole asosan amortizatsiya beradi va yengil yassi tovon yoki cheklangan byudjetga mos keladi." },
      { q: "Plantar fassiit uchun qaysi biri yaxshiroq?", a: "Ko'pchilikka Pinnacle ning qattiqroq gumbaz tayanchi yaxshiroq mos keladi, u plantar fassiyaga tushadigan zo'riqishni kamaytiradi. Yengilroq holatlarda Sof Sole ning poshnadagi gel amortizatsiyasi poshna og'rig'ini yengillashtirishi mumkin. Davomli og'riqda ularning hech biri tibbiy yordam o'rnini bosmaydi." },
      { q: "Qaysi biri uzoqroq xizmat qiladi?", a: "Yarim qattiq qobig'i tufayli Powerstep Pinnacle. Sof Sole ning ko'pigi va geli har kuni kiyilganda tezroq siqiladi." },
      { q: "Poyabzalning ichki tagligini olib tashlash kerakmi?", a: "Ha, ikkalasi uchun ham. Ular zavod tagligi o'rniga qo'yish uchun mo'ljallangan to'liq uzunlikdagi tagliklar." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/comparisons/asics-gel-kayano-vs-hoka-bondi",
    crumbs: CMP_CRUMBS,
    crumbName: "ASICS Gel-Kayano va Hoka Bondi",
    date: DATE,
    title: "ASICS Gel-Kayano va Hoka Bondi: yassi tovon uchun",
    description: "Qattiq stabillikmi yoki maksimal amortizatsiyami? ASICS Gel-Kayano va Hoka Bondi yassi tovon uchun: tayanch, amortizatsiya, moslik va narx.",
    eyebrow: CMP_EYEBROW,
    h1: "ASICS Gel-Kayano va Hoka Bondi: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Ikkalasi ham yaxshi amortizatsiyali premium poyabzal, lekin ular turli muammolarni hal qiladi. Gel-Kayano sotuvdagi eng tuzilmali stabil poyabzallardan biri. Bondi esa keng va stabil asosdagi maksimal amortizatsiyaga tayanadi.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>ASICS Gel-Kayano ni tanlang,</strong> agar gumbazingiz sezilarli darajada cho'ksa, yumshoqroq stabil poyabzallar yetarli bo'lmagan bo'lsa yoki ko'p masofa yugursangiz.</li>
          <li><strong>Hoka Bondi ni tanlang,</strong> agar asosiy muammongiz qattiq pol bo'lsa va yurish hamda tik turish uchun eng yumshoq, eng ko'p amortizatsiyali poyabzalni istasangiz.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("asicsGelKayano", "hokaBondi", "uz", ["", "ASICS Gel-Kayano", "Hoka Bondi"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "support", h2: "Tayanch",
        html: `        <p><strong>Gel-Kayano</strong> o'rta taglikning ichki tomonida qattiqroq, an'anaviyroq tuzilmadan foydalanadi (stabillik bo'yicha 9,5, saytdagi eng yuqori ko'rsatkichlardan biri). U o'rtacha va kuchli ortiqcha pronatsiya uchun yaratilgan va yengil, egiluvchan yassi tovon uchun ortiqcha tuyulishi mumkin.</p>
        <p><strong>Bondi</strong> da maxsus stabillik tizimi yo'q. Juda keng platforma uning baland ko'pik qatlamini stabil saqlaydi (stabillik bo'yicha 7), lekin tayanch yumshoqroq va kamroq yo'naltirilgan.</p>`
      },
      {
        id: "feel", h2: "Amortizatsiya, moslik va narx",
        html: `        <ul>
          <li><strong>Amortizatsiya:</strong> ikkalasi ham yaxshi amortizatsiyalangan. Bondi yumshoqroq (9,5, Kayano da 8,5).</li>
          <li><strong>Moslik:</strong> Kayano ning o'rta qismi biroz torroq; u standart va keng variantlarda chiqariladi. Bondi ham standart va keng variantlarda chiqariladi. <a href="/shoe-width-chart/">Poyabzal kengligi jadvalini</a> tekshiring.</li>
          <li><strong>Balandlik farqi (drop):</strong> Kayano da taxminan 10 mm. Bondi keng asosdagi baland platformali poyabzal.</li>
          <li><strong>Narx:</strong> ikkisidan Kayano qimmatroq.</li>
          <li><strong>Chidamlilik:</strong> Kayano 8,5, Bondi 7,5 ball oladi.</li>
        </ul>
        <p>To'liq sharhlar: <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> va <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>. Kayano dan yumshoqroq narsa kerakmi? <a href="/comparisons/brooks-adrenaline-gts-vs-asics-gel-kayano/">Brooks Adrenaline GTS va ASICS Gel-Kayano</a> taqqoslashini ko'ring.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["asicsGelKayano", "Qattiq stabillik"], ["hokaBondi", "Maksimal amortizatsiya"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun ASICS Gel-Kayano yaxshimi yoki Hoka Bondi?", a: "Gumbazning sezilarli cho'kishi va ortiqcha pronatsiya uchun Gel-Kayano, u sotuvdagi eng tuzilmali stabil poyabzallardan biri. Qattiq polda uzoq kunlar uchun maksimal amortizatsiyasi tufayli Bondi." },
      { q: "Hoka Bondi ortiqcha pronatsiya uchun yetarlicha tayanch beradimi?", a: "Yengil holatlarda keng asosi tufayli berishi mumkin. O'rtacha va kuchli ortiqcha pronatsiyada Gel-Kayano kabi stabil poyabzal ko'proq nazorat beradi." },
      { q: "Yugurish uchun qaysi biri yaxshiroq?", a: "Gel-Kayano, ayniqsa katta masofalarda. Bondi ni asosan yurish va tik turish uchun tanlashadi." },
      { q: "Gel-Kayano yengil yassi tovon uchun juda qattiq emasmi?", a: "Shunday bo'lishi mumkin. Yengil, egiluvchan yassi tovon uchun Brooks Adrenaline GTS kabi yumshoqroq stabil poyabzal ko'pincha qulayroq." }
    ]
  }
];

module.exports = { PAGES };
