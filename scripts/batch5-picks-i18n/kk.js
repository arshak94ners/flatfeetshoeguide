/*
 * Kazakh (kk) strings for the batch-5 strips of scripts/add-batch4-picks.js. Same shape as en.js;
 * links keep English paths (the script points them at the translated page when it exists).
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const LIFT = a("/guides/best-weightlifting-shoes-for-flat-feet/", "жалпақ табанға арналған үздік штангалық аяқ киімдер");
const STAB = a("/guides/best-stability-running-shoes-for-flat-feet-2026/", "тұрақтылық жүгіру аяқ киімдері шолуын");

const PAGES = {
  "best-gym-shoes-flat-feet": ["Ауыр салмақпен отырасыз ба? Нағыз штангалық аяқ киім",
    `Ауыр салмақпен отыруда арнайы штангалық аяқ киім жалпақ табанға қатты платформа мен көтерілген өкше береді. Powerlift 5 – бағасы тиімді таңдау; Adipower 3 олимпиадалық көтерулерге арналған. Оларды ${LIFT} шолуымызда салыстырыңыз.`,
    [["adidasPowerlift5", "Бағасы тиімді: отыру және күш жаттығулары"], ["adidasAdipower3", "Олимпиадалық көтерулер мен терең отыру"]]],
  "shoe-reviews/nike-metcon-review": ["Жүгіруден гөрі штанга көбірек пе?",
    `Metcon – кросс-тренинг аяқ киімі. Жаттығуларыңыздың көбі ауыр салмақпен отыру болса, өкшесі көтерілген штангалық аяқ киім сізге жақсырақ келуі мүмкін. ${a("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 vs. Adipower 3")} салыстыруын қараңыз.`,
    [["adidasPowerlift5", "adidas Powerlift 5"], ["adidasAdipower3", "adidas Adipower 3"]]],
  "shoe-reviews/asics-gel-quantum-review": ["Ауыр штанга көтеретін күндерге",
    `Gel-Quantum – амортизациялы жаттығу аяқ киімі, ал бұл ауыр штанга астында онша қолайлы емес. Штангамен отыруға қатты штангалық аяқ киім тұрақтырақ; ${LIFT} шолуымызды қараңыз.`,
    [["adidasPowerlift5", "Бағасы тиімді штангалық аяқ киім"], ["adidasAdipower3", "Премиум штангалық аяқ киім"]]],
  "best-running-shoes-flat-feet": ["Тірекпен бірге көбірек амортизация керек пе?",
    `Үш жұмсақ тұрақтылық аяқ киімі: Brooks пен Nike-тың ең амортизациялы тұрақтылық модельдері және Brooks-тың әйелдерге арналған максималды тіректі аяқ киімі. Біздің ${STAB} қараңыз.`,
    [["brooksGlycerinGts23", "Brooks-тың ең жұмсақ тұрақтылық моделі (ерлер)"], ["nikeStructurePlus", "Nike-тың ең амортизациялы тұрақтылық моделі (ерлер)"], ["brooksArielGts24", "Максималды тірек (әйелдер)"]]],
  "best-shoes-for-overpronation": ["Гиперпронацияға амортизациялы тұрақтылық",
    `Гиперпронацияңыз жеңіл не орташа болып, жұмсақ жүріс қаласаңыз, Glycerin GTS 23 мен Structure Plus мол амортизациямен бірге жұмсақ тірек береді. Гиперпронациясы күшті әйелдер Brooks Ariel GTS 24-ті қарағаны жөн.`,
    [["brooksGlycerinGts23", "Жұмсақ тірек, максималды амортизация (ерлер)"], ["nikeStructurePlus", "Жұмсақ тірек, өте кең нұсқасы бар (ерлер)"], ["brooksArielGts24", "Максималды тірек (әйелдер)"]]],
  "best-shoes-for-flat-feet": ["Жаңа: амортизациялы тұрақтылық және штангалық аяқ киімдер",
    "Біздің ең жаңа қосымшаларымыз, әрқайсысының толық нұсқаулығы бар: екі жұмсақ тұрақтылық аяқ киімі, әйелдерге арналған максималды тіректі аяқ киім және бағасы тиімді штангалық аяқ киім.",
    [["brooksGlycerinGts23", "Амортизациялы тұрақтылық (ерлер)"], ["nikeStructurePlus", "Амортизациялы тұрақтылық (ерлер)"], ["brooksArielGts24", "Максималды тірек (әйелдер)"], ["adidasPowerlift5", "Штанга көтеру"]]],
  "best-shoes-for-flat-feet-men": ["Ерлерге тағы да таңдаулар: амортизация және штанга",
    `Ұзақ жүгірістер мен ұзақ күндерге арналған екі жұмсақ тұрақтылық аяқ киімі және спортзалға арналған штангалық аяқ киім. Жүгіру аяқ киімдерін ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")} салыстыруында салыстырыңыз.`,
    [["brooksGlycerinGts23", "GuideRails-пен максималды амортизация"], ["nikeStructurePlus", "Өте кең нұсқасы бар"], ["adidasPowerlift5", "Спортзал және штанга көтеру"]]],
  "best-shoes-for-flat-feet-women": ["Күшті гиперпронацияға: Brooks Ariel GTS 24",
    `Brooks-тың әйелдерге арналған ең тіректі аяқ киімі, кең және өте кең нұсқаларда сатылады. Сенімді емессіз бе? ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")} салыстыруын оқыңыз.`,
    [["brooksArielGts24", "Максималды тірек, кең өлшемдер"]]],
  "best-shoes-for-nurses-with-flat-feet": ["Жаңарақ Glycerin GTS",
    `Glycerin GTS 23 – жоғарыдағы Glycerin GTS-тің жаңарақ нұсқасы, онда Brooks-тың DNA Tuned көбігі және сол GuideRails тірегі бар. Көбірек тірек керек әйелдерге Ariel GTS 24 кең өлшемдерде шығады. Толық жауап: ${a("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "Glycerin GTS 23 жалпақ табанға жарай ма?")}`,
    [["brooksGlycerinGts23", "Жұмсақ әрі тірегі бар (ерлер)"], ["brooksArielGts24", "Максималды тірек (әйелдер)"]]],
  "best-walking-shoes-flat-feet": ["Жұмсақ, тірегі бар жаяу жүру аяқ киімдері",
    "Тротуармен ұзақ серуендеу жұмсақ тұрақтылық аяқ киімінде жеңілірек. Бұл екеуі жұмсақ тіректі терең амортизациямен үйлестіреді.",
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23 (ерлер)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (әйелдер)"]]],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["Тірекпен бірге жұмсақ қону",
    `Өкшені амортизациялап, гиперпронацияны шектейтін аяқ киімде өкше ауыруы жиі басылады. Glycerin GTS 23 мен Structure Plus екеуін де істейді. ${a("/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/", "Жалпақ табан, табан фасцииті және гиперпронация")} бетін қараңыз.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"], ["nikeStructurePlus", "Nike Structure Plus"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Adrenaline-ді көбірек амортизациямен қалайсыз ба?",
    `Glycerin GTS 23 сол GuideRails жүйесін жұмсағырақ, тереңірек амортизациямен пайдаланады. ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 vs. Adrenaline GTS")} салыстыруын қараңыз.`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Kayano-дан көбірек тірек керек пе?",
    `Күмбезі қатты құлайтын әйелдерге Brooks Ariel GTS 24 берігірек тірек пен кең өлшемдер береді. ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 vs. Gel-Kayano 31")} салыстыруын қараңыз.`,
    [["brooksArielGts24", "Brooks Ariel GTS 24 (әйелдер)"]]]
};

const UI = {
  cta: "Бағасын көру", newTab: " (жаңа бетте ашылады)",
  note: `Серіктестік сілтемелер: олар арқылы сатып алсаңыз, мен сізге қосымша шығынсыз комиссия алуым мүмкін. <a href="/kk/affiliate-disclosure/">Серіктестік ашықтығын</a> қараңыз.`
};
module.exports = { PAGES, UI };
