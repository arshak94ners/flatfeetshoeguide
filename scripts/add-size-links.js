#!/usr/bin/env node
/* Adds a "size pages" link block to the EN and RU size charts (idempotent). */
"use strict";
const fs = require("fs");
const SIZES = [35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50];
const cfg = {
  "shoe-size-conversion-chart/index.html": { h: "Look up a single size", intro: "Each size has its own page with the foot length in cm and inches, US and UK equivalents, and fit notes:", pre: "/guides/eu-", label: (n) => `EU ${n}`, jump: "Found your size? See supportive shoes that come in a range of sizes and widths &darr;" },
  "uk/shoe-size-conversion-chart/index.html": { h: "Сторінки окремих розмірів", intro: "У кожного розміру своя сторінка: довжина стопи в см і дюймах, відповідники US та UK, поради щодо посадки:", pre: "/uk/guides/eu-", label: (n) => `EU ${n}`, jump: "Знайшли свій розмір? Дивіться підтримувальне взуття в різних розмірах і повнотах &darr;" },
  "ru/shoe-size-conversion-chart/index.html": { h: "Страницы по отдельным размерам", intro: "У каждого размера своя страница: длина стопы в см и дюймах, соответствия US и UK, советы по посадке:", pre: "/ru/guides/eu-", label: (n) => `EU ${n}`, jump: "Нашли свой размер? Смотрите поддерживающую обувь в разных размерах и полнотах &darr;" }
};
for (const [file, c] of Object.entries(cfg)) {
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/\n?        <!-- size-pages -->[\s\S]*?<!-- \/size-pages -->\n?/, "\n");
  const links = SIZES.map((n) => `<a href="${c.pre}${n}-shoe-size-in-cm/">${c.label(n)}</a>`).join(" · ");
  const block = `        <!-- size-pages -->\n        <p class="shop-jump"><a href="#shop-heading">${c.jump}</a></p>\n        <h2 id="size-pages">${c.h}</h2>\n        <p>${c.intro}</p>\n        <p>${links}</p>\n        <!-- /size-pages -->\n\n`;
  const m = html.match(/ *<h2 id="how-sizing-works">/);
  if (!m) throw new Error("anchor not found in " + file);
  html = html.replace(m[0], block + m[0]);
  fs.writeFileSync(file, html);
  console.log("updated", file);
}
