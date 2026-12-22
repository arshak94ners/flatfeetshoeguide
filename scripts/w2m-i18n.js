/*
 * Text for the "women's X in men's shoe size" pages (scripts/new-pages-en-12.js),
 * one entry per language. Every function gets the same values object:
 *   w (women's US), m (men's US), m1 (men's + 1, for the "same as" FAQ),
 *   uk, eu (with &ndash;), euT (plain, for titles), cm, inch.
 * Links use English paths; the generator points them at this language's page
 * when one exists and at the English page when it doesn't.
 */
"use strict";

module.exports = {
  en: {
    guides: "Guides", cmU: "cm", inU: "in", men: "men's", women: "women's",
    cols: ["US women's", "US men's", "UK", "EU", "Foot length"],
    title: (v) => `Women's ${v.w} in Men's Shoe Size: Men's ${v.m} (US, UK, EU)`,
    desc: (v) => `A women's ${v.w} is a men's ${v.m} in US sizing (subtract 1.5), UK ${v.uk} and EU ${v.euT}, for a foot about ${v.cmT} cm long. Plus width and fit tips for flat feet.`,
    h1: (v) => `Women's ${v.w} in Men's Shoe Size`,
    crumb: (v) => `Women's ${v.w} in men's`,
    eyebrow: "Size guide",
    lede: (v) => `A women's ${v.w} is a men's ${v.m} in US sizing. In UK sizing it is a ${v.uk} and in EU sizing ${v.eu}, for a foot about ${v.cm} cm (${v.inch} in) long. The length matches; the width doesn't, because a men's shoe of the same length is cut wider.`,
    answerH2: (v) => `Women's ${v.w} in men's, UK and EU`,
    answerP: (v) => `The rule in US sizing is to subtract 1.5: women's ${v.w} &minus; 1.5 = men's ${v.m}. UK and EU sizes don't change between men's and women's on most charts, so women's ${v.w} is UK ${v.uk} and EU ${v.eu} either way.`,
    range: " EU shows two numbers because brands round this length to either size.",
    brandNote: "Some brands, especially sneakers sold as unisex, use a difference of 1 or 2 instead of 1.5. If a listing shows both men's and women's sizes, trust the listing.",
    nearbyH2: "Nearby sizes",
    nearbyP: `Half a US size is about 4 mm of foot length. The full table is on <a href="/womens-to-mens-shoe-size-conversion/">women's to men's shoe size conversion</a>, and every system side by side is on the <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>.`,
    smallH2: (v) => `Can you buy a men's ${v.m}?`,
    smallP1: (v) => `Often not in adult sizes. Many men's lines start at US 6 or 7, so a men's ${v.m} is usually sold as a big-kids' (youth) size ${v.m}Y, which is the same length. Kids' shoes are built for lighter bodies and tend to have less structure, so for a supportive shoe with flat feet a women's model in your size is usually the better place to start.`,
    smallP2: (v) => `Exceptions are unisex styles sold in EU sizes, such as clogs and sandals, where EU ${v.eu} is the same for everyone. See the <a href="/kids-shoe-size-chart/">kids' shoe size chart</a> if you are comparing youth sizes.`,
    midH2: (v) => `Why women with a ${v.w} switch to men's shoes`,
    midIntro: (v) => `Women's ${v.w} sits in the middle of both ranges, so you can buy most men's models in a ${v.m}. The usual reasons to switch:`,
    midLi: [
      `<strong>Width.</strong> A men's medium (D) is cut wider than a women's medium (B), and men's lines more often come in 2E and 4E. With wide or flat feet that extra room is often what you are after. See the <a href="/shoe-width-chart/">shoe width chart</a>.`,
      `<strong>Volume.</strong> Men's lasts tend to have more space over the top of the foot, which helps if you wear a thick insole or orthotic.`,
      `<strong>Choice.</strong> Some stability and work shoes come in more colors or widths in men's sizing.`
    ],
    midTrade: `The trade-off is the heel: men's shoes can slip on a narrower heel. A heel-lock lacing pattern usually fixes it; see <a href="/guides/how-to-lace-shoes-for-flat-feet/">how to lace shoes for flat feet</a>.`,
    largeH2: (v) => `Big women's sizes: why men's ${v.m} is easier to find`,
    largeP: (v) => `Many women's lines stop at 11 or 12, and the larger sizes sell out first. Men's ${v.m} is in the busiest part of the men's range, so you will usually find more models, colors and widths in stock.`,
    largeLi: [
      "A men's medium (D) is wider than a women's medium (B). If your foot is narrow, the men's version may feel loose; if it is wide or flat, it often fits better.",
      "Men's stability shoes come in 2E and 4E more often than women's, which helps if you need both length and width.",
      "Try the shoe with your insole or orthotic in, since large sizes leave more room for error in length."
    ],
    checkH2: "Check the fit before you order",
    checkLi: (v) => [
      `Measure your foot in the evening, standing, heel to longest toe. A women's ${v.w} usually fits a foot of about ${v.cm} cm; the <a href="/foot-length-to-shoe-size/">foot length to shoe size calculator</a> does the rest.`,
      "Leave about a thumb's width (1 to 1.5 cm) in front of your longest toe.",
      "If you wear an insole, take out the shoe's own insole and try yours in its place. If that feels tight, go up half a size or try a wide width rather than a full size up.",
      "Order from a store with free returns when you switch between men's and women's for the first time."
    ],
    disclaimer: "Sizes are conversions; brands and models differ. This is general information, not medical advice.",
    faq: (v) => [
      [`What is a women's ${v.w} in men's shoes?`, `A men's ${v.m} in US sizing. Subtract 1.5 from the women's size.`],
      [`Is women's ${v.w} the same as men's ${v.m1}?`, `Not quite. Most brands use a 1.5 difference, so women's ${v.w} is men's ${v.m}. A few unisex sneakers use a 1-size difference; check the listing.`],
      [`What is women's ${v.w} in UK and EU sizes?`, `UK ${v.uk} and EU ${v.euT}. UK and EU numbers are usually the same for men and women.`],
      ["Do men's shoes fit wider than women's?", "Yes. A men's medium (D) is cut wider than a women's medium (B), and men's lasts usually have more volume. That helps with wide or flat feet, but the heel can slip if yours is narrow."]
    ],
    jumpSmall: (v) => `Looking for supportive shoes around women's ${v.w}? Jump to picks &darr;`,
    jumpOther: (v) => `Switching to men's ${v.m}? Jump to supportive picks &darr;`,
    shopSmall: (v) => `Supportive shoes around women's ${v.w}`,
    shopOther: (v) => `Supportive picks in men's ${v.m} and women's ${v.w}`,
    all: "Best shoes for wide flat feet &rarr;"
  },

  ru: {
    guides: "Гиды", cmU: "см", inU: "дюйма", men: "муж.", women: "жен.",
    cols: ["US жен.", "US муж.", "UK", "EU", "Длина стопы"],
    title: (v) => `Женский размер ${v.w} в мужском: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `Женский US ${v.w} — это мужской US ${v.m} (минус 1.5), UK ${v.uk} и EU ${v.euT}, для стопы около ${v.cmT} см. Плюс полнота и советы по посадке при плоскостопии.`,
    h1: (v) => `Женский размер обуви ${v.w} в мужском`,
    crumb: (v) => `Женский ${v.w} в мужском`,
    eyebrow: "Размеры",
    lede: (v) => `Женский ${v.w} — это мужской ${v.m} по американской шкале (US). По британской (UK) это ${v.uk}, по европейской (EU) — ${v.eu}, для стопы длиной около ${v.cm} см (${v.inch} дюйма). Длина совпадает, а ширина нет: мужская обувь той же длины скроена шире.`,
    answerH2: (v) => `Женский ${v.w} в мужском, UK и EU`,
    answerP: (v) => `Правило для размеров US: вычесть 1.5. Женский ${v.w} &minus; 1.5 = мужской ${v.m}. Размеры UK и EU в большинстве таблиц одинаковы для мужской и женской обуви, поэтому женский ${v.w} — это UK ${v.uk} и EU ${v.eu} в обоих случаях.`,
    range: " В EU два числа, потому что бренды округляют эту длину в разные стороны.",
    brandNote: "Некоторые бренды, особенно кроссовки унисекс, используют разницу 1 или 2 вместо 1.5. Если в карточке товара указаны оба размера, ориентируйтесь на неё.",
    nearbyH2: "Соседние размеры",
    nearbyP: `Половина размера US — это около 4 мм длины стопы. Полная таблица — на странице <a href="/womens-to-mens-shoe-size-conversion/">перевод женских размеров в мужские</a>, все системы рядом — в <a href="/shoe-size-conversion-chart/">таблице размеров обуви</a>.`,
    smallH2: (v) => `Можно ли купить мужской ${v.m}?`,
    smallP1: (v) => `Во взрослых линейках обычно нет: многие мужские модели начинаются с US 6 или 7, поэтому мужской ${v.m} чаще продаётся как подростковый размер ${v.m}Y той же длины. Детская обувь рассчитана на меньший вес и обычно менее жёсткая, поэтому при плоскостопии поддерживающую обувь лучше искать среди женских моделей своего размера.`,
    smallP2: (v) => `Исключение — модели унисекс в размерах EU, например сабо и сандалии: EU ${v.eu} одинаков для всех. Если сравниваете подростковые размеры, смотрите <a href="/kids-shoe-size-chart/">таблицу детских размеров</a>.`,
    midH2: (v) => `Почему женщины с размером ${v.w} переходят на мужскую обувь`,
    midIntro: (v) => `Женский ${v.w} находится в середине обеих линеек, поэтому большинство мужских моделей есть в размере ${v.m}. Обычные причины перейти:`,
    midLi: [
      `<strong>Ширина.</strong> Мужская средняя полнота (D) шире женской средней (B), а мужские модели чаще выпускают в полноте 2E и 4E. При широкой стопе или плоскостопии это часто именно то, что нужно. См. <a href="/shoe-width-chart/">таблицу полноты обуви</a>.`,
      "<strong>Объём.</strong> У мужских колодок обычно больше места над подъёмом, что помогает, если вы носите толстую или ортопедическую стельку.",
      "<strong>Выбор.</strong> Некоторые стабилизирующие и рабочие модели в мужской линейке есть в большем числе цветов и полнот."
    ],
    midTrade: `Минус — пятка: на узкой пятке мужская обувь может соскальзывать. Обычно помогает шнуровка с «замком» на пятке, см. <a href="/guides/how-to-lace-shoes-for-flat-feet/">как шнуровать обувь при плоскостопии</a>.`,
    largeH2: (v) => `Большие женские размеры: почему мужской ${v.m} найти проще`,
    largeP: (v) => `Многие женские линейки заканчиваются на 11 или 12, и большие размеры раскупают первыми. Мужской ${v.m} — в самой ходовой части мужской линейки, поэтому моделей, цветов и полнот в наличии обычно больше.`,
    largeLi: [
      "Мужская средняя полнота (D) шире женской (B). При узкой стопе мужская модель может сидеть свободно; при широкой или плоской стопе — часто лучше.",
      "Мужские стабилизирующие кроссовки чаще бывают в полноте 2E и 4E, чем женские, — это помогает, если нужны и длина, и ширина.",
      "Примеряйте обувь со своей стелькой или ортопедической стелькой: в больших размерах ошибка по длине ощутимее."
    ],
    checkH2: "Проверьте посадку перед заказом",
    checkLi: (v) => [
      `Измерьте стопу вечером, стоя, от пятки до самого длинного пальца. Женский ${v.w} обычно подходит для стопы около ${v.cm} см; остальное посчитает <a href="/foot-length-to-shoe-size/">калькулятор размера по длине стопы</a>.`,
      "Оставьте запас примерно в ширину большого пальца (1–1.5 см) перед самым длинным пальцем.",
      "Если носите свою стельку, выньте родную и вставьте свою. Если стало тесно, возьмите на полразмера больше или полноту шире, а не целый размер.",
      "При первом переходе между мужской и женской обувью заказывайте в магазине с бесплатным возвратом."
    ],
    disclaimer: "Размеры — это пересчёт; бренды и модели отличаются. Это общая информация, а не медицинская рекомендация.",
    faq: (v) => [
      [`Какой мужской размер у женского ${v.w}?`, `Мужской ${v.m} по шкале US. Из женского размера вычтите 1.5.`],
      [`Женский ${v.w} — это мужской ${v.m1}?`, `Не совсем. Большинство брендов используют разницу 1.5, поэтому женский ${v.w} — это мужской ${v.m}. Некоторые кроссовки унисекс используют разницу в 1 размер; смотрите карточку товара.`],
      [`Женский ${v.w} — это какой размер UK и EU?`, `UK ${v.uk} и EU ${v.euT}. Размеры UK и EU обычно одинаковы для мужчин и женщин.`],
      ["Мужская обувь шире женской?", "Да. Мужская средняя полнота (D) шире женской средней (B), а мужские колодки обычно объёмнее. Это помогает при широкой стопе или плоскостопии, но на узкой пятке обувь может соскальзывать."]
    ],
    jumpSmall: (v) => `Ищете поддерживающую обувь около женского ${v.w}? К подборке &darr;`,
    jumpOther: (v) => `Переходите на мужской ${v.m}? К поддерживающим моделям &darr;`,
    shopSmall: (v) => `Поддерживающая обувь около женского ${v.w}`,
    shopOther: (v) => `Поддерживающие модели: мужской ${v.m} и женский ${v.w}`,
    all: "Лучшая обувь для широкой стопы при плоскостопии &rarr;"
  },

  uk: {
    guides: "Гіди", cmU: "см", inU: "дюйма", men: "чол.", women: "жін.",
    cols: ["US жін.", "US чол.", "UK", "EU", "Довжина стопи"],
    title: (v) => `Жіночий розмір ${v.w} у чоловічому: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `Жіночий US ${v.w} — це чоловічий US ${v.m} (мінус 1.5), UK ${v.uk} і EU ${v.euT}, для стопи близько ${v.cmT} см. Плюс повнота й поради щодо посадки при плоскостопості.`,
    h1: (v) => `Жіночий розмір взуття ${v.w} у чоловічому`,
    crumb: (v) => `Жіночий ${v.w} у чоловічому`,
    eyebrow: "Розміри",
    lede: (v) => `Жіночий ${v.w} — це чоловічий ${v.m} за американською шкалою (US). За британською (UK) це ${v.uk}, за європейською (EU) — ${v.eu}, для стопи довжиною близько ${v.cm} см (${v.inch} дюйма). Довжина збігається, а ширина ні: чоловіче взуття тієї ж довжини скроєне ширше.`,
    answerH2: (v) => `Жіночий ${v.w} у чоловічому, UK та EU`,
    answerP: (v) => `Правило для розмірів US: відняти 1.5. Жіночий ${v.w} &minus; 1.5 = чоловічий ${v.m}. Розміри UK та EU у більшості таблиць однакові для чоловічого й жіночого взуття, тому жіночий ${v.w} — це UK ${v.uk} та EU ${v.eu} в обох випадках.`,
    range: " В EU два числа, бо бренди округлюють цю довжину в різні боки.",
    brandNote: "Деякі бренди, особливо кросівки унісекс, використовують різницю 1 або 2 замість 1.5. Якщо в картці товару вказані обидва розміри, орієнтуйтеся на неї.",
    nearbyH2: "Сусідні розміри",
    nearbyP: `Пів розміру US — це близько 4 мм довжини стопи. Повна таблиця — на сторінці <a href="/womens-to-mens-shoe-size-conversion/">переведення жіночих розмірів у чоловічі</a>, усі системи поруч — у <a href="/shoe-size-conversion-chart/">таблиці розмірів взуття</a>.`,
    smallH2: (v) => `Чи можна купити чоловічий ${v.m}?`,
    smallP1: (v) => `У дорослих лінійках зазвичай ні: багато чоловічих моделей починаються з US 6 або 7, тому чоловічий ${v.m} частіше продається як підлітковий розмір ${v.m}Y тієї ж довжини. Дитяче взуття розраховане на меншу вагу і зазвичай м'якше, тож при плоскостопості підтримувальне взуття краще шукати серед жіночих моделей свого розміру.`,
    smallP2: (v) => `Виняток — моделі унісекс у розмірах EU, як-от сабо та сандалі: EU ${v.eu} однаковий для всіх. Якщо порівнюєте підліткові розміри, дивіться <a href="/kids-shoe-size-chart/">таблицю дитячих розмірів</a>.`,
    midH2: (v) => `Чому жінки з розміром ${v.w} переходять на чоловіче взуття`,
    midIntro: (v) => `Жіночий ${v.w} — у середині обох лінійок, тож більшість чоловічих моделей є в розмірі ${v.m}. Типові причини перейти:`,
    midLi: [
      `<strong>Ширина.</strong> Чоловіча середня повнота (D) ширша за жіночу середню (B), а чоловічі моделі частіше випускають у повноті 2E та 4E. При широкій стопі чи плоскостопості це часто саме те, що потрібно. Див. <a href="/shoe-width-chart/">таблицю повноти взуття</a>.`,
      "<strong>Об'єм.</strong> Чоловічі колодки зазвичай мають більше місця над підйомом, що допомагає з товстою або ортопедичною устілкою.",
      "<strong>Вибір.</strong> Деякі стабілізувальні та робочі моделі в чоловічій лінійці мають більше кольорів і повнот."
    ],
    midTrade: `Мінус — п'ята: на вузькій п'яті чоловіче взуття може зісковзувати. Зазвичай допомагає шнурівка із «замком» на п'яті, див. <a href="/guides/how-to-lace-shoes-for-flat-feet/">як шнурувати взуття при плоскостопості</a>.`,
    largeH2: (v) => `Великі жіночі розміри: чому чоловічий ${v.m} знайти простіше`,
    largeP: (v) => `Багато жіночих лінійок закінчуються на 11 або 12, і великі розміри розкуповують першими. Чоловічий ${v.m} — у найходовішій частині чоловічої лінійки, тому моделей, кольорів і повнот у наявності зазвичай більше.`,
    largeLi: [
      "Чоловіча середня повнота (D) ширша за жіночу (B). При вузькій стопі чоловіча модель може сидіти вільно; при широкій чи пласкій стопі — часто краще.",
      "Чоловічі стабілізувальні кросівки частіше бувають у повноті 2E та 4E, ніж жіночі, — це допомагає, якщо потрібні і довжина, і ширина.",
      "Приміряйте взуття зі своєю устілкою: у великих розмірах помилка в довжині відчутніша."
    ],
    checkH2: "Перевірте посадку перед замовленням",
    checkLi: (v) => [
      `Виміряйте стопу ввечері, стоячи, від п'яти до найдовшого пальця. Жіночий ${v.w} зазвичай підходить для стопи близько ${v.cm} см; решту порахує <a href="/foot-length-to-shoe-size/">калькулятор розміру за довжиною стопи</a>.`,
      "Залиште запас приблизно в ширину великого пальця (1–1.5 см) перед найдовшим пальцем.",
      "Якщо носите свою устілку, вийміть рідну й вставте свою. Якщо стало тісно, візьміть на пів розміру більше або ширшу повноту, а не цілий розмір.",
      "Коли вперше переходите між чоловічим і жіночим взуттям, замовляйте в магазині з безкоштовним поверненням."
    ],
    disclaimer: "Розміри — це перерахунок; бренди й моделі відрізняються. Це загальна інформація, а не медична порада.",
    faq: (v) => [
      [`Який чоловічий розмір у жіночого ${v.w}?`, `Чоловічий ${v.m} за шкалою US. Від жіночого розміру відніміть 1.5.`],
      [`Жіночий ${v.w} — це чоловічий ${v.m1}?`, `Не зовсім. Більшість брендів використовують різницю 1.5, тож жіночий ${v.w} — це чоловічий ${v.m}. Деякі кросівки унісекс використовують різницю в 1 розмір; дивіться картку товару.`],
      [`Жіночий ${v.w} — це який розмір UK та EU?`, `UK ${v.uk} та EU ${v.euT}. Розміри UK та EU зазвичай однакові для чоловіків і жінок.`],
      ["Чоловіче взуття ширше за жіноче?", "Так. Чоловіча середня повнота (D) ширша за жіночу середню (B), а чоловічі колодки зазвичай об'ємніші. Це допомагає при широкій стопі чи плоскостопості, але на вузькій п'яті взуття може зісковзувати."]
    ],
    jumpSmall: (v) => `Шукаєте підтримувальне взуття біля жіночого ${v.w}? До добірки &darr;`,
    jumpOther: (v) => `Переходите на чоловічий ${v.m}? До підтримувальних моделей &darr;`,
    shopSmall: (v) => `Підтримувальне взуття біля жіночого ${v.w}`,
    shopOther: (v) => `Підтримувальні моделі: чоловічий ${v.m} і жіночий ${v.w}`,
    all: "Найкраще взуття для широкої стопи з плоскостопістю &rarr;"
  },

  hy: {
    guides: "Ուղեցույցներ", cmU: "սմ", inU: "դյույմ", men: "տղամարդու", women: "կանացի",
    cols: ["US կանացի", "US տղամարդու", "UK", "EU", "Ոտնաթաթի երկարություն"],
    title: (v) => `Կանացի ${v.w} չափսը տղամարդու չափսով՝ US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `Կանացի US ${v.w}-ը տղամարդու US ${v.m} է (հանել 1.5), UK ${v.uk} և EU ${v.euT}, մոտ ${v.cmT} սմ ոտնաթաթի համար։ Նաև լայնության և հարմարության խորհուրդներ տափակ ոտքերի համար։`,
    h1: (v) => `Կանացի ${v.w} կոշիկի չափսը տղամարդու չափսով`,
    crumb: (v) => `Կանացի ${v.w}-ը տղամարդու չափսով`,
    eyebrow: "Չափսեր",
    lede: (v) => `Կանացի ${v.w}-ը ամերիկյան (US) համակարգով տղամարդու ${v.m} է։ Բրիտանական (UK) համակարգով դա ${v.uk} է, եվրոպականով (EU)՝ ${v.eu}, մոտ ${v.cm} սմ (${v.inch} դյույմ) երկարությամբ ոտնաթաթի համար։ Երկարությունը համընկնում է, լայնությունը՝ ոչ, քանի որ նույն երկարության տղամարդու կոշիկն ավելի լայն է կարված։`,
    answerH2: (v) => `Կանացի ${v.w}-ը տղամարդու, UK և EU չափսերով`,
    answerP: (v) => `US չափսերի կանոնը՝ հանել 1.5։ Կանացի ${v.w} &minus; 1.5 = տղամարդու ${v.m}։ UK և EU չափսերը աղյուսակների մեծ մասում նույնն են տղամարդու և կանացի կոշիկների համար, ուստի կանացի ${v.w}-ը երկու դեպքում էլ UK ${v.uk} և EU ${v.eu} է։`,
    range: " EU-ում երկու թիվ կա, քանի որ բրենդներն այս երկարությունը կլորացնում են տարբեր կողմ։",
    brandNote: "Որոշ բրենդներ, հատկապես յունիսեքս սպորտային կոշիկները, 1.5-ի փոխարեն օգտագործում են 1 կամ 2 տարբերություն։ Եթե ապրանքի էջում նշված են երկու չափսերն էլ, վստահեք դրան։",
    nearbyH2: "Հարևան չափսեր",
    nearbyP: `US կես չափսը մոտ 4 մմ ոտնաթաթի երկարություն է։ Ամբողջական աղյուսակը <a href="/womens-to-mens-shoe-size-conversion/">կանացի չափսից տղամարդու չափսի փոխարկման</a> էջում է, բոլոր համակարգերը կողք կողքի՝ <a href="/shoe-size-conversion-chart/">կոշիկի չափսերի աղյուսակում</a>։`,
    smallH2: (v) => `Հնարավո՞ր է գնել տղամարդու ${v.m}`,
    smallP1: (v) => `Մեծահասակների շարքում հաճախ՝ ոչ։ Տղամարդու շատ մոդելներ սկսվում են US 6 կամ 7-ից, ուստի տղամարդու ${v.m}-ը սովորաբար վաճառվում է որպես դեռահասի ${v.m}Y չափս՝ նույն երկարությամբ։ Մանկական կոշիկները նախատեսված են ավելի թեթև մարմնի համար և սովորաբար ավելի թույլ կառուցվածք ունեն, ուստի տափակ ոտքերի դեպքում աջակցող կոշիկը լավ է փնտրել ձեր չափսի կանացի մոդելներում։`,
    smallP2: (v) => `Բացառություն են EU չափսերով յունիսեքս մոդելները, օրինակ՝ սաբոներն ու սանդալները, որտեղ EU ${v.eu}-ը բոլորի համար նույնն է։ Դեռահասի չափսերը համեմատելու համար տե՛ս <a href="/kids-shoe-size-chart/">մանկական կոշիկի չափսերի աղյուսակը</a>։`,
    midH2: (v) => `Ինչու են ${v.w} չափսով կանայք անցնում տղամարդու կոշիկների`,
    midIntro: (v) => `Կանացի ${v.w}-ը երկու շարքերի մեջտեղում է, ուստի տղամարդու մոդելների մեծ մասը կա ${v.m} չափսով։ Սովորական պատճառները՝`,
    midLi: [
      `<strong>Լայնություն։</strong> Տղամարդու միջին լայնությունը (D) ավելի մեծ է, քան կանացի միջինը (B), իսկ տղամարդու մոդելներն ավելի հաճախ են լինում 2E և 4E լայնությամբ։ Լայն կամ տափակ ոտքերի դեպքում սա հաճախ հենց այն է, ինչ պետք է։ Տե՛ս <a href="/shoe-width-chart/">կոշիկի լայնության աղյուսակը</a>։`,
      "<strong>Ծավալ։</strong> Տղամարդու կաղապարները սովորաբար ավելի շատ տեղ ունեն ոտնաթաթի վերևում, ինչը օգնում է հաստ կամ օրթոպեդիկ ներդիր կրելիս։",
      "<strong>Ընտրություն։</strong> Որոշ կայունացնող և աշխատանքային մոդելներ տղամարդու շարքում ունեն ավելի շատ գույներ կամ լայնություններ։"
    ],
    midTrade: `Թերությունը կրունկն է՝ նեղ կրունկի վրա տղամարդու կոշիկը կարող է սահել։ Սովորաբար օգնում է կրունկը ամրացնող կապելու ձևը, տե՛ս <a href="/guides/how-to-lace-shoes-for-flat-feet/">ինչպես կապել կոշիկը տափակ ոտքերի դեպքում</a>։`,
    largeH2: (v) => `Մեծ կանացի չափսեր՝ ինչու է տղամարդու ${v.m}-ն ավելի հեշտ գտնել`,
    largeP: (v) => `Կանացի շատ շարքեր ավարտվում են 11 կամ 12 չափսով, և մեծ չափսերն առաջինն են սպառվում։ Տղամարդու ${v.m}-ը տղամարդու շարքի ամենապահանջված մասում է, ուստի սովորաբար ավելի շատ մոդելներ, գույներ և լայնություններ կգտնեք։`,
    largeLi: [
      "Տղամարդու միջին լայնությունը (D) ավելի մեծ է, քան կանացի միջինը (B)։ Նեղ ոտքի դեպքում տղամարդու տարբերակը կարող է ազատ նստել, լայն կամ տափակ ոտքի դեպքում՝ հաճախ ավելի լավ։",
      "Տղամարդու կայունացնող կոշիկներն ավելի հաճախ են լինում 2E և 4E լայնությամբ, քան կանացիները, ինչն օգնում է, երբ պետք են և՛ երկարություն, և՛ լայնություն։",
      "Փորձեք կոշիկը ձեր ներդիրով կամ օրթոպեդիկ ներդիրով․ մեծ չափսերում երկարության սխալն ավելի զգալի է։"
    ],
    checkH2: "Ստուգեք հարմարությունը պատվիրելուց առաջ",
    checkLi: (v) => [
      `Չափեք ոտնաթաթը երեկոյան, կանգնած, կրունկից մինչև ամենաերկար մատը։ Կանացի ${v.w}-ը սովորաբար համապատասխանում է մոտ ${v.cm} սմ ոտնաթաթի․ մնացածը կհաշվի <a href="/foot-length-to-shoe-size/">ոտնաթաթի երկարությամբ չափսի հաշվիչը</a>։`,
      "Ամենաերկար մատի առջև թողեք մոտ մեկ բութ մատի լայնությամբ (1–1.5 սմ) տեղ։",
      "Եթե ներդիր եք կրում, հանեք կոշիկի ներդիրը և դրեք ձերը։ Եթե նեղ է, վերցրեք կես չափս մեծ կամ լայն տարբերակ, ոչ թե ամբողջ չափս մեծ։",
      "Առաջին անգամ տղամարդու և կանացի կոշիկների միջև անցնելիս պատվիրեք անվճար վերադարձով խանութից։"
    ],
    disclaimer: "Չափսերը փոխարկումներ են․ բրենդներն ու մոդելները տարբեր են։ Սա ընդհանուր տեղեկատվություն է, ոչ բժշկական խորհուրդ։",
    faq: (v) => [
      [`Կանացի ${v.w}-ը տղամարդու ո՞ր չափսն է`, `Տղամարդու ${v.m} US համակարգով։ Կանացի չափսից հանեք 1.5։`],
      [`Կանացի ${v.w}-ը հավասա՞ր է տղամարդու ${v.m1}-ին`, `Ոչ լիովին։ Բրենդների մեծ մասն օգտագործում է 1.5 տարբերություն, ուստի կանացի ${v.w}-ը տղամարդու ${v.m} է։ Որոշ յունիսեքս սպորտային կոշիկներ օգտագործում են 1 չափսի տարբերություն․ ստուգեք ապրանքի էջը։`],
      [`Կանացի ${v.w}-ը UK և EU համակարգերում ո՞ր չափսն է`, `UK ${v.uk} և EU ${v.euT}։ UK և EU չափսերը սովորաբար նույնն են տղամարդկանց և կանանց համար։`],
      ["Տղամարդու կոշիկներն ավելի լա՞յն են, քան կանացիները", "Այո։ Տղամարդու միջին լայնությունը (D) ավելի մեծ է, քան կանացի միջինը (B), և տղամարդու կաղապարները սովորաբար ավելի ծավալուն են։ Դա օգնում է լայն կամ տափակ ոտքերի դեպքում, բայց նեղ կրունկի վրա կոշիկը կարող է սահել։"]
    ],
    jumpSmall: (v) => `Աջակցող կոշիկ եք փնտրում կանացի ${v.w}-ի համար։ Անցնել ընտրանուն &darr;`,
    jumpOther: (v) => `Անցնում եք տղամարդու ${v.m}-ի։ Անցնել աջակցող մոդելներին &darr;`,
    shopSmall: (v) => `Աջակցող կոշիկներ կանացի ${v.w} չափսի համար`,
    shopOther: (v) => `Աջակցող մոդելներ՝ տղամարդու ${v.m} և կանացի ${v.w}`,
    all: "Լավագույն կոշիկները լայն տափակ ոտքերի համար &rarr;"
  },

  kk: {
    guides: "Нұсқаулықтар", cmU: "см", inU: "дюйм", men: "ерлер", women: "әйелдер",
    cols: ["US әйелдер", "US ерлер", "UK", "EU", "Табан ұзындығы"],
    title: (v) => `Әйелдер ${v.w} өлшемі ерлер өлшемінде: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `Әйелдердің US ${v.w} өлшемі — ерлердің US ${v.m} өлшемі (1.5 азайтыңыз), UK ${v.uk} және EU ${v.euT}, шамамен ${v.cmT} см табанға. Жалпақ табанға арналған ен мен отырғызу кеңестері.`,
    h1: (v) => `Әйелдер аяқ киімінің ${v.w} өлшемі ерлер өлшемінде`,
    crumb: (v) => `Әйелдер ${v.w} ерлер өлшемінде`,
    eyebrow: "Өлшемдер",
    lede: (v) => `Әйелдердің ${v.w} өлшемі американдық (US) жүйе бойынша ерлердің ${v.m} өлшеміне тең. Британдық (UK) жүйеде бұл ${v.uk}, еуропалық (EU) жүйеде ${v.eu}, ұзындығы шамамен ${v.cm} см (${v.inch} дюйм) табанға. Ұзындығы сәйкес келеді, ал ені — жоқ: ұзындығы бірдей ерлер аяқ киімі кеңірек тігіледі.`,
    answerH2: (v) => `Әйелдер ${v.w}: ерлер, UK және EU өлшемдері`,
    answerP: (v) => `US өлшемдерінің ережесі — 1.5 азайту. Әйелдер ${v.w} &minus; 1.5 = ерлер ${v.m}. UK және EU өлшемдері кестелердің көбінде ерлер мен әйелдерге бірдей, сондықтан әйелдер ${v.w} екі жағдайда да UK ${v.uk} және EU ${v.eu}.`,
    range: " EU-да екі сан бар, себебі брендтер бұл ұзындықты әр жаққа дөңгелектейді.",
    brandNote: "Кейбір брендтер, әсіресе унисекс кроссовкалар, 1.5 орнына 1 немесе 2 айырмашылықты қолданады. Тауар бетінде екі өлшем де көрсетілсе, соған сеніңіз.",
    nearbyH2: "Көрші өлшемдер",
    nearbyP: `US жарты өлшемі — табан ұзындығының шамамен 4 мм-і. Толық кесте <a href="/womens-to-mens-shoe-size-conversion/">әйелдер өлшемін ерлер өлшеміне ауыстыру</a> бетінде, барлық жүйелер қатар — <a href="/shoe-size-conversion-chart/">аяқ киім өлшемдерінің кестесінде</a>.`,
    smallH2: (v) => `Ерлердің ${v.m} өлшемін сатып алуға бола ма?`,
    smallP1: (v) => `Ересектер желісінде көбіне жоқ: көптеген ерлер модельдері US 6 немесе 7-ден басталады, сондықтан ерлердің ${v.m} өлшемі әдетте ұзындығы бірдей жасөспірімдер ${v.m}Y өлшемі ретінде сатылады. Балалар аяқ киімі жеңілірек денеге арналған және әдетте қолдауы әлсіздеу, сондықтан жалпақ табанда қолдайтын аяқ киімді өз өлшеміңіздегі әйелдер модельдерінен іздеген дұрыс.`,
    smallP2: (v) => `Ерекшелік — EU өлшемдеріндегі унисекс модельдер, мысалы, сабо мен сандалдар: EU ${v.eu} бәріне бірдей. Жасөспірімдер өлшемдерін салыстыру үшін <a href="/kids-shoe-size-chart/">балалар аяқ киімі өлшемдерінің кестесін</a> қараңыз.`,
    midH2: (v) => `Неге ${v.w} өлшемді әйелдер ерлер аяқ киіміне ауысады`,
    midIntro: (v) => `Әйелдер ${v.w} екі желінің ортасында, сондықтан ерлер модельдерінің көбі ${v.m} өлшемінде бар. Әдеттегі себептер:`,
    midLi: [
      `<strong>Ені.</strong> Ерлердің орташа ені (D) әйелдердің орташа енінен (B) кеңірек, ал ерлер модельдері 2E және 4E енімен жиірек шығады. Кең немесе жалпақ табанда дәл осы керек болады. <a href="/shoe-width-chart/">Аяқ киім енінің кестесін</a> қараңыз.`,
      "<strong>Көлем.</strong> Ерлер қалыптарында табанның үстінде орын көбірек, бұл қалың немесе ортопедиялық ұлтарақ кигенде көмектеседі.",
      "<strong>Таңдау.</strong> Кейбір тұрақтандыратын және жұмыс модельдері ерлер желісінде көбірек түсте немесе енде болады."
    ],
    midTrade: `Кемшілігі — өкше: тар өкшеде ерлер аяқ киімі сырғуы мүмкін. Әдетте өкшені бекітетін байлау тәсілі көмектеседі, <a href="/guides/how-to-lace-shoes-for-flat-feet/">жалпақ табанда аяқ киімді қалай байлау</a> бетін қараңыз.`,
    largeH2: (v) => `Үлкен әйелдер өлшемдері: неге ерлердің ${v.m} өлшемін табу оңай`,
    largeP: (v) => `Көптеген әйелдер желілері 11 немесе 12-де аяқталады, ал үлкен өлшемдер бірінші сатылып кетеді. Ерлердің ${v.m} өлшемі ерлер желісінің ең көп сатылатын бөлігінде, сондықтан модельдер, түстер мен ендер әдетте көбірек.`,
    largeLi: [
      "Ерлердің орташа ені (D) әйелдердікінен (B) кеңірек. Тар табанда ерлер нұсқасы бос отыруы мүмкін; кең немесе жалпақ табанда жиі жақсырақ.",
      "Ерлердің тұрақтандыратын кроссовкалары 2E және 4E енімен әйелдердікіне қарағанда жиірек болады — ұзындық та, ен де керек болса, көмектеседі.",
      "Аяқ киімді өз ұлтарағыңызбен киіп көріңіз: үлкен өлшемдерде ұзындықтағы қате көбірек сезіледі."
    ],
    checkH2: "Тапсырыс бермес бұрын отырғызуды тексеріңіз",
    checkLi: (v) => [
      `Табаныңызды кешке, тұрып, өкшеден ең ұзын саусаққа дейін өлшеңіз. Әйелдер ${v.w} әдетте шамамен ${v.cm} см табанға сәйкес келеді; қалғанын <a href="/foot-length-to-shoe-size/">табан ұзындығы бойынша өлшем калькуляторы</a> есептейді.`,
      "Ең ұзын саусақтың алдында шамамен бас бармақтың еніндей (1–1.5 см) орын қалдырыңыз.",
      "Ұлтарақ кисеңіз, аяқ киімнің өз ұлтарағын алып, өзіңіздікін салыңыз. Тар болса, толық өлшемге емес, жарты өлшем үлкен немесе кең нұсқаны алыңыз.",
      "Ерлер мен әйелдер аяқ киімі арасында алғаш ауысқанда тегін қайтаруы бар дүкеннен тапсырыс беріңіз."
    ],
    disclaimer: "Өлшемдер — шамамен ауыстыру; брендтер мен модельдер әртүрлі. Бұл жалпы ақпарат, медициналық кеңес емес.",
    faq: (v) => [
      [`Әйелдер ${v.w} ерлердің қай өлшемі?`, `US жүйесі бойынша ерлердің ${v.m} өлшемі. Әйелдер өлшемінен 1.5 азайтыңыз.`],
      [`Әйелдер ${v.w} ерлердің ${v.m1} өлшеміне тең бе?`, `Толық емес. Брендтердің көбі 1.5 айырмашылықты қолданады, сондықтан әйелдер ${v.w} — ерлер ${v.m}. Кейбір унисекс кроссовкалар 1 өлшем айырмашылықты қолданады; тауар бетін тексеріңіз.`],
      [`Әйелдер ${v.w} UK және EU бойынша қай өлшем?`, `UK ${v.uk} және EU ${v.euT}. UK және EU өлшемдері әдетте ерлер мен әйелдерге бірдей.`],
      ["Ерлер аяқ киімі әйелдердікінен кең бе?", "Иә. Ерлердің орташа ені (D) әйелдердің орташа енінен (B) кеңірек, ал ерлер қалыптары әдетте көлемдірек. Бұл кең немесе жалпақ табанға көмектеседі, бірақ тар өкшеде аяқ киім сырғуы мүмкін."]
    ],
    jumpSmall: (v) => `Әйелдер ${v.w} шамасында қолдайтын аяқ киім іздейсіз бе? Таңдауға өту &darr;`,
    jumpOther: (v) => `Ерлердің ${v.m} өлшеміне ауысасыз ба? Қолдайтын модельдерге өту &darr;`,
    shopSmall: (v) => `Әйелдер ${v.w} шамасындағы қолдайтын аяқ киім`,
    shopOther: (v) => `Қолдайтын модельдер: ерлер ${v.m} және әйелдер ${v.w}`,
    all: "Кең жалпақ табанға арналған үздік аяқ киім &rarr;"
  },

  uz: {
    guides: "Qo'llanmalar", cmU: "sm", inU: "dyuym", men: "erkaklar", women: "ayollar",
    cols: ["US ayollar", "US erkaklar", "UK", "EU", "Oyoq uzunligi"],
    title: (v) => `Ayollar ${v.w} o'lchami erkaklarda: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `Ayollarning US ${v.w} o'lchami erkaklarning US ${v.m} o'lchamiga teng (1.5 ayiring), UK ${v.uk} va EU ${v.euT}, taxminan ${v.cmT} sm oyoq uchun. Yassi tovon uchun kenglik va moslik maslahatlari.`,
    h1: (v) => `Ayollar poyabzalining ${v.w} o'lchami erkaklar o'lchamida`,
    crumb: (v) => `Ayollar ${v.w} erkaklar o'lchamida`,
    eyebrow: "O'lchamlar",
    lede: (v) => `Ayollarning ${v.w} o'lchami Amerika (US) tizimida erkaklarning ${v.m} o'lchamiga teng. Britaniya (UK) tizimida bu ${v.uk}, Yevropa (EU) tizimida ${v.eu}, uzunligi taxminan ${v.cm} sm (${v.inch} dyuym) oyoq uchun. Uzunlik mos keladi, kenglik esa yo'q: bir xil uzunlikdagi erkaklar poyabzali kengroq tikiladi.`,
    answerH2: (v) => `Ayollar ${v.w}: erkaklar, UK va EU o'lchamlari`,
    answerP: (v) => `US o'lchamlari qoidasi: 1.5 ayirish. Ayollar ${v.w} &minus; 1.5 = erkaklar ${v.m}. UK va EU o'lchamlari ko'pchilik jadvallarda erkaklar va ayollar uchun bir xil, shuning uchun ayollar ${v.w} ikkala holatda ham UK ${v.uk} va EU ${v.eu}.`,
    range: " EU'da ikki son bor, chunki brendlar bu uzunlikni turli tomonga yaxlitlaydi.",
    brandNote: "Ba'zi brendlar, ayniqsa uniseks krossovkalar, 1.5 o'rniga 1 yoki 2 farqdan foydalanadi. Mahsulot sahifasida ikkala o'lcham ham ko'rsatilgan bo'lsa, unga ishoning.",
    nearbyH2: "Qo'shni o'lchamlar",
    nearbyP: `US yarim o'lchami oyoq uzunligining taxminan 4 mm'iga teng. To'liq jadval <a href="/womens-to-mens-shoe-size-conversion/">ayollar o'lchamini erkaklar o'lchamiga o'tkazish</a> sahifasida, barcha tizimlar yonma-yon — <a href="/shoe-size-conversion-chart/">poyabzal o'lchamlari jadvalida</a>.`,
    smallH2: (v) => `Erkaklarning ${v.m} o'lchamini sotib olish mumkinmi?`,
    smallP1: (v) => `Kattalar qatorida ko'pincha yo'q: ko'p erkaklar modellari US 6 yoki 7 dan boshlanadi, shuning uchun erkaklarning ${v.m} o'lchami odatda bir xil uzunlikdagi o'smirlar ${v.m}Y o'lchami sifatida sotiladi. Bolalar poyabzali yengilroq tana uchun mo'ljallangan va odatda kamroq qo'llab-quvvatlaydi, shuning uchun yassi tovonda qo'llab-quvvatlovchi poyabzalni o'z o'lchamingizdagi ayollar modellaridan qidirgan ma'qul.`,
    smallP2: (v) => `Istisno — EU o'lchamlaridagi uniseks modellar, masalan, sabo va sandallar: EU ${v.eu} hamma uchun bir xil. O'smirlar o'lchamlarini solishtirish uchun <a href="/kids-shoe-size-chart/">bolalar poyabzali o'lchamlari jadvaliga</a> qarang.`,
    midH2: (v) => `Nega ${v.w} o'lchamli ayollar erkaklar poyabzaliga o'tadi`,
    midIntro: (v) => `Ayollar ${v.w} ikkala qatorning o'rtasida, shuning uchun erkaklar modellarining aksariyati ${v.m} o'lchamida bor. Odatiy sabablar:`,
    midLi: [
      `<strong>Kenglik.</strong> Erkaklarning o'rtacha kengligi (D) ayollarning o'rtachasidan (B) kengroq, erkaklar modellari esa 2E va 4E kengligida ko'proq chiqariladi. Keng yoki yassi oyoqda aynan shu kerak bo'ladi. <a href="/shoe-width-chart/">Poyabzal kengligi jadvaliga</a> qarang.`,
      "<strong>Hajm.</strong> Erkaklar qoliplarida oyoq ustida joy ko'proq, bu qalin yoki ortopedik ichki taglik kiyganda yordam beradi.",
      "<strong>Tanlov.</strong> Ba'zi barqarorlashtiruvchi va ish modellari erkaklar qatorida ko'proq rang yoki kenglikda bo'ladi."
    ],
    midTrade: `Kamchiligi — tovon: tor tovonda erkaklar poyabzali sirpanishi mumkin. Odatda tovonni mahkamlovchi bog'lash usuli yordam beradi, <a href="/guides/how-to-lace-shoes-for-flat-feet/">yassi tovonda poyabzalni qanday bog'lash</a> sahifasiga qarang.`,
    largeH2: (v) => `Katta ayollar o'lchamlari: nega erkaklarning ${v.m} o'lchamini topish osonroq`,
    largeP: (v) => `Ko'p ayollar qatorlari 11 yoki 12 da tugaydi va katta o'lchamlar birinchi bo'lib sotilib ketadi. Erkaklarning ${v.m} o'lchami erkaklar qatorining eng ko'p sotiladigan qismida, shuning uchun modellar, ranglar va kengliklar odatda ko'proq.`,
    largeLi: [
      "Erkaklarning o'rtacha kengligi (D) ayollarnikidan (B) kengroq. Tor oyoqda erkaklar varianti bo'sh turishi mumkin; keng yoki yassi oyoqda ko'pincha yaxshiroq.",
      "Erkaklarning barqarorlashtiruvchi krossovkalari 2E va 4E kengligida ayollarnikiga qaraganda ko'proq bo'ladi — uzunlik ham, kenglik ham kerak bo'lsa yordam beradi.",
      "Poyabzalni o'z ichki tagligingiz bilan kiyib ko'ring: katta o'lchamlarda uzunlikdagi xato ko'proq seziladi."
    ],
    checkH2: "Buyurtma berishdan oldin moslikni tekshiring",
    checkLi: (v) => [
      `Oyog'ingizni kechqurun, tik turib, tovondan eng uzun barmoqqacha o'lchang. Ayollar ${v.w} odatda taxminan ${v.cm} sm oyoqqa mos keladi; qolganini <a href="/foot-length-to-shoe-size/">oyoq uzunligi bo'yicha o'lcham kalkulyatori</a> hisoblaydi.`,
      "Eng uzun barmoq oldida taxminan bosh barmoq kengligicha (1–1.5 sm) joy qoldiring.",
      "Ichki taglik kiysangiz, poyabzalning o'z tagligini olib, o'zingiznikini qo'ying. Tor bo'lsa, butun o'lcham emas, yarim o'lcham katta yoki keng variantni oling.",
      "Erkaklar va ayollar poyabzali o'rtasida birinchi marta o'tayotganda bepul qaytarish imkoni bor do'kondan buyurtma bering."
    ],
    disclaimer: "O'lchamlar taxminiy o'tkazish; brendlar va modellar farq qiladi. Bu umumiy ma'lumot, tibbiy maslahat emas.",
    faq: (v) => [
      [`Ayollar ${v.w} erkaklarning qaysi o'lchami?`, `US tizimida erkaklarning ${v.m} o'lchami. Ayollar o'lchamidan 1.5 ayiring.`],
      [`Ayollar ${v.w} erkaklarning ${v.m1} o'lchamiga tengmi?`, `To'liq emas. Ko'pchilik brendlar 1.5 farqdan foydalanadi, shuning uchun ayollar ${v.w} — erkaklar ${v.m}. Ba'zi uniseks krossovkalar 1 o'lcham farqdan foydalanadi; mahsulot sahifasini tekshiring.`],
      [`Ayollar ${v.w} UK va EU bo'yicha qaysi o'lcham?`, `UK ${v.uk} va EU ${v.euT}. UK va EU o'lchamlari odatda erkaklar va ayollar uchun bir xil.`],
      ["Erkaklar poyabzali ayollarnikidan kengroqmi?", "Ha. Erkaklarning o'rtacha kengligi (D) ayollarning o'rtachasidan (B) kengroq, erkaklar qoliplari esa odatda hajmliroq. Bu keng yoki yassi oyoqqa yordam beradi, lekin tor tovonda poyabzal sirpanishi mumkin."]
    ],
    jumpSmall: (v) => `Ayollar ${v.w} atrofida qo'llab-quvvatlovchi poyabzal qidiryapsizmi? Tanlovga o'tish &darr;`,
    jumpOther: (v) => `Erkaklarning ${v.m} o'lchamiga o'tyapsizmi? Qo'llab-quvvatlovchi modellarga o'tish &darr;`,
    shopSmall: (v) => `Ayollar ${v.w} atrofidagi qo'llab-quvvatlovchi poyabzal`,
    shopOther: (v) => `Qo'llab-quvvatlovchi modellar: erkaklar ${v.m} va ayollar ${v.w}`,
    all: "Keng yassi oyoq uchun eng yaxshi poyabzal &rarr;"
  },

  hi: {
    guides: null, cmU: "सेमी", inU: "इंच", men: "पुरुष", women: "महिला",
    cols: ["US महिला", "US पुरुष", "UK", "EU", "पैर की लंबाई"],
    title: (v) => `महिलाओं का साइज़ ${v.w} पुरुषों में: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `महिलाओं का US ${v.w} पुरुषों का US ${v.m} है (1.5 घटाएँ), UK ${v.uk} और EU ${v.euT}, लगभग ${v.cmT} सेमी लंबे पैर के लिए। फ्लैट फीट के लिए चौड़ाई और फिटिंग के सुझाव भी।`,
    h1: (v) => `महिलाओं के जूते का साइज़ ${v.w} पुरुषों के साइज़ में`,
    crumb: (v) => `महिलाओं का ${v.w} पुरुषों में`,
    eyebrow: "साइज़ गाइड",
    lede: (v) => `महिलाओं का ${v.w} अमेरिकी (US) साइज़ में पुरुषों का ${v.m} है। UK साइज़ में यह ${v.uk} और EU साइज़ में ${v.eu} है, लगभग ${v.cm} सेमी (${v.inch} इंच) लंबे पैर के लिए। लंबाई मेल खाती है, चौड़ाई नहीं: उतनी ही लंबाई का पुरुषों का जूता ज़्यादा चौड़ा बनाया जाता है।`,
    answerH2: (v) => `महिलाओं का ${v.w}: पुरुषों, UK और EU साइज़ में`,
    answerP: (v) => `US साइज़ का नियम है 1.5 घटाना: महिलाओं का ${v.w} &minus; 1.5 = पुरुषों का ${v.m}। ज़्यादातर चार्ट में UK और EU साइज़ पुरुषों और महिलाओं के लिए एक जैसे होते हैं, इसलिए महिलाओं का ${v.w} दोनों तरह UK ${v.uk} और EU ${v.eu} है।`,
    range: " EU में दो संख्याएँ हैं, क्योंकि ब्रांड इस लंबाई को अलग-अलग साइज़ में राउंड करते हैं।",
    brandNote: "कुछ ब्रांड, खासकर यूनिसेक्स स्नीकर, 1.5 की जगह 1 या 2 का अंतर रखते हैं। अगर लिस्टिंग में पुरुष और महिला दोनों साइज़ दिए हैं, तो लिस्टिंग पर भरोसा करें।",
    nearbyH2: "आसपास के साइज़",
    nearbyP: `आधा US साइज़ पैर की लंबाई में लगभग 4 मिमी का अंतर है। पूरी तालिका <a href="/womens-to-mens-shoe-size-conversion/">महिलाओं से पुरुषों के साइज़ कन्वर्ज़न</a> पेज पर है, और सभी सिस्टम एक साथ <a href="/shoe-size-conversion-chart/">जूता साइज़ चार्ट</a> में।`,
    smallH2: (v) => `क्या पुरुषों का ${v.m} खरीदा जा सकता है?`,
    smallP1: (v) => `वयस्क रेंज में अक्सर नहीं। पुरुषों के कई मॉडल US 6 या 7 से शुरू होते हैं, इसलिए पुरुषों का ${v.m} आमतौर पर बड़े बच्चों (यूथ) के साइज़ ${v.m}Y के रूप में बिकता है, जिसकी लंबाई वही होती है। बच्चों के जूते हल्के शरीर के लिए बने होते हैं और उनमें आमतौर पर कम सपोर्ट होता है, इसलिए फ्लैट फीट के लिए सपोर्टिव जूता अपने साइज़ के महिलाओं के मॉडल में ढूँढना बेहतर है।`,
    smallP2: (v) => `अपवाद EU साइज़ में बिकने वाले यूनिसेक्स स्टाइल हैं, जैसे क्लॉग और सैंडल, जहाँ EU ${v.eu} सबके लिए एक जैसा है। यूथ साइज़ की तुलना के लिए <a href="/kids-shoe-size-chart/">बच्चों के जूतों का साइज़ चार्ट</a> देखें।`,
    midH2: (v) => `${v.w} साइज़ वाली महिलाएँ पुरुषों के जूते क्यों चुनती हैं`,
    midIntro: (v) => `महिलाओं का ${v.w} दोनों रेंज के बीच में आता है, इसलिए पुरुषों के ज़्यादातर मॉडल ${v.m} में मिल जाते हैं। आम कारण:`,
    midLi: [
      `<strong>चौड़ाई।</strong> पुरुषों की मीडियम चौड़ाई (D) महिलाओं की मीडियम (B) से ज़्यादा होती है, और पुरुषों के मॉडल 2E और 4E में ज़्यादा आते हैं। चौड़े या फ्लैट पैरों के लिए अक्सर यही चाहिए। <a href="/shoe-width-chart/">जूते की चौड़ाई का चार्ट</a> देखें।`,
      "<strong>वॉल्यूम।</strong> पुरुषों के लास्ट में पैर के ऊपर ज़्यादा जगह होती है, जो मोटा इनसोल या ऑर्थोटिक पहनने पर मदद करती है।",
      "<strong>विकल्प।</strong> कुछ स्टेबिलिटी और वर्क शूज़ पुरुषों के साइज़ में ज़्यादा रंगों या चौड़ाइयों में आते हैं।"
    ],
    midTrade: `कमी एड़ी की है: पतली एड़ी पर पुरुषों का जूता फिसल सकता है। हील-लॉक लेसिंग से आमतौर पर यह ठीक हो जाता है; देखें <a href="/guides/how-to-lace-shoes-for-flat-feet/">फ्लैट फीट के लिए जूते के फीते कैसे बाँधें</a>।`,
    largeH2: (v) => `महिलाओं के बड़े साइज़: पुरुषों का ${v.m} ढूँढना आसान क्यों है`,
    largeP: (v) => `महिलाओं की कई रेंज 11 या 12 पर खत्म हो जाती हैं, और बड़े साइज़ सबसे पहले बिक जाते हैं। पुरुषों का ${v.m} पुरुषों की रेंज के सबसे ज़्यादा बिकने वाले हिस्से में है, इसलिए आमतौर पर ज़्यादा मॉडल, रंग और चौड़ाइयाँ स्टॉक में मिलती हैं।`,
    largeLi: [
      "पुरुषों की मीडियम (D) महिलाओं की मीडियम (B) से चौड़ी होती है। पतले पैर पर पुरुषों का वर्ज़न ढीला लग सकता है; चौड़े या फ्लैट पैर पर अक्सर बेहतर फिट होता है।",
      "पुरुषों के स्टेबिलिटी शूज़ 2E और 4E में महिलाओं से ज़्यादा मिलते हैं, जो लंबाई और चौड़ाई दोनों की ज़रूरत हो तो मदद करता है।",
      "जूता अपने इनसोल या ऑर्थोटिक के साथ पहनकर देखें, क्योंकि बड़े साइज़ में लंबाई की गलती ज़्यादा महसूस होती है।"
    ],
    checkH2: "ऑर्डर करने से पहले फिट जाँचें",
    checkLi: (v) => [
      `पैर शाम को, खड़े होकर, एड़ी से सबसे लंबी उँगली तक नापें। महिलाओं का ${v.w} आमतौर पर लगभग ${v.cm} सेमी के पैर पर फिट होता है; बाकी <a href="/foot-length-to-shoe-size/">पैर की लंबाई से साइज़ कैलकुलेटर</a> बता देगा।`,
      "सबसे लंबी उँगली के आगे लगभग अंगूठे की चौड़ाई (1–1.5 सेमी) जितनी जगह छोड़ें।",
      "अगर आप इनसोल पहनते हैं, तो जूते का अपना इनसोल निकालकर अपना लगाएँ। तंग लगे तो पूरा साइज़ बढ़ाने के बजाय आधा साइज़ बड़ा या चौड़ा वर्ज़न लें।",
      "पहली बार पुरुषों और महिलाओं के साइज़ के बीच बदलते समय फ्री रिटर्न वाले स्टोर से ऑर्डर करें।"
    ],
    disclaimer: "साइज़ अनुमानित कन्वर्ज़न हैं; ब्रांड और मॉडल अलग होते हैं। यह सामान्य जानकारी है, चिकित्सा सलाह नहीं।",
    faq: (v) => [
      [`महिलाओं का ${v.w} पुरुषों में कौन-सा साइज़ है?`, `US साइज़ में पुरुषों का ${v.m}। महिलाओं के साइज़ से 1.5 घटाएँ।`],
      [`क्या महिलाओं का ${v.w} पुरुषों के ${v.m1} जैसा है?`, `पूरी तरह नहीं। ज़्यादातर ब्रांड 1.5 का अंतर रखते हैं, इसलिए महिलाओं का ${v.w} पुरुषों का ${v.m} है। कुछ यूनिसेक्स स्नीकर 1 साइज़ का अंतर रखते हैं; लिस्टिंग देखें।`],
      [`महिलाओं का ${v.w} UK और EU में कितना है?`, `UK ${v.uk} और EU ${v.euT}। UK और EU साइज़ आमतौर पर पुरुषों और महिलाओं के लिए एक जैसे होते हैं।`],
      ["क्या पुरुषों के जूते महिलाओं से ज़्यादा चौड़े होते हैं?", "हाँ। पुरुषों की मीडियम चौड़ाई (D) महिलाओं की मीडियम (B) से ज़्यादा होती है, और पुरुषों के लास्ट में आमतौर पर ज़्यादा वॉल्यूम होता है। यह चौड़े या फ्लैट पैरों में मदद करता है, लेकिन पतली एड़ी पर जूता फिसल सकता है।"]
    ],
    jumpSmall: (v) => `महिलाओं के ${v.w} के आसपास सपोर्टिव जूते चाहिए? सुझावों पर जाएँ &darr;`,
    jumpOther: (v) => `पुरुषों के ${v.m} पर जा रही हैं? सपोर्टिव मॉडल देखें &darr;`,
    shopSmall: (v) => `महिलाओं के ${v.w} के आसपास सपोर्टिव जूते`,
    shopOther: (v) => `सपोर्टिव विकल्प: पुरुषों का ${v.m} और महिलाओं का ${v.w}`,
    all: "चौड़े फ्लैट पैरों के लिए सबसे अच्छे जूते &rarr;"
  },

  ka: {
    guides: null, cmU: "სმ", inU: "დუიმი", men: "მამაკაცის", women: "ქალის",
    cols: ["US ქალის", "US მამაკაცის", "UK", "EU", "ტერფის სიგრძე"],
    title: (v) => `ქალის ${v.w} ზომა მამაკაცის ზომაში: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `ქალის US ${v.w} არის მამაკაცის US ${v.m} (გამოაკელით 1.5), UK ${v.uk} და EU ${v.euT}, დაახლოებით ${v.cmT} სმ ტერფისთვის. ასევე სიგანე და მორგების რჩევები ბრტყელტერფიანობისთვის.`,
    h1: (v) => `ქალის ფეხსაცმლის ${v.w} ზომა მამაკაცის ზომაში`,
    crumb: (v) => `ქალის ${v.w} მამაკაცის ზომაში`,
    eyebrow: "ზომები",
    lede: (v) => `ქალის ${v.w} ამერიკული (US) სისტემით არის მამაკაცის ${v.m}. ბრიტანული (UK) სისტემით ეს არის ${v.uk}, ევროპულით (EU) — ${v.eu}, დაახლოებით ${v.cm} სმ (${v.inch} დუიმი) სიგრძის ტერფისთვის. სიგრძე ემთხვევა, სიგანე კი არა: იმავე სიგრძის მამაკაცის ფეხსაცმელი უფრო ფართოდ არის შეკერილი.`,
    answerH2: (v) => `ქალის ${v.w}: მამაკაცის, UK და EU ზომები`,
    answerP: (v) => `US ზომების წესია 1.5-ის გამოკლება: ქალის ${v.w} &minus; 1.5 = მამაკაცის ${v.m}. UK და EU ზომები ცხრილების უმეტესობაში ერთნაირია მამაკაცისა და ქალის ფეხსაცმლისთვის, ამიტომ ქალის ${v.w} ორივე შემთხვევაში არის UK ${v.uk} და EU ${v.eu}.`,
    range: " EU-ში ორი რიცხვია, რადგან ბრენდები ამ სიგრძეს სხვადასხვა ზომამდე ამრგვალებენ.",
    brandNote: "ზოგი ბრენდი, განსაკუთრებით უნისექს სპორტული ფეხსაცმელი, 1.5-ის ნაცვლად 1 ან 2 სხვაობას იყენებს. თუ პროდუქტის გვერდზე ორივე ზომაა მითითებული, ენდეთ მას.",
    nearbyH2: "მეზობელი ზომები",
    nearbyP: `US ზომის ნახევარი დაახლოებით 4 მმ ტერფის სიგრძეა. სრული ცხრილი არის გვერდზე <a href="/womens-to-mens-shoe-size-conversion/">ქალის ზომიდან მამაკაცის ზომაში გადაყვანა</a>, ყველა სისტემა ერთად — <a href="/shoe-size-conversion-chart/">ფეხსაცმლის ზომების ცხრილში</a>.`,
    smallH2: (v) => `შეიძლება თუ არა მამაკაცის ${v.m} ზომის ყიდვა?`,
    smallP1: (v) => `ზრდასრულთა ხაზში ხშირად არა: მამაკაცის ბევრი მოდელი US 6-ით ან 7-ით იწყება, ამიტომ მამაკაცის ${v.m} ჩვეულებრივ იყიდება როგორც მოზარდის ${v.m}Y ზომა, იმავე სიგრძით. ბავშვის ფეხსაცმელი უფრო მსუბუქი სხეულისთვისაა და ნაკლებ საყრდენს იძლევა, ამიტომ ბრტყელტერფიანობისას საყრდენი ფეხსაცმელი სჯობს თქვენი ზომის ქალის მოდელებში ეძებოთ.`,
    smallP2: (v) => `გამონაკლისია EU ზომებით გაყიდული უნისექს მოდელები, მაგალითად კლოგები და სანდლები, სადაც EU ${v.eu} ყველასთვის ერთნაირია. მოზარდის ზომების შესადარებლად იხილეთ <a href="/kids-shoe-size-chart/">ბავშვის ფეხსაცმლის ზომების ცხრილი</a>.`,
    midH2: (v) => `რატომ გადადიან ${v.w} ზომის ქალები მამაკაცის ფეხსაცმელზე`,
    midIntro: (v) => `ქალის ${v.w} ორივე ხაზის შუაშია, ამიტომ მამაკაცის მოდელების უმეტესობა ${v.m} ზომაშიც არსებობს. ჩვეულებრივი მიზეზები:`,
    midLi: [
      `<strong>სიგანე.</strong> მამაკაცის საშუალო სიგანე (D) ქალის საშუალოზე (B) ფართოა, ხოლო მამაკაცის მოდელები უფრო ხშირად გამოდის 2E და 4E სიგანით. ფართო ან ბრტყელი ტერფისთვის ხშირად სწორედ ეს არის საჭირო. იხილეთ <a href="/shoe-width-chart/">ფეხსაცმლის სიგანის ცხრილი</a>.`,
      "<strong>მოცულობა.</strong> მამაკაცის კალაპოტებს ტერფის ზემოთ მეტი სივრცე აქვს, რაც გეხმარებათ სქელი ან ორთოპედიული ჩასადების ტარებისას.",
      "<strong>არჩევანი.</strong> ზოგი სტაბილიზაციის და სამუშაო მოდელი მამაკაცის ზომებში მეტი ფერით ან სიგანით გვხვდება."
    ],
    midTrade: `ნაკლი ქუსლშია: ვიწრო ქუსლზე მამაკაცის ფეხსაცმელი შეიძლება სრიალებდეს. ჩვეულებრივ ეხმარება ქუსლის დამჭერი თასმის შეკვრა; იხილეთ <a href="/guides/how-to-lace-shoes-for-flat-feet/">როგორ შევკრათ თასმები ბრტყელტერფიანობისას</a>.`,
    largeH2: (v) => `ქალის დიდი ზომები: რატომ არის მამაკაცის ${v.m} უფრო ადვილად საპოვნი`,
    largeP: (v) => `ქალის ბევრი ხაზი 11-ით ან 12-ით მთავრდება, და დიდი ზომები პირველი იყიდება. მამაკაცის ${v.m} მამაკაცის ხაზის ყველაზე მოთხოვნად ნაწილშია, ამიტომ ჩვეულებრივ მეტი მოდელი, ფერი და სიგანე გვხვდება მარაგში.`,
    largeLi: [
      "მამაკაცის საშუალო სიგანე (D) ქალისაზე (B) ფართოა. ვიწრო ტერფზე მამაკაცის ვერსია შეიძლება თავისუფლად იჯდეს; ფართო ან ბრტყელ ტერფზე ხშირად უკეთ ერგება.",
      "მამაკაცის სტაბილიზაციის სპორტული ფეხსაცმელი 2E და 4E სიგანით ქალისაზე ხშირად გვხვდება, რაც გეხმარებათ, თუ სიგრძეც და სიგანეც გჭირდებათ.",
      "ფეხსაცმელი მოიზომეთ საკუთარი ჩასადებით, რადგან დიდ ზომებში სიგრძის შეცდომა უფრო იგრძნობა."
    ],
    checkH2: "შეკვეთამდე შეამოწმეთ მორგება",
    checkLi: (v) => [
      `ტერფი გაზომეთ საღამოს, ფეხზე მდგომმა, ქუსლიდან ყველაზე გრძელ თითამდე. ქალის ${v.w} ჩვეულებრივ დაახლოებით ${v.cm} სმ ტერფს ერგება; დანარჩენს დაითვლის <a href="/foot-length-to-shoe-size/">ტერფის სიგრძით ზომის კალკულატორი</a>.`,
      "ყველაზე გრძელი თითის წინ დატოვეთ დაახლოებით ცერის სიგანის (1–1.5 სმ) ადგილი.",
      "თუ ჩასადებს ატარებთ, ამოიღეთ ფეხსაცმლის საკუთარი და ჩადეთ თქვენი. თუ ვიწროა, აიღეთ ნახევარი ზომით დიდი ან ფართო ვერსია და არა მთელი ზომით დიდი.",
      "მამაკაცისა და ქალის ზომებს შორის პირველად გადასვლისას შეუკვეთეთ უფასო დაბრუნების მქონე მაღაზიიდან."
    ],
    disclaimer: "ზომები გადაყვანაა; ბრენდები და მოდელები განსხვავდება. ეს ზოგადი ინფორმაციაა და არა სამედიცინო რჩევა.",
    faq: (v) => [
      [`ქალის ${v.w} მამაკაცის რომელი ზომაა?`, `მამაკაცის ${v.m} US სისტემით. ქალის ზომას გამოაკელით 1.5.`],
      [`ქალის ${v.w} იგივეა, რაც მამაკაცის ${v.m1}?`, `არა ზუსტად. ბრენდების უმეტესობა 1.5 სხვაობას იყენებს, ამიტომ ქალის ${v.w} არის მამაკაცის ${v.m}. ზოგი უნისექს სპორტული ფეხსაცმელი 1 ზომის სხვაობას იყენებს; შეამოწმეთ პროდუქტის გვერდი.`],
      [`ქალის ${v.w} რომელი ზომაა UK და EU სისტემებში?`, `UK ${v.uk} და EU ${v.euT}. UK და EU ზომები ჩვეულებრივ ერთნაირია მამაკაცებისა და ქალებისთვის.`],
      ["მამაკაცის ფეხსაცმელი ქალისაზე ფართოა?", "დიახ. მამაკაცის საშუალო სიგანე (D) ქალის საშუალოზე (B) ფართოა, და მამაკაცის კალაპოტები ჩვეულებრივ უფრო მოცულობითია. ეს გეხმარებათ ფართო ან ბრტყელი ტერფისას, მაგრამ ვიწრო ქუსლზე ფეხსაცმელი შეიძლება სრიალებდეს."]
    ],
    jumpSmall: (v) => `ეძებთ საყრდენ ფეხსაცმელს ქალის ${v.w} ზომის ირგვლივ? არჩევანზე გადასვლა &darr;`,
    jumpOther: (v) => `გადადიხართ მამაკაცის ${v.m} ზომაზე? საყრდენ მოდელებზე გადასვლა &darr;`,
    shopSmall: (v) => `საყრდენი ფეხსაცმელი ქალის ${v.w} ზომის ირგვლივ`,
    shopOther: (v) => `საყრდენი მოდელები: მამაკაცის ${v.m} და ქალის ${v.w}`,
    all: "საუკეთესო ფეხსაცმელი ფართო ბრტყელი ტერფისთვის &rarr;"
  },

  "pt-br": {
    guides: null, cmU: "cm", inU: "pol", men: "masculino", women: "feminino",
    cols: ["US feminino", "US masculino", "UK", "EU", "Comprimento do pé"],
    title: (v) => `Tamanho feminino ${v.w} em masculino: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `O US feminino ${v.w} equivale ao US masculino ${v.m} (subtraia 1.5), UK ${v.uk} e EU ${v.euT}, para um pé de cerca de ${v.cmT} cm. Mais dicas de largura e ajuste para pé chato.`,
    h1: (v) => `Tamanho de calçado feminino ${v.w} em masculino`,
    crumb: (v) => `Feminino ${v.w} em masculino`,
    eyebrow: "Guia de tamanhos",
    lede: (v) => `O feminino ${v.w} é o masculino ${v.m} na numeração americana (US). Na britânica (UK) é ${v.uk} e na europeia (EU) ${v.eu}, para um pé de cerca de ${v.cm} cm (${v.inch} pol) de comprimento. O comprimento é o mesmo; a largura não, porque o calçado masculino do mesmo comprimento é mais largo.`,
    answerH2: (v) => `Feminino ${v.w} em masculino, UK e EU`,
    answerP: (v) => `A regra na numeração US é subtrair 1.5: feminino ${v.w} &minus; 1.5 = masculino ${v.m}. Os tamanhos UK e EU são iguais para masculino e feminino na maioria das tabelas, então o feminino ${v.w} é UK ${v.uk} e EU ${v.eu} nos dois casos.`,
    range: " A EU mostra dois números porque as marcas arredondam esse comprimento para um ou outro tamanho.",
    brandNote: "Algumas marcas, principalmente tênis vendidos como unissex, usam diferença de 1 ou 2 em vez de 1.5. Se o anúncio mostra os tamanhos masculino e feminino, confie no anúncio.",
    nearbyH2: "Tamanhos próximos",
    nearbyP: `Meio tamanho US equivale a cerca de 4 mm de comprimento do pé. A tabela completa está em <a href="/womens-to-mens-shoe-size-conversion/">conversão de tamanho feminino para masculino</a>, e todos os sistemas lado a lado estão na <a href="/shoe-size-conversion-chart/">tabela de tamanhos de calçados</a>.`,
    smallH2: (v) => `Dá para comprar um masculino ${v.m}?`,
    smallP1: (v) => `Na linha adulta, muitas vezes não. Muitos modelos masculinos começam no US 6 ou 7, então o masculino ${v.m} costuma ser vendido como tamanho juvenil ${v.m}Y, com o mesmo comprimento. Calçados infantis são feitos para corpos mais leves e costumam ter menos estrutura; para um calçado com suporte para pé chato, um modelo feminino no seu tamanho geralmente é o melhor ponto de partida.`,
    smallP2: (v) => `A exceção são modelos unissex vendidos em numeração EU, como clogs e sandálias, em que o EU ${v.eu} é igual para todos. Para comparar tamanhos juvenis, veja a <a href="/kids-shoe-size-chart/">tabela de tamanhos infantis</a>.`,
    midH2: (v) => `Por que mulheres que calçam ${v.w} passam para calçados masculinos`,
    midIntro: (v) => `O feminino ${v.w} fica no meio das duas linhas, então a maioria dos modelos masculinos existe no ${v.m}. Os motivos mais comuns:`,
    midLi: [
      `<strong>Largura.</strong> A largura média masculina (D) é maior que a média feminina (B), e linhas masculinas vêm com mais frequência em 2E e 4E. Com pé largo ou chato, esse espaço extra costuma ser exatamente o que você procura. Veja a <a href="/shoe-width-chart/">tabela de larguras de calçado</a>.`,
      "<strong>Volume.</strong> Fôrmas masculinas costumam ter mais espaço sobre o peito do pé, o que ajuda se você usa palmilha grossa ou ortopédica.",
      "<strong>Opções.</strong> Alguns tênis de estabilidade e calçados de trabalho vêm em mais cores ou larguras na numeração masculina."
    ],
    midTrade: `A desvantagem é o calcanhar: calçados masculinos podem escorregar em um calcanhar mais estreito. Uma amarração com trava no calcanhar geralmente resolve; veja <a href="/guides/how-to-lace-shoes-for-flat-feet/">como amarrar o tênis com pé chato</a>.`,
    largeH2: (v) => `Tamanhos femininos grandes: por que o masculino ${v.m} é mais fácil de achar`,
    largeP: (v) => `Muitas linhas femininas param no 11 ou 12, e os tamanhos maiores esgotam primeiro. O masculino ${v.m} está na faixa mais vendida da linha masculina, então você costuma encontrar mais modelos, cores e larguras em estoque.`,
    largeLi: [
      "A largura média masculina (D) é maior que a feminina (B). Se o seu pé é estreito, a versão masculina pode ficar folgada; se é largo ou chato, muitas vezes veste melhor.",
      "Tênis masculinos de estabilidade vêm em 2E e 4E com mais frequência que os femininos, o que ajuda quando você precisa de comprimento e largura.",
      "Experimente o calçado com sua palmilha ou órtese, porque em tamanhos grandes o erro de comprimento pesa mais."
    ],
    checkH2: "Confira o ajuste antes de comprar",
    checkLi: (v) => [
      `Meça o pé à noite, em pé, do calcanhar ao dedo mais longo. O feminino ${v.w} costuma servir para um pé de cerca de ${v.cm} cm; a <a href="/foot-length-to-shoe-size/">calculadora de tamanho pelo comprimento do pé</a> faz o resto.`,
      "Deixe cerca de um dedo polegar de largura (1 a 1.5 cm) à frente do dedo mais longo.",
      "Se você usa palmilha, tire a palmilha original e coloque a sua no lugar. Se ficar apertado, suba meio número ou escolha uma largura maior em vez de um número inteiro.",
      "Na primeira vez que trocar entre masculino e feminino, compre em uma loja com devolução grátis."
    ],
    disclaimer: "Os tamanhos são conversões; marcas e modelos variam. Isto é informação geral, não aconselhamento médico.",
    faq: (v) => [
      [`Quanto é o feminino ${v.w} em masculino?`, `Um masculino ${v.m} na numeração US. Subtraia 1.5 do tamanho feminino.`],
      [`Feminino ${v.w} é o mesmo que masculino ${v.m1}?`, `Não exatamente. A maioria das marcas usa diferença de 1.5, então o feminino ${v.w} é o masculino ${v.m}. Alguns tênis unissex usam diferença de 1 tamanho; confira o anúncio.`],
      [`Quanto é o feminino ${v.w} em UK e EU?`, `UK ${v.uk} e EU ${v.euT}. Os números UK e EU geralmente são iguais para homens e mulheres.`],
      ["Calçados masculinos são mais largos que os femininos?", "Sim. A largura média masculina (D) é maior que a feminina (B), e as fôrmas masculinas costumam ter mais volume. Isso ajuda com pé largo ou chato, mas o calcanhar pode escorregar se o seu for estreito."]
    ],
    jumpSmall: (v) => `Procurando calçados com suporte perto do feminino ${v.w}? Ir para as escolhas &darr;`,
    jumpOther: (v) => `Mudando para o masculino ${v.m}? Ir para os modelos com suporte &darr;`,
    shopSmall: (v) => `Calçados com suporte perto do feminino ${v.w}`,
    shopOther: (v) => `Modelos com suporte no masculino ${v.m} e feminino ${v.w}`,
    all: "Melhores calçados para pé chato e largo &rarr;"
  },

  tr: {
    guides: null, cmU: "cm", inU: "inç", men: "erkek", women: "kadın",
    cols: ["US kadın", "US erkek", "UK", "EU", "Ayak uzunluğu"],
    title: (v) => `Kadın ${v.w} numara erkekte kaç: US ${v.m}, UK ${v.uk}, EU ${v.euT}`,
    desc: (v) => `Kadın US ${v.w}, erkek US ${v.m} numaraya denk gelir (1.5 çıkarın); UK ${v.uk} ve EU ${v.euT}, yaklaşık ${v.cmT} cm ayak için. Düztaban için genişlik ve kalıp ipuçları da var.`,
    h1: (v) => `Kadın ${v.w} Ayakkabı Numarası Erkek Numarasında`,
    crumb: (v) => `Kadın ${v.w} erkek numarasında`,
    eyebrow: "Numara rehberi",
    lede: (v) => `Kadın ${v.w}, Amerikan (US) numaralandırmasında erkek ${v.m} numaradır. İngiliz (UK) sisteminde ${v.uk}, Avrupa (EU) sisteminde ${v.eu} numaraya karşılık gelir ve yaklaşık ${v.cm} cm (${v.inch} inç) uzunluğundaki bir ayağa uyar. Uzunluk aynıdır ama genişlik değil: aynı uzunluktaki erkek ayakkabısı daha geniş kalıplıdır.`,
    answerH2: (v) => `Kadın ${v.w}: erkek, UK ve EU karşılığı`,
    answerP: (v) => `US numaralarında kural 1.5 çıkarmaktır: kadın ${v.w} &minus; 1.5 = erkek ${v.m}. UK ve EU numaraları çoğu tabloda kadın ve erkek için aynıdır, bu yüzden kadın ${v.w} her iki durumda da UK ${v.uk} ve EU ${v.eu} olur.`,
    range: " EU'da iki sayı var, çünkü markalar bu uzunluğu farklı numaralara yuvarlar.",
    brandNote: "Bazı markalar, özellikle uniseks satılan spor ayakkabılar, 1.5 yerine 1 veya 2 fark kullanır. İlanda hem kadın hem erkek numarası yazıyorsa ilana güvenin.",
    nearbyH2: "Yakın numaralar",
    nearbyP: `Yarım US numara yaklaşık 4 mm ayak uzunluğuna denk gelir. Tam tablo <a href="/womens-to-mens-shoe-size-conversion/">kadın numarasını erkek numarasına çevirme</a> sayfasında, tüm sistemler yan yana <a href="/shoe-size-conversion-chart/">ayakkabı numara tablosunda</a>.`,
    smallH2: (v) => `Erkek ${v.m} numara bulunur mu?`,
    smallP1: (v) => `Yetişkin serilerde çoğu zaman bulunmaz. Birçok erkek modeli US 6 veya 7'den başlar, bu yüzden erkek ${v.m} genellikle aynı uzunlukta genç (youth) ${v.m}Y numarası olarak satılır. Çocuk ayakkabıları daha hafif vücutlar için yapılır ve genellikle daha az destek sunar; düztaban için destekli bir ayakkabıya kendi numaranızdaki kadın modeliyle başlamak genellikle daha iyidir.`,
    smallP2: (v) => `İstisna, EU numarasıyla satılan uniseks modellerdir; örneğin sabolar ve sandaletlerde EU ${v.eu} herkes için aynıdır. Genç numaralarını karşılaştırıyorsanız <a href="/kids-shoe-size-chart/">çocuk ayakkabı numara tablosuna</a> bakın.`,
    midH2: (v) => `${v.w} numara giyen kadınlar neden erkek ayakkabısına geçiyor`,
    midIntro: (v) => `Kadın ${v.w} her iki serinin ortasında yer alır, bu yüzden erkek modellerinin çoğunu ${v.m} numarada bulabilirsiniz. Yaygın nedenler:`,
    midLi: [
      `<strong>Genişlik.</strong> Erkek orta genişlik (D), kadın orta genişlikten (B) daha geniştir ve erkek modelleri daha sık 2E ve 4E genişlikte üretilir. Geniş veya düz tabanlı ayakta aranan çoğu zaman tam olarak budur. <a href="/shoe-width-chart/">Ayakkabı genişlik tablosuna</a> bakın.`,
      "<strong>Hacim.</strong> Erkek kalıplarında ayağın üstünde daha fazla yer vardır; kalın bir tabanlık veya ortez kullanıyorsanız bu işe yarar.",
      "<strong>Seçenek.</strong> Bazı stabilite ve iş ayakkabıları erkek numaralarında daha fazla renk veya genişlikte bulunur."
    ],
    midTrade: `Dezavantajı topuktur: erkek ayakkabısı dar bir topukta kayabilir. Topuk kilitli bağcık bağlama genellikle bunu çözer; <a href="/guides/how-to-lace-shoes-for-flat-feet/">düztaban için ayakkabı bağcığı nasıl bağlanır</a> sayfasına bakın.`,
    largeH2: (v) => `Büyük kadın numaraları: erkek ${v.m} neden daha kolay bulunur`,
    largeP: (v) => `Birçok kadın serisi 11 veya 12'de biter ve büyük numaralar ilk tükenir. Erkek ${v.m}, erkek serisinin en çok satan bölümündedir, bu yüzden genellikle stokta daha fazla model, renk ve genişlik bulursunuz.`,
    largeLi: [
      "Erkek orta genişlik (D), kadın ortadan (B) daha geniştir. Ayağınız darsa erkek versiyonu bol gelebilir; geniş veya düzse çoğu zaman daha iyi oturur.",
      "Erkek stabilite ayakkabıları 2E ve 4E genişlikte kadın modellerinden daha sık bulunur; hem uzunluk hem genişlik gerekiyorsa işe yarar.",
      "Ayakkabıyı kendi tabanlığınız veya ortezinizle deneyin; büyük numaralarda uzunluk hatası daha çok hissedilir."
    ],
    checkH2: "Sipariş vermeden önce kalıbı kontrol edin",
    checkLi: (v) => [
      `Ayağınızı akşam, ayakta, topuktan en uzun parmağa kadar ölçün. Kadın ${v.w} genellikle yaklaşık ${v.cm} cm uzunluğundaki bir ayağa uyar; gerisini <a href="/foot-length-to-shoe-size/">ayak uzunluğundan numara hesaplayıcı</a> yapar.`,
      "En uzun parmağın önünde yaklaşık bir başparmak genişliği (1–1.5 cm) boşluk bırakın.",
      "Tabanlık kullanıyorsanız ayakkabının kendi tabanlığını çıkarıp sizinkini koyun. Dar gelirse tam numara büyütmek yerine yarım numara büyük veya geniş kalıp deneyin.",
      "Kadın ve erkek numaraları arasında ilk kez geçiş yaparken ücretsiz iadesi olan bir mağazadan sipariş verin."
    ],
    disclaimer: "Numaralar dönüşümdür; markalar ve modeller farklılık gösterir. Bu genel bilgidir, tıbbi tavsiye değildir.",
    faq: (v) => [
      [`Kadın ${v.w} erkekte kaç numara?`, `US numaralandırmasında erkek ${v.m}. Kadın numarasından 1.5 çıkarın.`],
      [`Kadın ${v.w}, erkek ${v.m1} ile aynı mı?`, `Tam olarak değil. Çoğu marka 1.5 fark kullanır, yani kadın ${v.w} = erkek ${v.m}. Bazı uniseks spor ayakkabılar 1 numara fark kullanır; ilanı kontrol edin.`],
      [`Kadın ${v.w}, UK ve EU'da kaç numara?`, `UK ${v.uk} ve EU ${v.euT}. UK ve EU numaraları genellikle kadın ve erkek için aynıdır.`],
      ["Erkek ayakkabıları kadın ayakkabılarından daha mı geniş?", "Evet. Erkek orta genişlik (D), kadın orta genişlikten (B) daha geniştir ve erkek kalıpları genellikle daha hacimlidir. Bu, geniş veya düz tabanlı ayağa yardımcı olur, ancak dar topukta ayakkabı kayabilir."]
    ],
    jumpSmall: (v) => `Kadın ${v.w} civarında destekli ayakkabı mı arıyorsunuz? Önerilere git &darr;`,
    jumpOther: (v) => `Erkek ${v.m} numaraya mı geçiyorsunuz? Destekli modellere git &darr;`,
    shopSmall: (v) => `Kadın ${v.w} civarında destekli ayakkabılar`,
    shopOther: (v) => `Destekli modeller: erkek ${v.m} ve kadın ${v.w}`,
    all: "Geniş düztaban için en iyi ayakkabılar &rarr;"
  },

  zh: {
    guides: null, cmU: "厘米", inU: "英寸", men: "男款", women: "女款",
    cols: ["美码女款", "美码男款", "英码", "欧码", "脚长"],
    title: (v) => `女鞋${v.w}码换算男鞋：美码男${v.m}、英码${v.uk}、欧码${v.euT}`,
    desc: (v) => `美码女鞋${v.w}码相当于美码男鞋${v.m}码（减1.5），英码${v.uk}、欧码${v.euT}，对应约${v.cmT}厘米的脚长。另附扁平足的鞋宽与合脚建议。`,
    h1: (v) => `女鞋${v.w}码换算成男鞋尺码`,
    crumb: (v) => `女鞋${v.w}码换男鞋`,
    eyebrow: "尺码指南",
    lede: (v) => `美码女鞋${v.w}码等于美码男鞋${v.m}码。换成英码是${v.uk}码，欧码是${v.eu}码，对应约${v.cm}厘米（${v.inch}英寸）的脚长。长度相同，宽度却不同：同样长度的男鞋做得更宽。`,
    answerH2: (v) => `女鞋${v.w}码对应的男鞋、英码和欧码`,
    answerP: (v) => `美码的换算规则是减去1.5：女鞋${v.w} &minus; 1.5 = 男鞋${v.m}。大多数尺码表中英码和欧码男女通用，所以女鞋${v.w}码无论男女款都是英码${v.uk}、欧码${v.eu}。`,
    range: "欧码显示两个数字，是因为不同品牌会把这个脚长归到相邻的两个码。",
    brandNote: "有些品牌，尤其是标注男女同款的运动鞋，男女相差1码或2码，而不是1.5码。如果商品页同时标出男女尺码，以商品页为准。",
    nearbyH2: "相邻尺码",
    nearbyP: `美码每半码约相差4毫米脚长。完整换算表见<a href="/womens-to-mens-shoe-size-conversion/">女鞋换男鞋尺码</a>（英文），各尺码体系对照见<a href="/shoe-size-conversion-chart/">鞋码对照表</a>。`,
    smallH2: (v) => `能买到男鞋${v.m}码吗？`,
    smallP1: (v) => `成人款通常买不到。很多男鞋从美码6或7码起，所以男鞋${v.m}码一般以同样长度的大童码${v.m}Y出售。童鞋是为体重更轻的孩子设计的，支撑结构通常较弱；扁平足要找支撑型的鞋，一般从你尺码的女款开始更合适。`,
    smallP2: (v) => `例外是按欧码销售的男女同款，比如包头鞋（clogs）和凉鞋，欧码${v.eu}对所有人都一样。如果要对比童鞋尺码，请看<a href="/kids-shoe-size-chart/">儿童鞋码表</a>（英文）。`,
    midH2: (v) => `为什么穿${v.w}码的女性会改穿男鞋`,
    midIntro: (v) => `女鞋${v.w}码位于男女鞋尺码范围的中段，所以大部分男款都有${v.m}码。常见原因：`,
    midLi: [
      `<strong>鞋宽。</strong>男鞋标准宽度（D）比女鞋标准宽度（B）更宽，男款也更常有2E和4E加宽版。脚宽或扁平足时，多出来的空间往往正是你需要的。见<a href="/shoe-width-chart/">鞋宽对照表</a>（英文）。`,
      "<strong>鞋内空间。</strong>男鞋楦头通常在脚背上方留有更多空间，适合垫厚鞋垫或矫形鞋垫。",
      "<strong>选择更多。</strong>一些稳定型跑鞋和工作鞋的男款有更多颜色或宽度可选。"
    ],
    midTrade: `缺点在脚跟：脚跟较窄时，男鞋可能会掉跟。用“锁跟”系鞋带法通常可以解决，见<a href="/guides/how-to-lace-shoes-for-flat-feet/">扁平足怎么系鞋带</a>（英文）。`,
    largeH2: (v) => `女鞋大码：为什么男鞋${v.m}码更好买`,
    largeP: (v) => `很多女鞋只做到11或12码，大码也最先断货。男鞋${v.m}码正处在男鞋最畅销的尺码段，所以通常有更多款式、颜色和宽度有货。`,
    largeLi: [
      "男鞋标准宽度（D）比女鞋（B）宽。脚窄的话，男款可能偏松；脚宽或扁平足的话，往往更合脚。",
      "男款稳定型跑鞋比女款更常有2E和4E宽度，长度和宽度都需要时更有帮助。",
      "试穿时放入你自己的鞋垫或矫形鞋垫，大码鞋的长度误差感觉更明显。"
    ],
    checkH2: "下单前先确认是否合脚",
    checkLi: (v) => [
      `傍晚站立测量脚长，从脚跟量到最长的脚趾。女鞋${v.w}码通常适合约${v.cm}厘米的脚；其余的交给<a href="/foot-length-to-shoe-size/">脚长换算鞋码计算器</a>（英文）。`,
      "最长的脚趾前留出约一指宽（1–1.5厘米）。",
      "如果你用自己的鞋垫，取出鞋子原配鞋垫再放入自己的。如果变紧，选大半码或加宽款，而不是大一整码。",
      "第一次在男女尺码之间换购时，选择支持免费退货的商店。"
    ],
    disclaimer: "尺码为换算值，不同品牌和型号会有差异。本文为一般信息，不构成医疗建议。",
    faq: (v) => [
      [`女鞋${v.w}码是男鞋几码？`, `美码男鞋${v.m}码。女鞋尺码减去1.5即可。`],
      [`女鞋${v.w}码等于男鞋${v.m1}码吗？`, `不完全是。大多数品牌男女相差1.5码，所以女鞋${v.w}码是男鞋${v.m}码。少数男女同款运动鞋相差1码，请查看商品页。`],
      [`女鞋${v.w}码是英码和欧码几码？`, `英码${v.uk}，欧码${v.euT}。英码和欧码通常男女通用。`],
      ["男鞋比女鞋宽吗？", "是的。男鞋标准宽度（D）比女鞋标准宽度（B）更宽，男鞋楦头通常也更饱满。这对脚宽或扁平足有帮助，但脚跟窄的话可能会掉跟。"]
    ],
    jumpSmall: (v) => `想找女鞋${v.w}码左右的支撑型鞋？查看推荐 &darr;`,
    jumpOther: (v) => `准备改穿男鞋${v.m}码？查看支撑型推荐 &darr;`,
    shopSmall: (v) => `女鞋${v.w}码左右的支撑型鞋`,
    shopOther: (v) => `支撑型推荐：男鞋${v.m}码与女鞋${v.w}码`,
    all: "宽脚扁平足最佳鞋款（英文）&rarr;"
  }
};
