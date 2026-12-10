/*
 * Uzbek (Latin) translations of the four sizing-tool pages from
 * scripts/reference-pages-data.js, plus the calculator interface text.
 */
"use strict";

const { DATE, SRC, SIZE_CALC, WIDTH_CALC } = require("../reference-shared");
const { mensWidthTable, womensWidthTable, kidsTable, womensToMensTable, footLengthTable } = require("../reference-tables");

const CRUMBS = [{ name: "Poyabzal o'lcham jadvali", path: "uz/shoe-size-conversion-chart/" }];
const EYEBROW = "O'lcham tanlash vositasi";
const KIDS_HEAD = ["US", "UK", "EU", "Oyoq uzunligi (dyuym)", "Oyoq uzunligi (sm)"];

const PAGES = [
  // ===================================================================
  {
    lang: "uz",
    path: "uz/shoe-width-chart",
    crumbs: CRUMBS,
    crumbName: "Poyabzal kengligi jadvali",
    date: DATE,
    title: "Poyabzal kengligi jadvali: B, D, 2E, 4E mm va dyuymda",
    description: "Erkaklar va ayollar poyabzali kengligi jadvali mm va dyuymda: B, D, 2E va 4E nimani anglatadi, hamda ikki o'lchov bo'yicha kenglikni topuvchi kalkulyator.",
    eyebrow: EYEBROW,
    h1: "Poyabzal kengligi jadvali: B, D, 2E va 4E millimetr va dyuymda nimani anglatadi",
    lede: "Kenglik harflari brendning shaxsiy fikri emas. Ular qat'iy tizimga asoslanadi: o'rtacha oyoqning kengligi uzunligining taxminan 37,5% ini tashkil qiladi, har bir keyingi harf esa 3/16 dyuym qo'shadi. Oyog'ingizni ikki marta o'lchang, quyidagi jadvallar qaysi harfni olish kerakligini ko'rsatadi.",
    script: "/assets/js/width-calculator.js",
    sections: [
      {
        id: "calculator", h2: "Kenglik kalkulyatori", toc: "Kenglik kalkulyatori",
        html: `        <p>Tik turgan holda uzunlikni (poshnadan eng uzun barmoqqacha) va kenglikni (oyoq old qismining eng keng joyi bo'ylab to'g'ri chiziqda, odatda barmoqlar asosidagi bo'rtiq ustidan) o'lchang. Kattaroq oyoqni oling. <a href="/guides/how-to-measure-your-feet/">Uyda qanday o'lchash mumkin</a>.</p>
${WIDTH_CALC({ sex: "Poyabzal turi", men: "Erkaklar", women: "Ayollar", unit: "O'lchov birligi", cm: "Santimetr", inches: "Dyuym", length: "Oyoq uzunligi", lengthPh: "masalan, 26,5", width: "Oyoq kengligi", widthPh: "masalan, 10,2", go: "Kenglikni aniqlash" })}
        <p class="muted">Kalkulyator quyidagi jadvallar bilan bir xil qoidalar asosida hisoblaydi. Brendlar qoliplarni turlicha tayyorlaydi, shuning uchun natijani kafolat emas, balki sinab ko'rishni boshlash uchun kenglik deb qabul qiling.</p>`
      },
      {
        id: "how-widths-work", h2: "Poyabzal kengligi harflari qanday ishlaydi",
        html: `        <p>US kengliklari tordan kengga qarab AAAA, AAA, AA, A, B, C, D, E, EE, EEE, EEEE va undan ham kengroq tartibda boradi. Ishlab chiqaruvchilar takrorlanuvchi harflarni qisqartiradi: EE 2E, EEEE esa 4E deb yoziladi. AQShdagi ko'pchilik poyabzal do'konlarida turadigan metall oyoq o'lchagich, Brannock Device'da bir harfdan keyingisiga har bir qadam 3/16 dyuymga (taxminan 4,8 mm) teng.</p>
        <p>Kenglik uzunlikka bog'liq. Erkaklar 14 D poyabzali erkaklar 8 D poyabzalidan kengroq, chunki uzunroq oyoq kengroq ham bo'ladi. Shuning uchun "X dyuymdan keng oyoq keng hisoblanadi" degan yagona qoida hech qachon ishlamaydi. Sizga uzunlik va kenglik birga kerak.</p>
        <ul>
          <li><strong>Erkaklar uchun o'rtacha kenglik — D.</strong> B — tor, 2E — keng, 4E — juda keng, ba'zi brendlarda 6E gacha bor.</li>
          <li><strong>Ayollar uchun o'rtacha kenglik — B.</strong> 2A — tor, D — keng, 2E — juda keng.</li>
          <li><strong>Mahsulot sahifasidagi "M" yoki "Medium"</strong> erkaklar uchun D, ayollar uchun B degani.</li>
          <li><strong>"W" va "XW"</strong> odatda erkaklar poyabzalida 2E va 4E ni, ayollarnikida D va 2E ni anglatadi, lekin brend jadvalini tekshiring.</li>
        </ul>`
      },
      {
        id: "mens-chart", h2: "Erkaklar poyabzali kengligi jadvali (dyuym va mm)",
        html: `        <p>Har bir erkaklar o'lchami va kengligi uchun oyoqning barmoqlar asosidagi eng keng joyidagi kengligi. Oyoq uzunligi — shu o'lcham uchun Brannock o'lchovi. Agar kengligingiz ikki ustun orasiga tushsa, odatda kengrog'i qulayroq bo'ladi, ayniqsa ortopedik taglik qo'ymoqchi bo'lsangiz.</p>
${mensWidthTable("uz", ["US erkaklar o'lchami", "Oyoq uzunligi", "B (tor)", "D (o'rtacha)", "2E (keng)", "4E (juda keng)"])}
        <p class="muted">Qiymatlar yuqoridagi Brannock qoidalariga asoslangan (D = oyoq uzunligining 37,5% i, har bir harfga 3/16 dyuym). 14 va undan katta o'lchamlar uchun ular 2bigfeet.com nashr etgan jadval bilan to'liq mos keladi.</p>`
      },
      {
        id: "womens-chart", h2: "Ayollar poyabzali kengligi jadvali (dyuym va mm)",
        html: `        <p>Ayollar o'lchamlarida o'rtacha kenglik B, shuning uchun oyoq proporsiyalari bir xil bo'lsa ham harflar erkaklarnikidan ikki pog'ona pastda turadi.</p>
${womensWidthTable("uz", ["US ayollar o'lchami", "Oyoq uzunligi", "2A (tor)", "B (o'rtacha)", "D (keng)", "2E (juda keng)"])}
        <p class="muted">Ayollar qoliplari brendlar orasida erkaklarnikiga qaraganda ko'proq farq qiladi. Bu qiymatlar keng tarqalgan nashr etilgan ayollar jadvallariga mos keladi (8 B o'lchami taxminan 3,5 dyuym), lekin ustun chegarasiga yaqin bo'lsangiz, brendning o'z jadvalini tekshiring.</p>`
      },
      {
        id: "flat-feet", h2: "Yassi tovonda kenglik nega muhimroq",
        html: `        <p>Yuk ostida gumbaz pasayganda oyoq uzunroq va kengroq bo'ladi. Tik turib olingan o'lchov o'tirib olinganidan bir necha millimetr kengroq chiqishi mumkin, shuning uchun doim tik turib o'lchang. Bundan uchta amaliy xulosa kelib chiqadi:</p>
        <ul>
          <li><strong>Kattaroq o'lcham olish yechim emas.</strong> Yarim o'lcham uzunroq poyabzal kenglikka atigi taxminan 1/16 dyuym qo'shadi. Bir kenglik pog'onasi esa 3/16 dyuym qo'shadi. Oyoq old qismi siqsa, uzunlikni emas, kenglikni o'zgartiring.</li>
          <li><strong>Ortopedik tagliklar joy egallaydi.</strong> <a href="/shoe-reviews/superfeet-green-review/">Superfeet GREEN</a> kabi qattiq gumbaz tayanchi oyoqni ko'taradi va poyabzal ichini to'ldiradi. Ikki kenglik orasida bo'lsangiz va taglik ishlatmoqchi bo'lsangiz, kengrog'ini oling.</li>
          <li><strong>Keng stabillik poyabzallari mavjud.</strong> Ommabop stabillik modellarining aksariyati erkaklar uchun 2E va ko'pincha 4E, ayollar uchun D va 2E kengliklarda chiqariladi. <a href="/best-shoes-for-wide-flat-feet/">Keng yassi oyoqlar uchun eng yaxshi poyabzallar</a> sharhimizni ko'ring.</li>
        </ul>`
      },
      {
        id: "brands", h2: "Yirik brendlar kenglikni qanday belgilaydi",
        html: `        <ul>
          <li><strong>New Balance</strong> yirik brendlar ichida eng keng kenglik diapazoniga ega: <a href="/shoe-reviews/new-balance-990-review/">990</a> va 813 kabi ba'zi modellarda 2A dan 6E gacha.</li>
          <li><strong>Brooks</strong> ko'pchilik yugurish poyabzallarini tor, o'rtacha, keng va juda keng variantlarda chiqaradi (erkaklar uchun D, 2E, 4E; ayollar uchun B, D, 2E).</li>
          <li><strong>ASICS</strong> asosiy modellarini erkaklar uchun 2E va 4E, ayollar uchun D kengligida sotadi.</li>
          <li><strong>Hoka</strong> ommabop modellarida Regular, Wide va X-Wide variantlarini taklif qiladi.</li>
          <li><strong>Yevropa brendlari</strong> ko'pincha US harflari o'rniga o'z belgilaridan foydalanadi. Masalan, nemis brendlarida G (normal) hamda H yoki K (kengroq) kabi harflar keng tarqalgan. Bunday brendlar uchun ularning o'z jadvaliga qarang.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Keng variantlarda chiqariladigan tayanchli poyabzallar",
      ids: [["newBalance990", "Tordan juda kenggacha kengliklar"], ["brooksAdrenaline", "2E va 4E dagi stabillik poyabzali"], ["newBalance928", "Harakatni nazorat qiladi, keng variantlari bor"]],
      all: ["/best-shoes-for-wide-flat-feet/", "Keng yassi oyoqlar uchun barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Poyabzaldagi 2E nimani anglatadi?", a: "2E (EE deb ham yoziladi) — keng kenglik. Erkaklar poyabzalida bu standart keng variant bo'lib, o'rtacha D dan ikki pog'ona (taxminan 3/8 dyuym) kengroq. Ayollar poyabzalida 2E — juda keng." },
      { q: "D kengligi kengmi yoki oddiymi?", a: "Poyabzalga bog'liq. Erkaklar poyabzalida D — oddiy (o'rtacha) kenglik, ayollar poyabzalida esa keng." },
      { q: "Har bir kenglik qanchaga kengroq?", a: "Brannock tizimida har bir kenglik harfi oyoqning barmoqlar asosidagi qismida 3/16 dyuym, ya'ni taxminan 4,8 mm qo'shadi. Demak, o'rtacha D dan keng 2E gacha taxminan 3/8 dyuym (9,5 mm)." },
      { q: "Poyabzal barmoqlar qismida siqsa, kattaroq o'lcham olish kerakmi?", a: "Odatda yo'q. Yarim o'lcham uzunroq poyabzal kenglikni juda oz oshiradi. Oyoq old qismi siqilsa, odatdagi uzunlikda kengroq variant olish yaxshiroq yechim." },
      { q: "Ayollar kengroq poyabzal uchun erkaklar poyabzalini kiysa bo'ladimi?", a: "Ha. Mos o'lchamdagi erkaklar poyabzali (US ayollar o'lchamingizdan 1,5 ni ayiring) erkaklar o'rtacha D kengligida tikilgan, bu keng oyoqli ko'plab ayollarga mos keladi. Ayollar o'lchamini erkaklar o'lchamiga o'girish sahifamizni ko'ring." }
    ],
    sources: [SRC.brannock, SRC.bigfeet]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/kids-shoe-size-chart",
    crumbs: CRUMBS,
    crumbName: "Bolalar poyabzali o'lchamlari",
    date: DATE,
    title: "Bolalar poyabzali o'lchamlari jadvali: sm, US, UK, EU",
    description: "Oyoq uzunligi (sm va dyuym) bo'yicha bolalar poyabzali o'lchamlari: kichkintoylar, kichik va katta bolalar uchun US, UK, EU hamda o'sish uchun zaxira.",
    eyebrow: EYEBROW,
    h1: "Oyoq uzunligi bo'yicha bolalar poyabzali o'lchamlari: kichkintoylar, kichik va katta bolalar",
    lede: "Bolangizning oyog'ini santimetr yoki dyuymda o'lchang, jadvaldan qatorni toping, shunda uning US, UK va EU o'lchamini bilasiz. Keyin o'sish uchun zaxira qo'shing: bu aniq raqamdan ham muhimroq.",
    sections: [
      {
        id: "how-to-measure", h2: "Bola oyog'ini qanday o'lchash kerak",
        html: `        <ol>
          <li>Bolani butun og'irligini oyog'iga bergan holda, poshnasini devorga tiratib, qog'oz varag'i ustida turg'izing.</li>
          <li>Eng uzun barmoq uchini belgilang. Bu har doim ham bosh barmoq emas.</li>
          <li>Devordan belgigacha bo'lgan masofani o'lchang. Ikkala oyoqni o'lchang va uzunrog'ini oling.</li>
          <li>Shu uzunlikni quyidagi jadvallardan toping. Agar u ikki qator orasiga tushsa, kattaroq o'lchamni tanlang.</li>
        </ol>
        <p>Kunning oxirida, oyoqlar eng katta bo'lganda, va bola kiyadigan paypoqda o'lchang.</p>`
      },
      {
        id: "toddler", h2: "Kichkintoylar o'lchamlari (1C&ndash;10C)", toc: "Kichkintoylar o'lchamlari",
        html: `        <p>"C" child (bola) degani. Kichkintoylar o'lchamlari taxminan birinchi yurish poyabzalidan to'rt yoshgacha bo'lgan davrni qamrab oladi.</p>
${kidsTable("toddler", "uz", KIDS_HEAD)}`
      },
      {
        id: "little-kid", h2: "Kichik bolalar o'lchamlari (10.5C&ndash;3Y)", toc: "Kichik bolalar o'lchamlari",
        html: `        <p>13.5C dan keyin shkala 1Y dan ("youth", o'smir) qayta boshlanadi. 14C o'lchami yo'q.</p>
${kidsTable("little", "uz", KIDS_HEAD)}`
      },
      {
        id: "big-kid", h2: "Katta bolalar o'lchamlari (3.5Y&ndash;7Y)", toc: "Katta bolalar o'lchamlari",
        html: `        <p>Katta bolalar o'lchamlari kattalar o'lchamlariga to'g'ri keladi. 7Y taxminan US erkaklar 7 yoki US ayollar 8.5 o'lchamiga teng.</p>
${kidsTable("big", "uz", KIDS_HEAD)}
        <p class="muted">Oyoq uzunliklari Nike nashr etgan bolalar jadvalidan olingan. Boshqa brendlar bu raqamlardan taxminan yarim o'lcham doirasida farq qiladi, shuning uchun bolangiz ikki qator orasida bo'lsa, brendning o'z jadvalini tekshiring.</p>`
      },
      {
        id: "room", h2: "O'sish uchun qancha joy qoldirish kerak",
        html: `        <p>Bola tik turganda eng uzun barmoq bilan poyabzal uchi orasida taxminan 1–1,5 sm (taxminan bosh barmoq eni yoki 1/2 dyuym) joy bo'lsin. Undan kam bo'lsa, poyabzal allaqachon kichik. Ancha ko'p bo'lsa, poshna sirpanadi, bola ko'proq qoqiladi va poyabzaldagi gumbaz tayanchi noto'g'ri joyga tushadi.</p>
        <p>Tez-tez qayta o'lchang. Taxminiy mo'ljal: kichkintoylarni har 2–3 oyda, maktabgacha yoshdagilarni har 4 oyda, maktab yoshidagi bolalarni har 4–6 oyda tekshiring. Ko'p bolalar poyabzal siqayotganini aytmaydi.</p>`
      },
      {
        id: "flat-feet", h2: "Agar bolangizda yassi tovon bo'lsa",
        html: `        <p>Kichik bolalarda yassi tovon normal holat. Amerika ortoped jarrohlar akademiyasi (AAOS) ma'lumotiga ko'ra, ko'p bolalarda gumbaz 5 yoshda yoki undan keyin shakllanadi, og'riq bermaydigan egiluvchan yassi tovon esa davolashni talab qilmaydi. Og'riq bo'lsa, oyoq qotib qolgan bo'lsa yoki yassi tovon kuchayib borsa, shifokorga murojaat qiling.</p>
        <p>Agar bolangizning oyoqlari charchasa yoki og'risa, qattiq poshna qismi, faqat barmoqlar sohasida bukiladigan tagcharm va olinadigan ichki taglikka ega poyabzal yaxshi boshlang'ich nuqta. <a href="/guides/flat-feet-in-children/">Bolalardagi yassi tovon haqidagi qo'llanmamiz</a> nima normal ekanini tushuntiradi, <a href="/best-kids-shoes-for-flat-feet/">bolalar poyabzallari sharhimizda</a> esa aniq tanlovlar bor.</p>`
      }
    ],
    shop: {
      h2: "Bolalar uchun tayanchli poyabzallar",
      ids: [["asicsGt1000Kids", "Katta bolalar, stabillik"], ["nb888Kids", "Lipuchkali, yumshoq"]],
      all: ["/best-kids-shoes-for-flat-feet/", "Bolalar uchun barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Bolalar poyabzali o'lchamlarida C va Y ning farqi nima?", a: "C — child (bola): kichkintoylar va kichik bolalar o'lchamlari, 13.5C gacha. Y — youth (o'smir): 1Y dan boshlab. 13.5C dan keyingi o'lcham 14C emas, 1Y." },
      { q: "7 yoshli bolaning poyabzal o'lchami qancha?", a: "Ko'p 7 yoshli bolalar taxminan 13C dan 2Y gacha kiyadi, lekin bir xil yoshda ham oyoqlar juda farq qiladi. Yoshga qarab emas, oyoqni o'lchab, jadvaldan foydalaning." },
      { q: "Bolalar poyabzalida qancha joy bo'lishi kerak?", a: "Tik turganda eng uzun barmoq bilan poyabzal uchi orasida taxminan 1–1,5 sm (taxminan yarim dyuym yoki bosh barmoq eni)." },
      { q: "Katta bolalar o'lchamlari kattalar o'lchamlariga to'g'ri keladimi?", a: "Ha. Katta bolalar o'lchamlari US erkaklar o'lchamlari bilan deyarli bir xil (5Y taxminan erkaklar 5) va US ayollar o'lchamlaridan taxminan 1,5 ga kichik (5Y taxminan ayollar 6.5)." },
      { q: "Bolaga bir o'lcham katta poyabzal olish yomonmi?", a: "Bir o'lcham katta poyabzalda poshna sirpanadi va gumbaz tayanchi joyidan siljiydi. Biroz o'sish zaxirasi yaxshi, lekin hozirgi oyoq uzunligiga taxminan 1–1,5 sm qo'shib xarid qiling." }
    ],
    sources: [SRC.nikeKids, SRC.aaosKids]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/womens-to-mens-shoe-size-conversion",
    crumbs: CRUMBS,
    crumbName: "Ayollar o'lchamini erkaklarnikiga o'girish",
    date: DATE,
    title: "Ayollar o'lchamini erkaklar o'lchamiga o'girish (US, UK, EU)",
    description: "Ayollar poyabzali o'lchamini erkaklarnikiga va aksincha o'girish: US tizimida 1,5 ni ayiring. UK va EU bilan to'liq jadval va kenglik qanday o'zgarishi.",
    eyebrow: EYEBROW,
    h1: "Ayollar poyabzali o'lchamini erkaklar o'lchamiga o'girish jadvali",
    lede: "US tizimida bir xil oyoq uchun erkaklar poyabzali ayollarnikidan 1,5 o'lcham kichik. Ayollar 9 — erkaklar 7.5. Ko'pchilik uniseks jadvallarda UK va EU o'lchamlari erkaklar va ayollar uchun o'zgarmaydi.",
    sections: [
      {
        id: "rule", h2: "Tezkor qoida",
        html: `        <ul>
          <li><strong>Ayollardan erkaklarga (US):</strong> 1,5 ni ayiring. Ayollar 8 = erkaklar 6.5.</li>
          <li><strong>Erkaklardan ayollarga (US):</strong> 1,5 ni qo'shing. Erkaklar 10 = ayollar 11.5.</li>
          <li><strong>UK va EU:</strong> odatda erkaklar va ayollar uchun bir xil raqam. Ba'zi brendlar, jumladan Nike, bitta uniseks UK shkalasidan foydalanadi. Bir nechta UK brendlari ayollar o'lchamini yarim o'lchamga boshqacha belgilaydi, shuning uchun mahsulot sahifasini tekshiring.</li>
        </ul>
        <p>Ba'zi brendlar, ayniqsa "uniseks" deb belgilangan krossovkalarda, 1,5 o'rniga 1 yoki 2 o'lcham farqdan foydalanadi. Agar mahsulot sahifasida erkaklar va ayollar o'lchamlari ikkalasi ham ko'rsatilgan bo'lsa, o'shanga ishoning.</p>`
      },
      {
        id: "chart", h2: "To'liq o'girish jadvali",
        html: `${womensToMensTable("uz", ["US ayollar", "US erkaklar", "UK", "EU"])}
        <p class="muted">UK va EU ustunlari asosiy <a href="/shoe-size-conversion-chart/">poyabzal o'lcham jadvalimiz</a> bilan mos keladi. EU ustunida diapazon ko'rsatilgan joyda brendlar shu ikki raqam orasida bo'linadi.</p>`
      },
      {
        id: "width", h2: "O'tganingizda kenglik ham o'zgaradi",
        html: `        <p>Ayollar uchun o'rtacha kenglik — B, erkaklar uchun — D. Ikkalasi ham shu uzunlikdagi o'rtacha oyoq uchun tikiladi, lekin erkaklar qoliplarida odatda poshna va oyoq ustida ko'proq joy bo'ladi, shuning uchun poyabzal umuman kengroq tuyuladi.</p>
        <ul>
          <li><strong>Keng yoki yassi oyoqli ayollar:</strong> o'girilgan o'lchamdagi erkaklar poyabzali ko'pincha ko'proq hajm olishning eng oson yo'li, bundan tashqari erkaklar modellari ayollarnikiga qaraganda ko'proq keng variantlarda (2E va 4E) chiqariladi.</li>
          <li><strong>Tor oyoqli erkaklar:</strong> o'girilgan o'lchamdagi ayollar poyabzali tor poshnaga yaxshiroq mos kelishi mumkin.</li>
          <li><strong>Poshna sirpanishi</strong> — ayollar erkaklar poyabzaliga o'tganda eng ko'p uchraydigan muammo. Odatda poshnani qotiruvchi bog'lash usuli (heel lock) buni hal qiladi.</li>
        </ul>
        <p>Kengligingizni bilmaysizmi? <a href="/shoe-width-chart/">Poyabzal kengligi jadvali va kalkulyatorimizdan</a> foydalaning.</p>`
      },
      {
        id: "unisex", h2: "Uniseks yoki erkaklar o'lchamlarida sotiladigan poyabzallar",
        html: `        <p>Yassi tovonli odamlar yoqtiradigan bir nechta poyabzal uniseks o'lchamlarda sotiladi, odatda erkaklar yoki EU o'lchamlarida ko'rsatiladi:</p>
        <ul>
          <li><strong>Tiklanish shippaklari</strong>, masalan <a href="/shoe-reviews/oofos-ooahh-review/">OOFOS OOahh</a>, qutisida ko'pincha ikkala shkalani ko'rsatadi. Mahsulot sahifasi qaysi birini ishlatayotganini tekshiring.</li>
          <li><strong>Birkenstock</strong> hamma uchun EU o'lchamlaridan foydalanadi. <a href="/shoe-reviews/birkenstock-arizona-review/">Birkenstock Arizona sharhini</a> ko'ring.</li>
          <li><strong>Klog poyabzallar</strong>, masalan Dansko Professional, erkaklar va ayollar uchun EU o'lchamlaridan foydalanadi. <a href="/best-shoes-for-nurses-with-flat-feet/">Hamshiralar uchun eng yaxshi poyabzallarni</a> ko'ring.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Uniseks o'lchamlarda sotiladigan ommabop tanlovlar",
      ids: [["oofosOoahh", "Tiklanish shippagi"], ["birkenstockArizona", "EU o'lchamidagi sandal"]],
      all: ["/best-sandals-for-flat-feet/", "Yassi tovon uchun barcha sandallarni ko'ring &rarr;"]
    },
    faq: [
      { q: "Ayollar 8 o'lchami erkaklar poyabzalida qancha?", a: "US ayollar 8 taxminan US erkaklar 6.5 ga teng. UK taxminan 5.5, EU taxminan 39." },
      { q: "Erkaklar 9 o'lchami ayollar poyabzalida qancha?", a: "US erkaklar 9 taxminan US ayollar 10.5 ga teng. UK 8, EU 42." },
      { q: "Erkaklar va ayollar o'lchamlari orasidagi farq har doim 1,5 mi?", a: "US tizimida 1,5 standart farq bo'lib, ko'pchilik brendlar shundan foydalanadi. Ba'zi krossovka brendlari 1 yoki 2 dan foydalanadi, shuning uchun mahsulot sahifasida ikkala shkala ko'rsatilmagan bo'lsa, brend jadvalini tekshiring." },
      { q: "Erkaklar poyabzali ayollarnikidan kengroqmi?", a: "O'rtacha kenglikda ikkalasi ham o'rtacha oyoq uchun tikiladi, lekin erkaklar qoliplarida ko'pincha poshna va oyoq ustida ko'proq joy bo'ladi, keng variantlari ham ko'proq." },
      { q: "EU o'lchamlari erkaklar va ayollar uchun farq qiladimi?", a: "Odatda yo'q. EU o'lchami poyabzal uzunligiga asoslangan, shuning uchun EU 40 hamma uchun EU 40. Lekin poyabzallar turli qoliplarda tikilgani uchun mos kelishi baribir farq qilishi mumkin." }
    ]
  },

  // ===================================================================
  {
    lang: "uz",
    path: "uz/foot-length-to-shoe-size",
    crumbs: CRUMBS,
    crumbName: "Oyoq uzunligi bo'yicha o'lcham",
    date: DATE,
    title: "Oyoq uzunligi bo'yicha poyabzal o'lchami: sm dan EU, US, UK",
    description: "Oyoq uzunligi bo'yicha poyabzal o'lchamini toping: 22,5 dan 32,5 sm gacha 0,5 sm qadamli jadval, EU, US erkaklar, US ayollar va UK o'lchamlari, konverter.",
    eyebrow: EYEBROW,
    h1: "Oyoq uzunligi bo'yicha poyabzal o'lchami: EU, US va UK uchun santimetr jadvali",
    lede: "Oyog'ingizni santimetrda o'lchang, qatorni toping va o'lchamingizni barcha tizimlarda ko'ring. Bu poyabzalni onlayn xarid qilishning eng ishonchli usuli, chunki santimetr har bir brendda bir xil ma'noni anglatadi.",
    script: "/assets/js/size-calculator.js",
    sections: [
      {
        id: "converter", h2: "Konverter",
        html: `        <p>Barcha mos o'lchamlarni ko'rish uchun oyoq uzunligingizni santimetrda (yoki allaqachon bilgan o'lchamingizni) kiriting.</p>
${SIZE_CALC({ value: "O'lchovingiz yoki o'lchamingiz", ph: "masalan, 27", system: "Ushbu tizimda", cm: "SM (oyoq uzunligi)", usM: "US erkaklar", usW: "US ayollar", go: "O'girish" })}`
      },
      {
        id: "chart", h2: "Oyoq uzunligi bo'yicha poyabzal o'lcham jadvali (22,5&ndash;32,5 sm)", toc: "Oyoq uzunligi jadvali",
        html: `        <p>Qatorlar asosiy <a href="/shoe-size-conversion-chart/">poyabzal o'lcham jadvalimiz</a> bilan mos keladi. Katakchada diapazon ko'rsatilgan bo'lsa, brendlar shu ikki o'lcham orasida bo'linadi. O'sha jadval qatorlari orasidagi qadamlar qo'shni qatorlar asosida to'ldirilgan.</p>
${footLengthTable("uz", ["Oyoq uzunligi", "EU", "US erkaklar", "US ayollar", "UK"])}
        <p class="muted">US ayollar o'lchamlari taxminan EU 47 dan yuqori kamdan-kam ishlab chiqariladi, shuning uchun bu katakchalar bo'sh qoldirilgan.</p>`
      },
      {
        id: "measure", h2: "Ushbu jadval uchun qanday o'lchash kerak",
        html: `        <ol>
          <li>Kiyadigan paypog'ingizda, poshnangizni devorga tiragan holda qog'oz varag'i ustida turing.</li>
          <li>Eng uzun barmog'ingiz uchini belgilang va devordan masofani santimetrda o'lchang.</li>
          <li>Ikkala oyoqni o'lchang va uzunrog'ini oling.</li>
          <li>Agar ikki qator orasiga tushsangiz, kattaroq o'lchamni tanlang.</li>
        </ol>
        <p>To'liq ko'rsatmalar, jumladan kenglik va gumbaz turi: <a href="/guides/how-to-measure-your-feet/">uyda oyoqni qanday o'lchash</a>.</p>`
      },
      {
        id: "foot-vs-insole", h2: "Oyoq uzunligi va ichki taglik uzunligi",
        html: `        <p>Ba'zi brend jadvallarida oyoq emas, poyabzal ichki tagligining uzunligi ko'rsatiladi. Ichki taglik odatda unga mos oyoqdan taxminan 1–1,5 sm uzunroq bo'ladi, chunki barmoqlar oldida joy kerak. Agar mahsulot sahifasida "ichki taglik uzunligi" berilgan bo'lsa, solishtirishdan oldin oyoq uzunligingizga taxminan 1 sm qo'shing.</p>
        <p>Yapon va Mondopoint o'lchamlari (chang'i botinkalari va ko'plab Osiyo brendlarida ishlatiladi) to'g'ridan-to'g'ri oyoq uzunligining santimetr yoki millimetrlarida belgilanadi, shuning uchun o'lchovingizdan o'zgartirmasdan foydalanishingiz mumkin.</p>`
      },
      {
        id: "flat-feet", h2: "Yassi tovon uchun maslahatlar",
        html: `        <ul>
          <li><strong>Kechqurun, tik turib o'lchang.</strong> Yuk ostida yassi gumbaz oyoqni uzaytiradi, kun davomida esa oyoqlar shishadi.</li>
          <li><strong>Ortopedik taglikni hisobga oling.</strong> Qattiq taglik poyabzal hajmining bir qismini egallaydi. Agar qatorning yuqori chegarasida bo'lsangiz, bir o'lcham kattaroq oling.</li>
          <li><strong>Kenglikni alohida tekshiring.</strong> Uzunlik poyabzal yetarlicha keng bo'lishini aytmaydi. <a href="/shoe-width-chart/">Poyabzal kengligi jadvalidan</a> foydalaning.</li>
        </ul>`
      }
    ],
    shop: {
      h2: "Keng o'lcham diapazoniga ega tayanchli poyabzallar",
      ids: [["brooksAdrenaline", "Stabillik, ko'p kengliklar"], ["newBalance990", "Tordan juda kenggacha"], ["hokaBondi", "Maksimal amortizatsiya, keng varianti bor"]],
      all: ["/best-shoes-for-flat-feet/", "Yassi tovon uchun barcha tanlovlarni ko'ring &rarr;"]
    },
    faq: [
      { q: "27 sm oyoq uchun qaysi poyabzal o'lchami to'g'ri keladi?", a: "27 sm oyoq taxminan EU 42, US erkaklar 8.5–9, US ayollar 10–10.5, UK 7.5–8 ga to'g'ri keladi." },
      { q: "25 sm oyoq uchun qaysi o'lcham?", a: "25 sm oyoq taxminan EU 39, US erkaklar 6.5, US ayollar 8, UK 5.5 ga to'g'ri keladi." },
      { q: "29 sm oyoq qaysi o'lchamga to'g'ri keladi?", a: "29 sm oyoq taxminan EU 45, US erkaklar 11–11.5, UK 10–10.5 ga to'g'ri keladi." },
      { q: "Oyoq uzunligini yuqoriga yoki pastga yaxlitlash kerakmi?", a: "Yuqoriga. Oyog'ingiz ikki qator orasida bo'lsa, kattaroq o'lchamni tanlang, ayniqsa qalinroq paypoq yoki ortopedik taglik kiysangiz." },
      { q: "Santimetrdagi o'lcham har bir brendda bir xilmi?", a: "Oyog'ingizning santimetrdagi uzunligi hamma joyda bir xil, shuning uchun xarid uchun eng ishonchli raqam aynan shu. O'zgaradigan narsa — har bir brend uni EU yoki US o'lchamlariga qanday bog'lashi, shuning uchun ikki qator orasida bo'lsangiz, brend jadvalini tekshiring." }
    ]
  }
];

// Calculator interface text, same keys as TEXT.en in assets/js/width-calculator.js and assets/js/size-calculator.js
const CALC = {
  width: {
    size: "US o'lchami", width: "Kenglik", fit: "Mos kelish", ratio: "Kenglik / uzunlik",
    men: "erkaklar", women: "ayollar",
    fits: ["Tor", "O'rtacha", "Keng", "Juda keng", "Juda kengdan ham keng"],
    bad: "Iltimos, ikkala o'lchovni ham musbat son sifatida kiriting.",
    range: "Bu raqamlar kattalar oyog'iga o'xshamaydi (uzunlik taxminan 20–33 sm / 8–13 dyuym, kenglik uzunlikning taxminan 28–50% i). Iltimos, qayta o'lchang.",
    note: "Quyidagi jadvallardagi Brannock qoidalari asosida hisoblangan. Birinchi juftni shu kenglikda sinab ko'ring, qalin ortopedik taglik ishlatsangiz, bir pog'ona kengrog'ini oling.",
    womenWide: "Bu ko'pchilik ayollar poyabzallari chiqariladigan kenglikdan kengroq. O'girilgan o'lchamingizdagi (US ayollar minus 1,5) 2E yoki 4E kenglikdagi erkaklar poyabzallariga qarang."
  },
  size: {
    labels: { eu: "EU", usM: "US erkaklar", usW: "US ayollar", uk: "UK", cm: "SM" },
    invalid: "Iltimos, to'g'ri o'lcham kiriting, masalan 42 yoki 27,5.",
    unknown: "Noma'lum o'lcham tizimi.",
    range: function (label, lo, hi) { return label + " o'lchamlari kattalarda odatda " + lo + " dan " + hi + " gacha bo'ladi. Kiritilgan qiymat va tanlangan tizimni tekshiring."; },
    beyond: "Bu o'lcham EU 35–50 ma'lumotnoma jadvalimiz chegarasidan tashqarida, shuning uchun aniq interpolyatsiya emas, eng yaqin chegaraviy taxmin ko'rsatildi. Ishlab chiqaruvchining o'z o'lcham jadvalini tekshiring.",
    note: "EU 35–50 ma'lumotnoma jadvalimiz asosida interpolyatsiya qilib hisoblangan. Mos kelish brend va qolipga bog'liq: sotib olishdan oldin har doim ishlab chiqaruvchining rasmiy o'lcham jadvali bilan solishtiring, ayniqsa EU 42–45 va yarim o'lchamlarda.",
    ph: { eu: "masalan, 42", usM: "masalan, 9.5", usW: "masalan, 11", uk: "masalan, 8.5", cm: "masalan, 27" }
  }
};

module.exports = { PAGES, CALC };
