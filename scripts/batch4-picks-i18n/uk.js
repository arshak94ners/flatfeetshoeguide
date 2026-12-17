/*
 * Ukrainian strings for scripts/add-batch4-picks.js (same shape as en.js).
 * Links keep English paths; the script points them at the translated page when it exists.
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const TRAIL = a("/guides/best-trail-running-shoes-for-flat-feet/", "найкращі кросівки для трейлраннінгу при плоскостопості");

const PAGES = {
  "best-hiking-shoes-for-flat-feet": ["Легкі трейлові кросівки замість трекінгових черевиків?",
    `Для одноденних походів із легким рюкзаком багатьом людям із плоскостопістю зручніше в стабільних кросівках для трейлраннінгу. Ці три моделі охоплюють увесь спектр: від стійких до м'яких і спритних. Порівняйте їх у добірці ${TRAIL}.`,
    [["brooksCascadia20", "Найстабільніші: легкі походи й кам'янисті стежки"], ["hokaSpeedgoat7", "Найбільше амортизації: довгі дні на твердих стежках"], ["sauconyPeregrine16", "Найспритніші: зчеплення на бруді й сипкому ґрунті"]]],
  "best-running-shoes-flat-feet": ["Ще бігові кросівки при плоскостопості",
    `Потрібно більше підтримки, ніж дають моделі вище, або бігаєте бездоріжжям? Ось наші найновіші додавання: модель Brooks із максимальною підтримкою, жіноча стабілізувальна класика зі знижкою та дві трейлові моделі з добірки ${TRAIL}.`,
    [["brooksAddictionGts15", "Максимальна підтримка, широка повнота (чоловічі)"], ["asicsKayano31Women", "М'яка стабільність, часто зі знижкою (жіночі)"], ["brooksCascadia20", "Трейл: найстабільніші"], ["hokaSpeedgoat7", "Трейл: найбільше амортизації"]]],
  "best-shoes-for-overpronation": ["Ще дві моделі при гіперпронації",
    `Якщо склепіння западає повністю, Brooks Addiction GTS 15 — одні з найпідтримувальніших кросівок, які можна купити. Якщо гіперпронація легша й вам подобається м'який хід, Gel-Kayano 31 — вигідний стабілізувальний варіант. Дивіться також наш ${a("/guides/best-max-support-shoes-for-flat-feet/", "список взуття з максимальною підтримкою")}.`,
    [["brooksAddictionGts15", "Найбільше підтримки, широка повнота (чоловічі)"], ["asicsKayano31Women", "М'якша стабільність (жіночі)"]]],
  "best-dress-shoes-for-flat-feet": ["Варто також глянути: ECCO Helsinki 2.0",
    `Чоловічі шкіряні класичні туфлі на амортизованій гнучкій підошві, з якими довгі офісні дні легше даються плоским склепінням. Є три варіанти; обирайте за тим, наскільки офіційні ваші дні. Повна відповідь: ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "чи підходить ECCO Helsinki 2.0 при плоскостопості?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: найофіційніші"], ["eccoHelsinki2BikeToe", "Bike Toe: бізнес-кежуал"], ["eccoHelsinki2ApronToe", "Apron Toe: легко взути й зняти"]]],
  "best-gym-shoes-flat-feet": ["Варто також глянути: Reebok Nano",
    `Лінійка Nano має тверду, пласку, широку основу й просторий носок, тож плоскі стопи залишаються стабільними під штангою. X5 — універсальна модель, Nano Gym — простіші й дешевші кросівки для силових. Повна відповідь: ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "чи підходить Reebok Nano X5 при плоскостопості?")}`,
    [["reebokNanoX5", "Універсальні тренування"], ["reebokNanoGym", "Силові, нижча ціна"]]],
  "best-shoes-for-flat-feet-men": ["Ще чоловічі моделі при плоскостопості",
    "Максимальна підтримка для бігу й ходьби, зручні класичні туфлі для офісу, стабільні трейлові кросівки та взуття для спортзалу. Кожна модель веде на повний гід.",
    [["brooksAddictionGts15", "Максимальна підтримка, широка повнота"], ["eccoHelsinki2PlainToe", "Класичні туфлі для офісу"], ["brooksCascadia20", "Трейлраннінг і легкі походи"], ["reebokNanoX5", "Зал і силові"]]],
  "best-shoes-for-flat-feet-women": ["Ще одна жіноча модель",
    `ASICS Gel-Kayano 31 — м'які амортизовані стабілізувальні кросівки, і тепер, коли вийшли новіші Kayano, їх часто продають зі знижкою. Дивіться наш ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "гід про Gel-Kayano 31")}.`,
    [["asicsKayano31Women", "М'яка стабільність, вигідна ціна"]]],
  "best-shoes-for-flat-feet": ["Ще моделі за видом активності",
    "Наші найновіші додавання, кожне з повним гідом: максимальна підтримка при сильній гіперпронації, м'які стабілізувальні кросівки для жінок, стабільні трейлові кросівки, взуття для спортзалу та зручні чоловічі класичні туфлі.",
    [["brooksAddictionGts15", "Максимальна підтримка (чоловічі)"], ["asicsKayano31Women", "М'яка стабільність (жіночі)"], ["brooksCascadia20", "Трейлраннінг"], ["reebokNanoX5", "Зал і силові"], ["eccoHelsinki2PlainToe", "Класичні туфлі (чоловічі)"]]],
  "best-shoes-for-wide-flat-feet": ["Ще моделі для широкої стопи",
    `Brooks Addiction GTS 15 зазвичай продаються в широкій і дуже широкій повноті, а в Reebok Nano просторий носок. Перевірте варіанти повноти в кожному лістингу та в нашій ${a("/shoe-width-chart/", "таблиці повноти взуття")}.`,
    [["brooksAddictionGts15", "Широка й дуже широка повнота"], ["reebokNanoX5", "Просторий носок для залу"]]],
  "best-work-shoes-flat-feet": ["Для офісу: класичні туфлі, дружні до плоских стоп",
    `Якщо на роботі потрібні класичні туфлі, ECCO Helsinki 2.0 зроблені на амортизованій гнучкій підошві. Дивіться ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "чи підходить ECCO Helsinki 2.0 при плоскостопості?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: найофіційніші"], ["eccoHelsinki2BikeToe", "Bike Toe: бізнес-кежуал"]]],
  "best-walking-shoes-flat-feet": ["При сильній гіперпронації: Brooks Addiction GTS 15",
    `Багато хто купує цю модель Brooks із максимальною підтримкою для ходьби й для того, щоб цілий день бути на ногах. Вона випускається в широкій і дуже широкій повноті. Повна відповідь: ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "чи підходить Brooks Addiction GTS 15 при плоскостопості?")}`,
    [["brooksAddictionGts15", "Максимальна підтримка для ходьби"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Шукаєте жіночі Gel-Kayano 31?",
    `Kayano 31 — уже не найновіша версія, тож її часто продають зі знижкою. Вона використовує систему 4D Guidance System від ASICS для м'якшої підтримки. Прочитайте ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "чи підходить ASICS Gel-Kayano 31 при плоскостопості?")}`,
    [["asicsKayano31Women", "Gel-Kayano 31 (жіночі)"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Потрібно більше підтримки, ніж дає Adrenaline?",
    `Brooks Addiction GTS 15 використовують ту саму ідею GuideRails на ширшій і твердішій основі — для сильної гіперпронації. Прочитайте ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "чи підходить Brooks Addiction GTS 15 при плоскостопості?")}`,
    [["brooksAddictionGts15", "Максимальна підтримка, широка повнота"]]],
  "shoe-reviews/nike-metcon-review": ["Головний конкурент: Reebok Nano",
    `Reebok Nano X5 — найближчий конкурент Metcon, з просторішим носком. Прочитайте ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "чи підходить Reebok Nano X5 при плоскостопості?")}`,
    [["reebokNanoX5", "Reebok Nano X5"], ["reebokNanoGym", "Reebok Nano Gym 1.0"]]]
};

const UI = {
  cta: "Дізнатися ціну", newTab: " (відкриється в новій вкладці)",
  note: `Партнерські посилання: якщо ви купуєте за ними, я можу отримати комісію без додаткових витрат для вас. Докладніше — у <a href="/uk/affiliate-disclosure/">розкритті партнерських зв'язків</a>.`
};
module.exports = { PAGES, UI };
