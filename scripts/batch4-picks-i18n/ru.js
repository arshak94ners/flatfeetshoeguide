/*
 * Russian strings for scripts/add-batch4-picks.js (translation of ./en.js, same shape).
 * Links keep English paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const TRAIL = a("/guides/best-trail-running-shoes-for-flat-feet/", "лучшие кроссовки для трейлраннинга при плоскостопии");

const PAGES = {
  "best-hiking-shoes-for-flat-feet": ["Лёгкие кроссовки для трейла вместо треккинговых ботинок?",
    `Для однодневных походов с лёгким рюкзаком многим людям с плоскостопием удобнее в устойчивых кроссовках для трейлраннинга. Эти три модели закрывают весь диапазон: от уверенной устойчивости до мягкой амортизации и манёвренности. Сравните их в подборке ${TRAIL}.`,
    [["brooksCascadia20", "Самые устойчивые: лёгкие походы и каменистые тропы"], ["hokaSpeedgoat7", "Самая мягкая амортизация: долгие дни на жёстких тропах"], ["sauconyPeregrine16", "Самые манёвренные: сцепление на грязи и рыхлом грунте"]]],
  "best-running-shoes-flat-feet": ["Ещё беговые кроссовки при плоскостопии",
    `Нужно больше поддержки, чем у моделей выше, или бегаете по бездорожью? Вот наши новинки: модель Brooks с максимальной поддержкой, классика стабилизации для женщин, которую часто продают со скидкой, и две модели для трейла из подборки ${TRAIL}.`,
    [["brooksAddictionGts15", "Максимальная поддержка, широкая полнота (мужские)"], ["asicsKayano31Women", "Мягкая стабилизация, часто со скидкой (женские)"], ["brooksCascadia20", "Трейл: самые устойчивые"], ["hokaSpeedgoat7", "Трейл: самая мягкая амортизация"]]],
  "best-shoes-for-overpronation": ["Ещё две модели при гиперпронации",
    `Если своды опускаются полностью, Brooks Addiction GTS 15 — одни из самых поддерживающих кроссовок, которые можно купить. Если гиперпронация мягче и вам нравится мягкий ход, Gel-Kayano 31 — выгодный стабилизирующий вариант. Смотрите также наш ${a("/guides/best-max-support-shoes-for-flat-feet/", "список обуви с максимальной поддержкой")}.`,
    [["brooksAddictionGts15", "Больше всего поддержки, широкая полнота (мужские)"], ["asicsKayano31Women", "Более мягкая стабилизация (женские)"]]],
  "best-dress-shoes-for-flat-feet": ["Стоит посмотреть и ECCO Helsinki 2.0",
    `Мужские кожаные классические туфли на амортизирующей гибкой подошве: с ними долгие офисные дни легче даются плоской стопе. Есть три модели; выбирайте по тому, насколько официальны ваши дни. Полный ответ: ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "подходят ли ECCO Helsinki 2.0 при плоскостопии?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: самые официальные"], ["eccoHelsinki2BikeToe", "Bike Toe: бизнес-кэжуал"], ["eccoHelsinki2ApronToe", "Apron Toe: легко надевать и снимать"]]],
  "best-gym-shoes-flat-feet": ["Стоит посмотреть и Reebok Nano",
    `У линейки Nano плотная, плоская, широкая подошва и просторный мыск, поэтому плоская стопа стоит под штангой устойчиво. X5 — универсальная модель, Nano Gym — более простые и дешёвые кроссовки для силовых. Полный ответ: ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "подходят ли Reebok Nano X5 при плоскостопии?")}`,
    [["reebokNanoX5", "Универсальные тренировки"], ["reebokNanoGym", "Силовые, дешевле"]]],
  "best-shoes-for-flat-feet-men": ["Ещё мужские модели при плоскостопии",
    "Максимальная поддержка для бега и ходьбы, удобные классические туфли для офиса, устойчивые кроссовки для трейла и кроссовки для зала. К каждой модели есть подробный гид.",
    [["brooksAddictionGts15", "Максимальная поддержка, широкая полнота"], ["eccoHelsinki2PlainToe", "Классические туфли для офиса"], ["brooksCascadia20", "Трейлраннинг и лёгкие походы"], ["reebokNanoX5", "Зал и силовые"]]],
  "best-shoes-for-flat-feet-women": ["Ещё одна женская модель",
    `ASICS Gel-Kayano 31 — мягкие амортизированные стабилизирующие кроссовки, и теперь, когда вышли более новые Kayano, их часто продают со скидкой. Смотрите наш ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "гид по Gel-Kayano 31")}.`,
    [["asicsKayano31Women", "Мягкая стабилизация, хорошая цена"]]],
  "best-shoes-for-flat-feet": ["Ещё модели по видам активности",
    "Наши новинки, к каждой есть подробный гид: максимальная поддержка при сильной гиперпронации, мягкие стабилизирующие кроссовки для женщин, устойчивые кроссовки для трейла, кроссовки для зала и удобные мужские классические туфли.",
    [["brooksAddictionGts15", "Максимальная поддержка (мужские)"], ["asicsKayano31Women", "Мягкая стабилизация (женские)"], ["brooksCascadia20", "Трейлраннинг"], ["reebokNanoX5", "Зал и силовые"], ["eccoHelsinki2PlainToe", "Классические туфли (мужские)"]]],
  "best-shoes-for-wide-flat-feet": ["Ещё модели для широкой стопы",
    `Brooks Addiction GTS 15 обычно продаются в широкой и очень широкой полноте, а у Reebok Nano просторный мыск. Проверьте варианты полноты в карточке каждой модели и нашу ${a("/shoe-width-chart/", "таблицу полноты обуви")}.`,
    [["brooksAddictionGts15", "Широкая и очень широкая полнота"], ["reebokNanoX5", "Просторный мыск для зала"]]],
  "best-work-shoes-flat-feet": ["Для офиса: классические туфли, бережные к плоской стопе",
    `Если на работе нужны классические туфли, обратите внимание на ECCO Helsinki 2.0 на амортизирующей гибкой подошве. Смотрите ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "подходят ли ECCO Helsinki 2.0 при плоскостопии?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: самые официальные"], ["eccoHelsinki2BikeToe", "Bike Toe: бизнес-кэжуал"]]],
  "best-walking-shoes-flat-feet": ["При сильной гиперпронации: Brooks Addiction GTS 15",
    `Многие покупают эту модель Brooks с максимальной поддержкой для ходьбы и работы на ногах весь день. Есть широкая и очень широкая полнота. Полный ответ: ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "подходят ли Brooks Addiction GTS 15 при плоскостопии?")}`,
    [["brooksAddictionGts15", "Максимальная поддержка для ходьбы"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Ищете женские Gel-Kayano 31?",
    `Kayano 31 — уже не самая новая версия, поэтому её часто продают со скидкой. В ней используется система ASICS 4D Guidance System с более мягкой поддержкой. Читайте ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "подходят ли ASICS Gel-Kayano 31 при плоскостопии?")}`,
    [["asicsKayano31Women", "Gel-Kayano 31 (женские)"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Нужно больше поддержки, чем у Adrenaline?",
    `В Brooks Addiction GTS 15 та же идея GuideRails, но на более широкой и плотной основе — для сильной гиперпронации. Читайте ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "подходят ли Brooks Addiction GTS 15 при плоскостопии?")}`,
    [["brooksAddictionGts15", "Максимальная поддержка, широкая полнота"]]],
  "shoe-reviews/nike-metcon-review": ["Главный конкурент: Reebok Nano",
    `Reebok Nano X5 — ближайший конкурент Metcon, с более просторным мыском. Читайте ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "подходят ли Reebok Nano X5 при плоскостопии?")}`,
    [["reebokNanoX5", "Reebok Nano X5"], ["reebokNanoGym", "Reebok Nano Gym 1.0"]]]
};

const UI = {
  cta: "Узнать цену", newTab: " (открывается в новой вкладке)",
  note: `Партнёрские ссылки: если вы покупаете по ним, я могу получить комиссию без дополнительных затрат для вас. Подробнее — в <a href="/ru/affiliate-disclosure/">раскрытии партнёрских связей</a>.`
};
module.exports = { PAGES, UI };
