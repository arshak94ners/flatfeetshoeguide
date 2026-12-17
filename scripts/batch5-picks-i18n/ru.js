/*
 * Russian strings for the batch-5 strips of scripts/add-batch4-picks.js (translation of ./en.js, same shape).
 * Links keep English paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const LIFT = a("/guides/best-weightlifting-shoes-for-flat-feet/", "лучшие штангетки при плоскостопии");
const STAB = a("/guides/best-stability-running-shoes-for-flat-feet-2026/", "подборку стабилизирующих беговых кроссовок");

const PAGES = {
  "best-gym-shoes-flat-feet": ["Тяжёлые приседания? Нужны настоящие штангетки",
    `Для тяжёлых приседаний специальные штангетки дают плоской стопе плотную платформу и приподнятую пятку. Powerlift 5 — выгодный вариант, Adipower 3 сделаны для тяжёлой атлетики. Сравните их в подборке ${LIFT}.`,
    [["adidasPowerlift5", "Лучшая цена: приседания и силовые"], ["adidasAdipower3", "Тяжёлая атлетика и глубокие приседания"]]],
  "shoe-reviews/nike-metcon-review": ["Больше поднимаете, чем бегаете?",
    `Metcon — кроссовки для кросс-тренинга. Если большинство ваших тренировок — тяжёлые приседания, вам могут больше подойти штангетки с приподнятой пяткой. Смотрите ${a("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 vs. Adipower 3")}.`,
    [["adidasPowerlift5", "adidas Powerlift 5"], ["adidasAdipower3", "adidas Adipower 3"]]],
  "shoe-reviews/asics-gel-quantum-review": ["Для дней с тяжёлыми весами",
    `Gel-Quantum — амортизированные кроссовки, а это не лучший вариант под тяжёлой штангой. Для приседаний устойчивее плотные штангетки; смотрите нашу подборку ${LIFT}.`,
    [["adidasPowerlift5", "Недорогие штангетки"], ["adidasAdipower3", "Премиальные штангетки"]]],
  "best-running-shoes-flat-feet": ["Нужно больше амортизации вместе с поддержкой?",
    `Три мягкие стабилизирующие модели: самые амортизированные стабилизирующие кроссовки Brooks и Nike и женская модель Brooks с максимальной поддержкой. Смотрите нашу ${STAB}.`,
    [["brooksGlycerinGts23", "Самые мягкие стабилизирующие Brooks (мужские)"], ["nikeStructurePlus", "Самые амортизированные стабилизирующие Nike (мужские)"], ["brooksArielGts24", "Максимальная поддержка (женские)"]]],
  "best-shoes-for-overpronation": ["Амортизированная стабилизация при гиперпронации",
    `Если гиперпронация у вас лёгкая или умеренная и хочется мягкого хода, Glycerin GTS 23 и Structure Plus дают деликатную поддержку и много амортизации. Женщинам с сильной гиперпронацией стоит посмотреть Brooks Ariel GTS 24.`,
    [["brooksGlycerinGts23", "Деликатная поддержка, максимум амортизации (мужские)"], ["nikeStructurePlus", "Деликатная поддержка, есть очень широкая полнота (мужские)"], ["brooksArielGts24", "Максимальная поддержка (женские)"]]],
  "best-shoes-for-flat-feet": ["Новинки: амортизированная стабилизация и штангетки",
    "Наши последние добавления, к каждому есть подробный гид: две мягкие стабилизирующие модели, женские кроссовки с максимальной поддержкой и недорогие штангетки.",
    [["brooksGlycerinGts23", "Амортизированная стабилизация (мужские)"], ["nikeStructurePlus", "Амортизированная стабилизация (мужские)"], ["brooksArielGts24", "Максимальная поддержка (женские)"], ["adidasPowerlift5", "Штангетки"]]],
  "best-shoes-for-flat-feet-men": ["Ещё мужские модели: амортизация и силовые",
    `Две мягкие стабилизирующие модели для длинных пробежек и долгих дней на ногах и штангетки для зала. Сравните беговые модели в материале ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")}.`,
    [["brooksGlycerinGts23", "Максимум амортизации с GuideRails"], ["nikeStructurePlus", "Есть очень широкая полнота"], ["adidasPowerlift5", "Зал и силовые"]]],
  "best-shoes-for-flat-feet-women": ["При сильной гиперпронации: Brooks Ariel GTS 24",
    `Самые поддерживающие женские кроссовки Brooks, в широкой и очень широкой полноте. Не уверены? Читайте ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")}.`,
    [["brooksArielGts24", "Максимальная поддержка, широкая полнота"]]],
  "best-shoes-for-nurses-with-flat-feet": ["Более новые Glycerin GTS",
    `Glycerin GTS 23 — более новая версия описанных выше Glycerin GTS, с пеной Brooks DNA Tuned и той же поддержкой GuideRails. Женщинам, которым нужно больше поддержки, подойдут Ariel GTS 24 в широкой полноте. Полный ответ: ${a("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "подходят ли Glycerin GTS 23 при плоскостопии?")}`,
    [["brooksGlycerinGts23", "Мягкие и поддерживающие (мужские)"], ["brooksArielGts24", "Максимальная поддержка (женские)"]]],
  "best-walking-shoes-flat-feet": ["Мягкая поддерживающая обувь для ходьбы",
    "Долгие прогулки по асфальту даются легче в мягких стабилизирующих кроссовках. Эти две модели сочетают деликатную поддержку с глубокой амортизацией.",
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23 (мужские)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (женские)"]]],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["Мягкое приземление с поддержкой",
    `Боль в пятке часто стихает в обуви, которая смягчает удар пяткой и ограничивает гиперпронацию. Glycerin GTS 23 и Structure Plus делают и то и другое. Смотрите ${a("/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/", "плоскостопие, подошвенный фасциит и гиперпронация")}.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"], ["nikeStructurePlus", "Nike Structure Plus"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Хотите Adrenaline с большей амортизацией?",
    `В Glycerin GTS 23 те же GuideRails, но амортизация мягче и глубже. Смотрите ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")}.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Нужно больше поддержки, чем у Kayano?",
    `Женщинам, у которых своды сильно проваливаются, Brooks Ariel GTS 24 даст более плотную поддержку и широкую полноту. Смотрите ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")}.`,
    [["brooksArielGts24", "Brooks Ariel GTS 24 (женские)"]]]
};

const UI = {
  cta: "Узнать цену", newTab: " (открывается в новой вкладке)",
  note: `Партнёрские ссылки: если вы покупаете по ним, я могу получить комиссию без дополнительных затрат для вас. Подробнее — в <a href="/ru/affiliate-disclosure/">раскрытии партнёрских связей</a>.`
};
module.exports = { PAGES, UI };
