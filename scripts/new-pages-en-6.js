/*
 * Batch 6: one page per EU shoe size (35-50 except 45, which has its own longer
 * page in new-pages-en-5.js), in English and Russian. Built from Bing Webmaster
 * Tools data (Dec 2026): single-size queries such as "size 35 in us", "size 47 in uk"
 * and "euro size 45 in uk" were the site's biggest Bing impressions and Copilot citations.
 * Numbers are the rows of /shoe-size-conversion-chart/ so pages and chart always agree.
 */
"use strict";

const { table } = require("./reference-tables");
const DATE = "2026-12-12";

// EU: [US men's, US women's, UK, foot length in cm]  (from the site's size chart)
const DATA = {
  35: ["3.5", "5", "2.5", 22.5], 36: ["4.5", "6", "3.5", 23], 37: ["5", "6.5", "4", 23.5],
  38: ["6", "7.5", "5", 24.5], 39: ["6.5", "8", "5.5", 25], 40: ["7.5", "9", "6.5", 25.5],
  41: ["8", "9.5", "7", 26.5], 42: ["8.5–9", "10–10.5", "7.5–8", 27], 43: ["9.5–10", "11–11.5", "8.5–9", 27.5],
  44: ["10.5", "12", "9.5", 28.5], 45: ["11–11.5", "12.5–13", "10–10.5", 29], 46: ["12", "13.5", "11", 29.5],
  47: ["13", "14.5", "12", 30.5], 48: ["13.5", "—", "12.5", 31], 49: ["14.5", "—", "13.5", 31.5], 50: ["15.5", "—", "14.5", 32.5]
};
const SIZES = Object.keys(DATA).map(Number);

const T = {
  en: {
    dec: (s) => s, cm: "cm", inch: "in", unit: (n) => `${n}`,
    path: (n) => `guides/eu-${n}-shoe-size-in-cm`,
    crumbs: [{ name: "Guides", path: "guides/" }],
    cols: ["EU", "US men's", "US women's", "UK", "Foot length"],
    shopH2: (n) => `Check current prices near EU ${n}`,
  },
  ru: {
    dec: (s) => String(s).replace(".", ","), cm: "см", inch: "дюйма",
    path: (n) => `ru/guides/eu-${n}-shoe-size-in-cm`,
    crumbs: [{ name: "Руководства", path: "ru/guides/" }],
    cols: ["EU", "US муж.", "US жен.", "UK", "Длина стопы"],
    shopH2: (n) => `Цены сейчас: около EU ${n}`,
  }
};

const P = (s) => `        <p>${s}</p>`;
const UL = (items) => `        <ul>\n${items.map((i) => `          <li>${i}</li>`).join("\n")}\n        </ul>`;
const n1 = (x, lang) => (lang === "ru" ? String(Math.round(x * 10) / 10).replace(".", ",") : String(Math.round(x * 10) / 10));

function group(n) { return n <= 37 ? "small" : n <= 42 ? "mid" : n <= 47 ? "large" : "xl"; }

function shopFor(n, lang) {
  const en = lang === "en";
  const W = [["brooksArielGts24", "Brooks Ariel GTS 24"], ["hokaGaviota5Women", "HOKA Gaviota 5"], ["asicsGt2000Women", "ASICS GT-2000 14"]].map(([i, l]) => [i, en ? `${l} (women's)` : `${l} (женские)`]);
  const M = [["brooksBeastGts24", "Brooks Beast GTS 24"], ["hokaGaviota5Men", "HOKA Gaviota 5"], ["asicsGt2000Men", "ASICS GT-2000 14"]].map(([i, l]) => [i, en ? `${l} (men's)` : `${l} (мужские)`]);
  const SF = ["superfeetBlue", en ? "Superfeet Blue insoles" : "Стельки Superfeet Blue"];
  const g = group(n);
  if (g === "small") return [...W, SF];
  if (g === "mid") return [...W, ["sauconyHurricane25Women", en ? "Saucony Hurricane 25 (women's)" : "Saucony Hurricane 25 (женские)"], M[2], SF];
  return [...M, SF];
}

function page(n, lang) {
  const t = T[lang], en = lang === "en";
  const [um, uw, uk, len] = DATA[n];
  const inch = len / 2.54, last = (n * 2) / 3, mm = Math.round(len * 10);
  const d = t.dec, g = group(n);
  const nums = {
    um: d(um), uw: d(uw), uk: d(uk), len: n1(len, lang), inch: n1(inch, lang), last: n1(last, lang), mm
  };
  const womenNone = uw === "—";
  const who = en
    ? { small: "EU 35 to 37 is a small adult size. It is typically a women's size, and it also overlaps with large children's sizes, so check the kids' chart if you are buying for a young person.",
        mid: "EU 38 to 42 is the most common adult range. It covers many women's sizes and the smaller end of men's sizes.",
        large: "EU 43 to 47 is the typical men's range. For women who wear this size, men's models are usually easier to find, because few women's styles are made this large.",
        xl: "EU 48 to 50 is a large and extra-large size. Few women's styles go this high, and selection is smaller, so check stock and returns before you order." }[g]
    : { small: "EU 35–37 — это небольшой взрослый размер. Обычно он женский, а также пересекается с размерами подростков, поэтому для ребёнка сверьтесь с детской таблицей.",
        mid: "EU 38–42 — самый частый взрослый диапазон: многие женские размеры и меньшие мужские.",
        large: "EU 43–47 — типичный мужской диапазон. Женщинам с таким размером обычно проще найти мужские модели: женских так больших размеров выпускают мало.",
        xl: "EU 48–50 — большие размеры. Женских моделей почти нет, а выбор меньше, поэтому перед заказом проверьте наличие и условия возврата." }[g];

  const neigh = SIZES.filter((s) => Math.abs(s - n) <= 2).map((s) => {
    const [a, b, c, l] = DATA[s];
    const label = s === n ? `<strong>${s}</strong>` : `<a href="/guides/eu-${s}-shoe-size-in-cm/">${s}</a>`;
    const w = (x) => (s === n ? `<strong>${d(x)}</strong>` : d(x));
    return [label, w(a), w(b), w(c), s === n ? `<strong>${n1(l, lang)} ${t.cm}</strong>` : `${n1(l, lang)} ${t.cm}`];
  });
  const rows = [[`<strong>${n}</strong>`, `<strong>${nums.um}</strong>`, `<strong>${nums.uw}</strong>`, `<strong>${nums.uk}</strong>`, `<strong>${nums.len} ${t.cm} (${nums.inch} ${t.inch})</strong>`]];
  // in neighbors, EU 45 links to its long page (same URL pattern) — pattern already matches.
  const others = SIZES.filter((s) => s !== n).map((s) => `<a href="/guides/eu-${s}-shoe-size-in-cm/">EU ${s}</a>`).join(" · ");

  const title = en ? `EU ${n} Shoe Size in CM, US and UK (Men's and Women's)` : `${n} EU размер обуви в см: US, UK и длина стопы`;
  const description = en
    ? `EU ${n} shoe size in cm, US and UK: foot length ${nums.len} cm (${nums.inch} in), US men's ${um}, US women's ${womenNone ? "not usually made" : uw}, UK ${uk}. Fit tips for flat or wide feet.`
    : `${n} EU размер в см: длина стопы ${nums.len} см, US мужской ${nums.um}, US женский ${womenNone ? "обычно не выпускают" : nums.uw}, UK ${nums.uk}. Советы по посадке при плоскостопии.`;
  const h1 = en ? `EU ${n} Shoe Size in CM, US and UK` : `${n} EU размер обуви в см, US и UK`;
  const lede = en
    ? `EU size ${n} fits a foot about ${nums.len} cm (${nums.inch} in) long. In US sizing that is a men's ${um}${womenNone ? "" : ` or a women's ${uw}`}, and in UK sizing it is a ${uk}. The shoe is longer than the foot, about ${nums.last} cm inside, so your toes have room. If you have flat or wide feet, width and insole space matter as much as length.`
    : `Европейский размер ${n} подходит стопе длиной около ${nums.len} см (${nums.inch} дюйма). В американской системе это мужской ${nums.um}${womenNone ? "" : ` или женский ${nums.uw}`}, в британской — ${nums.uk}. Обувь внутри длиннее стопы, примерно ${nums.last} см, чтобы пальцам хватало места. При плоскостопии или широкой стопе ширина и место для стельки важны не меньше длины.`;

  const sections = en ? [
    { id: "answer", h2: `EU ${n} in cm, US and UK at a glance`, html:
`${table(t.cols, rows)}
${P(`These are the same numbers as our <a href="/shoe-size-conversion-chart/">shoe size conversion chart</a>. Brands do not agree on one conversion, so ${/–/.test(um) ? "the ranges above reflect half-size differences between brands" : "expect the fit to differ by about half a size between brands"}.${womenNone ? " US women's sizes are generally not produced this large, which is why that cell is blank rather than guessed." : ""}`)}
${UL([
  `<strong>Foot length:</strong> about ${nums.len} cm (${nums.mm} mm, ${nums.inch} in), measured from the heel to the longest toe.`,
  `<strong>Inside length of the shoe:</strong> about ${nums.last} cm. European sizes are based on the shoe last in 'Paris points', where one size step is 2/3 of a centimeter, so ${n} &times; 2/3 = ${nums.last} cm.`,
  `<strong>Room in front of the toes:</strong> a thumb's width, about 1 to 1.5 cm.`
])}` },
    { id: "who", h2: `Who wears EU ${n}?`, html: `${P(who)}
${P(`If you are converting from men's to women's or the other way, see <a href="/womens-to-mens-shoe-size-conversion/">women's to men's size conversion</a>.`)}` },
    { id: "neighbors", h2: `EU ${n} compared with nearby sizes`, html: `${table(t.cols, neigh)}
${P(`One EU size is about 0.5 to 1 cm of foot length, so a size either side can feel quite different. Click a size for its own page, or see the full <a href="/shoe-size-conversion-chart/">chart from EU 35 to 50</a>.`)}` },
    { id: "measure", h2: "Check that EU " + n + " really is your size", html:
`${UL([
  "Measure in the evening, standing, with your weight on the foot.",
  "Trace the foot and measure from the heel to the longest toe. It is not always the big toe.",
  "Measure both feet and use the larger one.",
  `Compare with ${nums.len} cm in the table, then add a thumb's width for the shoe.`,
  `Use our <a href="/foot-length-to-shoe-size/">foot length to shoe size calculator</a>, or follow <a href="/guides/how-to-measure-your-feet/">how to measure your feet</a>.`
])}` },
    { id: "flat", h2: "Flat feet, width and insoles", html:
`${P("A flat or low arch lets the foot spread and lengthen under load, so measure while standing. Three things matter beyond length:")}
${UL([
  `<strong>Width.</strong> If standard widths pinch, look for a wide fit rather than a longer size. See the <a href="/shoe-width-chart/">shoe width chart</a> and <a href="/best-shoes-for-wide-flat-feet/">best shoes for wide flat feet</a>.`,
  `<strong>Insoles.</strong> If you use an orthotic or an insole such as the Superfeet Blue, take out the shoe's own insole first. If it gets tight, try a half size up.`,
  `<strong>Support.</strong> Many people with flat feet start with a stability shoe; see <a href="/guides/stability-vs-neutral-vs-motion-control/">stability vs. neutral vs. motion control</a>.`
])}
${P("Sizes are conversions and approximations; brands and models differ. This is general information, not medical advice.")}` },
    { id: "more", h2: "Other EU sizes", html: `${P(others)}` }
  ] : [
    { id: "answer", h2: `EU ${n} в см, US и UK`, html:
`${table(t.cols, rows)}
${P(`Эти значения совпадают с нашей <a href="/shoe-size-conversion-chart/">таблицей размеров обуви</a>. Единой конверсии у брендов нет, поэтому посадка может отличаться примерно на полразмера.${womenNone ? " Женские размеры US такой величины обычно не выпускают, поэтому ячейка пуста, а не угадана." : ""}`)}
${UL([
  `<strong>Длина стопы:</strong> около ${nums.len} см (${nums.mm} мм), от пятки до самого длинного пальца.`,
  `<strong>Внутренняя длина обуви:</strong> около ${nums.last} см. Европейский размер считается по длине колодки в «парижских стежках»: один размер равен 2/3 см, то есть ${n} &times; 2/3 = ${nums.last} см.`,
  `<strong>Запас перед пальцами:</strong> примерно ширина большого пальца, 1&ndash;1,5 см.`
])}` },
    { id: "who", h2: `Кто носит EU ${n}?`, html: `${P(who)}
${P(`Перевести женский размер в мужской и наоборот поможет <a href="/womens-to-mens-shoe-size-conversion/">перевод женских размеров в мужские</a>.`)}` },
    { id: "neighbors", h2: `EU ${n} и соседние размеры`, html: `${table(t.cols, neigh)}
${P(`Один размер EU — это примерно 0,5&ndash;1 см длины стопы, поэтому соседний размер может сидеть заметно иначе. Нажмите на размер, чтобы открыть его страницу, или смотрите полную <a href="/shoe-size-conversion-chart/">таблицу EU 35&ndash;50</a>.`)}` },
    { id: "measure", h2: `Как проверить, что EU ${n} — ваш размер`, html:
`${UL([
  "Измеряйте вечером, стоя, с нагрузкой на ногу.",
  "Обведите стопу и измерьте от пятки до самого длинного пальца; он не всегда большой.",
  "Измерьте обе стопы и берите большую.",
  `Сравните с ${nums.len} см в таблице и добавьте запас примерно в ширину большого пальца.`,
  `Воспользуйтесь <a href="/foot-length-to-shoe-size/">калькулятором размера по длине стопы</a> или руководством <a href="/guides/how-to-measure-your-feet/">как измерить стопу</a>.`
])}` },
    { id: "flat", h2: "Плоскостопие, ширина и стельки", html:
`${P("При плоском своде стопа под нагрузкой удлиняется и расширяется, поэтому измеряйте её стоя. Кроме длины важны три вещи:")}
${UL([
  `<strong>Ширина.</strong> Если стандартная полнота жмёт, ищите широкую, а не больший размер. См. <a href="/shoe-width-chart/">таблицу ширины обуви</a> и <a href="/best-shoes-for-wide-flat-feet/">лучшую обувь для широкой стопы при плоскостопии</a>.`,
  `<strong>Стельки.</strong> Если вы носите ортопедическую стельку, например Superfeet Blue, сначала выньте штатную. Если стало тесно — попробуйте на полразмера больше.`,
  `<strong>Поддержка.</strong> Многие при плоскостопии начинают со стабильной (stability) обуви; см. <a href="/guides/stability-vs-neutral-vs-motion-control/">stability, neutral и motion control: в чём разница</a>.`
])}
${P("Размеры — это конверсии и приблизительные значения; бренды и модели отличаются. Это общая информация, а не медицинская консультация.")}` },
    { id: "more", h2: "Другие размеры EU", html: `${P(others)}` }
  ];

  const faq = en ? [
    { q: `What is EU ${n} in cm?`, a: `EU ${n} fits a foot about ${nums.len} cm (${nums.inch} in) long. The shoe is about ${nums.last} cm long inside.` },
    { q: `What is EU ${n} in US sizes?`, a: womenNone ? `US men's ${um}. US women's sizes are generally not made this large.` : `US men's ${um} and US women's ${uw}. Brands differ by about half a size.` },
    { q: `What is EU ${n} in UK sizes?`, a: `UK ${uk}.` },
    { q: "Is EU size the same as foot length in cm?", a: "No. EU sizes describe the length of the shoe last in Paris points, not the foot. The shoe is longer than the foot it fits." },
    { q: "Should I size up with flat feet or insoles?", a: "Often a half size up or a wide width, if the shoe feels tight with your insole in. Remove the shoe's own insole first." }
  ] : [
    { q: `${n} EU размер — сколько это в см?`, a: `EU ${n} подходит стопе длиной около ${nums.len} см (${nums.inch} дюйма). Обувь внутри — около ${nums.last} см.` },
    { q: `Какой это размер в US?`, a: womenNone ? `US мужской ${nums.um}. Женские размеры US такой величины обычно не выпускают.` : `US мужской ${nums.um} и US женский ${nums.uw}. У брендов разница около полразмера.` },
    { q: `Какой это размер в UK?`, a: `UK ${nums.uk}.` },
    { q: "EU — это длина стопы в см?", a: "Нет. Европейский размер описывает длину колодки в парижских стежках, а не стопу. Обувь длиннее стопы, для которой она сделана." },
    { q: "Нужно ли брать больше при плоскостопии или со стелькой?", a: "Часто на полразмера больше или в широкой полноте, если со стелькой тесно. Сначала выньте штатную стельку." }
  ];

  return {
    lang, path: t.path(n), crumbs: t.crumbs,
    crumbName: en ? `EU ${n} shoe size in cm` : `EU ${n} в см`,
    date: DATE, title, description, eyebrow: en ? "Size guide" : "Размеры", h1, lede, sections,
    shop: {
      h2: t.shopH2(n),
      ids: shopFor(n, lang),
      all: en ? ["/best-shoes-for-flat-feet/", "See every pick in Best Shoes for Flat Feet &rarr;"] : ["/best-shoes-for-flat-feet/", "Лучшая обувь при плоскостопии &rarr;"]
    },
    faq
  };
}

const PAGES = [];
for (const n of SIZES) {
  if (n === 45) continue; // longer hand-written page in new-pages-en-5.js / ru-new-c.js
  PAGES.push(page(n, "en"), page(n, "ru"));
}
module.exports = { PAGES };
