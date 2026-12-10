/*
 * Uzbek (Latin script) translations of the head-to-head comparisons defined in
 * scripts/reference-pages-compare.js. Built by scripts/gen-reference-pages.js.
 */
"use strict";

const { DATE } = require("../reference-shared");
const { scoreTable } = require("../reference-tables");

const CRUMBS = [{ name: "Taqqoslashlar", path: "uz/comparisons/" }];
const EYEBROW = "Taqqoslash";
const SHOP_H2 = "Joriy narxlarni tekshiring";

const ROWS = ["Stabillik", "Amortizatsiya", "Keng oyoqqa moslik", "Narx-sifat", "Chidamlilik", "Umumiy"];
const SCORES_NOTE = `        <p class="muted">Ballar 10 ballik shkalada berilgan va to'liq sharhlarimizdan olingan; har bir mahsulot bir xil usulda baholanadi (<a href="/shoe-database/">qanday baholaymiz</a>). Har bir qatordagi yuqoriroq ball qalin harf bilan ajratilgan.</p>`;

const PAGES = [
  {
    lang: "uz",
    path: "uz/comparisons/hoka-bondi-vs-brooks-adrenaline-gts",
    crumbs: CRUMBS,
    crumbName: "Hoka Bondi va Brooks Adrenaline GTS",
    date: DATE,
    title: "Hoka Bondi va Brooks Adrenaline GTS: yassi tovon uchun",
    description: "Maksimal amortizatsiyami yoki yo'naltiruvchi stabillikmi? Hoka Bondi va Brooks Adrenaline GTS yassi tovon uchun: tayanch, amortizatsiya, moslik.",
    eyebrow: EYEBROW,
    h1: "Hoka Bondi va Brooks Adrenaline GTS: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Bu ikki poyabzal yassi tovonli odamlarga deyarli boshqa har qanday poyabzaldan ko'ra ko'proq tavsiya qilinadi, lekin turli sabablarga ko'ra. Bondi keng va stabil asosdagi amortizatsiyaga tayanadi. Adrenaline GTS esa oyog'ingizni yo'naltirib turadigan tayanchga. Sizga qaysi biri kerakligi asosiy muammongiz zarb kuchimi yoki oyoqning ichkariga aylanishimi, shunga bog'liq.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Brooks Adrenaline GTS ni tanlang,</strong> agar sizda ortiqcha pronatsiya bo'lsa, gumbaz, boldir yoki tizzada og'riq sezsangiz yoki yugurish, yurish va tik turish uchun bitta poyabzal istasangiz.</li>
          <li><strong>Hoka Bondi ni tanlang,</strong> agar asosiy muammongiz qattiq pol bo'lsa: beton yoki kafelda uzoq smenalar, poshna va old qismdagi og'riq, va iloji boricha ko'proq amortizatsiya istasangiz.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("hokaBondi", "brooksAdrenaline", "uz", ["", "Hoka Bondi", "Brooks Adrenaline GTS"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "support", h2: "Tayanch: keng asos va GuideRails",
        html: `        <p><strong>Adrenaline GTS</strong> Brooks kompaniyasining GuideRails tizimidan foydalanadi: u oyoqning ortiqcha ichkariga aylanishini qattiq yoki aniq sezilarli tuzatuvchi hissiz cheklaydi. Aynan shuning uchun u ortiqcha pronatsiya uchun yaxshiroq tanlov. To'rt oylik kiyish davomida uning tayanchi amortizatsiyasidan uzoqroq saqlandi.</p>
        <p><strong>Bondi</strong> da maxsus stabillik elementlari yo'q. Uning stabilligi baland ko'pik qatlami ostidagi juda keng platformadan keladi, bu esa uni chayqalishdan saqlaydi. Yassi tovonli ko'p odamlar uchun bu yetarli, lekin bu Adrenaline ga qaraganda yumshoqroq va kamroq yo'naltirilgan tayanch.</p>`
      },
      {
        id: "cushioning", h2: "Amortizatsiya va his",
        html: `        <p>Bondi sotuvdagi eng ko'p amortizatsiyali poyabzallardan biri (bizning baholashimizda 10 dan 9,5). U qattiq polda tik turish va yurishdagi takroriy zarblarni yutishda o'zini eng yaxshi ko'rsatadi. Past poyabzaldan o'tayotgan bo'lsangiz, baland platformaga o'rganish uchun biroz vaqt kerak bo'ladi.</p>
        <p>Adrenaline o'rtacha amortizatsiyaga ega (7,5): qattiq stabil poyabzaldan yumshoqroq, Bondi dan qattiqroq va yugurishda yengilroq seziladi.</p>`
      },
      {
        id: "fit", h2: "Moslik va kengliklar",
        html: `        <p>Adrenaline GTS standart, keng va juda keng variantlarda chiqariladi, o'lchami odatdagiga to'g'ri keladi va barmoqlar qismi biroz kengroq. Bondi standart va keng variantlarda chiqariladi. Agar sizga juda keng kerak bo'lsa, Adrenaline ishonchliroq tanlov. Kengligingizni <a href="/shoe-width-chart/">poyabzal kengligi jadvalimiz</a> orqali tekshiring.</p>`
      },
      {
        id: "who", h2: "Kimga qaysi biri",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead><tr><th scope="col">Agar siz...</th><th scope="col">Tanlov</th></tr></thead>
            <tbody>
              <tr><td>Ortiqcha pronatsiyaga ega bo'lsangiz yoki gumbaz, boldir yoki tizzaning ichki tomonida og'riq bo'lsa</td><td>Brooks Adrenaline GTS</td></tr>
              <tr><td>Kun bo'yi beton yoki kafelda tik tursangiz</td><td>Hoka Bondi</td></tr>
              <tr><td>Muntazam yugursangiz</td><td>Brooks Adrenaline GTS</td></tr>
              <tr><td>Juda keng o'lcham kerak bo'lsa</td><td>Brooks Adrenaline GTS</td></tr>
              <tr><td>Og'riyotgan poshna va old qism uchun maksimal amortizatsiya istasangiz</td><td>Hoka Bondi</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Ko'pchilik oxir-oqibat ikkalasini ham oladi: yugurish va faol kunlar uchun Adrenaline, uzoq smenalar uchun Bondi. To'liq sharhlarni ko'ring: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> va <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a>.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["brooksAdrenaline", "Yo'naltiruvchi stabillik"], ["hokaBondi", "Maksimal amortizatsiya"]],
      all: ["/best-shoes-for-flat-feet/", "Yassi tovon uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun Hoka Bondi yaxshimi yoki Brooks Adrenaline?", a: "Ortiqcha pronatsiya va gumbaz og'rig'i uchun Brooks Adrenaline GTS, chunki uning GuideRails tizimi oyoqning ichkariga aylanishini cheklaydi. Qattiq polda uzoq kunlar uchun Hoka Bondi, chunki u keng asosda maksimal amortizatsiya beradi." },
      { q: "Hoka Bondi stabil poyabzalmi?", a: "Yo'q. Bu maksimal amortizatsiyali neytral poyabzal. Keng asosi uni stabil qiladi, lekin unda Adrenaline dagi GuideRails kabi maxsus stabillik elementlari yo'q." },
      { q: "Kun bo'yi tik turish uchun qaysi biri yaxshiroq?", a: "Ikkalasi ham mos keladi. Asosiy muammo zarb bo'lgan juda qattiq pollarda Bondi yaxshiroq. Agar oyog'ingiz ichkariga aylansa va kun oxiriga borib gumbaz bo'ylab og'risa, Adrenaline yaxshiroq." },
      { q: "Yugurish uchun qaysi biri yaxshiroq?", a: "Brooks Adrenaline GTS. U yengilroq seziladi va kundalik yugurish uchun mo'ljallangan. Bondi da ham yugurish mumkin, lekin uni asosan yurish va tik turish uchun tanlashadi." }
    ]
  },

  {
    lang: "uz",
    path: "uz/comparisons/brooks-adrenaline-gts-vs-saucony-guide",
    crumbs: CRUMBS,
    crumbName: "Brooks Adrenaline GTS va Saucony Guide",
    date: DATE,
    title: "Brooks Adrenaline GTS va Saucony Guide: yassi tovon uchun",
    description: "Yassi tovon uchun ikki mashhur yengil stabil yugurish poyabzali: tayanch, amortizatsiya, kengliklar, chidamlilik, narx va qaysi biri sizga mos.",
    eyebrow: EYEBROW,
    h1: "Brooks Adrenaline GTS va Saucony Guide: yassi tovon uchun qaysi stabil poyabzal?",
    lede: "Ikkalasi ham tuzatuvchi bo'lib sezilmaydigan, yengil stabillikka ega yugurish poyabzallari. Adrenaline GTS ko'proq tayanch va ko'proq kenglik variantlarini beradi. Saucony Guide yengilroq seziladi va odatda arzonroq, shuning uchun birinchi stabil poyabzal sifatida yaxshi tanlov.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Brooks Adrenaline GTS ni tanlang,</strong> agar ko'proq tayanch, keng va juda keng o'lchamlar hamda yurish va tik turishga ham yaxshi mos keladigan poyabzal kerak bo'lsa.</li>
          <li><strong>Saucony Guide ni tanlang,</strong> agar ortiqcha pronatsiyangiz yengil bo'lsa, oyog'ingiz standart kenglikda bo'lsa va stabil poyabzalni yengilroq, arzonroq yo'l bilan sinab ko'rmoqchi bo'lsangiz.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("brooksAdrenaline", "sauconyGuide", "uz", ["", "Brooks Adrenaline GTS", "Saucony Guide"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "support", h2: "Tayanch",
        html: `        <p><strong>Adrenaline</strong> ortiqcha harakatni nazorat qilish uchun GuideRails tizimidan foydalanadi va stabillik bo'yicha 10 dan 8 ball oladi. <strong>Guide</strong> esa alohida tayanch qo'shimchasi o'rniga PWRRUN ko'pigiga ichki tomondan tayanch qismini qo'shgan (stabillik bo'yicha 6,5). Bu ko'plab yengil holatlar uchun yetarli, lekin gumbazning sezilarli cho'kishi uchun emas. Agar Guide juda kam tayanch berayotgandek tuyulsa, bu keyingi safar qattiqroq poyabzal tanlash kerakligini bildiradi.</p>`
      },
      {
        id: "fit", h2: "Moslik, kenglik va balandlik farqi",
        html: `        <ul>
          <li><strong>Kenglik:</strong> Adrenaline standart, keng va juda keng variantlarda chiqariladi. Guide ning kengliklar tanlovi torroq, shuning uchun old qismingiz keng bo'lsa, sotib olishdan oldin tekshiring.</li>
          <li><strong>Balandlik farqi (drop):</strong> Adrenaline da taxminan 12 mm, Guide da taxminan 8 mm. Pastroq farq boldir mushaklari va Axill payiga biroz ko'proq yuk tushiradi.</li>
          <li><strong>Vazn:</strong> Adrenaline taxminan 10,5 oz (untsiya). Guide oyoq ostida yengilroq seziladi.</li>
        </ul>`
      },
      {
        id: "durability", h2: "Chidamlilik va narx-sifat",
        html: `        <p>To'rt oylik kiyish sinovimizda Adrenaline aralash yugurish va yurishda taxminan 280 milga chidadi, shundan keyin amortizatsiya sezilarli darajada yumshab qoldi; bu odatiy 300 dan 500 milgacha bo'lgan oraliqqa mos. Xaridorlar fikriga ko'ra, katta masofalarda Guide ning tag qismi tezroq yeyiladi. Guide odatda arzonroq turadi, shuning uchun narx-sifat bo'yicha yuqoriroq ball oladi.</p>
        <p>To'liq sharhlar: <a href="/shoe-reviews/brooks-adrenaline-gts-review/">Brooks Adrenaline GTS</a> va <a href="/shoe-reviews/saucony-guide-review/">Saucony Guide</a>. Qattiqroq variant uchun <a href="/comparisons/saucony-guide-vs-asics-gel-kayano/">Saucony Guide va ASICS Gel-Kayano</a> taqqoslashini ko'ring.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["brooksAdrenaline", "Ko'proq tayanch, ko'proq kenglik"], ["sauconyGuide", "Yengilroq, hamyonbop"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Saucony Guide Brooks Adrenaline kabi tayanch beradimi?", a: "Yo'q. Ikkalasi ham yengil stabillikka ega poyabzal, lekin Adrenaline dagi GuideRails ko'proq tayanch beradi. Guide yengil ortiqcha pronatsiyaga mos keladi." },
      { q: "Keng yassi tovon uchun qaysi biri yaxshiroq?", a: "Brooks Adrenaline GTS, u keng va juda keng variantlarda sotiladi. Guide ning kengliklar tanlovi torroq." },
      { q: "Qaysi biri uzoqroq xizmat qiladi?", a: "Katta masofalarda Adrenaline odatda yaxshiroq chidaydi. Xaridorlar Guide ning tag qismi tezroq yeyilishini aytishadi." },
      { q: "Saucony Guide birinchi stabil poyabzal sifatida yaxshimi?", a: "Ha. Uning yengilroq tayanchi va pastroq narxi sizga qancha stabillik kerakligini bilishning oqilona yo'li." }
    ]
  },

  {
    lang: "uz",
    path: "uz/comparisons/new-balance-990-vs-new-balance-928",
    crumbs: CRUMBS,
    crumbName: "New Balance 990 va 928",
    date: DATE,
    title: "New Balance 990 va 928: yassi tovon uchun qaysi biri?",
    description: "Yassi tovon uchun New Balance 990 mi yoki 928 mi? Kundalik krossovka va maxsus yurish poyabzali: stabillik, amortizatsiya, kengliklar va tashqi ko'rinish.",
    eyebrow: EYEBROW,
    h1: "New Balance 990 va 928: yassi tovon uchun qaysi biri yaxshiroq?",
    lede: "Ikkalasi ham tordan juda kenggacha o'lchamlarda chiqariladi, shuning uchun ikkalasi ham keng va yassi oyoqlarga tavsiya qilinadi. Farq maqsadda: 990 premium kundalik krossovka, 928 esa birinchi navbatda stabillik uchun yaratilgan yurish poyabzali.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>New Balance 928 ni tanlang,</strong> agar maksimal stabillik kerak bo'lsa: uzoq yurishlar, ishda tik turish, ichkariga qiyshayadigan to'piqlar. U ko'proq ortopedik poyabzalga o'xshaydi.</li>
          <li><strong>New Balance 990 ni tanlang,</strong> agar har kuni kiyadigan, oddiy kundalik krossovkaga o'xshaydigan stabil va keng krossovka kerak bo'lsa.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("newBalance990", "newBalance928", "uz", ["", "New Balance 990", "New Balance 928"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "stability", h2: "Stabillik: ENCAP va rollbar",
        html: `        <p><strong>990</strong> New Balance ning ENCAP o'rta tagidan foydalanadi: yumshoqroq o'zak atrofidagi qattiq poliuretan hoshiya. Bu oyoqni mustahkam tutadi va yonma-yon chayqalishni kamaytiradi. Kundalik krossovka uchun u stabil, lekin stabil poyabzalga qaraganda maxsus gumbaz tayanchi kamroq.</p>
        <p><strong>928</strong> ga rollbar poshna stabilizatori qo'shilgan: bu poshnadagi qattiq qism bo'lib, qadam qo'yganingizda poshnaning ichkariga qiyshayishiga qarshilik qiladi. Shuning uchun u stabillik bo'yicha 9 ball oladi, bu saytdagi eng yuqori ko'rsatkichlardan biri.</p>`
      },
      {
        id: "comfort", h2: "Amortizatsiya, ko'rinish va narx",
        html: `        <ul>
          <li><strong>Amortizatsiya:</strong> ikkalasi ham yumshoq emas, balki qattiqroq (har biri 6,5). Yumshoq poyabzal istasangiz, <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> ni ko'ring.</li>
          <li><strong>Ko'rinish:</strong> 990 klassik kundalik krossovka. 928 ko'proq tibbiy poyabzalga o'xshaydi va kamroq ranglarda chiqariladi.</li>
          <li><strong>Narx:</strong> 990 krossovka uchun premium narxda. 928 odatda arzonroq, shuning uchun narx-sifat bo'yicha yuqoriroq ball oladi.</li>
          <li><strong>Yugurish:</strong> ikkalasi ham yugurish poyabzali emas. Buning uchun <a href="/best-running-shoes-flat-feet/">yassi tovon uchun yugurish poyabzallari</a> sahifasini ko'ring.</li>
        </ul>
        <p>To'liq sharhlar: <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a> va <a href="/shoe-reviews/new-balance-928-review/">New Balance 928</a>.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["newBalance928", "Yurish uchun maksimal stabillik"], ["newBalance990", "Stabil kundalik krossovka"]],
      all: ["/best-walking-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun New Balance 928 yaxshimi yoki 990?", a: "928 rollbar poshna stabilizatori tufayli ko'proq stabillik beradi. Agar oddiy krossovka ko'rinishida stabillik va kenglik istasangiz, 990 yaxshiroq kundalik krossovka." },
      { q: "Ikkalasi ham keng o'lchamlarda chiqariladimi?", a: "Ha. Ikkalasi ham tordan juda kenggacha sotiladi, bu ommabop poyabzallar orasidagi eng keng o'lcham oraliqlaridan biri." },
      { q: "New Balance 990 yoki 928 da yugurish mumkinmi?", a: "Ikkalasi ham yugurish poyabzali emas. 990 kundalik krossovka, 928 esa yurish uchun yaratilgan." },
      { q: "Ishda tik turish uchun qaysi biri yaxshiroq?", a: "928, qattiq va keng asosi hamda rollbar stabilizatori tufayli. Agar polingiz juda qattiq bo'lsa, almashlab kiyish uchun Hoka Bondi kabi amortizatsiyali poyabzal qo'shishni o'ylab ko'ring." }
    ]
  },

  {
    lang: "uz",
    path: "uz/comparisons/superfeet-green-vs-sof-sole-insoles",
    crumbs: CRUMBS,
    crumbName: "Superfeet GREEN va Sof Sole tagliklari",
    date: DATE,
    title: "Superfeet GREEN va Sof Sole tagliklari: yassi tovon uchun",
    description: "Qattiq premium ortopedik taglik va arzon yumshoq taglik: Superfeet GREEN va Sof Sole Plantar Fasciitis yassi tovon uchun qanday farq qiladi.",
    eyebrow: EYEBROW,
    h1: "Superfeet GREEN va Sof Sole Plantar Fasciitis tagliklari: sizga qaysi biri kerak?",
    lede: "Bu ikki taglik turli muammolarni hal qiladi. Superfeet GREEN cho'kkan gumbazni joyida ushlab turadigan qattiq qobiq. Sof Sole esa gel qo'shimchali yumshoq taglik bo'lib, poshna va gumbazga tushadigan zarbni ancha arzonroq narxda yumshatadi.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Superfeet GREEN ni tanlang,</strong> agar gumbazingiz sezilarli darajada cho'ksa, ko'p vaqt oyoqda bo'lsangiz yoki yuqori zarbli mashg'ulotlar bilan shug'ullansangiz va sizga haqiqiy tuzilmali tayanch kerak bo'lsa.</li>
          <li><strong>Sof Sole ni tanlang,</strong> agar yassi tovoningiz yengil bo'lsa, asosiy shikoyatingiz charchagan, og'riyotgan oyoqlar bo'lsa yoki tagliklar umuman yordam berishini arzon yo'l bilan tekshirmoqchi bo'lsangiz.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("superfeetGreen", "sofSole", "uz", ["", "Superfeet GREEN", "Sof Sole"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "how", h2: "Ular qanday ishlaydi",
        html: `        <p><strong>Superfeet GREEN</strong> da butun uzunlik bo'ylab qattiq biomexanik qobiq, baland va qattiq gumbaz hamda ustki ko'pik qatlami bor. Qobiq poshnani neytralroq holatda ushlab turadi va gumbazning cho'kishini to'xtatadi. Bu Superfeet ning eng qattiq va eng baland gumbazli modeli (stabillik bo'yicha 9,5).</p>
        <p><strong>Sof Sole</strong> poshna va gumbaz qismida gel qo'shimchalari bo'lgan ko'pik asosdan va o'rtacha gumbaz bo'rtig'idan iborat. U tuzatishdan ko'ra yumshatadi (amortizatsiya bo'yicha 7,5, stabillik bo'yicha 5). Bu farq <a href="/guides/arch-support-vs-cushioning/">gumbaz tayanchi va amortizatsiya</a> qo'llanmasida tushuntirilgan.</p>`
      },
      {
        id: "practical", h2: "Moslik, o'rganish va xizmat muddati",
        html: `        <ul>
          <li><strong>Poyabzal ichidagi joy:</strong> GREEN qalin va sezilarli hajm egallaydi. Uni zavod taglig'i o'rniga, ichida biroz joyi bor poyabzalda ishlating. Sof Sole ko'proq poyabzalga sig'adi.</li>
          <li><strong>O'rganish:</strong> GREEN ga odatda asta-sekin o'rganish kerak. <a href="/guides/how-to-break-in-orthotics/">Ortopedik tagliklarga qanday o'rganish</a> sahifasini ko'ring. Sof Sole darhol qulay seziladi.</li>
          <li><strong>Xizmat muddati:</strong> GREEN qobig'i ancha uzoq xizmat qiladi (chidamlilik bo'yicha 8,5). Sof Sole ning ko'pigi va geli tezroq siqilib qoladi (5,5).</li>
          <li><strong>Narx:</strong> Sof Sole narxi bir necha baravar arzon, shuning uchun narx-sifat bo'yicha 9 ball oladi.</li>
        </ul>
        <p>To'liq sharhlar: <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> va <a href="/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/">Sof Sole</a>. Ikkisining o'rtasidagi variant kerakmi? <a href="/comparisons/superfeet-green-vs-powerstep-pinnacle/">Superfeet GREEN va Powerstep Pinnacle</a> taqqoslashini ko'ring.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["superfeetGreen", "Qattiq, tuzilmali tayanch"], ["sofSole", "Arzon amortizatsiya"], ["powerstepPinnacle", "O'rtacha variant"]],
      all: ["/best-insoles-for-flat-feet/", "Yassi tovon uchun eng yaxshi tagliklardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun Superfeet GREEN Sof Sole dan yaxshiroqmi?", a: "Gumbaz sezilarli cho'kkan bo'lsa, ha: GREEN ning qattiq qobig'i haqiqiy tuzilmali tayanch beradi. Yengil yassi tovon yoki charchagan oyoqlar uchun Sof Sole ning amortizatsiyasi ancha past narxda yetarli bo'lishi mumkin." },
      { q: "Sof Sole tagliklari plantar fasiitda yordam beradimi?", a: "Ular poshna va gumbazni yumshatadi va alomatlarni yengillashtirishi mumkin, lekin bu tibbiy davolash emas. Uzoq davom etadigan poshna og'rig'ini mutaxassis tekshirishi kerak." },
      { q: "Superfeet GREEN juda qattiq emasmi?", a: "Yengil yassi tovon uchun shunday bo'lishi mumkin. GREEN Superfeet ning eng qattiq modeli; Powerstep Pinnacle kabi yarim qattiq taglik yumshoqroq variant." },
      { q: "Ular qancha vaqt xizmat qiladi?", a: "Superfeet GREEN qattiq qobig'i tufayli ancha uzoq xizmat qiladi. Sof Sole ning ko'pigi va geli tezroq siqiladi va har kuni kiyilganda tez-tez almashtirishni talab qiladi." }
    ]
  },

  {
    lang: "uz",
    path: "uz/comparisons/hoka-bondi-vs-new-balance-990",
    crumbs: CRUMBS,
    crumbName: "Hoka Bondi va New Balance 990",
    date: DATE,
    title: "Hoka Bondi va New Balance 990: kun bo'yi qulaylik",
    description: "Yumshoq va baland yoki qattiq va keng? Hoka Bondi va New Balance 990 yassi tovonda uzoq kunlar uchun: amortizatsiya, stabillik, kengliklar, uslub.",
    eyebrow: EYEBROW,
    h1: "Hoka Bondi va New Balance 990: yassi tovonda uzoq kunlar uchun qaysi biri yaxshiroq?",
    lede: "Ikkalasi ham uzoq vaqt oyoqda bo'ladigan kunlar uchun mashhur, lekin ular butunlay boshqacha seziladi. Bondi keng asosda baland va yumshoq. 990 esa qattiq va oyoqni mustahkam tutadi hamda deyarli boshqa har qanday krossovkadan ko'ra ko'proq kengliklarda chiqariladi.",
    sections: [
      {
        id: "verdict", h2: "Qisqa xulosa",
        html: `        <ul>
          <li><strong>Hoka Bondi ni tanlang,</strong> agar qattiq pol oyoqlaringizni og'ritsa va maksimal amortizatsiya istasangiz, masalan, kasalxona, do'kon yoki omborda uzoq smenalarda.</li>
          <li><strong>New Balance 990 ni tanlang,</strong> agar sizga keng yoki juda keng o'lcham kerak bo'lsa va oddiy krossovkaga o'xshaydigan poyabzalda qattiq, stabil hisni afzal ko'rsangiz.</li>
        </ul>`
      },
      {
        id: "scores", h2: "Ballar yonma-yon",
        html: `${scoreTable("hokaBondi", "newBalance990", "uz", ["", "Hoka Bondi", "New Balance 990"], ROWS)}
${SCORES_NOTE}`
      },
      {
        id: "feel", h2: "Ular qanday seziladi",
        html: `        <p><strong>Bondi</strong> sotuvdagi eng baland va eng yumshoq o'rta taglardan biriga ega (amortizatsiya bo'yicha 9,5). Ostidagi keng platforma uni stabil saqlaydi, lekin balandligiga o'rganish uchun bir necha kun kerak bo'ladi.</p>
        <p><strong>990</strong> da qattiq, ikki zichlikli ENCAP o'rta tagi bor (amortizatsiya bo'yicha 6,5, stabillik bo'yicha 7,5). U oyoqni mustahkam tutadi va yonma-yon chayqalishni kamaytiradi, lekin yumshoq emas.</p>`
      },
      {
        id: "fit", h2: "Kenglik va moslik",
        html: `        <p>Bu 990 ning katta ustunligi: ko'pchilik versiyalarida tordan juda kenggacha (keng oyoq uchun 9,5). Bondi standart va keng variantlarda chiqariladi (7,0). Agar yetarlicha keng poyabzal topishda qiynalgan bo'lsangiz, 990 dan boshlang va o'lchamingizni <a href="/shoe-width-chart/">poyabzal kengligi jadvalimiz</a> orqali tekshiring.</p>`
      },
      {
        id: "other", h2: "Vazn, uslub va narx",
        html: `        <ul>
          <li><strong>Vazn:</strong> ikkalasi ham og'irroq: Bondi qo'shimcha ko'pik tufayli, 990 zich o'rta tagi tufayli.</li>
          <li><strong>Uslub:</strong> 990 klassik kundalik krossovka. Bondi yirik yugurish poyabzaliga o'xshaydi.</li>
          <li><strong>Narx:</strong> ikkisidan 990 qimmatroq.</li>
          <li><strong>Gumbaz tayanchi:</strong> ikkalasida ham maxsus stabillik tizimi yo'q. Ko'proq tayanch kerak bo'lsa, <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> kabi taglik qo'shing.</li>
        </ul>
        <p>To'liq sharhlar: <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> va <a href="/shoe-reviews/new-balance-990-review/">New Balance 990</a>.</p>`
      }
    ],
    shop: {
      h2: SHOP_H2,
      ids: [["hokaBondi", "Maksimal amortizatsiya"], ["newBalance990", "Eng keng o'lcham oralig'i"], ["powerstepPinnacle", "Istalganiga gumbaz tayanchi qo'shadi"]],
      all: ["/best-shoes-for-wide-flat-feet/", "Keng yassi tovon uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Kun bo'yi tik turish uchun Hoka Bondi yaxshimi yoki New Balance 990?", a: "Asosiy muammo qattiq pol bo'lsa, maksimal amortizatsiyasi tufayli Bondi. Keng o'lcham kerak bo'lsa va qattiqroq, mustahkamroq hisni afzal ko'rsangiz, 990." },
      { q: "Keng yassi tovon uchun qaysi biri yaxshiroq?", a: "New Balance 990, u tordan juda kenggacha chiqariladi. Bondi standart va keng variantlarda chiqariladi." },
      { q: "New Balance 990 yassi tovon uchun yaxshimi?", a: "Stabil o'rta tagi va kengliklar tanlovi tufayli u keng, yassi oyoqlar uchun yaxshi kundalik krossovka, lekin unda maxsus stabil poyabzalga qaraganda gumbaz tayanchi kamroq." },
      { q: "Bu poyabzallar bilan taglik kerakmi?", a: "Har doim emas. Agar ortiqcha pronatsiyangiz sezilarli bo'lsa yoki gumbazingiz og'risa, yarim qattiq taglik ikkala poyabzalda ham o'rnatilmagan gumbaz tayanchini qo'shadi." }
    ]
  }
];

module.exports = { PAGES };
