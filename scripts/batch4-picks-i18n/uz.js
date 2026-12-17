/*
 * Uzbek (Latin script) strings for scripts/add-batch4-picks.js. Same shape as en.js;
 * links keep English paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const TRAIL = a("/guides/best-trail-running-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi treyl yugurish poyabzallari");

const PAGES = {
  "best-hiking-shoes-for-flat-feet": ["Botinka o'rniga yengil treyl poyabzalini afzal ko'rasizmi?",
    `Yengil yuk bilan bir kunlik sayohatlarda yassi tovonli ko'p odamlar barqaror treyl yugurish poyabzalida o'zini yaxshiroq his qiladi. Bu uchtasi mustahkamdan yumshoqqacha va chaqqongacha butun doirani qamrab oladi. Ularni ${TRAIL} sahifamizda solishtiring.`,
    [["brooksCascadia20", "Eng barqaror: yengil sayohat va toshloq treyllar"], ["hokaSpeedgoat7", "Eng amortizatsiyali: qattiq treyllarda uzun kunlar"], ["sauconyPeregrine16", "Eng chaqqon: loy va bo'sh yerda ushlash"]]],
  "best-running-shoes-flat-feet": ["Yassi tovon uchun yana yugurish poyabzallari",
    `Yuqoridagi tanlovlardan ko'proq tayanch kerakmi yoki yo'ldan tashqarida yugurasizmi? Bular eng yangi qo'shimchalarimiz: Brooks'ning maksimal tayanchli poyabzali, ayollar uchun chegirmadagi klassik stabil model va ${TRAIL} sahifamizdan ikkita treyl poyabzali.`,
    [["brooksAddictionGts15", "Maksimal tayanch, keng o'lchamlar (erkaklar)"], ["asicsKayano31Women", "Yumshoq stabillik, ko'pincha chegirmada (ayollar)"], ["brooksCascadia20", "Treyl: eng barqaror"], ["hokaSpeedgoat7", "Treyl: eng amortizatsiyali"]]],
  "best-shoes-for-overpronation": ["Ortiqcha pronatsiya uchun yana ikki poyabzal",
    `Agar gumbazlaringiz butunlay yassilansa, Brooks Addiction GTS 15 sotib olish mumkin bo'lgan eng tayanchli poyabzallardan biri. Ortiqcha pronatsiyangiz yengilroq bo'lsa va yumshoq yurishni yoqtirsangiz, Gel-Kayano 31 narxi qulay stabil tanlov. ${a("/guides/best-max-support-shoes-for-flat-feet/", "Maksimal tayanchli poyabzallar ro'yxati")}ni ham ko'ring.`,
    [["brooksAddictionGts15", "Eng ko'p tayanch, keng o'lchamlar (erkaklar)"], ["asicsKayano31Women", "Yumshoqroq stabillik (ayollar)"]]],
  "best-dress-shoes-for-flat-feet": ["Bunga ham qarang: ECCO Helsinki 2.0",
    `Amortizatsiyali, egiluvchan tagchali erkaklar charm klassik tuflisi: ofisdagi uzun kunlar yassi gumbazlar uchun yengilroq o'tadi. U uch modelda chiqadi; kunlaringiz qanchalik rasmiy ekaniga qarab tanlang. To'liq javob: ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "ECCO Helsinki 2.0 yassi tovon uchun yaxshimi?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: eng rasmiy"], ["eccoHelsinki2BikeToe", "Bike Toe: biznes-kejual"], ["eccoHelsinki2ApronToe", "Apron Toe: oson kiyiladi va yechiladi"]]],
  "best-gym-shoes-flat-feet": ["Bunga ham qarang: Reebok Nano",
    `Nano seriyasining qattiq, tekis, keng asosi va keng tumshuq qismi bor, bu esa shtanga ostida yassi oyoqni barqaror ushlaydi. X5 universal model, Nano Gym esa og'irlik ko'tarish uchun oddiyroq va arzonroq poyabzal. To'liq javob: ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5 yassi tovon uchun yaxshimi?")}`,
    [["reebokNanoX5", "Universal mashg'ulot"], ["reebokNanoGym", "Og'irlik ko'tarish, arzonroq"]]],
  "best-shoes-for-flat-feet-men": ["Yassi tovonli erkaklar uchun yana tanlovlar",
    "Yugurish va yurish uchun maksimal tayanch, ofis uchun qulay klassik tufli, barqaror treyl poyabzali va sport zali poyabzali. Har biri to'liq qo'llanmaga olib boradi.",
    [["brooksAddictionGts15", "Maksimal tayanch, keng o'lchamlar"], ["eccoHelsinki2PlainToe", "Ofis uchun klassik tufli"], ["brooksCascadia20", "Treyl yugurish va yengil sayohat"], ["reebokNanoX5", "Sport zali va og'irlik ko'tarish"]]],
  "best-shoes-for-flat-feet-women": ["Ayollar uchun yana bir tanlov",
    `ASICS Gel-Kayano 31 yumshoq, amortizatsiyali stabil poyabzal va yangi Kayano'lar chiqqani uchun u ko'pincha chegirmada bo'ladi. ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "Gel-Kayano 31 qo'llanmamiz")}ni ko'ring.`,
    [["asicsKayano31Women", "Yumshoq stabillik, qulay narx"]]],
  "best-shoes-for-flat-feet": ["Faoliyat turi bo'yicha yana tanlovlar",
    "Eng yangi qo'shimchalarimiz, har biri to'liq qo'llanma bilan: kuchli ortiqcha pronatsiya uchun maksimal tayanch, ayollar uchun yumshoq stabil poyabzal, barqaror treyl poyabzali, sport zali poyabzali va erkaklar uchun qulay klassik tufli.",
    [["brooksAddictionGts15", "Maksimal tayanch (erkaklar)"], ["asicsKayano31Women", "Yumshoq stabillik (ayollar)"], ["brooksCascadia20", "Treyl yugurish"], ["reebokNanoX5", "Sport zali va og'irlik ko'tarish"], ["eccoHelsinki2PlainToe", "Klassik tufli (erkaklar)"]]],
  "best-shoes-for-wide-flat-feet": ["Keng oyoq uchun yana tanlovlar",
    `Brooks Addiction GTS 15 odatda keng va juda keng o'lchamlarda sotiladi, Reebok Nano'ning esa tumshuq qismi keng. Har bir e'londagi kenglik variantlarini va ${a("/shoe-width-chart/", "poyabzal kengligi jadvali")}mizni tekshiring.`,
    [["brooksAddictionGts15", "Keng va juda keng o'lchamlar"], ["reebokNanoX5", "Sport zali uchun keng tumshuq"]]],
  "best-work-shoes-flat-feet": ["Ofis ishi uchun: yassi tovonni qiynamaydigan klassik tufli",
    `Ish joyingizda klassik tufli talab qilinsa, ECCO Helsinki 2.0 amortizatsiyali, egiluvchan tagchaga qurilgan. ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "ECCO Helsinki 2.0 yassi tovon uchun yaxshimi?")} sahifasiga qarang.`,
    [["eccoHelsinki2PlainToe", "Plain Toe: eng rasmiy"], ["eccoHelsinki2BikeToe", "Bike Toe: biznes-kejual"]]],
  "best-walking-shoes-flat-feet": ["Kuchli ortiqcha pronatsiya uchun: Brooks Addiction GTS 15",
    `Ko'pchilik Brooks'ning maksimal tayanchli poyabzalini yurish va kun bo'yi tik turish uchun sotib oladi. U keng va juda keng o'lchamlarda chiqadi. To'liq javob: ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "Brooks Addiction GTS 15 yassi tovon uchun yaxshimi?")}`,
    [["brooksAddictionGts15", "Yurish uchun maksimal tayanch"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Ayollar uchun Gel-Kayano 31 ni qidiryapsizmi?",
    `Kayano 31 endi eng yangi versiya emas, shuning uchun u ko'pincha chegirmada bo'ladi. U yumshoqroq tayanch uchun ASICS 4D Guidance System'dan foydalanadi. ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "ASICS Gel-Kayano 31 yassi tovon uchun yaxshimi?")} sahifasini o'qing.`,
    [["asicsKayano31Women", "Gel-Kayano 31 (ayollar)"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Adrenaline'dan ko'proq tayanch kerakmi?",
    `Brooks Addiction GTS 15 xuddi shu GuideRails g'oyasini kuchli ortiqcha pronatsiya uchun kengroq, qattiqroq asosda qo'llaydi. ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "Brooks Addiction GTS 15 yassi tovon uchun yaxshimi?")} sahifasini o'qing.`,
    [["brooksAddictionGts15", "Maksimal tayanch, keng o'lchamlar"]]],
  "shoe-reviews/nike-metcon-review": ["Asosiy raqib: Reebok Nano",
    `Reebok Nano X5 Metcon'ning eng yaqin raqibi, tumshuq qismi esa kengroq. ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5 yassi tovon uchun yaxshimi?")} sahifasini o'qing.`,
    [["reebokNanoX5", "Reebok Nano X5"], ["reebokNanoGym", "Reebok Nano Gym 1.0"]]]
};

const UI = {
  cta: "Narxni ko'rish", newTab: " (yangi oynada ochiladi)",
  note: `Hamkorlik havolalari: ular orqali xarid qilsangiz, sizga qo'shimcha xarajatsiz komissiya olishim mumkin. <a href="/uz/affiliate-disclosure/">Hamkorlik oshkoraligini</a> ko'ring.`
};
module.exports = { PAGES, UI };
