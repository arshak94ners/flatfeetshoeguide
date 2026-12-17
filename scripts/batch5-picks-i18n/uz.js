/*
 * Uzbek (Latin script) strings for the batch-5 strips of scripts/add-batch4-picks.js. Same shape as en.js;
 * links keep English paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const LIFT = a("/guides/best-weightlifting-shoes-for-flat-feet/", "yassi tovon uchun eng yaxshi og'ir atletika poyabzallari");
const STAB = a("/guides/best-stability-running-shoes-for-flat-feet-2026/", "stabil yugurish poyabzallari sharhimiz");

const PAGES = {
  "best-gym-shoes-flat-feet": ["Og'ir o'tirib-turish qilasizmi? Haqiqiy og'ir atletika poyabzali",
    `Og'ir o'tirib-turish (squat) uchun maxsus og'ir atletika poyabzali yassi oyoqqa qattiq platforma va ko'tarilgan poshna beradi. Powerlift 5 narxi qulay tanlov; Adipower 3 esa yulqib va siltab ko'tarish uchun yaratilgan. Ularni ${LIFT} sahifamizda solishtiring.`,
    [["adidasPowerlift5", "Narxi eng qulay: o'tirib-turish va kuch mashqlari"], ["adidasAdipower3", "Yulqib va siltab ko'tarish, chuqur o'tirish"]]],
  "shoe-reviews/nike-metcon-review": ["Yugurishdan ko'ra ko'proq og'irlik ko'tarasizmi?",
    `Metcon kross-trening poyabzali. Mashg'ulotlaringizning ko'pi og'ir o'tirib-turishdan iborat bo'lsa, poshnasi ko'tarilgan og'ir atletika poyabzali sizga ko'proq mos kelishi mumkin. ${a("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 va Adipower 3")} taqqoslashiga qarang.`,
    [["adidasPowerlift5", "adidas Powerlift 5"], ["adidasAdipower3", "adidas Adipower 3"]]],
  "shoe-reviews/asics-gel-quantum-review": ["Og'ir mashg'ulot kunlari uchun",
    `Gel-Quantum amortizatsiyali krossovka, og'ir shtanga ostida esa bu ideal emas. O'tirib-turish uchun qattiq og'ir atletika poyabzali barqarorroq; ${LIFT} sahifamizga qarang.`,
    [["adidasPowerlift5", "Narxi qulay og'ir atletika poyabzali"], ["adidasAdipower3", "Yuqori darajadagi og'ir atletika poyabzali"]]],
  "best-running-shoes-flat-feet": ["Tayanch bilan birga ko'proq amortizatsiya istaysizmi?",
    `Uchta yumshoq stabil poyabzal: Brooks va Nike'ning eng amortizatsiyali stabil modellari hamda Brooks'ning ayollar uchun maksimal tayanchli poyabzali. ${STAB}ni ko'ring.`,
    [["brooksGlycerinGts23", "Brooks'ning eng yumshoq stabil poyabzali (erkaklar)"], ["nikeStructurePlus", "Nike'ning eng amortizatsiyali stabil poyabzali (erkaklar)"], ["brooksArielGts24", "Maksimal tayanch (ayollar)"]]],
  "best-shoes-for-overpronation": ["Ortiqcha pronatsiya uchun amortizatsiyali stabillik",
    `Yengil yoki o'rtacha ortiqcha pronatsiya qilsangiz va yumshoq yurishni istasangiz, Glycerin GTS 23 va Structure Plus ko'p amortizatsiya bilan yumshoq tayanch beradi. Kuchli ortiqcha pronatsiya qiladigan ayollar Brooks Ariel GTS 24 ga qarashi kerak.`,
    [["brooksGlycerinGts23", "Yumshoq tayanch, maksimal amortizatsiya (erkaklar)"], ["nikeStructurePlus", "Yumshoq tayanch, juda keng varianti bor (erkaklar)"], ["brooksArielGts24", "Maksimal tayanch (ayollar)"]]],
  "best-shoes-for-flat-feet": ["Yangi: amortizatsiyali stabil va og'ir atletika poyabzallari",
    "Eng so'nggi qo'shimchalarimiz, har birining to'liq qo'llanmasi bor: ikkita yumshoq stabil poyabzal, ayollar uchun maksimal tayanchli poyabzal va narxi qulay og'ir atletika poyabzali.",
    [["brooksGlycerinGts23", "Amortizatsiyali stabillik (erkaklar)"], ["nikeStructurePlus", "Amortizatsiyali stabillik (erkaklar)"], ["brooksArielGts24", "Maksimal tayanch (ayollar)"], ["adidasPowerlift5", "Og'ir atletika"]]],
  "best-shoes-for-flat-feet-men": ["Erkaklar uchun yana tanlovlar: amortizatsiya va og'ir atletika",
    `Uzun yugurishlar va uzun kunlar uchun ikkita yumshoq stabil poyabzal hamda sport zali uchun og'ir atletika poyabzali. Yugurish poyabzallarini ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 va Adrenaline GTS")} taqqoslashida solishtiring.`,
    [["brooksGlycerinGts23", "GuideRails bilan maksimal amortizatsiya"], ["nikeStructurePlus", "Juda keng varianti bor"], ["adidasPowerlift5", "Sport zali va og'ir atletika"]]],
  "best-shoes-for-flat-feet-women": ["Kuchli ortiqcha pronatsiya uchun: Brooks Ariel GTS 24",
    `Brooks'ning ayollar uchun eng tayanchli poyabzali, keng va juda keng o'lchamlarda sotiladi. Ikkilanyapsizmi? ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 va Gel-Kayano 31")} taqqoslashini o'qing.`,
    [["brooksArielGts24", "Maksimal tayanch, keng o'lchamlar"]]],
  "best-shoes-for-nurses-with-flat-feet": ["Yangiroq Glycerin GTS",
    `Glycerin GTS 23 yuqoridagi Glycerin GTS'ning yangiroq versiyasi: Brooks'ning DNA Tuned ko'pigi va xuddi shu GuideRails tayanchi bilan. Ko'proq tayanch kerak bo'lgan ayollar uchun Ariel GTS 24 keng o'lchamlarda chiqadi. To'liq javob: ${a("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "Glycerin GTS 23 yassi tovon uchun yaxshimi?")}`,
    [["brooksGlycerinGts23", "Yumshoq va tayanchli (erkaklar)"], ["brooksArielGts24", "Maksimal tayanch (ayollar)"]]],
  "best-walking-shoes-flat-feet": ["Yumshoq, tayanchli yurish poyabzallari",
    "Asfaltda uzoq yurish yumshoq stabil poyabzalda osonroq. Bu ikkisi yumshoq tayanchni chuqur amortizatsiya bilan birlashtiradi.",
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23 (erkaklar)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (ayollar)"]]],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["Tayanch bilan yumshoq qo'nish",
    `Poshna og'rig'i ko'pincha poshnani amortizatsiya qiladigan va ortiqcha pronatsiyani cheklaydigan poyabzalda yengillashadi. Glycerin GTS 23 va Structure Plus ikkalasini ham bajaradi. ${a("/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/", "Yassi tovon, plantar fassiit va ortiqcha pronatsiya")} sahifasiga qarang.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"], ["nikeStructurePlus", "Nike Structure Plus"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Adrenaline'ni ko'proq amortizatsiya bilan istaysizmi?",
    `Glycerin GTS 23 xuddi shu GuideRails'dan yumshoqroq, chuqurroq amortizatsiya bilan foydalanadi. ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 va Adrenaline GTS")} taqqoslashiga qarang.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Kayano'dan ko'proq tayanch kerakmi?",
    `Gumbazlari kuchli cho'kadigan ayollar uchun Brooks Ariel GTS 24 qattiqroq tayanch va keng o'lchamlarni qo'shadi. ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 va Gel-Kayano 31")} taqqoslashiga qarang.`,
    [["brooksArielGts24", "Brooks Ariel GTS 24 (ayollar)"]]]
};

const UI = {
  cta: "Narxni ko'rish", newTab: " (yangi oynada ochiladi)",
  note: `Hamkorlik havolalari: ular orqali xarid qilsangiz, sizga qo'shimcha xarajatsiz komissiya olishim mumkin. <a href="/uz/affiliate-disclosure/">Hamkorlik oshkoraligini</a> ko'ring.`
};
module.exports = { PAGES, UI };
