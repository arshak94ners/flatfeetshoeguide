/*
 * Batch 13: one page per UK size (4-13, half sizes) in English, Russian and
 * Ukrainian, like the EU size pages. Bing shows searches such as "uk 8 размер"
 * and "size 14 in england". Numbers are the US-to-EU table on
 * /shoe-size-conversion-chart/: UK = US men's - 1 = US women's - 2.5, EU from
 * the men's column, foot length from the main chart.
 */
"use strict";

const { table } = require("./reference-tables");
const DATE = "2026-12-22";

// US men's -> men's EU (US to EU table of the main chart)
const MEN_EU = { 5: "37", 5.5: "37–38", 6: "38", 6.5: "39", 7: "39–40", 7.5: "40", 8: "41", 8.5: "42", 9: "42", 9.5: "43", 10: "43", 10.5: "44", 11: "45", 11.5: "45", 12: "46", 12.5: "46–47", 13: "47", 13.5: "48", 14: "48–49", 14.5: "49" };
const CM = { 37: 23.5, 38: 24.5, 39: 25, 40: 25.5, 41: 26.5, 42: 27, 43: 27.5, 44: 28.5, 45: 29, 46: 29.5, 47: 30.5, 48: 31, 49: 31.5 };
const SIZES = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13];

const slug = (u) => String(u).replace(".", "-");
const href = (u) => `/guides/uk-${slug(u)}-shoe-size-in-us-and-eu/`;
const nd = (s) => String(s).replace("–", "&ndash;");
const cmFor = (eu) => eu.split("–").map((e) => CM[e]).join("–");
const euLinks = (eu) => eu.split("–").map((e) => `<a href="/guides/eu-${e}-shoe-size-in-cm/">${e}</a>`).join("&ndash;");
const P = (s) => `        <p>${s}</p>`;
const UL = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;

function row(u) {
  const m = u + 1, w = u + 2.5, eu = MEN_EU[m];
  return { u, m, w: w <= 14.5 ? w : null, eu, cm: cmFor(eu) };
}

const T = {
  en: {
    guides: "Guides", cm: "cm", none: "&mdash;",
    cols: ["UK", "US men's", "US women's", "EU", "Foot length"],
    title: (r) => r.w ? `UK ${r.u} Shoe Size in US & EU: Men's ${r.m}, Women's ${r.w}, EU ${r.eu}` : `UK ${r.u} Shoe Size in US & EU: Men's ${r.m}, EU ${r.eu} (${r.cm} cm)`,
    desc: (r) => `UK ${r.u} is US men's ${r.m}${r.w ? `, US women's ${r.w}` : ""} and EU ${r.eu}, for a foot about ${r.cm} cm long. Nearby sizes, how UK sizing works and fit tips for flat feet.`,
    h1: (r) => `UK ${r.u} Shoe Size in US and EU`,
    crumb: (r) => `UK ${r.u} in US and EU`,
    eyebrow: "Size guide",
    lede: (r) => `UK ${r.u} is a US men's ${r.m}${r.w ? ` and a US women's ${r.w}` : ""}. In EU sizing it is ${nd(r.eu)}, for a foot about ${nd(r.cm)} cm long.`,
    answerH2: (r) => `UK ${r.u} in US, EU and cm`,
    answerP: (r) => `UK sizes run one below US men's and 2.5 below US women's: UK ${r.u} + 1 = US men's ${r.m}${r.w ? `, and UK ${r.u} + 2.5 = US women's ${r.w}` : ""}. Some brands use a 2-size gap for women's, so a women's UK ${r.u} can also be listed as US ${r.u + 2}.`,
    range: " EU shows two numbers because UK and EU steps don't line up and brands round to either size.",
    noWomen: (r) => ` Women's lines rarely go up to US ${r.u + 2.5}, so women with a UK ${r.u} foot usually buy men's or unisex shoes.`,
    nearbyH2: "Nearby sizes",
    nearbyP: `Every system side by side is on the <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>.`,
    howH2: "How UK sizes work",
    howP: [
      "UK and US sizes both go up a third of an inch (about 8.5 mm) per full size; they just start counting at different points. That is why the gap to US men's is always one size.",
      "EU sizes go up two-thirds of a centimeter (about 6.7 mm) per size, so EU and UK don't line up one to one. Some UK sizes fall between two EU sizes, and brands round differently.",
      "UK sizes are usually the same for men and women. Some brands, Nike among them, use one unisex UK scale; a few UK brands label women's half a size differently, so check the listing."
    ],
    checkH2: "Check the fit before you order",
    checkLi: (r) => [
      `Measure your foot in the evening, standing, heel to longest toe. UK ${r.u} usually fits a foot of about ${nd(r.cm)} cm; the <a href="/foot-length-to-shoe-size/">foot length to shoe size calculator</a> does the rest.`,
      "Leave about a thumb's width (1 to 1.5 cm) in front of your longest toe.",
      `If your feet are wide or flat, size up in width (2E, 4E) rather than length. See the <a href="/shoe-width-chart/">shoe width chart</a>.`
    ],
    disclaimer: "Sizes are conversions; brands and models differ. This is general information, not medical advice.",
    faq: (r) => [
      [`What is UK ${r.u} in US sizes?`, `US men's ${r.m}${r.w ? ` and US women's ${r.w}` : ""}. Add 1 for men's and 2.5 for women's.`],
      [`What is UK ${r.u} in EU sizes?`, `EU ${r.eu}. UK and EU steps differ, so check the brand's own chart when a size falls between two EU numbers.`],
      [`How long is a UK ${r.u} foot in cm?`, `About ${r.cm} cm, heel to longest toe. Buy shoes with roughly 1 to 1.5 cm of room in front of that.`],
      [`Is UK ${r.u} the same for men and women?`, `Usually yes in UK sizing. The difference shows up only in US sizes, where women's is 1.5 higher than men's.`]
    ],
    jump: "Jump to supportive picks &darr;",
    shopH2: (r) => `Supportive picks around UK ${r.u}`,
    men: "men's", women: "women's",
    all: "Best shoes for flat feet &rarr;"
  },
  ru: {
    guides: "Руководства", cm: "см", none: "&mdash;",
    cols: ["UK", "US муж.", "US жен.", "EU", "Стопа, см"],
    title: (r) => `${r.u} UK размер: US муж. ${r.m}${r.w ? `, жен. ${r.w}` : ""}, EU ${r.eu}, ${r.cm} см`,
    desc: (r) => `UK ${r.u} — это US муж. ${r.m}${r.w ? `, US жен. ${r.w}` : ""} и EU ${r.eu}, для стопы около ${r.cm} см. Соседние размеры, как устроена шкала UK и советы по посадке при плоскостопии.`,
    h1: (r) => `${r.u} UK размер обуви: US, EU и длина стопы`,
    crumb: (r) => `UK ${r.u}: US и EU`,
    eyebrow: "Размеры",
    lede: (r) => `UK ${r.u} — это мужской US ${r.m}${r.w ? ` и женский US ${r.w}` : ""}. По европейской шкале (EU) это ${nd(r.eu)}, для стопы длиной около ${nd(r.cm)} см.`,
    answerH2: (r) => `UK ${r.u} в US, EU и сантиметрах`,
    answerP: (r) => `Размер UK на 1 меньше мужского US и на 2.5 меньше женского US: UK ${r.u} + 1 = мужской US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = женский US ${r.w}` : ""}. Некоторые бренды для женской обуви используют разницу 2, поэтому женский UK ${r.u} может быть указан как US ${r.u + 2}.`,
    range: " В EU два числа: шаги UK и EU не совпадают, и бренды округляют в разные стороны.",
    noWomen: (r) => ` Женские линейки редко доходят до US ${r.u + 2.5}, поэтому женщинам с такой стопой обычно подходит мужская или унисекс-обувь.`,
    nearbyH2: "Соседние размеры",
    nearbyP: `Все системы рядом — в <a href="/shoe-size-conversion-chart/">таблице размеров обуви</a>.`,
    howH2: "Как устроены размеры UK",
    howP: [
      "Размеры UK и US растут на треть дюйма (около 8.5 мм) за целый размер, просто отсчёт начинается с разных точек. Поэтому разница с мужским US всегда один размер.",
      "Размеры EU растут на две трети сантиметра (около 6.7 мм), поэтому EU и UK не совпадают один к одному. Некоторые размеры UK попадают между двумя EU, и бренды округляют по-разному.",
      "Размеры UK обычно одинаковы для мужчин и женщин. Некоторые бренды, например Nike, используют одну унисекс-шкалу UK; отдельные британские бренды сдвигают женские размеры на полразмера, поэтому смотрите карточку товара."
    ],
    checkH2: "Проверьте посадку перед заказом",
    checkLi: (r) => [
      `Измерьте стопу вечером, стоя, от пятки до самого длинного пальца. UK ${r.u} обычно подходит для стопы около ${nd(r.cm)} см; остальное посчитает <a href="/foot-length-to-shoe-size/">калькулятор размера по длине стопы</a>.`,
      "Оставьте запас примерно в ширину большого пальца (1–1.5 см) перед самым длинным пальцем.",
      `При широкой стопе или плоскостопии увеличивайте полноту (2E, 4E), а не длину. См. <a href="/shoe-width-chart/">таблицу полноты обуви</a>.`
    ],
    disclaimer: "Размеры — это пересчёт; бренды и модели отличаются. Это общая информация, а не медицинская рекомендация.",
    faq: (r) => [
      [`Какой размер US у UK ${r.u}?`, `Мужской US ${r.m}${r.w ? ` и женский US ${r.w}` : ""}. Прибавьте 1 для мужской обуви и 2.5 для женской.`],
      [`Какой размер EU у UK ${r.u}?`, `EU ${r.eu}. Шаги UK и EU различаются, поэтому, если размер попадает между двумя числами EU, смотрите таблицу бренда.`],
      [`UK ${r.u} — это сколько сантиметров?`, `Около ${r.cm} см от пятки до самого длинного пальца. Обувь берите с запасом примерно 1–1.5 см.`],
      [`UK ${r.u} одинаков для мужчин и женщин?`, `Обычно да. Разница есть только в размерах US, где женский на 1.5 больше мужского.`]
    ],
    jump: "К поддерживающим моделям &darr;",
    shopH2: (r) => `Поддерживающие модели около UK ${r.u}`,
    men: "муж.", women: "жен.",
    all: "Лучшая обувь при плоскостопии &rarr;"
  },
  uk: {
    guides: "Гіди", cm: "см", none: "&mdash;",
    cols: ["UK", "US чол.", "US жін.", "EU", "Стопа, см"],
    title: (r) => `${r.u} UK розмір: US чол. ${r.m}${r.w ? `, жін. ${r.w}` : ""}, EU ${r.eu}, ${r.cm} см`,
    desc: (r) => `UK ${r.u} — це US чол. ${r.m}${r.w ? `, US жін. ${r.w}` : ""} і EU ${r.eu}, для стопи близько ${r.cm} см. Сусідні розміри, як працює шкала UK і поради щодо посадки при плоскостопості.`,
    h1: (r) => `${r.u} UK розмір взуття: US, EU і довжина стопи`,
    crumb: (r) => `UK ${r.u}: US і EU`,
    eyebrow: "Розміри",
    lede: (r) => `UK ${r.u} — це чоловічий US ${r.m}${r.w ? ` і жіночий US ${r.w}` : ""}. За європейською шкалою (EU) це ${nd(r.eu)}, для стопи довжиною близько ${nd(r.cm)} см.`,
    answerH2: (r) => `UK ${r.u} в US, EU і сантиметрах`,
    answerP: (r) => `Розмір UK на 1 менший за чоловічий US і на 2.5 менший за жіночий US: UK ${r.u} + 1 = чоловічий US ${r.m}${r.w ? `, UK ${r.u} + 2.5 = жіночий US ${r.w}` : ""}. Деякі бренди для жіночого взуття використовують різницю 2, тож жіночий UK ${r.u} може бути вказаний як US ${r.u + 2}.`,
    range: " В EU два числа: кроки UK і EU не збігаються, і бренди округлюють у різні боки.",
    noWomen: (r) => ` Жіночі лінійки рідко доходять до US ${r.u + 2.5}, тому жінкам із такою стопою зазвичай підходить чоловіче або унісекс-взуття.`,
    nearbyH2: "Сусідні розміри",
    nearbyP: `Усі системи поруч — у <a href="/shoe-size-conversion-chart/">таблиці розмірів взуття</a>.`,
    howH2: "Як працюють розміри UK",
    howP: [
      "Розміри UK і US зростають на третину дюйма (близько 8.5 мм) за цілий розмір, просто відлік починається з різних точок. Тому різниця з чоловічим US завжди один розмір.",
      "Розміри EU зростають на дві третини сантиметра (близько 6.7 мм), тож EU і UK не збігаються один до одного. Деякі розміри UK потрапляють між двома EU, і бренди округлюють по-різному.",
      "Розміри UK зазвичай однакові для чоловіків і жінок. Деякі бренди, як-от Nike, використовують одну унісекс-шкалу UK; окремі британські бренди зсувають жіночі розміри на пів розміру, тож дивіться картку товару."
    ],
    checkH2: "Перевірте посадку перед замовленням",
    checkLi: (r) => [
      `Виміряйте стопу ввечері, стоячи, від п'яти до найдовшого пальця. UK ${r.u} зазвичай підходить для стопи близько ${nd(r.cm)} см; решту порахує <a href="/foot-length-to-shoe-size/">калькулятор розміру за довжиною стопи</a>.`,
      "Залиште запас приблизно в ширину великого пальця (1–1.5 см) перед найдовшим пальцем.",
      `При широкій стопі чи плоскостопості збільшуйте повноту (2E, 4E), а не довжину. Див. <a href="/shoe-width-chart/">таблицю повноти взуття</a>.`
    ],
    disclaimer: "Розміри — це перерахунок; бренди й моделі відрізняються. Це загальна інформація, а не медична порада.",
    faq: (r) => [
      [`Який розмір US у UK ${r.u}?`, `Чоловічий US ${r.m}${r.w ? ` і жіночий US ${r.w}` : ""}. Додайте 1 для чоловічого взуття і 2.5 для жіночого.`],
      [`Який розмір EU у UK ${r.u}?`, `EU ${r.eu}. Кроки UK і EU різняться, тож якщо розмір потрапляє між двома числами EU, дивіться таблицю бренду.`],
      [`UK ${r.u} — це скільки сантиметрів?`, `Близько ${r.cm} см від п'яти до найдовшого пальця. Взуття беріть із запасом приблизно 1–1.5 см.`],
      [`UK ${r.u} однаковий для чоловіків і жінок?`, `Зазвичай так. Різниця є лише в розмірах US, де жіночий на 1.5 більший за чоловічий.`]
    ],
    jump: "До підтримувальних моделей &darr;",
    shopH2: (r) => `Підтримувальні моделі біля UK ${r.u}`,
    men: "чол.", women: "жін.",
    all: "Найкраще взуття при плоскостопості &rarr;"
  }
};

Object.assign(T, require("./uk-size-i18n"));
const LANGS = ["en", "ru", "uk", "hy", "kk", "uz", "hi", "ka", "pt-br", "tr", "zh"];

function page(u, lang) {
  const t = T[lang], r = row(u);
  const cells = (x, bold) => {
    const c = [x.u, x.m, x.w ?? t.none, euLinks(x.eu), `${nd(x.cm)} ${t.cm}`];
    if (x.u !== u) c[0] = `<a href="${href(x.u)}">${x.u}</a>`;
    return bold ? c.map((v) => `<strong>${v}</strong>`) : c;
  };
  const near = SIZES.filter((s) => Math.abs(s - u) <= 1).map((s) => cells(row(s), s === u));
  const lab = (model, sex) => `${model} (${t[sex]})`;
  const ids = [["brooksAdrenaline", "Brooks Adrenaline GTS"], ["brooksArielGts24", lab("Brooks Ariel GTS 24", "women")], ["hokaGaviota5Men", lab("HOKA Gaviota 5", "men")], ["hokaGaviota5Women", lab("HOKA Gaviota 5", "women")], ["superfeetBlue", "Superfeet Blue"]];
  const pre = lang === "en" ? "" : `${lang}/`;
  return {
    lang,
    path: `${pre}guides/uk-${slug(u)}-shoe-size-in-us-and-eu`,
    crumbs: t.guides ? [{ name: t.guides, path: `${pre}guides/` }] : [],
    crumbName: t.crumb(r),
    date: DATE,
    title: t.title(r),
    description: t.desc(r),
    eyebrow: t.eyebrow,
    h1: t.h1(r),
    lede: t.lede(r),
    sections: [
      { id: "answer", h2: t.answerH2(r), html: `${table(t.cols, [cells(r, true)])}\n${P(t.answerP(r) + (r.eu.includes("–") ? t.range : "") + (r.w ? "" : t.noWomen(r)))}` },
      { id: "nearby", h2: t.nearbyH2, html: `${table(t.cols, near)}\n${P(t.nearbyP)}` },
      { id: "how", h2: t.howH2, html: t.howP.map(P).join("\n") },
      { id: "check", h2: t.checkH2, html: `${UL(t.checkLi(r))}\n${P(t.disclaimer)}` }
    ],
    jump: t.jump,
    shop: { h2: t.shopH2(r), ids, all: ["/best-shoes-for-flat-feet/", t.all] },
    faq: t.faq(r).map(([q, a]) => ({ q, a }))
  };
}

const PAGES = LANGS.flatMap((lang) => SIZES.map((u) => page(u, lang)));
module.exports = { PAGES, SIZES, LANGS, href };
