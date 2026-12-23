/*
 * Text for the UK size pages (scripts/new-pages-en-13.js) in the languages
 * beyond en/ru/uk. Each function gets the row r = { u, m, w, eu, cm }
 * (w is null where women's US sizes stop). guides: null where the language
 * has no guides section, so the breadcrumb is just Home.
 */
"use strict";

const nd = (s) => String(s).replace("–", "&ndash;");

module.exports = {
  hy: {
    guides: "Ուղեցույցներ", cm: "սմ", none: "&mdash;",
    cols: ["UK", "US տղամարդու", "US կանացի", "EU", "Ոտնաթաթ, սմ"],
    title: (r) => `UK ${r.u} չափսը՝ US տղամ. ${r.m}${r.w ? `, կան. ${r.w}` : ""}, EU ${r.eu}, ${r.cm} սմ`,
    desc: (r) => `UK ${r.u}-ը US տղամարդու ${r.m}${r.w ? `, US կանացի ${r.w}` : ""} և EU ${r.eu} է, մոտ ${r.cm} սմ ոտնաթաթի համար։ Հարևան չափսեր, UK համակարգի բացատրություն և հարմարության խորհուրդներ տափակ ոտքերի համար։`,
    h1: (r) => `UK ${r.u} կոշիկի չափսը՝ US, EU և ոտնաթաթի երկարություն`,
    crumb: (r) => `UK ${r.u}՝ US և EU`,
    eyebrow: "Չափսեր",
    lede: (r) => `UK ${r.u}-ը տղամարդու US ${r.m}${r.w ? ` և կանացի US ${r.w}` : ""} է։ Եվրոպական (EU) համակարգով դա ${nd(r.eu)} է, մոտ ${nd(r.cm)} սմ երկարությամբ ոտնաթաթի համար։`,
    answerH2: (r) => `UK ${r.u}-ը US, EU և սանտիմետրերով`,
    answerP: (r) => `UK չափսը 1-ով փոքր է տղամարդու US-ից և 2.5-ով՝ կանացի US-ից. UK ${r.u} + 1 = տղամարդու US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = կանացի US ${r.w}` : ""}։ Որոշ բրենդներ կանացի կոշիկների համար օգտագործում են 2 տարբերություն, ուստի կանացի UK ${r.u}-ը կարող է նշված լինել որպես US ${r.u + 2}։`,
    range: " EU-ում երկու թիվ կա, քանի որ UK և EU քայլերը չեն համընկնում, և բրենդները կլորացնում են տարբեր կողմ։",
    noWomen: (r) => ` Կանացի շարքերը հազվադեպ են հասնում US ${r.u + 2.5}-ի, ուստի այդպիսի ոտնաթաթով կանայք սովորաբար գնում են տղամարդու կամ յունիսեքս կոշիկ։`,
    nearbyH2: "Հարևան չափսեր",
    nearbyP: `Բոլոր համակարգերը կողք կողքի՝ <a href="/shoe-size-conversion-chart/">կոշիկի չափսերի աղյուսակում</a>։`,
    howH2: "Ինչպես են աշխատում UK չափսերը",
    howP: [
      "UK և US չափսերը յուրաքանչյուր ամբողջ չափսի հետ աճում են դյույմի մեկ երրորդով (մոտ 8.5 մմ), պարզապես հաշվարկը սկսվում է տարբեր կետերից։ Դրա համար տղամարդու US-ից տարբերությունը միշտ մեկ չափս է։",
      "EU չափսերը աճում են սանտիմետրի երկու երրորդով (մոտ 6.7 մմ), ուստի EU-ն և UK-ն մեկը մեկի չեն համընկնում։ Որոշ UK չափսեր ընկնում են երկու EU չափսի միջև, և բրենդները կլորացնում են տարբեր ձևով։",
      "UK չափսերը սովորաբար նույնն են տղամարդկանց և կանանց համար։ Որոշ բրենդներ, օրինակ Nike-ը, օգտագործում են մեկ յունիսեքս UK սանդղակ, իսկ որոշ բրիտանական բրենդներ կանացի չափսերը կես չափսով են տեղաշարժում, ուստի ստուգեք ապրանքի էջը։"
    ],
    checkH2: "Ստուգեք հարմարությունը պատվիրելուց առաջ",
    checkLi: (r) => [
      `Չափեք ոտնաթաթը երեկոյան, կանգնած, կրունկից մինչև ամենաերկար մատը։ UK ${r.u}-ը սովորաբար համապատասխանում է մոտ ${nd(r.cm)} սմ ոտնաթաթի․ մնացածը կհաշվի <a href="/foot-length-to-shoe-size/">ոտնաթաթի երկարությամբ չափսի հաշվիչը</a>։`,
      "Ամենաերկար մատի առջև թողեք մոտ մեկ բութ մատի լայնությամբ (1–1.5 սմ) տեղ։",
      `Լայն կամ տափակ ոտքերի դեպքում մեծացրեք լայնությունը (2E, 4E), ոչ թե երկարությունը։ Տե՛ս <a href="/shoe-width-chart/">կոշիկի լայնության աղյուսակը</a>։`
    ],
    disclaimer: "Չափսերը փոխարկումներ են․ բրենդներն ու մոդելները տարբեր են։ Սա ընդհանուր տեղեկատվություն է, ոչ բժշկական խորհուրդ։",
    faq: (r) => [
      [`UK ${r.u}-ը ո՞ր US չափսն է`, `Տղամարդու US ${r.m}${r.w ? ` և կանացի US ${r.w}` : ""}։ Տղամարդու համար գումարեք 1, կանացիի համար՝ 2.5։`],
      [`UK ${r.u}-ը ո՞ր EU չափսն է`, `EU ${r.eu}։ UK և EU քայլերը տարբեր են, ուստի երբ չափսը ընկնում է երկու EU թվի միջև, նայեք բրենդի աղյուսակը։`],
      [`Քանի՞ սանտիմետր է UK ${r.u}-ը`, `Մոտ ${r.cm} սմ՝ կրունկից մինչև ամենաերկար մատը։ Կոշիկը վերցրեք մոտ 1–1.5 սմ պաշարով։`],
      [`UK ${r.u}-ը նույնն է՞ տղամարդկանց և կանանց համար`, `Սովորաբար՝ այո։ Տարբերությունը կա միայն US չափսերում, որտեղ կանացին 1.5-ով մեծ է տղամարդուց։`]
    ],
    jump: "Անցնել աջակցող մոդելներին &darr;",
    shopH2: (r) => `Աջակցող մոդելներ UK ${r.u} չափսի համար`,
    men: "տղամարդու", women: "կանացի",
    all: "Լավագույն կոշիկները տափակ ոտքերի համար &rarr;"
  },

  kk: {
    guides: "Нұсқаулықтар", cm: "см", none: "&mdash;",
    cols: ["UK", "US ерлер", "US әйелдер", "EU", "Табан, см"],
    title: (r) => `UK ${r.u} өлшемі: US ерлер ${r.m}${r.w ? `, әйелдер ${r.w}` : ""}, EU ${r.eu}, ${r.cm} см`,
    desc: (r) => `UK ${r.u} — US ерлер ${r.m}${r.w ? `, US әйелдер ${r.w}` : ""} және EU ${r.eu}, шамамен ${r.cm} см табанға. Көрші өлшемдер, UK жүйесі және жалпақ табанға арналған кеңестер.`,
    h1: (r) => `UK ${r.u} аяқ киім өлшемі: US, EU және табан ұзындығы`,
    crumb: (r) => `UK ${r.u}: US және EU`,
    eyebrow: "Өлшемдер",
    lede: (r) => `UK ${r.u} — ерлердің US ${r.m}${r.w ? ` және әйелдердің US ${r.w}` : ""} өлшемі. Еуропалық (EU) жүйеде бұл ${nd(r.eu)}, ұзындығы шамамен ${nd(r.cm)} см табанға.`,
    answerH2: (r) => `UK ${r.u}: US, EU және сантиметр`,
    answerP: (r) => `UK өлшемі ерлердің US өлшемінен 1-ге, әйелдердің US өлшемінен 2.5-ке кіші: UK ${r.u} + 1 = ерлер US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = әйелдер US ${r.w}` : ""}. Кейбір брендтер әйелдер аяқ киімінде 2 айырмашылықты қолданады, сондықтан әйелдердің UK ${r.u} өлшемі US ${r.u + 2} деп көрсетілуі мүмкін.`,
    range: " EU-да екі сан бар: UK мен EU қадамдары сәйкес келмейді, ал брендтер әр жаққа дөңгелектейді.",
    noWomen: (r) => ` Әйелдер желілері сирек US ${r.u + 2.5}-ке дейін жетеді, сондықтан мұндай табаны бар әйелдер әдетте ерлер немесе унисекс аяқ киімін алады.`,
    nearbyH2: "Көрші өлшемдер",
    nearbyP: `Барлық жүйелер қатар — <a href="/shoe-size-conversion-chart/">аяқ киім өлшемдерінің кестесінде</a>.`,
    howH2: "UK өлшемдері қалай жұмыс істейді",
    howP: [
      "UK және US өлшемдері әр толық өлшем сайын дюймның үштен біріне (шамамен 8.5 мм) өседі, тек санақ әртүрлі нүктеден басталады. Сондықтан ерлердің US өлшемімен айырмашылық әрқашан бір өлшем.",
      "EU өлшемдері сантиметрдің үштен екісіне (шамамен 6.7 мм) өседі, сондықтан EU мен UK бір-біріне дәл сәйкес келмейді. Кейбір UK өлшемдері екі EU өлшемінің арасына түседі, ал брендтер әртүрлі дөңгелектейді.",
      "UK өлшемдері әдетте ерлер мен әйелдерге бірдей. Кейбір брендтер, мысалы Nike, бір унисекс UK шкаласын қолданады; кейбір британдық брендтер әйелдер өлшемін жарты өлшемге жылжытады, сондықтан тауар бетін тексеріңіз."
    ],
    checkH2: "Тапсырыс бермес бұрын отырғызуды тексеріңіз",
    checkLi: (r) => [
      `Табаныңызды кешке, тұрып, өкшеден ең ұзын саусаққа дейін өлшеңіз. UK ${r.u} әдетте шамамен ${nd(r.cm)} см табанға сәйкес келеді; қалғанын <a href="/foot-length-to-shoe-size/">табан ұзындығы бойынша өлшем калькуляторы</a> есептейді.`,
      "Ең ұзын саусақтың алдында шамамен бас бармақтың еніндей (1–1.5 см) орын қалдырыңыз.",
      `Кең немесе жалпақ табанда ұзындықты емес, енді (2E, 4E) үлкейтіңіз. <a href="/shoe-width-chart/">Аяқ киім енінің кестесін</a> қараңыз.`
    ],
    disclaimer: "Өлшемдер — шамамен ауыстыру; брендтер мен модельдер әртүрлі. Бұл жалпы ақпарат, медициналық кеңес емес.",
    faq: (r) => [
      [`UK ${r.u} US бойынша қай өлшем?`, `Ерлердің US ${r.m}${r.w ? ` және әйелдердің US ${r.w}` : ""} өлшемі. Ерлерге 1, әйелдерге 2.5 қосыңыз.`],
      [`UK ${r.u} EU бойынша қай өлшем?`, `EU ${r.eu}. UK мен EU қадамдары әртүрлі, сондықтан өлшем екі EU санының арасына түссе, брендтің кестесін қараңыз.`],
      [`UK ${r.u} неше сантиметр?`, `Өкшеден ең ұзын саусаққа дейін шамамен ${r.cm} см. Аяқ киімді шамамен 1–1.5 см қормен алыңыз.`],
      [`UK ${r.u} ерлер мен әйелдерге бірдей ме?`, `Әдетте иә. Айырмашылық тек US өлшемдерінде бар, онда әйелдер өлшемі ерлердікінен 1.5-ке үлкен.`]
    ],
    jump: "Қолдайтын модельдерге өту &darr;",
    shopH2: (r) => `UK ${r.u} шамасындағы қолдайтын модельдер`,
    men: "ерлер", women: "әйелдер",
    all: "Жалпақ табанға арналған үздік аяқ киім &rarr;"
  },

  uz: {
    guides: "Qo'llanmalar", cm: "sm", none: "&mdash;",
    cols: ["UK", "US erkaklar", "US ayollar", "EU", "Oyoq, sm"],
    title: (r) => `UK ${r.u} o'lchami: US erkaklar ${r.m}${r.w ? `, ayollar ${r.w}` : ""}, EU ${r.eu}, ${r.cm} sm`,
    desc: (r) => `UK ${r.u} — US erkaklar ${r.m}${r.w ? `, US ayollar ${r.w}` : ""} va EU ${r.eu}, taxminan ${r.cm} sm oyoq uchun. Qo'shni o'lchamlar, UK tizimi va yassi tovon uchun maslahatlar.`,
    h1: (r) => `UK ${r.u} poyabzal o'lchami: US, EU va oyoq uzunligi`,
    crumb: (r) => `UK ${r.u}: US va EU`,
    eyebrow: "O'lchamlar",
    lede: (r) => `UK ${r.u} — erkaklarning US ${r.m}${r.w ? ` va ayollarning US ${r.w}` : ""} o'lchami. Yevropa (EU) tizimida bu ${nd(r.eu)}, uzunligi taxminan ${nd(r.cm)} sm oyoq uchun.`,
    answerH2: (r) => `UK ${r.u}: US, EU va santimetr`,
    answerP: (r) => `UK o'lchami erkaklarning US o'lchamidan 1 ga, ayollarning US o'lchamidan 2.5 ga kichik: UK ${r.u} + 1 = erkaklar US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = ayollar US ${r.w}` : ""}. Ba'zi brendlar ayollar poyabzalida 2 farqdan foydalanadi, shuning uchun ayollarning UK ${r.u} o'lchami US ${r.u + 2} deb ko'rsatilishi mumkin.`,
    range: " EU'da ikki son bor: UK va EU qadamlari mos kelmaydi, brendlar esa turli tomonga yaxlitlaydi.",
    noWomen: (r) => ` Ayollar qatorlari kamdan-kam US ${r.u + 2.5} gacha yetadi, shuning uchun bunday oyoqli ayollar odatda erkaklar yoki uniseks poyabzal oladi.`,
    nearbyH2: "Qo'shni o'lchamlar",
    nearbyP: `Barcha tizimlar yonma-yon — <a href="/shoe-size-conversion-chart/">poyabzal o'lchamlari jadvalida</a>.`,
    howH2: "UK o'lchamlari qanday ishlaydi",
    howP: [
      "UK va US o'lchamlari har bir to'liq o'lchamda dyuymning uchdan biriga (taxminan 8.5 mm) oshadi, faqat hisob turli nuqtadan boshlanadi. Shuning uchun erkaklar US o'lchami bilan farq doim bir o'lcham.",
      "EU o'lchamlari santimetrning uchdan ikkisiga (taxminan 6.7 mm) oshadi, shuning uchun EU va UK bir-biriga aniq mos kelmaydi. Ba'zi UK o'lchamlari ikki EU o'lchami orasiga tushadi va brendlar turlicha yaxlitlaydi.",
      "UK o'lchamlari odatda erkaklar va ayollar uchun bir xil. Ba'zi brendlar, masalan Nike, bitta uniseks UK shkalasidan foydalanadi; ayrim Britaniya brendlari ayollar o'lchamini yarim o'lchamga siljitadi, shuning uchun mahsulot sahifasini tekshiring."
    ],
    checkH2: "Buyurtma berishdan oldin moslikni tekshiring",
    checkLi: (r) => [
      `Oyog'ingizni kechqurun, tik turib, tovondan eng uzun barmoqqacha o'lchang. UK ${r.u} odatda taxminan ${nd(r.cm)} sm oyoqqa mos keladi; qolganini <a href="/foot-length-to-shoe-size/">oyoq uzunligi bo'yicha o'lcham kalkulyatori</a> hisoblaydi.`,
      "Eng uzun barmoq oldida taxminan bosh barmoq kengligicha (1–1.5 sm) joy qoldiring.",
      `Keng yoki yassi oyoqda uzunlikni emas, kenglikni (2E, 4E) oshiring. <a href="/shoe-width-chart/">Poyabzal kengligi jadvaliga</a> qarang.`
    ],
    disclaimer: "O'lchamlar taxminiy o'tkazish; brendlar va modellar farq qiladi. Bu umumiy ma'lumot, tibbiy maslahat emas.",
    faq: (r) => [
      [`UK ${r.u} US bo'yicha qaysi o'lcham?`, `Erkaklarning US ${r.m}${r.w ? ` va ayollarning US ${r.w}` : ""} o'lchami. Erkaklar uchun 1, ayollar uchun 2.5 qo'shing.`],
      [`UK ${r.u} EU bo'yicha qaysi o'lcham?`, `EU ${r.eu}. UK va EU qadamlari farq qiladi, shuning uchun o'lcham ikki EU soni orasiga tushsa, brend jadvaliga qarang.`],
      [`UK ${r.u} necha santimetr?`, `Tovondan eng uzun barmoqqacha taxminan ${r.cm} sm. Poyabzalni taxminan 1–1.5 sm zaxira bilan oling.`],
      [`UK ${r.u} erkaklar va ayollar uchun bir xilmi?`, `Odatda ha. Farq faqat US o'lchamlarida bor, u yerda ayollar o'lchami erkaklarnikidan 1.5 ga katta.`]
    ],
    jump: "Qo'llab-quvvatlovchi modellarga o'tish &darr;",
    shopH2: (r) => `UK ${r.u} atrofidagi qo'llab-quvvatlovchi modellar`,
    men: "erkaklar", women: "ayollar",
    all: "Yassi oyoq uchun eng yaxshi poyabzal &rarr;"
  },

  hi: {
    guides: null, cm: "सेमी", none: "&mdash;",
    cols: ["UK", "US पुरुष", "US महिला", "EU", "पैर, सेमी"],
    title: (r) => `UK ${r.u} जूता साइज़: US पुरुष ${r.m}${r.w ? `, महिला ${r.w}` : ""}, EU ${r.eu}, ${r.cm} सेमी`,
    desc: (r) => `UK ${r.u} US पुरुषों का ${r.m}${r.w ? `, US महिलाओं का ${r.w}` : ""} और EU ${r.eu} है, लगभग ${r.cm} सेमी लंबे पैर के लिए। आसपास के साइज़, UK साइज़ कैसे काम करते हैं और फ्लैट फीट के लिए फिटिंग सुझाव।`,
    h1: (r) => `UK ${r.u} जूता साइज़: US, EU और पैर की लंबाई`,
    crumb: (r) => `UK ${r.u}: US और EU`,
    eyebrow: "साइज़ गाइड",
    lede: (r) => `UK ${r.u} पुरुषों का US ${r.m}${r.w ? ` और महिलाओं का US ${r.w}` : ""} है। EU साइज़ में यह ${nd(r.eu)} है, लगभग ${nd(r.cm)} सेमी लंबे पैर के लिए। भारत में ज़्यादातर ब्रांड UK साइज़ ही लिखते हैं।`,
    answerH2: (r) => `UK ${r.u}: US, EU और सेंटीमीटर में`,
    answerP: (r) => `UK साइज़ पुरुषों के US से 1 और महिलाओं के US से 2.5 कम होता है: UK ${r.u} + 1 = पुरुषों का US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = महिलाओं का US ${r.w}` : ""}। कुछ ब्रांड महिलाओं के लिए 2 का अंतर रखते हैं, इसलिए महिलाओं का UK ${r.u} US ${r.u + 2} भी लिखा हो सकता है।`,
    range: " EU में दो संख्याएँ हैं, क्योंकि UK और EU के कदम मेल नहीं खाते और ब्रांड अलग-अलग तरफ़ राउंड करते हैं।",
    noWomen: (r) => ` महिलाओं की रेंज शायद ही US ${r.u + 2.5} तक जाती है, इसलिए इस साइज़ के पैर वाली महिलाएँ आमतौर पर पुरुषों या यूनिसेक्स जूते लेती हैं।`,
    nearbyH2: "आसपास के साइज़",
    nearbyP: `सभी सिस्टम एक साथ <a href="/shoe-size-conversion-chart/">जूता साइज़ चार्ट</a> में देखें।`,
    howH2: "UK साइज़ कैसे काम करते हैं",
    howP: [
      "UK और US दोनों साइज़ हर पूरे साइज़ पर एक-तिहाई इंच (लगभग 8.5 मिमी) बढ़ते हैं; बस गिनती अलग जगह से शुरू होती है। इसीलिए पुरुषों के US से अंतर हमेशा एक साइज़ का रहता है।",
      "EU साइज़ हर साइज़ पर दो-तिहाई सेंटीमीटर (लगभग 6.7 मिमी) बढ़ते हैं, इसलिए EU और UK एक-से-एक मेल नहीं खाते। कुछ UK साइज़ दो EU साइज़ के बीच आते हैं, और ब्रांड अलग तरह से राउंड करते हैं।",
      "UK साइज़ आमतौर पर पुरुषों और महिलाओं के लिए एक जैसे होते हैं। कुछ ब्रांड, जैसे Nike, एक ही यूनिसेक्स UK स्केल रखते हैं; कुछ ब्रिटिश ब्रांड महिलाओं के साइज़ में आधे साइज़ का फ़र्क रखते हैं, इसलिए लिस्टिंग देखें।"
    ],
    checkH2: "ऑर्डर करने से पहले फिट जाँचें",
    checkLi: (r) => [
      `पैर शाम को, खड़े होकर, एड़ी से सबसे लंबी उँगली तक नापें। UK ${r.u} आमतौर पर लगभग ${nd(r.cm)} सेमी के पैर पर फिट होता है; बाकी <a href="/foot-length-to-shoe-size/">पैर की लंबाई से साइज़ कैलकुलेटर</a> बता देगा।`,
      "सबसे लंबी उँगली के आगे लगभग अंगूठे की चौड़ाई (1–1.5 सेमी) जितनी जगह छोड़ें।",
      `चौड़े या फ्लैट पैरों में लंबाई नहीं, चौड़ाई (2E, 4E) बढ़ाएँ। <a href="/shoe-width-chart/">जूते की चौड़ाई का चार्ट</a> देखें।`
    ],
    disclaimer: "साइज़ अनुमानित कन्वर्ज़न हैं; ब्रांड और मॉडल अलग होते हैं। यह सामान्य जानकारी है, चिकित्सा सलाह नहीं।",
    faq: (r) => [
      [`UK ${r.u} US में कौन-सा साइज़ है?`, `पुरुषों का US ${r.m}${r.w ? ` और महिलाओं का US ${r.w}` : ""}। पुरुषों के लिए 1 और महिलाओं के लिए 2.5 जोड़ें।`],
      [`UK ${r.u} EU में कौन-सा साइज़ है?`, `EU ${r.eu}। UK और EU के कदम अलग हैं, इसलिए साइज़ दो EU संख्याओं के बीच हो तो ब्रांड का चार्ट देखें।`],
      [`UK ${r.u} कितने सेंटीमीटर का होता है?`, `एड़ी से सबसे लंबी उँगली तक लगभग ${r.cm} सेमी। जूता लगभग 1–1.5 सेमी जगह के साथ लें।`],
      [`क्या UK ${r.u} पुरुषों और महिलाओं के लिए एक जैसा है?`, `आमतौर पर हाँ। फ़र्क सिर्फ़ US साइज़ में होता है, जहाँ महिलाओं का साइज़ पुरुषों से 1.5 ज़्यादा होता है।`]
    ],
    jump: "सपोर्टिव मॉडल देखें &darr;",
    shopH2: (r) => `UK ${r.u} के आसपास सपोर्टिव जूते`,
    men: "पुरुष", women: "महिला",
    all: "फ्लैट फीट के लिए सबसे अच्छे जूते &rarr;"
  },

  ka: {
    guides: null, cm: "სმ", none: "&mdash;",
    cols: ["UK", "US მამაკაცის", "US ქალის", "EU", "ტერფი, სმ"],
    title: (r) => `UK ${r.u} ზომა: US მამაკ. ${r.m}${r.w ? `, ქალის ${r.w}` : ""}, EU ${r.eu}, ${r.cm} სმ`,
    desc: (r) => `UK ${r.u} არის US მამაკაცის ${r.m}${r.w ? `, US ქალის ${r.w}` : ""} და EU ${r.eu}, დაახლოებით ${r.cm} სმ ტერფისთვის. მეზობელი ზომები, UK სისტემა და რჩევები ბრტყელტერფიანობისთვის.`,
    h1: (r) => `UK ${r.u} ფეხსაცმლის ზომა: US, EU და ტერფის სიგრძე`,
    crumb: (r) => `UK ${r.u}: US და EU`,
    eyebrow: "ზომები",
    lede: (r) => `UK ${r.u} არის მამაკაცის US ${r.m}${r.w ? ` და ქალის US ${r.w}` : ""}. ევროპული (EU) სისტემით ეს არის ${nd(r.eu)}, დაახლოებით ${nd(r.cm)} სმ სიგრძის ტერფისთვის.`,
    answerH2: (r) => `UK ${r.u}: US, EU და სანტიმეტრები`,
    answerP: (r) => `UK ზომა 1-ით ნაკლებია მამაკაცის US-ზე და 2.5-ით — ქალის US-ზე: UK ${r.u} + 1 = მამაკაცის US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = ქალის US ${r.w}` : ""}. ზოგი ბრენდი ქალის ფეხსაცმლისთვის 2 სხვაობას იყენებს, ამიტომ ქალის UK ${r.u} შეიძლება მითითებული იყოს როგორც US ${r.u + 2}.`,
    range: " EU-ში ორი რიცხვია: UK და EU ნაბიჯები არ ემთხვევა და ბრენდები სხვადასხვა მხარეს ამრგვალებენ.",
    noWomen: (r) => ` ქალის ხაზები იშვიათად აღწევს US ${r.u + 2.5}-ს, ამიტომ ასეთი ტერფის მქონე ქალები ჩვეულებრივ მამაკაცის ან უნისექს ფეხსაცმელს ყიდულობენ.`,
    nearbyH2: "მეზობელი ზომები",
    nearbyP: `ყველა სისტემა ერთად — <a href="/shoe-size-conversion-chart/">ფეხსაცმლის ზომების ცხრილში</a>.`,
    howH2: "როგორ მუშაობს UK ზომები",
    howP: [
      "UK და US ზომები ყოველ მთელ ზომაზე დუიმის მესამედით (დაახლოებით 8.5 მმ) იზრდება, უბრალოდ ათვლა სხვადასხვა წერტილიდან იწყება. ამიტომ მამაკაცის US-თან სხვაობა ყოველთვის ერთი ზომაა.",
      "EU ზომები სანტიმეტრის ორი მესამედით (დაახლოებით 6.7 მმ) იზრდება, ამიტომ EU და UK ერთი-ერთზე არ ემთხვევა. ზოგი UK ზომა ორ EU ზომას შორის ხვდება და ბრენდები სხვადასხვაგვარად ამრგვალებენ.",
      "UK ზომები ჩვეულებრივ ერთნაირია მამაკაცებისა და ქალებისთვის. ზოგი ბრენდი, მაგალითად Nike, ერთ უნისექს UK შკალას იყენებს; ზოგი ბრიტანული ბრენდი ქალის ზომებს ნახევარი ზომით სწევს, ამიტომ შეამოწმეთ პროდუქტის გვერდი."
    ],
    checkH2: "შეკვეთამდე შეამოწმეთ მორგება",
    checkLi: (r) => [
      `ტერფი გაზომეთ საღამოს, ფეხზე მდგომმა, ქუსლიდან ყველაზე გრძელ თითამდე. UK ${r.u} ჩვეულებრივ დაახლოებით ${nd(r.cm)} სმ ტერფს ერგება; დანარჩენს დაითვლის <a href="/foot-length-to-shoe-size/">ტერფის სიგრძით ზომის კალკულატორი</a>.`,
      "ყველაზე გრძელი თითის წინ დატოვეთ დაახლოებით ცერის სიგანის (1–1.5 სმ) ადგილი.",
      `ფართო ან ბრტყელი ტერფისას გაზარდეთ სიგანე (2E, 4E) და არა სიგრძე. იხილეთ <a href="/shoe-width-chart/">ფეხსაცმლის სიგანის ცხრილი</a>.`
    ],
    disclaimer: "ზომები გადაყვანაა; ბრენდები და მოდელები განსხვავდება. ეს ზოგადი ინფორმაციაა და არა სამედიცინო რჩევა.",
    faq: (r) => [
      [`UK ${r.u} რომელი ზომაა US-ში?`, `მამაკაცის US ${r.m}${r.w ? ` და ქალის US ${r.w}` : ""}. მამაკაცისთვის დაუმატეთ 1, ქალისთვის 2.5.`],
      [`UK ${r.u} რომელი ზომაა EU-ში?`, `EU ${r.eu}. UK და EU ნაბიჯები განსხვავდება, ამიტომ თუ ზომა ორ EU რიცხვს შორისაა, ნახეთ ბრენდის ცხრილი.`],
      [`რამდენი სანტიმეტრია UK ${r.u}?`, `დაახლოებით ${r.cm} სმ ქუსლიდან ყველაზე გრძელ თითამდე. ფეხსაცმელი აიღეთ დაახლოებით 1–1.5 სმ მარაგით.`],
      [`UK ${r.u} ერთნაირია მამაკაცებისა და ქალებისთვის?`, `ჩვეულებრივ, დიახ. სხვაობა მხოლოდ US ზომებშია, სადაც ქალის ზომა მამაკაცისაზე 1.5-ით მეტია.`]
    ],
    jump: "საყრდენ მოდელებზე გადასვლა &darr;",
    shopH2: (r) => `საყრდენი მოდელები UK ${r.u} ზომის ირგვლივ`,
    men: "მამაკაცის", women: "ქალის",
    all: "საუკეთესო ფეხსაცმელი ბრტყელი ტერფისთვის &rarr;"
  },

  "pt-br": {
    guides: null, cm: "cm", none: "&mdash;",
    cols: ["UK", "US masculino", "US feminino", "EU", "Pé, cm"],
    title: (r) => `Tamanho UK ${r.u} em US e EU: masc. ${r.m}${r.w ? `, fem. ${r.w}` : ""}, EU ${r.eu}`,
    desc: (r) => `O UK ${r.u} equivale ao US masculino ${r.m}${r.w ? `, US feminino ${r.w}` : ""} e EU ${r.eu}, para um pé de cerca de ${r.cm} cm. Tamanhos próximos, como funciona a numeração UK e dicas para pé chato.`,
    h1: (r) => `Tamanho UK ${r.u}: US, EU e comprimento do pé`,
    crumb: (r) => `UK ${r.u} em US e EU`,
    eyebrow: "Guia de tamanhos",
    lede: (r) => `O UK ${r.u} é o US masculino ${r.m}${r.w ? ` e o US feminino ${r.w}` : ""}. Na numeração europeia (EU) é ${nd(r.eu)}, para um pé de cerca de ${nd(r.cm)} cm de comprimento.`,
    answerH2: (r) => `UK ${r.u} em US, EU e centímetros`,
    answerP: (r) => `O tamanho UK fica 1 abaixo do US masculino e 2.5 abaixo do US feminino: UK ${r.u} + 1 = US masculino ${r.m}${r.w ? `, UK ${r.u} + 2.5 = US feminino ${r.w}` : ""}. Algumas marcas usam diferença de 2 no feminino, então um UK ${r.u} feminino também pode aparecer como US ${r.u + 2}.`,
    range: " A EU mostra dois números porque os passos UK e EU não coincidem e as marcas arredondam para um ou outro.",
    noWomen: (r) => ` Linhas femininas raramente chegam ao US ${r.u + 2.5}, então mulheres com esse tamanho de pé costumam comprar calçados masculinos ou unissex.`,
    nearbyH2: "Tamanhos próximos",
    nearbyP: `Todos os sistemas lado a lado estão na <a href="/shoe-size-conversion-chart/">tabela de tamanhos de calçados</a>.`,
    howH2: "Como funciona a numeração UK",
    howP: [
      "As numerações UK e US sobem um terço de polegada (cerca de 8.5 mm) por tamanho inteiro; só começam a contar de pontos diferentes. Por isso a diferença para o US masculino é sempre de um tamanho.",
      "A numeração EU sobe dois terços de centímetro (cerca de 6.7 mm) por tamanho, então EU e UK não se alinham um a um. Alguns tamanhos UK ficam entre dois EU, e as marcas arredondam de formas diferentes.",
      "Os tamanhos UK geralmente são iguais para homens e mulheres. Algumas marcas, como a Nike, usam uma única escala UK unissex; algumas marcas britânicas deslocam o feminino em meio número, então confira o anúncio."
    ],
    checkH2: "Confira o ajuste antes de comprar",
    checkLi: (r) => [
      `Meça o pé à noite, em pé, do calcanhar ao dedo mais longo. O UK ${r.u} costuma servir para um pé de cerca de ${nd(r.cm)} cm; a <a href="/foot-length-to-shoe-size/">calculadora de tamanho pelo comprimento do pé</a> faz o resto.`,
      "Deixe cerca de um dedo polegar de largura (1 a 1.5 cm) à frente do dedo mais longo.",
      `Com pé largo ou chato, aumente a largura (2E, 4E), não o comprimento. Veja a <a href="/shoe-width-chart/">tabela de larguras de calçado</a>.`
    ],
    disclaimer: "Os tamanhos são conversões; marcas e modelos variam. Isto é informação geral, não aconselhamento médico.",
    faq: (r) => [
      [`Quanto é o UK ${r.u} em US?`, `US masculino ${r.m}${r.w ? ` e US feminino ${r.w}` : ""}. Some 1 para masculino e 2.5 para feminino.`],
      [`Quanto é o UK ${r.u} em EU?`, `EU ${r.eu}. Os passos UK e EU são diferentes; quando o tamanho cai entre dois números EU, veja a tabela da marca.`],
      [`Quantos centímetros tem o UK ${r.u}?`, `Cerca de ${r.cm} cm do calcanhar ao dedo mais longo. Compre o calçado com cerca de 1 a 1.5 cm de folga.`],
      [`O UK ${r.u} é igual para homens e mulheres?`, `Geralmente sim. A diferença aparece só na numeração US, em que o feminino é 1.5 maior que o masculino.`]
    ],
    jump: "Ir para os modelos com suporte &darr;",
    shopH2: (r) => `Modelos com suporte perto do UK ${r.u}`,
    men: "masculino", women: "feminino",
    all: "Melhores calçados para pé chato &rarr;"
  },

  tr: {
    guides: null, cm: "cm", none: "&mdash;",
    cols: ["UK", "US erkek", "US kadın", "EU", "Ayak, cm"],
    title: (r) => `UK ${r.u} numara kaç: US erkek ${r.m}${r.w ? `, kadın ${r.w}` : ""}, EU ${r.eu}, ${r.cm} cm`,
    desc: (r) => `UK ${r.u}, US erkek ${r.m}${r.w ? `, US kadın ${r.w}` : ""} ve EU ${r.eu} numaraya denk gelir; yaklaşık ${r.cm} cm ayak için. Yakın numaralar, UK sistemi ve düztaban için ipuçları.`,
    h1: (r) => `UK ${r.u} Ayakkabı Numarası: US, EU ve Ayak Uzunluğu`,
    crumb: (r) => `UK ${r.u}: US ve EU`,
    eyebrow: "Numara rehberi",
    lede: (r) => `UK ${r.u}, US erkek ${r.m}${r.w ? ` ve US kadın ${r.w}` : ""} numarasıdır. Avrupa (EU) sisteminde ${nd(r.eu)} numaraya karşılık gelir ve yaklaşık ${nd(r.cm)} cm uzunluğundaki bir ayağa uyar.`,
    answerH2: (r) => `UK ${r.u}: US, EU ve santimetre karşılığı`,
    answerP: (r) => `UK numarası, US erkek numarasından 1, US kadın numarasından 2.5 küçüktür: UK ${r.u} + 1 = US erkek ${r.m}${r.w ? `, UK ${r.u} + 2.5 = US kadın ${r.w}` : ""}. Bazı markalar kadın ayakkabısında 2 fark kullanır, bu yüzden kadın UK ${r.u} numarası US ${r.u + 2} olarak da yazılabilir.`,
    range: " EU'da iki sayı var, çünkü UK ve EU adımları örtüşmez ve markalar farklı numaraya yuvarlar.",
    noWomen: (r) => ` Kadın serileri nadiren US ${r.u + 2.5} numaraya kadar çıkar, bu yüzden bu ayak uzunluğundaki kadınlar genellikle erkek veya uniseks ayakkabı alır.`,
    nearbyH2: "Yakın numaralar",
    nearbyP: `Tüm sistemler yan yana <a href="/shoe-size-conversion-chart/">ayakkabı numara tablosunda</a>.`,
    howH2: "UK numaraları nasıl işler",
    howP: [
      "UK ve US numaraları her tam numarada inçin üçte biri (yaklaşık 8.5 mm) kadar büyür; yalnızca saymaya farklı noktalardan başlarlar. Bu yüzden US erkek numarasıyla fark hep bir numaradır.",
      "EU numaraları her numarada santimetrenin üçte ikisi (yaklaşık 6.7 mm) kadar büyür, bu yüzden EU ve UK birebir örtüşmez. Bazı UK numaraları iki EU numarası arasına düşer ve markalar farklı yuvarlar.",
      "UK numaraları genellikle kadın ve erkek için aynıdır. Nike gibi bazı markalar tek bir uniseks UK ölçeği kullanır; bazı İngiliz markaları kadın numaralarını yarım numara kaydırır, bu yüzden ilanı kontrol edin."
    ],
    checkH2: "Sipariş vermeden önce kalıbı kontrol edin",
    checkLi: (r) => [
      `Ayağınızı akşam, ayakta, topuktan en uzun parmağa kadar ölçün. UK ${r.u} genellikle yaklaşık ${nd(r.cm)} cm uzunluğundaki bir ayağa uyar; gerisini <a href="/foot-length-to-shoe-size/">ayak uzunluğundan numara hesaplayıcı</a> yapar.`,
      "En uzun parmağın önünde yaklaşık bir başparmak genişliği (1–1.5 cm) boşluk bırakın.",
      `Geniş veya düz tabanlı ayakta uzunluğu değil genişliği (2E, 4E) artırın. <a href="/shoe-width-chart/">Ayakkabı genişlik tablosuna</a> bakın.`
    ],
    disclaimer: "Numaralar dönüşümdür; markalar ve modeller farklılık gösterir. Bu genel bilgidir, tıbbi tavsiye değildir.",
    faq: (r) => [
      [`UK ${r.u} US'de kaç numara?`, `US erkek ${r.m}${r.w ? ` ve US kadın ${r.w}` : ""}. Erkek için 1, kadın için 2.5 ekleyin.`],
      [`UK ${r.u} EU'da kaç numara?`, `EU ${r.eu}. UK ve EU adımları farklıdır; numara iki EU sayısı arasına düşerse markanın tablosuna bakın.`],
      [`UK ${r.u} kaç santimetre?`, `Topuktan en uzun parmağa kadar yaklaşık ${r.cm} cm. Ayakkabıyı yaklaşık 1–1.5 cm pay ile alın.`],
      [`UK ${r.u} kadın ve erkek için aynı mı?`, `Genellikle evet. Fark yalnızca US numaralarında vardır; orada kadın numarası erkekten 1.5 büyüktür.`]
    ],
    jump: "Destekli modellere git &darr;",
    shopH2: (r) => `UK ${r.u} civarında destekli modeller`,
    men: "erkek", women: "kadın",
    all: "Düztaban için en iyi ayakkabılar &rarr;"
  },

  zh: {
    guides: null, cm: "厘米", none: "&mdash;",
    cols: ["英码", "美码男款", "美码女款", "欧码", "脚长（厘米）"],
    title: (r) => `英码${r.u}是多少码：美码男${r.m}${r.w ? `、女${r.w}` : ""}、欧码${r.eu}、${r.cm}厘米`,
    desc: (r) => `英码${r.u}相当于美码男鞋${r.m}${r.w ? `、美码女鞋${r.w}` : ""}和欧码${r.eu}，对应约${r.cm}厘米的脚长。附相邻尺码、英码规则和扁平足选鞋建议。`,
    h1: (r) => `英码${r.u}换算美码、欧码与脚长`,
    crumb: (r) => `英码${r.u}换算`,
    eyebrow: "尺码指南",
    lede: (r) => `英码${r.u}等于美码男鞋${r.m}码${r.w ? `、美码女鞋${r.w}码` : ""}。换成欧码是${nd(r.eu)}码，对应约${nd(r.cm)}厘米的脚长。`,
    answerH2: (r) => `英码${r.u}对应的美码、欧码和厘米`,
    answerP: (r) => `英码比美码男鞋小1码、比美码女鞋小2.5码：英码${r.u} + 1 = 美码男${r.m}${r.w ? `，英码${r.u} + 2.5 = 美码女${r.w}` : ""}。部分品牌女鞋按相差2码计算，所以女款英码${r.u}也可能标为美码${r.u + 2}。`,
    range: "欧码显示两个数字，是因为英码和欧码的级差不同，品牌会归到相邻的两个码。",
    noWomen: (r) => `女鞋很少做到美码${r.u + 2.5}，这个脚长的女性通常选择男款或男女同款。`,
    nearbyH2: "相邻尺码",
    nearbyP: `各尺码体系对照见<a href="/shoe-size-conversion-chart/">鞋码对照表</a>。`,
    howH2: "英码是怎么算的",
    howP: [
      "英码和美码每一整码都相差三分之一英寸（约8.5毫米），只是起算点不同。所以英码和美码男鞋始终相差1码。",
      "欧码每码相差三分之二厘米（约6.7毫米），所以欧码和英码不能一一对应。有些英码落在两个欧码之间，各品牌的取舍也不同。",
      "英码通常男女通用。有些品牌（例如 Nike）使用统一的男女同款英码；少数英国品牌的女款会差半码，购买前请看商品页。"
    ],
    checkH2: "下单前先确认是否合脚",
    checkLi: (r) => [
      `傍晚站立测量脚长，从脚跟量到最长的脚趾。英码${r.u}通常适合约${nd(r.cm)}厘米的脚；其余的交给<a href="/foot-length-to-shoe-size/">脚长换算鞋码计算器</a>（英文）。`,
      "最长的脚趾前留出约一指宽（1–1.5厘米）。",
      `脚宽或扁平足时，应加宽（2E、4E）而不是加长。见<a href="/shoe-width-chart/">鞋宽对照表</a>（英文）。`
    ],
    disclaimer: "尺码为换算值，不同品牌和型号会有差异。本文为一般信息，不构成医疗建议。",
    faq: (r) => [
      [`英码${r.u}是美码几码？`, `美码男鞋${r.m}码${r.w ? `、美码女鞋${r.w}码` : ""}。男鞋加1，女鞋加2.5。`],
      [`英码${r.u}是欧码几码？`, `欧码${r.eu}。英码和欧码级差不同，如果落在两个欧码之间，请参考品牌自己的尺码表。`],
      [`英码${r.u}是多少厘米？`, `从脚跟到最长脚趾约${r.cm}厘米。买鞋时前端留出约1–1.5厘米余量。`],
      [`英码${r.u}男女一样吗？`, `通常一样。差别只在美码上，女鞋美码比男鞋大1.5码。`]
    ],
    jump: "查看支撑型推荐 &darr;",
    shopH2: (r) => `英码${r.u}左右的支撑型鞋款`,
    men: "男款", women: "女款",
    all: "扁平足最佳鞋款 &rarr;"
  }
};
