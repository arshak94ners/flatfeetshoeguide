/*
 * Uzbek (Latin script) translations of the flat-feet guides defined in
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
    path: "uz/guides/how-to-measure-your-feet",
    crumbs: CRUMBS,
    crumbName: "Oyoqni qanday o'lchash kerak",
    date: DATE,
    title: "Oyoqni uyda qanday o'lchash kerak: uzunlik, kenglik, gumbaz",
    description: "Oyoq uzunligi, kengligi va gumbazini uyda qog'oz, qalam va chizg'ich bilan o'lchang va poyabzal o'lchamini toping. Yassi tovon uchun maslahatlar.",
    eyebrow: EYEBROW,
    h1: "Oyoqni uyda qanday o'lchash kerak: uzunlik, kenglik va gumbaz",
    lede: "Sizga bir varaq qog'oz, qalam, chizg'ich va besh daqiqa kerak. Haqiqiy uzunligingizni, kenglik harfingizni va gumbaz turingiz haqida tezkor tasavvurni olasiz. Bu ko'pchilik poyabzal do'konlariga borishdan ko'ra ko'proq ma'lumot beradi.",
    sections: [
      {
        id: "length", h2: "1-qadam: uzunlikni o'lchang",
        html: `        <ol>
          <li>Qog'oz varag'ini qattiq polga yopishqoq lenta bilan mahkamlang, qisqa tomonlaridan biri devorga tegib tursin.</li>
          <li>Poshnangiz devorga tegib turadigan qilib uning ustida turing, vazningiz ikkala oyoqqa teng taqsimlansin. Shu poyabzal bilan kiyadigan paypog'ingizni kiying.</li>
          <li>Kimdandir eng uzun barmog'ingiz uchini qalamni tik ushlagan holda belgilab berishini so'rang. Yolg'iz bo'lsangiz, barmoqlaringizga kitobni tekis tirab qo'ying va uning chetini belgilang.</li>
          <li>Devor chetidan belgigacha bo'lgan masofani santimetr yoki dyuymda o'lchang.</li>
          <li>Ikkinchi oyoq uchun ham takrorlang. O'lcham tanlashda uzunroq oyoqni asos qilib oling.</li>
        </ol>`
      },
      {
        id: "width", h2: "2-qadam: kenglikni o'lchang",
        html: `        <p>Xuddi shu varaq ustida turib, oyoq old qismining eng keng joyini ikki tomondan belgilang. Odatda bu bosh barmoq va jimjiloq asosidagi bo'g'imlar orqali o'tadi. Belgilar orasini oyoqni aylantirib emas, to'g'ri chiziq bo'ylab o'lchang.</p>
        <p>Keyin ikkala raqamni <a href="/shoe-width-chart/">poyabzal kengligi kalkulyatorimizga</a> kiriting. U uzunligingizga nisbatan oyog'ingiz tor, o'rtacha, keng yoki juda keng ekanini aytib beradi.</p>`
      },
      {
        id: "arch", h2: "3-qadam: gumbazingizni tekshiring",
        html: `        <p>Oyog'ingiz tagini ho'llang, karton yoki to'q rangli qog'oz paket ustida bir necha soniya odatdagidek turing, so'ng tushing.</p>
        <ul>
          <li><strong>Deyarli butun oyoq izi ko'rinadi:</strong> past gumbaz yoki yassi tovon.</li>
          <li><strong>Ichki tomonda aniq egilish bor, kenglikning taxminan yarmi to'lgan:</strong> o'rtacha gumbaz.</li>
          <li><strong>Faqat poshna va oyoq old qismi, ingichka chiziq bilan bog'langan:</strong> baland gumbaz.</li>
        </ul>
        <p>To'liq <a href="/guides/how-to-tell-if-you-have-flat-feet/">yassi tovon testimiz</a> yana ikkita tekshiruvni qo'shadi, jumladan yassi tovoningiz egiluvchanmi yoki qattiqmi ekanini aniqlashni.</p>`
      },
      {
        id: "convert", h2: "4-qadam: raqamlarni o'lchamga aylantiring",
        html: `        <ul>
          <li><strong>Uzunlikdan o'lchamga:</strong> <a href="/shoe-size-conversion-chart/">poyabzal o'lchamlari jadvalidan</a> foydalaning. Unda US, UK, EU va sm bor.</li>
          <li><strong>Kenglikdan harfga:</strong> <a href="/shoe-width-chart/">poyabzal kengligi jadvalidan</a> foydalaning.</li>
          <li><strong>Bolalar:</strong> <a href="/kids-shoe-size-chart/">bolalar poyabzali o'lchamlari jadvalidan</a> foydalaning va o'sish uchun 1–1,5 sm zaxira qo'shing.</li>
          <li><strong>Erkaklar va ayollar o'lchamlari o'rtasida o'tish:</strong> <a href="/womens-to-mens-shoe-size-conversion/">ayollar o'lchamini erkaklarnikiga o'girish</a> sahifasini ko'ring.</li>
        </ul>`
      },
      {
        id: "tips", h2: "Yassi tovonda ayniqsa muhim maslahatlar",
        html: `        <ul>
          <li><strong>Tik turib va kunning oxirida o'lchang.</strong> Kun davomida oyoqlar shishadi, yassi gumbaz esa tana og'irligi ostida uzayadi va kengayadi.</li>
          <li><strong>Ikkala oyoqni ham o'lchang.</strong> Bir necha millimetr farq odatiy holdir. Har doim kattaroq oyoqqa moslab tanlang.</li>
          <li><strong>Joy qoldiring.</strong> Eng uzun barmog'ingizdan oldinda taxminan bosh barmoq eni (1–1,5 sm) bo'sh joy bo'lishi kerak.</li>
          <li><strong>Ortopedik tagligingizni olib boring.</strong> Agar undan foydalansangiz, poyabzalni u bilan birga kiyib ko'ring. Qattiq taglik yarim o'lchamgacha hajmni egallashi mumkin.</li>
          <li><strong>Har bir-ikki yilda qayta o'lchang.</strong> Kattalarning oyog'i vaqt o'tishi bilan uzayishi va kengayishi mumkin, ayniqsa gumbaz asta-sekin yassilanib borayotgan bo'lsa.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Turli kenglikda chiqariladigan poyabzallar",
      ids: [["newBalance990", "Tordan juda kenggacha"], ["brooksAdrenaline", "Stabillik, keng variantlar"], ["superfeetGreen", "Har qanday poyabzal uchun gumbaz tayanchi"]],
      all: ["/best-shoes-for-wide-flat-feet/", "Barcha tanlovlarimiz &rarr;"]
    },
    faq: [
      { q: "Oyoqni o'tirib o'lchash kerakmi yoki tik turibmi?", a: "Tik turib, vazningizni oyoqqa berib. Yassi gumbaz yuk ostida yoyiladi, shuning uchun o'tirib o'lchaganda natija bir necha millimetr kichik chiqishi mumkin." },
      { q: "Oyoqni kunning qaysi vaqtida o'lchash kerak?", a: "Kunning ikkinchi yarmida yoki kechqurun, kun bo'yi yurish va tik turishdan keyin oyoqlar eng katta bo'lganda." },
      { q: "Oyoqlarim har xil o'lchamda bo'lsa-chi?", a: "Bu ko'p uchraydi. Kattaroq oyoqqa moslab oling, kerak bo'lsa kichikroq tomonda bo'sh joyni ichki taglik yoki qalinroq paypoq bilan to'ldiring." },
      { q: "Menga Brannock asbobi kerakmi?", a: "Yo'q. Qog'oz, qalam va chizg'ich bilan ehtiyotkorlik bilan olingan o'lchovlar xuddi shunday foydali raqamlarni beradi va ularni o'lcham va kenglik jadvallarimiz yordamida o'girishingiz mumkin." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/supination-vs-overpronation",
    crumbs: CRUMBS,
    crumbName: "Supinatsiya va ortiqcha pronatsiya",
    date: DATE,
    title: "Supinatsiya va ortiqcha pronatsiya: sizda qaysi biri?",
    description: "Supinatsiya va ortiqcha pronatsiya: har biri qanday ko'rinadi, poyabzal va oyoq izini qanday tekshirish kerak va har biriga qanday poyabzal kerak.",
    eyebrow: EYEBROW,
    h1: "Supinatsiya va ortiqcha pronatsiya: sizda qaysi biri borligini qanday bilish mumkin",
    lede: "Pronatsiya — oyoq yerga tushayotganda uning ichkariga tabiiy aylanishi. Ortiqcha pronatsiya — bu aylanishning haddan tashqari ko'pligi, u yassi tovonda ko'p uchraydi. Supinatsiya, ya'ni underpronatsiya — aylanishning juda kamligi, u ko'proq baland gumbazda uchraydi. Ularga bir-biriga qarama-qarshi turdagi poyabzal kerak.",
    sections: [
      {
        id: "definitions", h2: "Pronatsiya, ortiqcha pronatsiya va supinatsiya",
        html: `        <p>Poshnangiz yerga tushganda oyoq biroz ichkariga aylanadi. Pronatsiya deb ataladigan bu aylanish gumbazni biroz yassilaydi va zarbani taqsimlaydi. Bu normal va foydali.</p>
        <ul>
          <li><strong>Ortiqcha pronatsiya:</strong> oyoq neytral holatdan o'tib ham ichkariga aylanishda davom etadi. Gumbaz cho'kadi, to'piq ichkariga og'adi, boldir esa ichkariga buriladi. Yassi tovonli odamlarning ko'pchiligida ortiqcha pronatsiya bor.</li>
          <li><strong>Supinatsiya (underpronatsiya):</strong> oyoq tashqi chetida qoladi va deyarli ichkariga aylanmaydi. Zarba yaxshi taqsimlanmaydi va siz tashqi barmoqlar bilan depsinasiz. Bu baland, qattiq gumbazda ko'proq uchraydi.</li>
        </ul>`
      },
      {
        id: "compare", h2: "Yonma-yon taqqoslash",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col"></th><th scope="col">Ortiqcha pronatsiya</th><th scope="col">Supinatsiya (underpronatsiya)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Gumbaz turi</strong></td><td>Odatda past yoki yassi</td><td>Odatda baland va qattiq</td></tr>
              <tr><td><strong>Poyabzal yeyilishi</strong></td><td>Poshnaning ichki cheti va bosh barmoq osti</td><td>Tashqi chet, butun uzunligi bo'ylab</td></tr>
              <tr><td><strong>Stol ustidagi poyabzal</strong></td><td>Poshna qopqog'i ichkariga og'gan</td><td>Poshna qopqog'i tashqariga og'gan</td></tr>
              <tr><td><strong>Orqadan, tik turganda</strong></td><td>To'piqlar ichkariga og'adi</td><td>To'piqlar tashqariga og'adi</td></tr>
              <tr><td><strong>Ko'p uchraydigan shikoyatlar</strong></td><td>Gumbaz va poshna og'rig'i, boldir og'rig'i (shin splints), tizzaning ichki tomonidagi og'riq</td><td>To'piq cho'zilishi, oyoqning tashqi tomonidagi og'riq, IT tasma va tizzaning tashqi tomonidagi og'riq</td></tr>
              <tr><td><strong>Poyabzal turi</strong></td><td>Stabillik yoki harakatni nazorat qiluvchi</td><td>Yaxshi amortizatsiyali neytral</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "check", h2: "O'zingizni qanday tekshirish mumkin",
        html: `        <ol>
          <li><strong>Eski juftga qarang.</strong> Eng ko'p kiyilgan poyabzalingizni ko'z darajasidagi stolga qo'ying va orqadan qarang. Ichkariga og'ish va ichki chetning yeyilishi ortiqcha pronatsiyaga ishora qiladi. Tashqariga og'ish va tashqi chetning yeyilishi supinatsiyaga ishora qiladi. Ko'pchilik odamlarda yerga tushishda poshnaning tashqi qismi biroz yeyiladi, shuning uchun oyoq old qismiga ham qarang.</li>
          <li><strong>Nam iz testini o'tkazing.</strong> To'liq, keng oyoq izi past gumbaz va ortiqcha pronatsiyadan dalolat beradi. Poshna va oyoq old qismi orasida faqat ingichka tashqi chiziq qolgan iz baland gumbaz va supinatsiyadan dalolat beradi.</li>
          <li><strong>O'zingizni videoga oling.</strong> Yugurish yo'lakchasida yurganingizda yoki yengil yugurganingizda oyoqlaringizni telefonda orqadan yozib oling, so'ng sekinlashtirilgan holda ko'ring. Poshna yerga tushgandan keyin to'piq qaysi tomonga egilishini kuzating.</li>
        </ol>`
      },
      {
        id: "shoes", h2: "Har biriga qaysi poyabzal yordam beradi",
        html: `        <p><strong>Ortiqcha pronatsiya:</strong> qattiqroq medial ustun yoki yo'naltiruvchi relslar, qattiq poshna qopqog'i va keng tayanch yuzasiga ega stabillik poyabzali. <a href="/best-shoes-for-overpronation/">Ortiqcha pronatsiya uchun eng yaxshi poyabzallar</a> sahifamiz asosiy variantlarni qamrab oladi, <a href="/guides/stability-vs-neutral-vs-motion-control/">stabillik va neytral poyabzal qo'llanmasi</a> esa toifalarni tushuntiradi.</p>
        <p><strong>Supinatsiya:</strong> yumshoq, mo'l amortizatsiyali va egiluvchan old qismli neytral poyabzal. Stabillik va harakatni nazorat qiluvchi poyabzallardan saqlaning. Ularning medial tayanchi oyoqni tashqi chetiga yanada ko'proq itaradi. <a href="/shoe-reviews/hoka-bondi-review/">Hoka Bondi</a> kabi maksimal amortizatsiyali neytral poyabzal odatiy tanlovdir.</p>
        <div class="callout">
          <strong>Yassi tovon va supinatsiya birga bo'lsa-chi?</strong>
          Bu kam uchraydi, lekin bo'ladi. Agar gumbazingiz past bo'lsa-da, poyabzalingiz tashqi tomondan yeyilsa, sizga stabillik poyabzali kerak deb o'ylamang. Fizioterapevt yoki yugurish yo'lakchasi bor yugurish do'konida yurishni tekshirtirish arziydi.
        </div>`
      }
    ],
    shop: {
      h2: "Har bir holat uchun bittadan poyabzal",
      ids: [["brooksAdrenaline", "Ortiqcha pronatsiya: yo'naltiruvchi stabillik"], ["hokaBondi", "Supinatsiya: neytral, maksimal amortizatsiya"], ["brooksGhostMax", "Supinatsiya: neytral rocker taglik"]],
      all: ["/best-shoes-for-overpronation/", "Ortiqcha pronatsiya uchun eng yaxshi poyabzallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Supinatsiya underpronatsiya bilan bir xil narsami?", a: "Ha. Poyabzal va yugurish sohasida bu ikki atama bir narsani bildiradi: oyoq yerga tushgandan keyin ichkariga juda kam aylanadi va tashqi chetida qoladi." },
      { q: "Yassi tovon bo'lib, supinatsiya ham bo'lishi mumkinmi?", a: "Bu kam uchraydi, lekin mumkin. Taxmin qilish o'rniga poyabzal yeyilishi va yurishingizni tekshiring. Agar poyabzalingiz tashqi chetidan yeyilsa, stabillik poyabzali, ehtimol, noto'g'ri tanlov." },
      { q: "Ortiqcha pronatsiya yomonroqmi yoki supinatsiya?", a: "Umuman olganda hech biri yomonroq emas. Har biri yukni turli joylarga o'tkazadi. Ortiqcha pronatsiya gumbaz, boldirning ichki tomoni va tizzaning ichki qismiga yuk tushiradi. Supinatsiya to'piq va oyoqning tashqi tomoniga yuk tushiradi va zarbani yomonroq yutadi." },
      { q: "Supinatsiyasi bor odam stabillik poyabzali kiyishi kerakmi?", a: "Yo'q. Stabillik poyabzallari ichki tomonda qo'shimcha tayanch beradi, bu esa supinatsiya qiluvchi oyoqni yanada tashqariga itaradi. Supinatsiyasi borlarga amortizatsiyali neytral poyabzallar ko'proq mos keladi." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/posterior-tibial-tendon-dysfunction",
    crumbs: CRUMBS,
    crumbName: "Kattalarda orttirilgan yassi tovon (PTTD)",
    date: DATE,
    title: "Orttirilgan yassi tovon (PTTD): belgilari va davolash",
    description: "Orqa katta boldir payi disfunksiyasi (PCFD) kattalarda yassi tovonning asosiy sababi. Belgilari, uyda tekshirish, bosqichlari va davolash.",
    eyebrow: EYEBROW,
    h1: "Kattalarda orttirilgan yassi tovon (PTTD): belgilari, bosqichlari va davolash",
    lede: "Agar gumbazingiz katta yoshda pasayib borayotgan bo'lsa, ayniqsa bir tomonda, va to'pig'ingizning ichki tomoni og'risa, sabab ko'pincha orqa katta boldir payi bo'ladi. Erta aniqlansa, uni davolash juda yaxshi natija beradi, shuning uchun belgilarini bilish arziydi.",
    sections: [
      {
        id: "what", h2: "Bu nima",
        html: `        <p>Orqa katta boldir payi to'piqning ichki tomonidagi do'mboqcha orqasidan o'tib, gumbaz ostiga birikadi. U gumbazni ushlab turuvchi asosiy tuzilmalardan biri. Pay yallig'langanda, cho'zilganda yoki yirtilganda gumbaz asta-sekin cho'kadi, poshna tashqariga og'adi, oyoq old qismi esa tashqariga buriladi.</p>
        <p>Shifokorlar ilgari buni orqa katta boldir payi disfunksiyasi (PTTD) yoki kattalarda orttirilgan yassi tovon deformatsiyasi deb atashgan. Hozirgi atama — <strong>progressiv cho'kuvchi oyoq deformatsiyasi (PCFD)</strong>, chunki pay muammoning faqat bir qismi. Prujinali boylam va gumbazning boshqa tayanchlari ham cho'ziladi.</p>
        <p>Bu ko'p odamlarda tug'ma bo'ladigan yassi tovondan farq qiladi. Butun umr davom etadigan, og'riqsiz yassi tovon PTTD emas.</p>`
      },
      {
        id: "risk", h2: "Kimlarda uchraydi",
        html: `        <p>Amerika Ortopedik Jarrohlar Akademiyasi (AAOS) ma'lumotlariga ko'ra, u quyidagilarda ko'proq uchraydi:</p>
        <ul>
          <li>ayollar va 40 yoshdan oshganlar</li>
          <li>semizlik, diabet yoki yuqori qon bosimi bor odamlar</li>
          <li>sandal kabi tayanchsiz poyabzalni tez-tez kiyadiganlar</li>
          <li>oilasida bu holat bo'lganlar, yoki yiqilish yoki yuqori zarbali sportdagi ortiqcha yuklanish kabi jarohatdan keyin</li>
        </ul>`
      },
      {
        id: "signs", h2: "E'tibor beriladigan belgilar",
        html: `        <ul>
          <li>To'piq va oyoqning ichki tomoni bo'ylab og'riq va shish, ko'pincha oyoq tashqi ko'rinishidan o'zgarmasidan oldin.</li>
          <li>Uzoq tik turganda yoki yurganda og'riq va holsizlik, depsinishda qiynalish.</li>
          <li>Gumbazning avvalgidan sezilarli pastligi yoki bir tomonda boshqasidan pastligi.</li>
          <li>Keyinroq to'piqning tashqi tomonida og'riq, chunki poshna tashqariga siljib, to'piq suyagiga qisiladi.</li>
        </ul>
        <h3>Shifokor o'tkazadigan ikkita tekshiruv</h3>
        <ul>
          <li><strong>Bir oyoqda poshnani ko'tarish:</strong> faqat zararlangan oyoqda turib, barmoqlar uchiga ko'tariling. Buni qila olmaslik yoki ko'tarilayotganda poshnaning ichkariga burilmasligi pay muammosiga ishora qiladi.</li>
          <li><strong>«Juda ko'p barmoq» belgisi:</strong> oyoqlaringizga orqadan qaragan odam zararlangan tomonda jimjiloqlarni ko'proq ko'radi, chunki oyoq old qismi tashqariga burilgan.</li>
        </ul>
        <p>Tashxis tik turgan holatda olingan rentgen suratlari bilan, ba'zan MRT yoki KT bilan birga tasdiqlanadi.</p>`
      },
      {
        id: "stages", h2: "Bosqichlar",
        html: `        <p>Klassik bosqichlash tizimi (Johnson va Strom, keyinroq Myerson tomonidan kengaytirilgan) to'rt bosqichni tasvirlaydi:</p>
        <ol>
          <li><strong>1-bosqich:</strong> pay yallig'langan va og'riydi, lekin hali ishlaydi. Oyoq shakli normal.</li>
          <li><strong>2-bosqich:</strong> pay shikastlangan va gumbaz cho'ka boshlagan, lekin oyoq hali egiluvchan. Ko'pchilik shifokorga murojaat qilganda shu bosqichda bo'ladi.</li>
          <li><strong>3-bosqich:</strong> deformatsiya qotib qolgan (qattiq), oyoq orqa qismi bo'g'imlarida ko'pincha artrit bo'ladi.</li>
          <li><strong>4-bosqich:</strong> to'piq bo'g'imi ham zararlangan.</li>
        </ol>
        <p>Yangiroq tizimlar deformatsiyani bitta bosqich o'rniga alohida qismlari bo'yicha tasvirlaydi, lekin xulosa bir xil: qanchalik erta davolansa, imkoniyatlar shunchalik ko'p.</p>`
      },
      {
        id: "treatment", h2: "Davolash",
        html: `        <p>Ko'pchilik jarrohliksiz yaxshilanadi, ammo AAOS ta'kidlashicha, alomatlar bosilishi uchun uch oydan ko'proq vaqt ketishi mumkin. Odatiy jarrohliksiz davolash quyidagilarni o'z ichiga oladi:</p>
        <ul>
          <li><strong>Faollikni o'zgartirish:</strong> yuqori zarbali mashqlarni kamaytirish, ko'proq velosiped yoki suzish, kerak bo'lsa vazn yo'qotish.</li>
          <li><strong>Ortopedik tagliklar:</strong> yengil holatlarda tayyor gumbaz tayanchlari, o'rtacha va og'ir deformatsiyada individual ortopedik tagliklar. <a href="/guides/custom-vs-otc-orthotics/">Individual va tayyor ortopedik tagliklar</a> sahifasini ko'ring.</li>
          <li><strong>Bandajlar:</strong> yengil va o'rtacha holatlarda bog'ichli to'piq bandaji, qattiq yoki og'ir holatlarda individual bandajlar.</li>
          <li><strong>6–8 hafta davomida yurish botinkasi yoki gips</strong>, odatda boshqa choralar yordam bermaganda.</li>
          <li><strong>Fizioterapiya</strong> payni mustahkamlash va boldir mushagi hamda Axill payini cho'zish uchun.</li>
          <li><strong>Muz va yallig'lanishga qarshi dorilar</strong> og'riq uchun. Ular oyoq shaklini o'zgartirmaydi.</li>
        </ul>
        <p>To'g'ri davolashning bir necha oyidan keyin ham og'riq davom etsa, jarrohlik ko'rib chiqiladi. Bosqichga qarab, bu payni tozalash, yaqindagi payni ko'chirish, boldir mushagini uzaytirish, prujinali boylamni tiklash, tovon suyagini to'g'rilash yoki qotib qolgan bo'g'imlarni birlashtirish bo'lishi mumkin. Tiklanish odatda olti oy yoki undan ko'proq vaqt oladi.</p>
        <div class="callout">
          <strong>Shifokorga erta murojaat qiling</strong>
          Yangi yassilanayotgan gumbaz va to'piqning ichki tomonidagi og'riqni oylab o'zingiz davolashga urinmang. 1 va 2-bosqichlar jarrohliksiz davolashga yaxshi javob beradi. Oyoq qotib qolguncha kutish imkoniyatlarni cheklaydi.
        </div>`
      },
      {
        id: "shoes", h2: "Tiklanish davrida poyabzal va tayanchlar",
        html: `        <p>Poyabzal payni tuzatmaydi, lekin unga tushadigan yukni kamaytiradi. Qattiq poshna qopqog'i, barqaror va keng tayanch yuzasi, haqiqiy medial tayanch va ortopedik taglik sig'ishi uchun olinadigan ichki tagchaga e'tibor bering. Yassi, tuzilmasiz poyabzallar va shippaklardan saqlaning. <a href="/best-shoes-for-overpronation/">Ortiqcha pronatsiya uchun tanlovlarimiz</a> va <a href="/best-insoles-for-flat-feet/">ichki taglik tanlovlarimiz</a> bu mezonlarga javob beradi.</p>`
      }
    ],
    shop: {
      h2: "Shifokorlar ko'pincha sinab ko'rishni tavsiya qiladigan tayanchli asoslar",
      ids: [["powerstepPinnacle", "Yarim qattiq gumbaz tayanchi"], ["brooksAddictionWalker2", "Harakatni nazorat qiluvchi yurish poyabzali"], ["asicsGelKayano", "Qattiq stabillik poyabzali"]],
      all: ["/best-insoles-for-flat-feet/", "Yassi tovon uchun eng yaxshi ichki tagliklardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Orqa katta boldir payi disfunksiyasi o'z-o'zidan tuzalishi mumkinmi?", a: "Dastlabki bosqichlar ko'pincha dam olish, ortopedik tagliklar, bandaj va fizioterapiya bilan bosiladi, lekin odatdagidek yashashda davom etsangiz, kamdan-kam yaxshilanadi. Davolanmasa, gumbaz cho'kishda davom etishga moyil." },
      { q: "PTTD yassi tovon bilan bir xilmi?", a: "Yo'q. PTTD kattalarda rivojlanadigan yassi tovonning sabablaridan biri. Yassi tovonli odamlarning ko'pchiligida u tug'ma bo'ladi va ularda PTTD yo'q." },
      { q: "Bir oyoqda poshnani ko'tarish testi nima?", a: "Siz bir oyoqda turib, barmoqlar uchiga ko'tarilasiz. Orqa katta boldir payi muammosi borlar ko'pincha buni qila olmaydi yoki ko'tarilayotganda poshnasi ichkariga burilmaydi." },
      { q: "Tiklanish qancha vaqt oladi?", a: "Jarrohliksiz davolashda alomatlar bosilishi uchun ko'pincha uch oy yoki undan ko'proq vaqt kerak. Jarrohlikdan keyin og'riq sezilarli kamayishi uchun odatda olti oy yoki undan ko'proq vaqt ketadi." },
      { q: "PTTD uchun qanday poyabzal eng yaxshi?", a: "Qattiq poshna qopqog'i, keng barqaror tayanch yuzasi, medial tayanch va ortopedik taglik uchun joyi bor poyabzal. Stabillik va harakatni nazorat qiluvchi poyabzallar keng tarqalgan tanlov. Yassi, egiluvchan poyabzallar va shippaklardan saqlaning." }
    ],
    sources: [SRC.aaosPcfd, SRC.hssPttd]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/can-flat-feet-be-corrected",
    crumbs: CRUMBS,
    crumbName: "Yassi tovonni tuzatsa bo'ladimi?",
    date: DATE,
    title: "Yassi tovonni tuzatsa bo'ladimi? Bolalar va kattalarda",
    description: "Yassi tovonni tuzatsa bo'ladimi: bolalarda nima bo'ladi, kattalarda mashqlar, tagliklar va poyabzal nima qila oladi, jarrohlik qachon kerak.",
    eyebrow: EYEBROW,
    h1: "Yassi tovonni tuzatsa bo'ladimi? Bolalar va kattalarda nima ish beradi",
    lede: "Qisqa javob: kichik bolalarda gumbaz ko'pincha o'z-o'zidan shakllanadi. Kattalarda mashqlar, ortopedik tagliklar va poyabzal oyoq shaklini kamdan-kam o'zgartiradi, lekin yassi tovonni qulay qilishi mumkin. Tuzilishni faqat jarrohlik o'zgartiradi va u og'riqli holatlar uchun.",
    sections: [
      {
        id: "children", h2: "Bolalarda: odatda tuzatish shart emas",
        html: `        <p>Deyarli barcha chaqaloqlar va kichik bolalarning oyoqlari yassi ko'rinadi. Amerika Ortopedik Jarrohlar Akademiyasi ta'kidlashicha, ko'p bolalarda gumbaz 5 yoshgacha yoki undan keyin ham shakllanmaydi, ba'zilarida esa umuman shakllanmaydi. Og'riqsiz egiluvchan yassi tovon davolanishni talab qilmaydi.</p>
        <p>Maxsus poyabzal va tagliklar bolalarda gumbaz hosil qilishi isbotlanmagan. Ular oyog'i og'riydigan bolaga yordam berishi mumkin. Og'riq, qattiq oyoq, tarang Axill payi yoki faqat bir tomonda yassi tovon bo'lsa, shifokorga murojaat qiling. Batafsil — <a href="/guides/flat-feet-in-children/">bolalardagi yassi tovon qo'llanmamizda</a>.</p>`
      },
      {
        id: "adults", h2: "Kattalarda: shaklni emas, alomatlarni tuzatish mumkin",
        html: `        <p>Kattalarning suyaklari va boylamlari shakllanib bo'lgan. Jarrohliksiz hech qanday usul gumbazni ishonchli tarzda qayta tiklamaydi. Lekin yassi tovonli ko'pchilikka yangi gumbaz kerak emas. Ularga oyoqlari og'rimasligi kerak, bunga esa erishish mutlaqo mumkin.</p>
        <p>Bitta istisnoni bilish muhim: katta yoshda yangi cho'ka boshlagan gumbaz, ko'pincha to'piqning ichki tomonidagi og'riq bilan. Bu <a href="/guides/posterior-tibial-tendon-dysfunction/">orqa katta boldir payi disfunksiyasi</a> bo'lishi mumkin va erta davolash uning yomonlashishini to'xtatishi mumkin.</p>`
      },
      {
        id: "what-works", h2: "Har bir usul nima qila oladi va nima qila olmaydi",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Usul</th><th scope="col">Nima qila oladi</th><th scope="col">Nima qila olmaydi</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Oyoq mashqlari</strong> (qisqa oyoq, sochiqni barmoqlar bilan yig'ish, poshnani ko'tarish)</td><td>Gumbazni ushlab turuvchi mayda mushaklarni mustahkamlaydi. Kichik tadqiqotlar gumbaz nazorati yaxshilanishi va charchoq kamayishini ko'rsatadi.</td><td>Suyaklar yoki boylamlarni doimiy o'zgartirish.</td></tr>
              <tr><td><strong>Boldir mushagini cho'zish</strong></td><td>Tarang boldir mushagi muammoning bir qismi bo'lsa (bu ko'p uchraydi), gumbazdagi zo'riqishni kamaytiradi.</td><td>Gumbazni o'zi ko'tarish.</td></tr>
              <tr><td><strong>Ortopedik va ichki tagliklar</strong></td><td>Kiyib yurganingizda gumbazni qo'llab-quvvatlaydi, og'riq va charchoqni kamaytiradi. AAOS ta'kidlashicha, bolalar uchun tayyor tayanchlar odatda individuallari kabi yaxshi ishlaydi.</td><td>Oyoqni yangi shaklga o'rgatish. Ularni olib qo'yganingizda ta'sir to'xtaydi.</td></tr>
              <tr><td><strong>Stabillik poyabzallari</strong></td><td>Ichkariga ortiqcha aylanishni cheklaydi va yukni tekisroq taqsimlaydi.</td><td>Oyoq tuzilishini o'zgartirish.</td></tr>
              <tr><td><strong>Vazn yo'qotish</strong></td><td>Gumbaz va paylarga tushadigan yukni kamaytiradi, bu ko'pincha og'riqni kamaytiradi.</td><td>Allaqachon cho'kkan gumbazni qayta tiklash.</td></tr>
              <tr><td><strong>Jarrohlik</strong></td><td>Og'riqli, avj olayotgan yoki qattiq holatlarda suyaklarni to'g'rilash, paylarni tiklash yoki ko'chirish, bo'g'imlarni birlashtirish.</td><td>Jiddiy kamchiliklarsiz o'tish. Tiklanish uzoq davom etadi va u boshqa usullar yordam bermagan holatlar uchun qoldiriladi.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`
      },
      {
        id: "plan", h2: "Og'riqli yassi tovon uchun real reja",
        html: `        <ol>
          <li><strong>Avval to'g'ri poyabzal oling.</strong> Qattiq poshna qopqog'i bor barqaror poyabzal eng katta yagona o'zgarishdir. <a href="/best-shoes-for-flat-feet/">Yassi tovon uchun eng yaxshi poyabzallar</a> sahifamizdan boshlang yoki <a href="/shoe-finder/">poyabzal tanlagich testini</a> topshiring.</li>
          <li><strong>Mavjud poyabzallaringizga gumbaz tayanchi qo'shing.</strong> <a href="/best-insoles-for-flat-feet/">Yassi tovon uchun eng yaxshi ichki tagliklar</a> sahifasini ko'ring.</li>
          <li><strong>Ko'p kunlari 10 daqiqa mashq qiling.</strong> <a href="/guides/flat-feet-exercises-and-stretches/">Mashqlar va cho'zilish dasturimiz</a> qisqa oyoq mashqi, poshnani ko'tarish va boldir mushagini cho'zishni o'z ichiga oladi.</li>
          <li><strong>Olti-sakkiz hafta vaqt bering.</strong> Agar og'riq aniq kamaymasa, podiatr yoki fizioterapevtga murojaat qiling.</li>
        </ol>`
      },
      {
        id: "doctor", h2: "Qachon shifokorga murojaat qilish kerak",
        html: `        <ul>
          <li>Bir oyoq yassilanmoqda, ikkinchisi esa yo'q.</li>
          <li>To'piqning ichki tomoni bo'ylab og'riq yoki shish.</li>
          <li>Barmoqlar uchida turganda gumbaz hosil qilmaydigan qattiq yassi tovon.</li>
          <li>Odatdagidek yurish yoki mashq qilishga xalaqit beradigan yoki poyabzal va tayanchlar bilan yaxshilanmayotgan og'riq.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Yuqoridagi dastur uchun vositalar",
      ids: [["superfeetGreen", "Qattiq gumbaz tayanchi"], ["strongtekSlantBoard", "Boldir mushagini cho'zish"], ["mindBodhiToeSpacers", "Barmoqlarni yoyish mashqlari"]],
      all: ["/best-foot-care-tools-for-flat-feet/", "Yassi tovon uchun eng yaxshi oyoq parvarishi vositalaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovonni mashqlar bilan tuzatsa bo'ladimi?", a: "Mashqlar gumbazni ushlab turuvchi mushaklarni mustahkamlashi, og'riq va charchoqni kamaytirishi mumkin, lekin kattalar oyog'ining shaklini doimiy o'zgartirmaydi." },
      { q: "Ortopedik tagliklar yassi tovonni butunlay tuzatadimi?", a: "Yo'q. Ortopedik tagliklar ularni kiyib yurganingizda gumbazni qo'llab-quvvatlaydi. Ular og'riqqa qarshi juda foydali, lekin oyoq shaklini o'zgartirmaydi." },
      { q: "Yassi tovonni tuzatish uchun qaysi yoshda kech bo'ladi?", a: "Bolalarda gumbaz, agar shakllanadigan bo'lsa, odatda taxminan 6–10 yoshgacha shakllanadi. Kattalarda tuzilishni faqat jarrohlik bilan o'zgartirish mumkin va u og'riqli, avj olayotgan yoki qattiq holatlar uchun qoldiriladi." },
      { q: "Yassi tovonni umuman tuzatish kerakmi?", a: "Agar og'rimasa, kerak emas. Yassi tovonli ko'p odamlarda hech qachon muammo bo'lmaydi. Davolash og'riq, charchoq yoki yomonlashib borayotgan oyoq uchun." }
    ],
    sources: [SRC.aaosKids, SRC.aaosPcfd]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/are-flip-flops-bad-for-flat-feet",
    crumbs: CRUMBS,
    crumbName: "Shippaklar yassi tovon uchun zararlimi?",
    date: DATE,
    title: "Shippaklar yassi tovon uchun zararlimi? Nima kiyish kerak",
    description: "Nega yassi shippaklar yassi tovonni zo'riqtiradi, tayanchli shippak yoki slaydda nimaga qarash kerak va yozda og'riqsiz qanday yurish mumkin.",
    eyebrow: EYEBROW,
    h1: "Shippaklar yassi tovon uchun zararlimi? Ularning o'rniga nima kiyish kerak",
    lede: "Oddiy yassi shippaklar (flip-flop) yassi tovon uchun eng yomon kundalik tanlovlardan biri. Ularda gumbaz tayanchi ham, poshna nazorati ham yo'q, ularni oyoqda ushlab turish uchun esa barmoqlaringiz qisilishi kerak. Tayanchli shippak yoki slayd bularning ko'pini hal qiladi.",
    sections: [
      {
        id: "why", h2: "Nega oddiy shippaklar yassi tovonga og'ir",
        html: `        <ul>
          <li><strong>Gumbaz tayanchi yo'q.</strong> Yassi ko'pik taglik past gumbazning har qadamda to'liq cho'kishiga yo'l qo'yadi, bu esa plantar fassiya va orqa katta boldir payini zo'riqtiradi.</li>
          <li><strong>Poshna nazorati yo'q.</strong> Poshnaning ichkariga aylanishini hech narsa to'xtatmaydi, shuning uchun ortiqcha pronatsiya nazoratsiz qoladi.</li>
          <li><strong>Barmoqlarning qisilishi.</strong> Barmoq orasidan o'tadigan shippakni ushlab turish uchun barmoqlaringiz har qadamda changallaydi. Kun davomida bu oyoqning mayda mushaklarini charchatadi va oyoq old qismini bezovta qilishi mumkin.</li>
          <li><strong>Yurish uslubining o'zgarishi.</strong> Shippak kiyuvchilarning yurishi bo'yicha tadqiqotlar oddiy poyabzalga nisbatan qadamlar qisqarishi va to'piq harakati o'zgarishini aniqlagan.</li>
        </ul>
        <p>AAOS sandal kabi tayanchsiz poyabzalni tez-tez kiyishni <a href="/guides/posterior-tibial-tendon-dysfunction/">kattalarda orttirilgan yassi tovon</a> uchun xavf omillaridan biri sifatida ko'rsatadi.</p>`
      },
      {
        id: "look-for", h2: "Tayanchli shippak yoki slaydda nima bo'lishi kerak",
        html: `        <ul>
          <li><strong>Shaklli ichki taglik</strong> — ko'zga ko'rinadigan gumbazi bilan, yassi plita emas. O'rtasini bosib ko'ring: u qattiq bo'lishi kerak.</li>
          <li><strong>Chuqur poshna kosachasi</strong> — poshnani o'rab, ichkariga aylanishni cheklaydi.</li>
          <li><strong>Buralishga qarshilik qiladigan taglik.</strong> Poshna va uchidan ushlab, sochiqdek buring. Yaxshi taglik deyarli buralmaydi.</li>
          <li><strong>Faqat barmoqlar sohasida bukiladigan taglik,</strong> o'rtasidan emas.</li>
          <li><strong>Oyoqni mahkam ushlaydigan ustki qism.</strong> Slayd yoki orqa tasmali sandal barmoq orasidagi shippakka qaraganda barmoqlarni kamroq qisishni talab qiladi.</li>
          <li><strong>Tekshirish kerak bo'lgan belgilar va da'volar:</strong> APMA muvofiqlik belgisi (Seal of Acceptance) poyabzalni podiatrlar hay'ati ko'rib chiqqanining foydali belgisi, lekin u qaysi model va yilga tegishli ekanini tavsifdan o'qing.</li>
        </ul>`
      },
      {
        id: "how-to-wear", h2: "Yozgi poyabzalni og'riqsiz qanday kiyish mumkin",
        html: `        <ul>
          <li><strong>Yassi shippaklarni hovuz va dush uchun qoldiring.</strong> Faqat qisqa masofalar uchun.</li>
          <li><strong>Yurib yurish uchun tayanchli slayd yoki sandal kiying.</strong> <a href="/best-sandals-for-flat-feet/">Yassi tovon uchun eng yaxshi sandallar</a> sahifamizda gumbaz tayanchli tuzilmali variantlar bor.</li>
          <li><strong>Asta-sekin o'ting.</strong> Agar qishni tayanchli poyabzalda o'tkazgan bo'lsangiz, bir-ikki hafta davomida bosqichma-bosqich almashtiring.</li>
          <li><strong>Ertalabki poshna og'rig'iga e'tibor bering.</strong> Bu plantar fassiya zo'riqishining erta belgisi va yassi sandallarda o'tgan yozdan keyin ko'p uchraydi.</li>
          <li><strong>Uzoq yurish yoki sayohat uchun</strong> tayanchli yurish poyabzalini kiying. <a href="/best-walking-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yurish poyabzallari</a> sahifasini ko'ring.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Yassi shippaklarga tayanchli muqobillar",
      ids: [["oofosOoahh", "Tiklovchi slayd, shaklli ichki taglik"], ["birkenstockArizona", "Gumbazli probka ichki taglik"]],
      all: ["/best-sandals-for-flat-feet/", "Yassi tovon uchun eng yaxshi sandallardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Shippaklar yassi tovon uchun zararlimi?", a: "Yassi, yupqa shippaklar qisqa muddatdan ortiq kiyilsa, ha: ular gumbaz tayanchi ham, poshna nazorati ham bermaydi va barmoqlaringizni qisilishga majbur qiladi. Shaklli gumbazi va chuqur poshna kosachasi bor shippaklar ancha yaxshi tanlov." },
      { q: "Yassi tovon uchun slaydlar shippaklardan yaxshiroqmi?", a: "Odatda ha. Slayd oyoqni barmoqlar tasmani changallamasdan ushlab turadi va ko'p slaydlarda shaklli ichki taglik bor. Qattiq gumbaz va poshna kosachasiga e'tibor bering." },
      { q: "Shippaklar plantar fassiitga sabab bo'lishi mumkinmi?", a: "Ular hissa qo'shishi mumkin. Tayanchsiz shippaklarni uzoq vaqt kiyish plantar fassiyadagi zo'riqishni oshiradi, ayniqsa yassi tovonda. Ertalabki poshna og'rig'i ko'p uchraydigan erta belgi." },
      { q: "Shippakka ichki taglik qo'yish mumkinmi?", a: "Aslida yo'q. Ichki taglikni joyida ushlab turadigan hech narsa yo'q. Buning o'rniga o'rnatilgan gumbaz tayanchi bor shippak yoki slayd tanlang, yoki olinadigan ichki taglikli sandal kiying." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/how-to-lace-shoes-for-flat-feet",
    crumbs: CRUMBS,
    crumbName: "Yassi tovonda bog'ich bog'lash",
    date: DATE,
    title: "Yassi tovonda poyabzal bog'ichini bog'lash: 5 ta usul",
    description: "Yassi tovon uchun bog'ich usullari: poshna qulfi, o'rta qism qulfi, keng old qism va bosimli joylar uchun «oyna» usuli. Bosqichma-bosqich.",
    eyebrow: EYEBROW,
    h1: "Yassi tovonda poyabzal bog'ichini bog'lash: haqiqatan yordam beradigan 5 ta usul",
    lede: "Bog'ich bog'lash bepul va ikki daqiqa oladi, u esa poyabzal oyog'ingizni qanday ushlashini ko'pchilik kutganidan ham ko'proq o'zgartiradi. Bu besh usul yassi tovondagi eng ko'p uchraydigan moslik muammolarini hal qiladi: poshnaning sirpanishi, bo'sh o'rta qism, tor old qism va oyoq ustidagi bosim.",
    sections: [
      {
        id: "heel-lock", h2: "1. Poshna qulfi (yuguruvchi halqasi): poshna sirpanishini to'xtatadi",
        html: `        <p>Poshnaning sirpanishi yassi tovonda ko'p uchraydi, ayniqsa poshnani ko'taradigan ortopedik taglik kiysangiz yoki ayollar poyabzalidan erkaklarnikiga o'tgan bo'lsangiz. Poshna qulfi ko'pchilik yugurish poyabzallaridagi qo'shimcha yuqori teshikdan foydalanadi.</p>
        <ol>
          <li>Oxiridan bitta oldingi teshikkacha odatdagidek bog'lang.</li>
          <li>Har bir tomonda bog'ichni to'g'ri yuqoriga, o'sha tomondagi eng yuqori teshikka o'tkazing va kichik halqa qoldiring.</li>
          <li>Har bir bog'ichni kesishtirib, qarama-qarshi tomondagi halqadan o'tkazing.</li>
          <li>Pastga va orqaga torting, so'ng odatdagidek bog'lang.</li>
        </ol>
        <p>Poshna orqaga, poshna qopqog'iga tortiladi, aynan shu yassi, ichkariga aylanuvchi oyoqni barqaror ushlab turadi.</p>`
      },
      {
        id: "midfoot", h2: "2. O'rta qism qulfi: past gumbaz ostida ko'proq tayanch",
        html: `        <p>Oyoq o'rta qismining mahkam ushlanishi oyoqning sirpanishini to'xtatadi va poyabzaldagi gumbaz tayanchiga o'z ishini qilishga imkon beradi. O'rtadagi teshiklarni barmoqlar va yuqori qismga qaraganda biroz qattiqroq torting. Agar bog'ichlaringiz kun davomida bo'shasa, yuqoriga davom etishdan oldin o'rta qismda oddiy tugun bog'lang. Shunda har bir sohadagi taranglik alohida saqlanadi.</p>`
      },
      {
        id: "wide-forefoot", h2: "3. Keng old qism usuli: barmoqlar uchun joy",
        html: `        <p>Yassi tovon yuk ostida yoyiladi va oyoq old qismi ko'pincha siqilgandek tuyuladi. Barmoqlarga eng yaqin birinchi juft teshikni o'tkazib yuboring va bog'lashni ikkinchisidan boshlang. Shunda poyabzalning old qismi ko'proq ochiladi. Yanada ko'proq joy uchun pastki qismni bo'sh, yuqori qismni esa mahkam bog'lang va 2-usuldagi o'rta qism tugunidan foydalaning.</p>
        <p>Agar bu sizga har doim kerak bo'lsa, poyabzal juda tor bo'lishi mumkin. Keyingi juftni sotib olishdan oldin <a href="/shoe-width-chart/">poyabzal kengligi jadvalini</a> tekshiring.</p>`
      },
      {
        id: "window", h2: "4. «Oyna» usuli: oyoq ustidagi bosimni kamaytiradi",
        html: `        <p>Gumbaz cho'kkanda oyoq o'rta qismining usti ko'tarilib, bog'ichlarga tirab qolishi mumkin. Og'riydigan joy ustidagi teshiklarni toping. U yerda kesishtirish o'rniga har bir bog'ichni o'z tomonida to'g'ri yuqoridagi teshikka o'tkazing, so'ng yana kesishtirishga qayting. Bu hech qanday bog'ich bosmaydigan «oyna» qoldiradi.</p>`
      },
      {
        id: "parallel", h2: "5. To'g'ri chiziqli (parallel) usul: bir tekis bosim",
        html: `        <p>Kesishtirib bog'lash har bir kesishish nuqtasida bosim hosil qiladi. To'g'ri chiziqli usulda bog'ich oyoq ustidan gorizontal o'tadi, shuning uchun bosim tekisroq taqsimlanadi. Bu sezgir oyoqli yoki oyoq ustida asab alomatlari bo'lgan odamlar uchun yaxshi tanlov. Aniq sxema teshiklar soniga bog'liq, shuning uchun uni poyabzal brendining saytidan yoki bog'ich bog'lash sxemasidan qidiring.</p>`
      },
      {
        id: "combine", h2: "Qaysi birini qo'llash kerak",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Muammo</th><th scope="col">Sinab ko'ring</th></tr>
            </thead>
            <tbody>
              <tr><td>Poshna poyabzaldan chiqib ketadi</td><td>Poshna qulfi</td></tr>
              <tr><td>Oyoq sirpanadi, gumbaz tayanchsiz tuyuladi</td><td>O'rta qism qulfi + poshna qulfi</td></tr>
              <tr><td>Barmoqlar yoki oyoq old qismi siqilgan</td><td>Keng old qism usuli</td></tr>
              <tr><td>Oyoq ustida bosim yoki uvishish</td><td>«Oyna» usuli yoki to'g'ri chiziqli usul</td></tr>
              <tr><td>Ortopedik taglik tufayli poyabzal sayozdek tuyuladi</td><td>Baland joy ustida «oyna» usuli + poshna qulfi</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Bog'ich bog'lash moslikni yaxshilaydi, lekin poyabzalda bo'lmagan tayanchni qo'sha olmaydi. Agar poyabzal hamon beqaror tuyulsa, <a href="/best-shoes-for-overpronation/">ortiqcha pronatsiya uchun tanlovlarimizdan</a> stabillik modelini ko'rib chiqing.</p>
        <p><strong>Bog'ich bog'lash qiyinmi?</strong> Agar engashish qiyin bo'lsa yoki poyabzalni tez almashtirmoqchi bo'lsangiz (bu odatni triatlonchilar boshlagan), ${require("../new-pages-en-11").LOCK("Lock Laces")} kabi bog'lanmaydigan elastik bog'ichlar poyabzalni bog'lamasdan ham zich ushlab turadi. Ularni oyog'ingiz poyabzal ichida turganda o'tkazing, tarangligini sozlang va prujinali qulf bilan mahkamlang. Ular bog'langan poshna qulfidan biroz bo'shroq ushlaydi, shuning uchun tik treyllar yoki og'ir shtanga mashg'ulotlari uchun ko'pchilik oddiy bog'ichlarni qoldiradi.</p>`
      }
    ],
    shop: {
      h2: "Poshna qulfi teshigi va o'rta qismni yaxshi ushlaydigan poyabzallar",
      ids: [["brooksAdrenaline", "Stabillik yugurish poyabzali"], ["asicsGelKayano", "Qattiq poshna qopqog'i"], ["sauconyGuide", "Yengilroq stabillik"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon uchun eng yaxshi bog'lash usuli qaysi?", a: "Ko'pchilik uchun poshna qulfi va mahkam o'rta qism. Poshna qulfi poshnani poshna qopqog'ida ushlab turadi, o'rta qismdagi bog'ich esa poyabzalning gumbaz sohasini oyoqqa zich yopishtirib turadi." },
      { q: "Yugurish poyabzalining yuqorisidagi qo'shimcha teshik nima uchun?", a: "U poshna qulfi (yuguruvchi halqasi) uchun, bu poshnaning poyabzaldan sirpanib chiqishini to'xtatadi." },
      { q: "Bog'ich bog'lash gumbaz tayanchi o'rnini bosa oladimi?", a: "Yo'q. Bog'ich poyabzal oyog'ingizni qanday ushlashini yaxshilaydi, lekin poyabzal yoki ichki taglikda bo'lmagan tayanchni qo'sha olmaydi." },
      { q: "Nega poyabzalimni bog'laganimda oyog'im usti og'riydi?", a: "Bog'ichlar oyoq o'rta qismining baland nuqtasini bosishi mumkin, bu gumbaz cho'kkanda ko'p uchraydi. O'sha joy ustida «oyna» usuli bosimni yo'qotadi." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/shin-splints-and-flat-feet",
    crumbs: CRUMBS,
    crumbName: "Boldir og'rig'i va yassi tovon",
    date: DATE,
    title: "Boldir og'rig'i va yassi tovon: sabablari va davolash",
    description: "Nega yassi tovon boldir og'rig'i xavfini oshiradi, uni qanday davolash kerak, qachon bu stress sinishi va qaysi poyabzal hamda tagliklar yordam beradi.",
    eyebrow: EYEBROW,
    h1: "Boldir og'rig'i va yassi tovon: nega paydo bo'ladi va uni qanday to'xtatish mumkin",
    lede: "Boldir og'rig'i (inglizcha shin splints) — katta boldir suyagining ichki cheti bo'ylab og'riq, odatda yugurishdan yoki faollik birdan oshgandan keyin paydo bo'ladi. Amerika Ortopedik Jarrohlar Akademiyasi yassi tovonni xavf omillaridan biri sifatida ko'rsatadi, shuning uchun yassi tovonli yuguruvchilarning ko'pchiligida u uchraydi.",
    sections: [
      {
        id: "what", h2: "Boldir og'rig'i nima",
        html: `        <p>Tibbiy nomi — medial tibial stress sindromi. Bu katta boldir suyagining ichki cheti bo'ylab mushaklar, paylar va suyak to'qimasining ta'sirlanishi. Og'riq o'tkir yoki simillovchi bo'lishi mumkin, ko'pincha mashg'ulot paytida yoki undan keyin paydo bo'ladi, sohani bosganda esa og'riydi. U yuguruvchilar, raqqoslar, harbiy chaqiruvchilar va yangi mashg'ulot dasturini boshlagan har qanday odamda ko'proq uchraydi.</p>`
      },
      {
        id: "why-flat-feet", h2: "Nega yassi tovon uning ehtimolini oshiradi",
        html: `        <p>Yassi tovonda yerga tushgandan keyin gumbaz cho'kadi va oyoq ichkariga aylanadi (ortiqcha pronatsiya). Boldirning ichki tomonidagi, bu aylanishni nazorat qilishga yordam beradigan mushaklar har qadamda kuchliroq va uzoqroq ishlashi kerak bo'ladi. Minglab marta takrorlanganda katta boldir suyagidagi bu qo'shimcha tortilish boldir og'rig'iga olib keladigan keng tarqalgan yo'ldir.</p>
        <p>Boshqa sabablar ham qo'shiladi: masofa yoki tezlikni juda tez oshirish, qiyaliklar qo'shish, qattiq yuzalar va eskirgan poyabzal.</p>`
      },
      {
        id: "treatment", h2: "Davolash",
        html: `        <p>Boldir og'rig'ining ko'p holatlari o'z-o'zini parvarish qilish bilan yaxshilanadi. AAOS tavsiyalariga ko'ra:</p>
        <ul>
          <li><strong>Bir necha hafta yugurish va sakrashdan dam oling.</strong> Uning o'rniga suzing, velosiped haydang yoki ellips trenajyoridan foydalaning.</li>
          <li><strong>Muz</strong> — bir martada 20 daqiqa, kuniga bir necha marta, hech qachon to'g'ridan-to'g'ri teriga emas.</li>
          <li><strong>Yallig'lanishga qarshi dori</strong>, masalan, og'riq uchun ibuprofen, agar siz uchun xavfsiz bo'lsa.</li>
          <li><strong>Kompressiya</strong> — elastik bint yoki manjet bilan.</li>
          <li><strong>Boldir mushaklarini cho'zing.</strong> <a href="/guides/flat-feet-exercises-and-stretches/">Yassi tovon uchun mashqlar dasturimiz</a> buni o'z ichiga oladi.</li>
          <li><strong>Tayanchli, amortizatsiyali poyabzal va ortopedik tagliklar</strong>, agar yassi tovoningiz bo'lsa yoki boldir og'rig'i qayta-qayta takrorlansa.</li>
        </ul>`
      },
      {
        id: "return", h2: "Yugurishga qaytish",
        html: `        <ol>
          <li>Kamida ikki hafta og'riqsiz bo'lguningizcha kuting.</li>
          <li>Avvalgidan kamroq masofa, chastota va tezlik bilan qayta boshlang.</li>
          <li>Qiziting va bir necha hafta davomida asta-sekin oshiring.</li>
          <li>Og'riq qaytsa, to'xtang, muz qo'ying, bir-ikki kun dam oling, so'ng qisqaroq va yengilroq mashg'ulotlar bilan qayta boshlang.</li>
        </ol>
        <div class="callout">
          <strong>Qachon bu stress sinishi bo'lishi mumkin</strong>
          Barmoq bilan ko'rsatsa bo'ladigan bitta kichik nuqtadagi og'riq, tinch holatda yoki tunda og'riq, yoki dam olish bilan kamaymaydigan og'riq shifokor ko'rigini talab qiladi. Stress sinishi — suyakdagi kichik yoriq va u boshqacha davolanadi.
        </div>`
      },
      {
        id: "shoes", h2: "Yordam beradigan poyabzal va tagliklar",
        html: `        <ul>
          <li><strong>Stabillik poyabzali</strong> ichkariga aylanishni cheklaydi va boldirning ichki mushaklaridan yukni oladi. <a href="/best-running-shoes-flat-feet/">Yassi tovon uchun eng yaxshi yugurish poyabzallari</a> sahifamizni ko'ring.</li>
          <li><strong>Masofangiz va yuzangiz uchun yetarli amortizatsiya.</strong></li>
          <li><strong>Gumbaz tayanchli ichki taglik</strong> — tayanchi kam poyabzallarda. <a href="/best-insoles-for-flat-feet/">Yassi tovon uchun eng yaxshi ichki tagliklar</a> sahifasini ko'ring.</li>
          <li><strong>Eskirgan poyabzalni almashtiring.</strong> O'rta taglik ustki qism eskirgandek ko'rinishidan ancha oldin tayanchini yo'qotadi. <a href="/guides/shoe-lifespan-and-rotation/">Poyabzal xizmat muddati kalkulyatorimizdan</a> foydalaning.</li>
          <li><strong>Kompression manjetlar yoki paypoqlar</strong> ba'zi odamlarga yugurishni qulayroq his qildiradi. <a href="/best-compression-socks-for-flat-feet/">Kompression paypoq tanlovlarimizni</a> ko'ring.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Boldir og'rig'iga moyil yuguruvchilar uchun stabillik poyabzallari va tagliklar",
      ids: [["brooksAdrenaline", "Yo'naltiruvchi stabillik"], ["asicsGelKayano", "Qattiqroq stabillik, ko'proq amortizatsiya"], ["superfeetGreen", "Har qanday poyabzal uchun gumbaz tayanchi"]],
      all: ["/best-running-shoes-flat-feet/", "Yassi tovon uchun eng yaxshi yugurish poyabzallaridagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Yassi tovon boldir og'rig'iga sabab bo'lishi mumkinmi?", a: "Bu tan olingan xavf omili. Yassi, ortiqcha pronatsiya qiluvchi oyoq boldirning ichki tomonidagi mushaklarni kuchliroq ishlashga majbur qiladi, bu esa vaqt o'tishi bilan katta boldir suyagini zo'riqtiradi." },
      { q: "Boldir og'rig'i qancha vaqtda tuzaladi?", a: "Odatda yuqori zarbali faollikdan bir necha hafta dam olish kerak. AAOS yugurishni qayta boshlashdan oldin kamida ikki hafta og'riqsiz bo'lishni maslahat beradi." },
      { q: "Ichki tagliklar boldir og'rig'iga yordam beradimi?", a: "Berishi mumkin, ayniqsa yassi tovonda. AAOS yassi tovon yoki qaytalanuvchi boldir og'rig'ida ortopedik tagliklarni davolashning bir qismi sifatida ko'rsatadi." },
      { q: "Boldir og'rig'iga qaramay yugurishda davom etish kerakmi?", a: "Yo'q. Og'riqqa qaramay yugurish boldir og'rig'ini stress sinishiga aylantirishi mumkin. Og'riq yo'qolguncha kam zarbali mashqlarga o'ting." },
      { q: "Bu stress sinishi ekanini qanday bilaman?", a: "Bitta kichik nuqtadagi og'riq, tinch holatda yoki tunda og'riq, yoki dam olish bilan yaxshilanmaydigan og'riq. Shifokorga murojaat qiling; MRT kabi tasviriy tekshiruv kerak bo'lishi mumkin." }
    ],
    sources: [SRC.aaosShin]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/guides/how-to-break-in-orthotics",
    crumbs: CRUMBS,
    crumbName: "Ortopedik tagliklarga ko'nikish",
    date: DATE,
    title: "Ortopedik tagliklarga qanday ko'nikish: 2 haftalik reja",
    description: "Yangi ortopedik tagliklarga ko'nikish uchun kunma-kun reja: qaysi og'riq normal, qaysi biri yo'q va ularni poyabzalga qanday joylashtirish kerak.",
    eyebrow: EYEBROW,
    h1: "Ortopedik va ichki tagliklarga qanday ko'nikish kerak: ikki haftalik reja",
    lede: "Yangi gumbaz tayanchlari dastlabki kunlarda ko'pincha g'alati, ba'zan esa og'riqli tuyuladi. Bu normal: oyoqlaringiz yangi holatda ushlab turilmoqda. Kiyish vaqtini asta-sekin oshirish odamlarni ulardan voz kechishga majbur qiladigan noqulayliklarning ko'pidan saqlaydi.",
    sections: [
      {
        id: "why", h2: "Nega ko'nikish davri kerak",
        html: `        <p>Yassi tovon cho'kishga o'rgangan. Qattiq ortopedik taglik buni to'xtatadi, bu esa oyoq va boldirdagi mushaklar, paylar va bo'g'imlar yukni qanday taqsimlashini o'zgartiradi. Moslashish uchun vaqt kerak. <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> yoki <a href="/shoe-reviews/powerstep-pinnacle-review/">Powerstep Pinnacle</a> kabi qattiq va yarim qattiq tayanchlar yumshoq amortizatsiyali tagliklarga qaraganda uzoqroq ko'nikishni talab qiladi.</p>`
      },
      {
        id: "schedule", h2: "Odatiy reja",
        html: `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr><th scope="col">Kunlar</th><th scope="col">Kiyish vaqti</th><th scope="col">Izohlar</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1&ndash;2</strong></td><td>1&ndash;2 soat</td><td>Uy yoki ofis atrofida odatdagidek yurish.</td></tr>
              <tr><td><strong>3&ndash;4</strong></td><td>3&ndash;4 soat</td><td>Yaxshi his qilsangiz, kuniga bir soat qo'shing.</td></tr>
              <tr><td><strong>5&ndash;7</strong></td><td>Yarim kun</td><td>Hali ular bilan yugurmang va uzoq yurmang.</td></tr>
              <tr><td><strong>8&ndash;10</strong></td><td>Kunning ko'p qismi</td><td>Qisqa, yengil yurish yoki yugurish mumkin.</td></tr>
              <tr><td><strong>11&ndash;14</strong></td><td>Butun kun</td><td>Odatdagi mashg'ulotlaringizgacha asta-sekin oshiring.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">
        <p>Agar biror bosqich noqulay tuyulsa, oldinga intilish o'rniga o'sha bosqichda yana bir necha kun qoling. Ba'zilar bir haftada moslashadi, ba'zilarga uch-to'rt hafta kerak bo'ladi. Agar ortopedik tagliklaringizni podiatr bergan bo'lsa va uning rejasi farq qilsa, unga amal qiling.</p>`
      },
      {
        id: "normal", h2: "Nima normal va nima normal emas",
        html: `        <p><strong>Dastlabki haftalarda normal:</strong></p>
        <ul>
          <li>Gumbaz tayanchi oyog'ingizni pastdan bosayotganini sezish.</li>
          <li>Gumbaz, boldir mushaklari, hatto tizza va sonlarda yengil mushak charchog'i.</li>
          <li>Poyabzal biroz torroq tuyulishi.</li>
        </ul>
        <p><strong>Normal emas. To'xtating va ortopedik taglikni tekshirtiring:</strong></p>
        <ul>
          <li>O'tkir og'riq yoki har kuni kuchayib boradigan og'riq.</li>
          <li>Pufakchalar, qizil izlar yoki uvishish.</li>
          <li>Avval og'rimagan joyda yangi og'riq, tagliklarni olgandan keyin ham davom etadigan.</li>
          <li>Taxminan uch-to'rt haftadan keyin ham kamaymagan noqulaylik.</li>
        </ul>
        <p>Diabeti bor yoki oyoqlarida sezuvchanligi pasaygan odamlar terisini har kuni tekshirishi va qattiq ortopedik tagliklardan foydalanishdan oldin shifokori bilan maslahatlashishi kerak.</p>`
      },
      {
        id: "fit", h2: "Ularni poyabzalga joylashtirish",
        html: `        <ul>
          <li><strong>Poyabzalning asl ichki tagchasini olib tashlang</strong>, agar ortopedik taglik ustiga qo'yish uchun mo'ljallangan yupqa, to'rtdan uch uzunlikdagi taglik bo'lmasa.</li>
          <li><strong>To'liq uzunlikdagi tagliklarni kesing</strong>, poyabzalning asl ichki tagchasini andaza sifatida ishlatib. Barmoqlar tomonidan oz-ozdan kesing.</li>
          <li><strong>Poshna kosachada chuqur o'tirganini tekshiring</strong>, gumbaz esa sizning gumbazingizga to'g'ri kelsin, undan oldinda yoki orqada emas.</li>
          <li><strong>Agar poyabzal sayozdek tuyulsa</strong>, poshna qulfi va «oyna» usulini sinab ko'ring. <a href="/guides/how-to-lace-shoes-for-flat-feet/">Yassi tovonda poyabzal bog'ichini bog'lash</a> sahifasini ko'ring.</li>
          <li><strong>Ularni poyabzaldan poyabzalga</strong> faqat to'liq ko'nikib bo'lgandan keyin o'tkazing va olinadigan ichki tagchali poyabzal tanlang.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Ko'nikishga arziydigan gumbaz tayanchlari",
      ids: [["superfeetGreen", "Qattiq, tuzilmali tayanch"], ["powerstepPinnacle", "Yarim qattiq, ko'proq amortizatsiya"], ["sofSole", "Boshlash uchun yumshoqroq taglik"]],
      all: ["/best-insoles-for-flat-feet/", "Yassi tovon uchun eng yaxshi ichki tagliklardagi barcha tanlovlar &rarr;"]
    },
    faq: [
      { q: "Ortopedik tagliklarga ko'nikish qancha vaqt oladi?", a: "Bosqichma-bosqich reja bilan odatda bir-ikki hafta, qattiq ortopedik tagliklarda ba'zan uch-to'rt hafta." },
      { q: "Ortopedik tagliklar boshida og'ritishi normalmi?", a: "Yengil bosim va mushak charchog'i normal. O'tkir og'riq, pufakchalar, uvishish yoki kuchayib borayotgan og'riq normal emas va ortopedik taglikni tekshirish kerakligini bildiradi." },
      { q: "Ortopedik tagliklarni darhol butun kun kiyish kerakmi?", a: "Yo'q. Bir-ikki soatdan boshlang va kuniga taxminan bir soat qo'shing. Darhol butun kun kiyishga o'tish odamlar ulardan voz kechishining eng ko'p uchraydigan sababi." },
      { q: "Asl ichki tagchani olib tashlash kerakmi?", a: "Odatda ha. Ko'pchilik to'liq uzunlikdagi ortopedik tagliklar poyabzalning ichki tagchasi o'rnini egallaydi. Yupqa, to'rtdan uch uzunlikdagi tayanchlar ba'zan uning ustiga qo'yilishi mumkin." },
      { q: "Yangi ortopedik tagliklar bilan yugursa bo'ladimi?", a: "Ularni kunning ko'p qismida qulay kiya olguningizcha kuting, so'ng qisqa, yengil yugurishlardan boshlang." }
    ]
  }
];

module.exports = { PAGES };
