/*
 * Ukrainian strings for the batch-5 strips of scripts/add-batch4-picks.js (same shape as en.js).
 * Links keep English paths; the script points them at the translated page when it exists.
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const LIFT = a("/guides/best-weightlifting-shoes-for-flat-feet/", "найкращі штангетки при плоскостопості");
const STAB = a("/guides/best-stability-running-shoes-for-flat-feet-2026/", "добірку стабілізувальних бігових кросівок");

const PAGES = {
  "best-gym-shoes-flat-feet": ["Важкі присідання? Справжні штангетки",
    `Для важких присідань спеціальні штангетки дають плоским стопам тверду платформу й піднятий каблук. Powerlift 5 — вигідний вибір, Adipower 3 створені для важкої атлетики. Порівняйте їх у добірці ${LIFT}.`,
    [["adidasPowerlift5", "Найвигідніші: присідання й силові"], ["adidasAdipower3", "Важка атлетика й глибокі присідання"]]],
  "shoe-reviews/nike-metcon-review": ["Більше піднімаєте, ніж бігаєте?",
    `Metcon — кросівки для кросфіту. Якщо більшість ваших тренувань — важкі присідання, вам можуть краще підійти штангетки з піднятим каблуком. Дивіться ${a("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 vs. Adipower 3")}.`,
    [["adidasPowerlift5", "adidas Powerlift 5"], ["adidasAdipower3", "adidas Adipower 3"]]],
  "shoe-reviews/asics-gel-quantum-review": ["Для днів із важкими вагами",
    `Gel-Quantum — амортизовані тренувальні кросівки, а це не ідеально під важкою штангою. Для присідань тверді штангетки стабільніші; дивіться ${LIFT}.`,
    [["adidasPowerlift5", "Вигідні штангетки"], ["adidasAdipower3", "Преміальні штангетки"]]],
  "best-running-shoes-flat-feet": ["Хочете більше амортизації разом із підтримкою?",
    `Три м'які стабілізувальні моделі: найбільш амортизовані стабілізувальні кросівки Brooks і Nike та жіноча модель Brooks із максимальною підтримкою. Дивіться нашу ${STAB}.`,
    [["brooksGlycerinGts23", "Найм'якша стабільність Brooks (чоловічі)"], ["nikeStructurePlus", "Найбільш амортизована стабільність Nike (чоловічі)"], ["brooksArielGts24", "Максимальна підтримка (жіночі)"]]],
  "best-shoes-for-overpronation": ["Амортизована стабільність при гіперпронації",
    `Якщо у вас легка чи помірна гіперпронація й вам подобається м'який хід, Glycerin GTS 23 і Structure Plus дають делікатну підтримку з великою амортизацією. Жінкам із сильною гіперпронацією варто глянути на Brooks Ariel GTS 24.`,
    [["brooksGlycerinGts23", "Делікатна підтримка, максимальна амортизація (чоловічі)"], ["nikeStructurePlus", "Делікатна підтримка, є дуже широка повнота (чоловічі)"], ["brooksArielGts24", "Максимальна підтримка (жіночі)"]]],
  "best-shoes-for-flat-feet": ["Новинки: амортизована стабільність і штангетки",
    "Наші найновіші додавання, кожне з повним гідом: дві м'які стабілізувальні моделі, жіночі кросівки з максимальною підтримкою та вигідні штангетки.",
    [["brooksGlycerinGts23", "Амортизована стабільність (чоловічі)"], ["nikeStructurePlus", "Амортизована стабільність (чоловічі)"], ["brooksArielGts24", "Максимальна підтримка (жіночі)"], ["adidasPowerlift5", "Силові тренування"]]],
  "best-shoes-for-flat-feet-men": ["Ще чоловічі моделі: амортизація й силові",
    `Дві м'які стабілізувальні моделі для довгих пробіжок і довгих днів та штангетки для залу. Порівняйте бігові моделі в статті ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")}.`,
    [["brooksGlycerinGts23", "Максимальна амортизація з GuideRails"], ["nikeStructurePlus", "Є дуже широка повнота"], ["adidasPowerlift5", "Зал і силові"]]],
  "best-shoes-for-flat-feet-women": ["При сильній гіперпронації: Brooks Ariel GTS 24",
    `Найпідтримувальніші жіночі кросівки Brooks, у широкій і дуже широкій повноті. Сумніваєтеся? Прочитайте ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")}.`,
    [["brooksArielGts24", "Максимальна підтримка, широкі розміри"]]],
  "best-shoes-for-nurses-with-flat-feet": ["Новіші Glycerin GTS",
    `Glycerin GTS 23 — новіша версія Glycerin GTS, описаних вище, з піною Brooks DNA Tuned і тією самою підтримкою GuideRails. Для жінок, яким потрібно більше підтримки, Ariel GTS 24 випускаються в широкій повноті. Повна відповідь: ${a("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "чи підходять Glycerin GTS 23 при плоскостопості?")}`,
    [["brooksGlycerinGts23", "М'які й підтримувальні (чоловічі)"], ["brooksArielGts24", "Максимальна підтримка (жіночі)"]]],
  "best-walking-shoes-flat-feet": ["М'які підтримувальні кросівки для ходьби",
    "Довгі прогулянки асфальтом даються легше в м'яких стабілізувальних кросівках. Ці дві моделі поєднують делікатну підтримку з глибокою амортизацією.",
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23 (чоловічі)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (жіночі)"]]],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["М'яке приземлення з підтримкою",
    `Біль у п'яті часто стихає у взутті, яке амортизує п'яту й обмежує гіперпронацію. Glycerin GTS 23 і Structure Plus роблять і те, і те. Дивіться ${a("/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/", "плоскостопість, плантарний фасциїт і гіперпронація: у чому різниця")}.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"], ["nikeStructurePlus", "Nike Structure Plus"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Хочете Adrenaline з більшою амортизацією?",
    `Glycerin GTS 23 мають ті самі GuideRails із м'якшою, глибшою амортизацією. Дивіться ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")}.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Потрібно більше підтримки, ніж дає Kayano?",
    `Жінкам, у яких склепіння сильно западає, Brooks Ariel GTS 24 дають твердішу підтримку й широкі розміри. Дивіться ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")}.`,
    [["brooksArielGts24", "Brooks Ariel GTS 24 (жіночі)"]]]
};

const UI = {
  cta: "Дізнатися ціну", newTab: " (відкриється в новій вкладці)",
  note: `Партнерські посилання: якщо ви купуєте за ними, я можу отримати комісію без додаткових витрат для вас. Докладніше — у <a href="/uk/affiliate-disclosure/">розкритті партнерських зв'язків</a>.`
};
module.exports = { PAGES, UI };
