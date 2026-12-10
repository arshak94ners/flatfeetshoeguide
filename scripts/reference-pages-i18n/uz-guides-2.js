/*
 * Uzbek (Latin script) translations of the batch-3 flat-feet guides defined in
 * scripts/reference-pages-data.js. Built by scripts/gen-reference-pages.js.
 */
"use strict";

const { DATE, SRC } = require("../reference-shared");

const CRUMBS = [{ name: "Qo'llanmalar", path: "uz/guides/" }];
const EYEBROW = "Yassi tovon akademiyasi";

const PAGES = [
  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/flat-feet-and-back-pain",
    crumbs: CRUMBS,
    crumbName: "Yassi tovon va bel og'rig'i",
    date: DATE,
    title: "Yassi tovon bel og'rig'iga sabab bo'ladimi? Tadqiqotlar",
    description: "Yassi tovon va ortiqcha pronatsiya belga qanday ta'sir qiladi, yirik tadqiqot natijalari, og'riq oyoqdan ekanining belgilari va nima yordam beradi.",
    eyebrow: EYEBROW,
    h1: "Yassi tovon bel og'rig'iga sabab bo'ladimi? Tadqiqotlar aslida nima deydi",
    lede: "Yassi tovon bel og'rig'ida rol o'ynashi mumkin, lekin kamdan-kam hollarda yagona sabab bo'ladi. Eng kuchli dalillar bel og'rig'ini oyoqning qanchalik yassi ko'rinishi bilan emas, balki qanday harakatlanishi bilan bog'laydi, ayniqsa ayollarda. Quyida bu nimani anglatishi va nimani sinab ko'rishga arzishi haqida.",
    sections: [
      {
        id: "research", h2: "Tadqiqot nimani aniqladi",
        html: `        <p>Bu mavzudagi eng yirik tadqiqot Framingham oyoq tadqiqotidan (Framingham Foot Study) olingan: unda qariyb 2 000 nafar kattalarning oyoqlari bosim o'lchovchi gilamchada o'lchangan va ulardan bel og'rig'i haqida so'ralgan. 2013-yilda <em>Rheumatology</em> jurnalida chop etilgan natijalar:</p>
        <ul>
          <li><strong>Oyoq shaklining o'zi bel og'rig'i bilan bog'liq emas edi.</strong> Tik turganda gumbazning past bo'lishi uni oldindan aytib bermadi.</li>
          <li><strong>Ayollarda oyoq funksiyasi bog'liq edi.</strong> Yurganda oyog'i ichkariga ko'proq aylanadigan (pronatsiyali oyoq funksiyasi bor) ayollar yosh, vazn, chekish va kayfiyat hisobga olinganidan keyin ham bel og'rig'i haqida taxminan 1,5 baravar ko'proq xabar bergan.</li>
          <li><strong>Erkaklarda aniq bog'liqlik topilmadi.</strong></li>
        </ul>
        <p>Bunday tadqiqot bog'liqlikni ko'rsatadi, birining ikkinchisiga sabab bo'lishini emas. Lekin u mantiqiy mexanizmga mos keladi va mualliflar oyoq funksiyasini o'zgartirish, masalan, ortopedik tagliklar bilan, ba'zi odamlarga yordam berishi mumkinligini taxmin qilgan.</p>`
      },
      {
        id: "mechanism", h2: "Yassi tovon belingizga qanday ta'sir qilishi mumkin",
        html: `        <p>Yassi oyoq ichkariga aylanganda boldir ham u bilan birga ichkariga buriladi. Bu burilish tizza va songa o'tadi va tos suyagini biroz oldinga qiyshaytirishi mumkin. Qiyshaygan tos belning egriligini oshiradi va uning atrofidagi mushaklar sizni tik ushlab turish uchun ko'proq ishlaydi. Bir kun tik turish va yurish davomida bu qo'shimcha ish belda simillab turuvchi og'riq sifatida namoyon bo'lishi mumkin.</p>
        <p>Aynan shu zanjir tufayli yassi tovon <a href="/guides/flat-feet-and-knee-pain/">tizza og'rig'i</a> va <a href="/guides/shin-splints-and-flat-feet/">boldir og'rig'i (shin splints)</a> bilan bog'lanadi.</p>`
      },
      {
        id: "signs", h2: "Bel og'rig'i oyoqdan boshlanayotganining belgilari",
        html: `        <ul>
          <li>Bel og'rig'i kun bo'yi oyoqda yurganingiz sari kuchayadi va o'tirganda yoki yotganda yengillashadi.</li>
          <li>Yassi, tayanchsiz poyabzalda yomonroq, tayanchli poyabzalda esa yaxshiroq.</li>
          <li>Poyabzalingiz ichki chetidan kuchli yeyiladi. <a href="/guides/how-to-read-shoe-wear-patterns/">Poyabzal yeyilishini qanday o'qish</a> sahifasini ko'ring.</li>
          <li>Sizda gumbaz, boldir yoki tizzaning ichki tomonida ham og'riqlar bor.</li>
        </ul>
        <div class="callout">
          <strong>Avval shifokorga murojaat qiling, agar...</strong>
          bel og'rig'i jarohatdan keyin boshlangan bo'lsa, sizni tunda uyg'otsa, oyoqlarda uvishish, chimchilash yoki holsizlik, siydik yoki axlatni ushlab turishda muammolar, isitma yoki tushunarsiz ozish bilan kechsa. Bular oyoq muammolari emas.
        </div>`
      },
      {
        id: "what-helps", h2: "Nimani sinab ko'rishga arziydi",
        html: `        <ol>
          <li><strong>Uzun kunlar uchun tayanchli poyabzal.</strong> Qattiq poshna qopqog'iga ega stabil poyabzal oyoqning ichkariga aylanishini cheklaydi. <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> va <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> ko'p tanlanadigan boshlang'ich variantlardir.</li>
          <li><strong>Gumbaz tayanchli ichki tagliklar</strong> mavjud poyabzallaringizga, masalan, <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a>. Ularga asta-sekin o'rganing: <a href="/guides/how-to-break-in-orthotics/">ortopedik tagliklarga qanday o'rganish</a> sahifasini ko'ring.</li>
          <li><strong>Qorin va son mushaklarini mustahkamlang.</strong> Dumba va qorin mushaklari mashqlari oyoqdan boshlanadigan burilishni nazorat qilishga yordam beradi.</li>
          <li><strong>Oyoq mashqlari,</strong> masalan, "qisqa oyoq" mashqi va poshnada ko'tarilish. <a href="/guides/flat-feet-exercises-and-stretches/">Mashqlar majmuamizni</a> ko'ring.</li>
          <li><strong>To'rt-olti hafta vaqt bering.</strong> Agar belingiz aniq yaxshilanmasa, fizioterapevt yoki shifokorga murojaat qiling.</li>
        </ol>`
      }
    ],
    shop: {
      h2: "Oyoq bilan bog'liq bel og'rig'ida sinab ko'rish uchun poyabzal va tagliklar",
      ids: [["brooksAdrenaline", "Tayanchli kundalik poyabzal"], ["powerstepPinnacle", "Har qanday poyabzal uchun gumbaz tayanchi"], ["newBalance990", "Kun bo'yi kiyish uchun stabil poyabzal"]],
      all: ["/best-shoes-for-flat-feet/", "Yassi tovon uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon bel og'rig'iga sabab bo'lishi mumkinmi?", a: "U hissa qo'shishi mumkin. Yirik tadqiqot yurganda oyog'i ichkariga ko'proq aylanadigan ayollarda bel og'rig'i taxminan 1,5 baravar ko'proq uchrashini aniqlagan. Yassi tovon kamdan-kam hollarda yagona sabab bo'ladi." },
      { q: "Ortopedik tagliklar bel og'rig'iga yordam beradimi?", a: "Oyoq mexanikasi muammoning bir qismi bo'lsa, yordam berishi mumkin. Ularni qorin va son mushaklarini mustahkamlash bilan birga sinab ko'rish xavfsiz, lekin ular boshqa sabablardan kelib chiqqan bel og'rig'ini tuzatmaydi." },
      { q: "Yassi tovon va bel og'rig'ida qaysi poyabzal eng yaxshi?", a: "Qattiq poshna qopqog'i, keng tayanch yuzasi, yaxshi amortizatsiya va ichki taglik uchun joyi bor stabil poyabzal. Stabillik yugurish poyabzallari va tayanchli yurish poyabzallari ko'p tanlanadi." },
      { q: "Bel og'rig'im oyoqdan ekanini qanday bilsam bo'ladi?", a: "Belgilar: og'riq kun bo'yi tik turganda kuchayadi, o'tirganda yengillashadi va tayanchli poyabzalda kamayadi, poyabzal esa ichki chetidan yeyiladi. Fizioterapevt qomatingiz va yurishingizni tekshirishi mumkin." }
    ],
    sources: [SRC.menzBack]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/arch-support-vs-cushioning",
    crumbs: CRUMBS,
    crumbName: "Gumbaz tayanchi va amortizatsiya",
    date: DATE,
    title: "Gumbaz tayanchi yoki amortizatsiya: yassi tovonga qaysisi?",
    description: "Gumbaz tayanchi va amortizatsiya turli vazifani bajaradi. Ular yassi tovonga nima beradi, yumshoq poyabzal qachon zararli, ikkalasini qanday olish mumkin.",
    eyebrow: EYEBROW,
    h1: "Gumbaz tayanchi yoki amortizatsiya: yassi tovonga qaysi biri kerak?",
    lede: "Yumshoq poyabzal do'konda juda yoqimli tuyuladi, lekin yumshoqlik tayanch emas. Yassi tovonda tuzilma odatda amortizatsiyadan muhimroq, eng yaxshi poyabzallar esa ikkalasini ham beradi. Ularni qanday farqlashni quyida tushuntiramiz.",
    sections: [
      {
        id: "difference", h2: "Farq har biri uchun bir jumlada",
        html: `        <ul>
          <li><strong>Gumbaz tayanchi</strong> oyog'ingiz qanday harakatlanishini nazorat qiladi: gumbazning cho'kishi va oyoqning ichkariga aylanishiga yo'l qo'ymaydi.</li>
          <li><strong>Amortizatsiya</strong> zarbani yutadi: har bir qadamni yumshatadi, lekin harakatni nazorat qilmaydi.</li>
        </ul>
        <p>Qalin, yumshoq ko'pik aslida yassi oyoqning ko'proq cho'kishi va ichkariga aylanishiga imkon berishi mumkin, chunki unda tiralib turadigan qattiq narsa yo'q.</p>`
      },
      {
        id: "compare", h2: "Yonma-yon taqqoslash",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col"></th><th scope="col">Gumbaz tayanchi</th><th scope="col">Amortizatsiya</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Asosiy vazifasi</strong></td><td>Harakatni nazorat qilish, gumbazni ushlab turish</td><td>Zarbani yutish</td></tr>
              <tr><td><strong>Qanday seziladi</strong></td><td>Gumbaz ostida qattiq, poshna mahkam</td><td>Oyoq ostida yumshoq, prujinali</td></tr>
              <tr><td><strong>Nimadan hosil bo'ladi</strong></td><td>Ichki tomondagi qattiq o'rta taglik, poshna qopqog'i, ichki taglik shakli</td><td>O'rta taglik ko'pigining qalinligi va yumshoqligi</td></tr>
              <tr><td><strong>Nimaga yordam beradi</strong></td><td>Gumbaz va poshna og'rig'i, ortiqcha pronatsiya, charchagan oyoqlar</td><td>Qattiq pollar, uzoq masofalar, oyoq old qismidagi og'riq</td></tr>
              <tr><td><strong>Haddan tashqari ko'p bo'lsa</strong></td><td>Qattiq tuyuladi, gumbaz ostida bosim</td><td>Beqaror, oyoq cho'kadi va ichkariga aylanadi</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "flat-feet", h2: "Yassi tovonga odatda nima kerak",
        html: `        <p>Yassi tovonli odamlarning ko'pchiligiga <strong>avval tayanch, keyin faoliyatiga yetarli amortizatsiya</strong> eng yaxshi mos keladi:</p>
        <ul>
          <li><strong>Ortiqcha pronatsiya yoki gumbaz og'rig'i:</strong> qattiq tayanch va yaxshi amortizatsiyani birlashtirgan <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> yoki <a href="/shoe-reviews/asics-gel-kayano-review/">ASICS Gel-Kayano</a> kabi stabillik poyabzali.</li>
          <li><strong>Qattiq pollarda uzun kunlar:</strong> ko'proq amortizatsiya, lekin stabil asosda. <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> kabi keng, maksimal amortizatsiyali poyabzal va tayanchli ichki taglik ko'pchilikka mos keladi.</li>
          <li><strong>Sizga yoqadigan, lekin juda yumshoq poyabzal:</strong> <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> kabi tuzilmali ichki taglik qo'shing.</li>
          <li><strong>Supinatsiyasi borlar</strong> (tashqi chetning yeyilishi) bundan istisno: ularga tayanchdan ko'ra amortizatsiya ko'proq kerak. <a href="/guides/supination-vs-overpronation/">Supinatsiya va ortiqcha pronatsiya</a> sahifasini ko'ring.</li>
        </ul>`
      },
      {
        id: "test", h2: "Do'konda uchta test",
        html: `        <ol>
          <li><strong>Burash testi:</strong> poyabzalni poshna va tumshug'idan ushlab, kir siqqandek burang. Tayanchli poyabzal qarshilik qiladi.</li>
          <li><strong>Poshnani siqish:</strong> poshnaning orqa qismini bosing. U qattiq bo'lishi, bukilib ketmasligi kerak.</li>
          <li><strong>Bukish testi:</strong> poyabzal o'rtasidan emas, barmoqlar joyidan bukilishi kerak.</li>
        </ol>
        <p>Poyabzal uchala testdan o'tib, oyoq ostida baribir yumshoq tuyulishi mumkin. Aynan shu uyg'unlikni izlaysiz.</p>`
      }
    ],
    shop: {
      h2: "Tayanch, amortizatsiya yoki ikkalasi",
      ids: [["asicsGelKayano", "Tayanch + amortizatsiya"], ["hokaBondi", "Maksimal amortizatsiya, stabil asos"], ["superfeetGreen", "Har qanday poyabzalga tayanch qo'shadi"]],
      all: ["/best-shoes-for-flat-feet/", "Yassi tovon uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Amortizatsiyali poyabzal yassi tovonga yaxshimi?", a: "Faqat amortizatsiyaning o'zi yetarli emas. Juda yumshoq poyabzal yassi oyoqning ko'proq cho'kishiga imkon berishi mumkin. Ichki tomonda qattiq tayanchi bor stabil asosdagi amortizatsiyani izlang." },
      { q: "Plantar fassiitda gumbaz tayanchi yaxshiroqmi yoki amortizatsiya?", a: "Odatda ikkalasi ham: plantar fassiyaga tushadigan zo'riqishni kamaytirish uchun gumbaz tayanchi va poshna ostida amortizatsiya. Ko'plab stabillik poyabzallari va tayanchli ichki tagliklar ikkalasini ham beradi." },
      { q: "Amortizatsiyali poyabzalga gumbaz tayanchi qo'shsa bo'ladimi?", a: "Ha. Tuzilmali ichki taglik sizga yoqadigan yumshoq poyabzalga tayanch qo'shishning eng oson yo'li, faqat poyabzalning ichki tagligi olinadigan va joyi yetarli bo'lsin." },
      { q: "Yassi tovonga maksimal amortizatsiya kerakmi?", a: "Shart emas. Yassi tovonli ko'p odamlar o'rtacha amortizatsiyali stabillik poyabzallarida o'zini yaxshi his qiladi. Maksimal amortizatsiyali poyabzallar qattiq pollarda uzun kunlar uchun mos, yaxshisi keng, stabil asosli bo'lsin." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/running-with-flat-feet",
    crumbs: CRUMBS,
    crumbName: "Yassi tovon bilan yugurish",
    date: DATE,
    title: "Yassi tovon bilan yugurish: boshlovchilar uchun (2026)",
    description: "Ha, yassi tovon bilan yugurish mumkin. Jarohat xavfi haqida tadqiqotlar, birinchi yugurish poyabzalini tanlash va xavfsiz boshlash uchun 8 haftalik reja.",
    eyebrow: EYEBROW,
    h1: "Yassi tovon bilan yugurish: boshlovchilar uchun qo'llanma",
    lede: "Yassi tovon yugurishingizga to'sqinlik qilmaydi. Yangi yuguruvchilar ishtirokidagi yirik tadqiqot o'rtacha pronatsiyali oyoqlar neytral oyoqlarga qaraganda ko'proq jarohatlanmasligini ko'rsatdi. Yuklamani qanchalik tez oshirishingiz va poyabzalingiz qulayligi muhimroq.",
    sections: [
      {
        id: "can-you", h2: "Yassi tovon bilan yugurish mumkinmi?",
        html: `        <p>Ha. <em>British Journal of Sports Medicine</em> jurnalida chop etilgan, 927 nafar boshlovchi yuguruvchi bir yil kuzatilgan tadqiqotda yassi tovonda ko'p uchraydigan o'rtacha pronatsiyali oyoqli yuguruvchilar neytral oyoqlilarga qaraganda ko'proq jarohatlanmagan. Ularning barchasi neytral poyabzalda yugurgan.</p>
        <p>Ikki izoh: tadqiqot <strong>kuchli</strong> pronatsiyali oyoqlar bo'yicha savolga aniq javob bermagan va unga faqat boshida jarohati bo'lmagan odamlar kiritilgan. Agar sizda allaqachon oyoq, boldir yoki tizza og'rig'i bo'lsa, tayanchliroq poyabzal oqilona tanlov.</p>`
      },
      {
        id: "shoes", h2: "Birinchi yugurish poyabzalini tanlash",
        html: `        <ul>
          <li><strong>Avval qulaylik.</strong> Bir nechta juftni kiyib ko'ring va do'konda yengil yugurganda eng yaxshi tuyulganini tanlang. Qulaylik poyabzal sizga mos kelishining eng yaxshi ko'rsatkichlaridan biri.</li>
          <li><strong>Og'riq yoki ichki chetning kuchli yeyilishi bo'lsa, stabillik.</strong> <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> va <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a> tabiiy tuyuladigan yengil stabillik poyabzallari.</li>
          <li><strong>Neytral poyabzal ham bo'laveradi,</strong> agar og'riq bo'lmasa va neytral poyabzal yaxshiroq tuyulsa.</li>
          <li><strong>Kenglikni to'g'ri tanlang.</strong> Yassi tovonga ko'pincha ko'proq joy kerak. <a href="/shoe-width-chart/">Poyabzal kengligi jadvalini</a> ko'ring.</li>
        </ul>
        <p>Ko'proq variantlar <a href="/best-running-shoes-flat-feet/">yassi tovon uchun eng yaxshi yugurish poyabzallari</a> sahifamizda.</p>`
      },
      {
        id: "plan", h2: "Asta-sekin boshlash uchun 8 haftalik reja",
        html: `        <p>Haftasiga uch mashg'ulot, oralarida bir kun dam olish. Keyingi haftaga faqat oldingisi oson va og'riqsiz o'tgan bo'lsa o'ting.</p>
      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Hafta</th><th scope="col">Har bir mashg'ulot</th><th scope="col">Jami yugurish</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1</strong></td><td>8 &times; (1 daq yugurish, 2 daq yurish)</td><td>8 daq</td></tr>
              <tr><td><strong>2</strong></td><td>7 &times; (2 daq yugurish, 2 daq yurish)</td><td>14 daq</td></tr>
              <tr><td><strong>3</strong></td><td>6 &times; (3 daq yugurish, 1,5 daq yurish)</td><td>18 daq</td></tr>
              <tr><td><strong>4</strong></td><td>5 &times; (4 daq yugurish, 1,5 daq yurish)</td><td>20 daq</td></tr>
              <tr><td><strong>5</strong></td><td>4 &times; (6 daq yugurish, 1,5 daq yurish)</td><td>24 daq</td></tr>
              <tr><td><strong>6</strong></td><td>3 &times; (9 daq yugurish, 1,5 daq yurish)</td><td>27 daq</td></tr>
              <tr><td><strong>7</strong></td><td>2 &times; (14 daq yugurish, 1 daq yurish)</td><td>28 daq</td></tr>
              <tr><td><strong>8</strong></td><td>25&ndash;30 daq yengil, to'xtovsiz</td><td>25&ndash;30 daq</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Gaplasha oladigan sur'atda yuguring. Besh daqiqa tez yurish bilan qiziting.</p>`
      },
      {
        id: "tips", h2: "Ayniqsa yassi tovonga yordam beradigan maslahatlar",
        html: `        <ul>
          <li><strong>Yuklamani sekin oshiring.</strong> Masofa yoki tezlikning keskin oshishi oyoq turidan ko'ra ko'proq jarohatlarga sabab bo'ladi.</li>
          <li><strong>Oyoq va boldir mushaklarini mustahkamlang.</strong> Haftasiga ikki-uch marta poshnada ko'tarilish va "qisqa oyoq" mashqi. <a href="/guides/flat-feet-exercises-and-stretches/">Mashqlar majmuamizni</a> ko'ring.</li>
          <li><strong>Poshnani mahkam ushlaydigan qilib bog'lang.</strong> "Poshna qulfi" usuli oyoqning sirpanishini to'xtatadi. <a href="/guides/how-to-lace-shoes-for-flat-feet/">Yassi tovon uchun bog'ich bog'lash</a> sahifasini ko'ring.</li>
          <li><strong>Yumshoqroq yuzalarni tanlang:</strong> dastlabki haftalarda stadion yo'lakchasi, so'qmoqlar yoki yugurish yo'lakchasi.</li>
          <li><strong>Boldir og'rig'iga e'tibor bering.</strong> Bu eng ko'p uchraydigan ogohlantiruvchi belgi. <a href="/guides/shin-splints-and-flat-feet/">Boldir og'rig'i (shin splints) va yassi tovon</a> sahifasini ko'ring.</li>
          <li><strong>Poyabzalni o'z vaqtida almashtiring.</strong> <a href="/guides/shoe-lifespan-and-rotation/">Poyabzal xizmat muddati kalkulyatorimizdan</a> foydalaning.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Yassi tovon uchun boshlovchilarga qulay yugurish poyabzallari",
      ids: [["brooksAdrenaline", "Yengil stabillik, eng ommabop"], ["sauconyGuide", "Yengilroq stabillik"], ["asicsGelKayano", "Ko'proq tayanch va amortizatsiya"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon bilan yugurish zararlimi?", a: "Yo'q. Boshlovchi yuguruvchilar ustidagi tadqiqot o'rtacha pronatsiyali oyoqlar neytral oyoqlarga qaraganda ko'proq jarohatlanmasligini ko'rsatdi. Yuklamani asta-sekin oshirish oyoq turidan muhimroq." },
      { q: "Yassi tovon uchun stabillik poyabzali kerakmi?", a: "Har doim emas. Og'riq bo'lmasa, eng qulay poyabzalni tanlang. Agar gumbaz, boldir yoki tizza og'rig'i yoki ichki chetning kuchli yeyilishi bo'lsa, stabillik poyabzali oqilona tanlov." },
      { q: "Yassi tovonli boshlovchi yugurishni qanday boshlashi kerak?", a: "Haftasiga uch marta yugurish va yurishni almashtiruvchi reja bilan, taxminan sakkiz hafta davomida yuklamani sekin oshirib, yaxshi mos keladigan qulay poyabzalda, oddiy oyoq va boldir mashqlari bilan birga." },
      { q: "Yugurish yassi tovonni yomonlashtirishi mumkinmi?", a: "Yugurish gumbazni yassilashtirishi haqida ishonchli dalil yo'q. Og'riq odatda juda tez ko'p yugurishdan yoki eskirgan poyabzaldan kelib chiqadi." },
      { q: "Ortopedik tagliklarda yugurish kerakmi?", a: "Agar ulardan allaqachon foydalansangiz va ular qulay bo'lsa, ha. Avval kiyish vaqtini oshiring, keyin qisqa, yengil yugurishlardan boshlang." }
    ],
    sources: [SRC.nielsenRun]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/standing-all-day-with-flat-feet",
    crumbs: CRUMBS,
    crumbName: "Yassi tovon bilan kun bo'yi tik turish",
    date: DATE,
    title: "Yassi tovon bilan kun bo'yi tik turish: 10 ta maslahat",
    description: "Yassi tovon bilan uzun smenalarni yengillashtirish yo'llari: poyabzal, tagliklar, gilamchalar, paypoqlar, tanaffuslar va cho'zilish mashqlari.",
    eyebrow: EYEBROW,
    h1: "Yassi tovon bilan kun bo'yi tik turish: og'riqni kamaytirishning 10 yo'li",
    lede: "Hamshiralar, sotuvchilar va ombor xodimlari, oshpazlar, o'qituvchilar: uzoq soatlab tik turish har qanday oyoq uchun og'ir, yassi oyoq uchun esa yanada og'irroq. Poyabzaldan tortib gilamcha va qisqa tanaffuslargacha bo'lgan bu o'nta o'zgarish eng katta farq qiladi.",
    sections: [
      {
        id: "why", h2: "Nega tik turish yassi tovonga shunchalik og'ir",
        html: `        <p>Bir joyda tik turish bir xil mushaklarni tinimsiz ishlatadi, qon esa boldirlarda to'planib qoladi. Kanadaning mehnat xavfsizligi agentligi CCOHS tik turib ishlashning keng tarqalgan oqibatlari sifatida oyoq og'rig'i, oyoqlar shishishi, mushaklar charchashi va bel og'rig'ini sanab o'tadi. Yassi tovonda esa kun davomida gumbaz yanada cho'kadi, shuning uchun qancha uzoq tursangiz, paylar va plantar fassiyaga shuncha ko'p yuk tushadi.</p>`
      },
      {
        id: "tips", h2: "Uzun smenalarni yengillashtirishning 10 yo'li",
        html: `        <ol>
          <li><strong>Tik turish uchun mo'ljallangan poyabzal kiying.</strong> Qattiq poshna qopqog'i, keng stabil asos, amortizatsiya va olinadigan ichki taglik. <a href="/best-shoes-for-nurses-with-flat-feet/">Hamshiralar va kun bo'yi tik turuvchilar uchun poyabzallar</a> hamda <a href="/best-work-shoes-flat-feet/">ish poyabzallari</a> sahifalarini ko'ring.</li>
          <li><strong>Gumbaz tayanchini qo'shing.</strong> <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> kabi yarim qattiq ichki taglik smena davomida gumbazning cho'kishiga yo'l qo'ymaydi.</li>
          <li><strong>Ikki juftni almashtirib kiying.</strong> Ko'pik kiyishlar orasida tiklanadi. <a href="/guides/shoe-lifespan-and-rotation/">Poyabzallarni almashtirib kiyish</a> sahifasini ko'ring.</li>
          <li><strong>Imkon bo'lsa, charchoqqa qarshi gilamcha ustida turing.</strong> CCOHS qayd etishicha, gilamchalar qattiq pollarda charchoqni kamaytiradi, lekin yaxshi poyabzal o'rniga emas, u bilan birga eng yaxshi ishlaydi.</li>
          <li><strong>Vazningizni ko'chiring va harakatlaning.</strong> Har bir necha daqiqada holatingizni o'zgartiring, bir oyoqni ko'tarish uchun oyoq tirgagi yoki to'siqdan foydalaning va imkon bo'lganda yuring.</li>
          <li><strong>Ish imkon bersa, o'tiring.</strong> CCOHS tik turib ishlovchilar uchun iloji boricha o'rindiq bo'lishini tavsiya qiladi.</li>
          <li><strong>Kompression paypoq kiying.</strong> Ular oyoqlar shishishi va charchashini kamaytirishi mumkin. <a href="/best-compression-socks-for-flat-feet/">Yassi tovon uchun kompression paypoqlar</a> sahifasini ko'ring.</li>
          <li><strong>Tanaffuslarda cho'zilish mashqlarini bajaring.</strong> Devorga tiralib boldirni cho'zish va gumbazni to'p ustida dumalatish ikki daqiqa oladi.</li>
          <li><strong>Ishdan keyin tiklaning.</strong> Oyoqlaringizni 10–15 daqiqa ko'tarib qo'ying va uyda yalangoyoq yurish o'rniga tayanchli tiklovchi sandal kiying.</li>
          <li><strong>Eskirgan poyabzalni almashtiring.</strong> Qattiq pollarda kiyiladigan ish poyabzallari bir necha oy ichida tayanchini yo'qotadi.</li>
        </ol>`
      },
      {
        id: "shoes", h2: "Tik turish uchun poyabzalda nimaga e'tibor berish kerak",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Xususiyat</th><th scope="col">Nega yassi tovon uchun muhim</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Qattiq poshna qopqog'i</strong></td><td>Gumbaz charchaganda poshnaning ichkariga aylanishini to'xtatadi</td></tr>
              <tr><td><strong>Keng, stabil asos</strong></td><td>Yukni taqsimlaydi va bir joyda turganda barqarorlik beradi</td></tr>
              <tr><td><strong>Amortizatsiya</strong></td><td>Qattiq pollarning ta'sirini yumshatadi</td></tr>
              <tr><td><strong>Rocker taglik</strong></td><td>Yurganingizda depsinishni osonlashtiradi</td></tr>
              <tr><td><strong>Olinadigan ichki taglik</strong></td><td>Ortopedik tagligingiz uchun joy</td></tr>
              <tr><td><strong>Sirpanishga chidamlilik</strong></td><td>Oshxonalar, shifoxonalar va nam joylarda zarur</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Agar ishingizda himoya poyabzali talab qilinsa, ish joyingizdagi xavflarga mos sertifikatlangan modelni tanlang, so'ng unga o'zingizning gumbaz tayanchingizni qo'shing.</p>`
      }
    ],
    shop: {
      h2: "Uzun smenalar uchun ommabop tanlovlar",
      ids: [["danskoProfessional", "Hamshiralar uchun klassik klog"], ["brooksGhostMax", "Maksimal amortizatsiya, rocker"], ["skechersWork", "Sirpanmaydigan ish poyabzali"]],
      all: ["/best-shoes-for-nurses-with-flat-feet/", "Hamshiralar uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon bilan kun bo'yi tik turish uchun qaysi poyabzal eng yaxshi?", a: "Qattiq poshna qopqog'i, keng stabil asos, yaxshi amortizatsiya va gumbaz tayanchi uchun olinadigan ichki tagligi bor poyabzal. Kloglar, maksimal amortizatsiyali poyabzallar va stabillik yurish poyabzallari ko'p tanlanadi." },
      { q: "Charchoqqa qarshi gilamchalar yassi tovonga yordam beradimi?", a: "Ular qattiq pollarda charchoqni kamaytirishga yordam beradi, lekin tayanchli poyabzal o'rniga emas, u bilan birga eng yaxshi ishlaydi." },
      { q: "Kun bo'yi tik turish uchun kompression paypoqlar yaxshimi?", a: "Ko'pchilik ular uzun smenalarda oyoqlar shishishi va charchashini kamaytirishini sezadi. Qulay kompression darajasini va to'g'ri o'lchamni tanlang." },
      { q: "Kun bo'yi tik turgandan keyin oyoq og'rig'ini qanday yengillashtirish mumkin?", a: "Oyoqlaringizni ko'taring, boldirlaringizni cho'zing, gumbazni to'p ustida dumalating va uyda yalangoyoq yurish o'rniga tayanchli sandal kiying. Og'riq haftalab davom etsa, podiatrga murojaat qiling." }
    ],
    sources: [SRC.ccohsStand, SRC.ccohsMats]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/how-to-read-shoe-wear-patterns",
    crumbs: CRUMBS,
    crumbName: "Poyabzal yeyilishini o'qish",
    date: DATE,
    title: "Poyabzal yeyilishini qanday o'qish va u nimani anglatadi",
    description: "Eski poyabzalingizdagi yeyilish oyog'ingiz haqida nima deydi: ichki chet, tashqi chet, poshna va old qism yeyilishi hamda har biriga mos poyabzal turi.",
    eyebrow: EYEBROW,
    h1: "Poyabzal yeyilishini qanday o'qish va u keyingi juftingiz uchun nimani anglatadi",
    lede: "Eski poyabzalingiz bepul yurish tahlilidir. Tagligining qayeri yeyilgani va poshnasi qaysi tomonga og'gani oyoqlaringiz qanday harakatlanishi haqida ko'p narsa aytadi: sizga ko'proq tayanch, ko'proq amortizatsiya yoki shunchaki yangi juft kerakmi.",
    sections: [
      {
        id: "how", h2: "Poyabzalingizni qanday tekshirish kerak",
        html: `        <ol>
          <li>Kamida bir necha oy kiyilgan juftni tanlang, yaxshisi yurish yoki yugurish poyabzalingizni.</li>
          <li>Ularni yaxshi yorug'likda ag'daring va protektor qayerda eng silliq ekaniga qarang.</li>
          <li>Ularni ko'z darajasidagi stolga qo'yib, orqadan qarang. Poshna qopqog'i tik turibdimi, ichkariga og'ganmi yoki tashqariga?</li>
          <li>Ichidagi taglikka qarang: eng chuqur botiqlar qayerda?</li>
        </ol>`
      },
      {
        id: "patterns", h2: "Ko'p uchraydigan yeyilish turlari",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Nimani ko'rasiz</th><th scope="col">Odatda nimani anglatadi</th><th scope="col">Keyin nimani izlash kerak</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Ichki chet yeyilgan, poshna ichkariga og'gan</strong></td><td>Ortiqcha pronatsiya, yassi tovonda ko'p uchraydi</td><td>Stabillik poyabzali yoki gumbaz tayanchi</td></tr>
              <tr><td><strong>Tashqi chet butun uzunligi bo'ylab yeyilgan, poshna tashqariga og'gan</strong></td><td>Supinatsiya (underpronatsiya)</td><td>Neytral, amortizatsiyali poyabzal</td></tr>
              <tr><td><strong>Poshnaning tashqi qismi yeyilgan, qolgan qismi bir tekis</strong></td><td>Normal: ko'pchilik poshnaning tashqi qismiga tushadi</td><td>Shunga o'xshash poyabzalni tanlashda davom eting</td></tr>
              <tr><td><strong>Oyoq kafti va bosh barmoq osti eng ko'p yeyilgan</strong></td><td>Oyoq old qismining ichki tomonidan depsinish, ko'pincha ortiqcha pronatsiya bilan</td><td>Stabillik poyabzali, kenglikni tekshiring</td></tr>
              <tr><td><strong>Faqat poshna kuchli yeyilgan</strong></td><td>Poshnaga kuchli tushish, ba'zan haddan tashqari uzun qadam</td><td>Poshnada ko'proq amortizatsiya, qisqaroq qadamlar</td></tr>
              <tr><td><strong>Bir poyabzal boshqacha yeyiladi</strong></td><td>Harakatingizda o'ng va chap tomon o'rtasida farq bor</td><td>Og'riq bo'lsa, yurishni tekshirtirishga arziydi</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Faqat poshnaning tashqi chetidagi yeyilish normal holat va supinatsiya belgisi emas. Butun taglikka qarang.</p>`
      },
      {
        id: "flat-feet", h2: "Yassi tovonda odatda nima ko'rinadi",
        html: `        <p>Ortiqcha pronatsiyali yassi oyoq odatda poshnaning ichki qismini va bosh barmoq ostidagi joyni yeydi, orqadan qaralganda esa poshna qopqog'i ichkariga og'gan bo'ladi. Ichki taglikda gumbaz bo'shlig'i bo'lmagan, yassi va keng iz ko'rinishi mumkin. Agar shuni ko'rsangiz va gumbaz, boldir yoki tizza og'rig'i bo'lsa, <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> kabi stabillik poyabzali yoki <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> kabi ichki taglik mantiqiy keyingi qadam. <a href="/best-shoes-for-overpronation/">Ortiqcha pronatsiya uchun eng yaxshi poyabzallar</a> sahifasini ko'ring.</p>
        <p>Agar poyabzalingiz aksincha tashqi tomondan yeyilsa, stabillik poyabzali sotib olishdan oldin <a href="/guides/supination-vs-overpronation/">supinatsiya va ortiqcha pronatsiya</a> sahifasini o'qing.</p>`
      },
      {
        id: "replace", h2: "Yeyilish qachon yangi poyabzal vaqti kelganini bildiradi",
        html: `        <ul>
          <li>Asosiy tayanish joylarida protektor silliqlashgan yoki o'rta taglik ko'pigida chuqur burmalar paydo bo'lgan.</li>
          <li>Poshna qopqog'i sezilarli darajada og'gan yoki bosganda yumshoq tuyuladi.</li>
          <li>Ilgari qarshilik qilgan poyabzal endi oson buraladi.</li>
          <li>Yurish yoki yugurishdan keyin ilgari bo'lmagan og'riqlar paydo bo'ladi.</li>
        </ul>
        <p><a href="/guides/shoe-lifespan-and-rotation/">Poyabzal xizmat muddati kalkulyatorimiz</a> yana qancha masofaga yetishini taxmin qiladi.</p>`
      }
    ],
    shop: {
      h2: "Yeyilish turiga qarab keyingi juft",
      ids: [["brooksAdrenaline", "Ichki chet yeyilishi"], ["hokaBondi", "Tashqi chet yeyilishi"], ["superfeetGreen", "Har qanday poyabzalga tayanch qo'shing"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Poyabzalning ichki tomondan yeyilishi nimani anglatadi?", a: "Ichki chetning yeyilishi, ayniqsa poshnada va bosh barmoq ostida, odatda ortiqcha pronatsiyani anglatadi. Bu yassi tovonda ko'p uchraydi." },
      { q: "Poyabzalning tashqi tomondan yeyilishi nimani anglatadi?", a: "Faqat poshnaning tashqi qismi yeyilishi normal holat. Butun tashqi chet bo'ylab yeyilish va poshnaning tashqariga og'ishi supinatsiyaga ishora qiladi." },
      { q: "Poyabzal yeyilishidan yassi tovon borligini bilsa bo'ladimi?", a: "U kuchli ishoralar beradi. Ichki chetning yeyilishi va poshna qopqog'ining ichkariga og'ishi odatiy belgilar. Aniqroq tasavvur uchun buni nam iz testi bilan birga qo'llang." },
      { q: "Notekis yeyilgan poyabzalni almashtirish kerakmi?", a: "Agar poshna qopqog'i og'gan yoki taglik ba'zi joylarda silliqlashib ketgan bo'lsa, ha. Notekis yeyilish oyog'ingizni o'sha holatga yanada ko'proq itaradi." }
    ]
  }
];

module.exports = { PAGES };
