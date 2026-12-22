/*
 * "What it is for" labels for product pick cards. Many cards were generated
 * with the product name as their label, so the card read "HOKA ARAHI 9" above
 * "Hoka Arahi 9 (Men's)". scripts/build.js runs fixPickLabels() on every page:
 * where a card's label just repeats its product name, it is replaced with the
 * label below for that product (matched by a distinctive part of its link), in
 * the page's language. Labels that already say something are left alone.
 */
"use strict";

// [part of the product link, English label]
const BY_LINK = [
  ["B0aJKwcej","Olympic lifting, raised heel"],
  ["adidas+Dropset+3","Gym, flat stable base"],
  ["B01hMnIaj","Budget lifting shoe"],
  ["B0C4MLDLCY","Stability, zero drop"],
  ["B0C4MG47S1","Stability, zero drop"],
  ["Archies+Arch+Support","Arch-support flip-flop"],
  ["B0GY9M595L","Firm, max support"],
  ["B03EAuaSx","Firm, max support"],
  ["B0F8HC444D","Mild stability, daily runs"],
  ["B0FPG2692Q","Mild stability, daily runs"],
  ["Balega+Hidden+Comfort","Cushioned running socks"],
  ["B000W0GWYQ","Contoured cork footbed"],
  ["Birkenstock+Boston","Supportive clog"],
  ["B02alObQm","Max support, wide sizes"],
  ["B0DM37CZS8","Running & everyday"],
  ["B04ZYf9tt","Max support, wide sizes"],
  ["B0CNWSPR6M","Max support, wide sizes"],
  ["B09JBvpu7","Stable trail runner"],
  ["B09qJyVlM","Stable trail runner"],
  ["B0fUUxDBl","Plush cushion with support"],
  ["B0BJ7WPGXX","Light stability, faster runs"],
  ["Chaco+Z1","Adjustable sport sandal"],
  ["B00SMJHB6C","Budget dress oxford"],
  ["Crocs+On+The+Clock","Easy-clean work slip-on"],
  ["Currex+RunPro","Running insole, 3 arch heights"],
  ["B0buH1jDD","Dress shoe, bike-toe style"],
  ["B0j97RJDZ","Dress shoe for the office"],
  ["Hoka+Anacapa","Waterproof hiking boot"],
  ["B0FXFJYJBH","Light stability, soft ride"],
  ["B0D5GCZYVJ","Max cushion for walking"],
  ["Hoka+Bondi+SR","Slip-resistant, max cushion"],
  ["B0FWT71W84","Max support, wide option"],
  ["B0HS8ZSM7G","Max support, wide option"],
  ["B0BLHFG13H","Recovery slide"],
  ["B0eDjsgK2","Cushioned trail runner"],
  ["KEEN+Utility+Flint","Steel-toe work shoe"],
  ["Merrell+Moab+Speed","Light hiking shoe"],
  ["B0D1598WB5","Max stability for running"],
  ["B0DHW5WQM5","Max stability for running"],
  ["B0F9Z3GPNN","Firm, stable daily trainer"],
  ["B0G124Y2GR","Firm, stable daily trainer"],
  ["B0CLB9FYZ5","Motion control, wide sizes"],
  ["B0CLBDXRJG","Motion control, wide sizes"],
  ["New+Balance+847v4","Walking, wide sizes"],
  ["B0DJGC9CFF","Gym & cross-training"],
  ["B0CTDHNTHS","Mild stability, daily runs"],
  ["B07N5Rg5o","Cushioned stability"],
  ["B0DCT1PDCY","Stable, cushioned daily runs"],
  ["B00BRC4L14","Soft recovery slide"],
  ["Orthofeet+Edgewater","Stretch upper, roomy fit"],
  ["ProStretch+Plus","Calf stretcher"],
  ["Protalus+M100","Full-length support insole"],
  ["B0bdm3czD","Gym & lifting"],
  ["B0im68Cgl","Cross-training, stable base"],
  ["Rockport+Total+Motion","Comfortable dress shoe"],
  ["B0D31SKTH8","Budget stability running"],
  ["B0FFKK2Y4S","Max support, plush ride"],
  ["B0FFPR3XDY","Max support, plush ride"],
  ["Saucony+Omni+Walker","Supportive walking shoe"],
  ["B060BRKhx","Grippy trail runner"],
  ["B0bvIvxuH","Grippy trail runner"],
  ["B0CM9XT8L5","Stability for faster runs"],
  ["B0D3N63NJ3","Stability for faster runs"],
  ["B0CH3SNMHM","Easy walking, built-in arch"],
  ["B0CNPGMK7Z","Easy walking, built-in arch"],
  ["Skechers+Work+Arch+Fit","Slip-resistant, arch support"],
  ["Spenco+Total+Support","Max arch support insole"],
  ["B0033BPBD4","Rigid arch support insole"],
  ["Teva+Hurricane","Budget sport sandal"],
  ["Tread+Labs+Pace","Firm arch insole"],
  ["TriggerPoint+MB1","Arch massage ball"],
  ["B07J2ZP2K2","Arch-support flip-flop"],
  ["B0GNB9B5ZD","Supportive loafer"]
];

// English label -> label in another language (pages fall back to English).
const I18N = {
  "ru": {
    "Plush cushion with support": "Мягкая амортизация с поддержкой",
    "Cushioned stability": "Стабилизация с амортизацией",
    "Max support, wide sizes": "Максимальная поддержка, широкие размеры",
    "Mild stability, daily runs": "Мягкая стабилизация на каждый день",
    "Max support, plush ride": "Максимальная поддержка, мягкий ход",
    "Running & everyday": "Бег и каждый день",
    "Light stability, soft ride": "Лёгкая стабилизация, мягкий ход",
    "Max support, wide option": "Максимальная поддержка, есть широкая",
    "Recovery slide": "Шлёпанцы для восстановления",
    "Soft recovery slide": "Мягкие шлёпанцы для восстановления",
    "Rigid arch support insole": "Жёсткая стелька с поддержкой свода",
    "Arch-support flip-flop": "Вьетнамки с поддержкой свода",
    "Contoured cork footbed": "Анатомическая пробковая стелька",
    "Firm, max support": "Жёсткая, максимальная поддержка",
    "Max cushion for walking": "Максимум амортизации для ходьбы",
    "Firm, stable daily trainer": "Плотные и устойчивые на каждый день",
    "Stable trail runner": "Устойчивые для трейла",
    "Cushioned trail runner": "Трейловые с амортизацией",
    "Grippy trail runner": "Трейловые с цепкой подошвой",
    "Budget lifting shoe": "Бюджетные штангетки",
    "Cross-training, stable base": "Кросс-тренинг, устойчивая подошва",
    "Gym & cross-training": "Зал и кросс-тренинг",
    "Gym & lifting": "Зал и силовые",
    "Budget dress oxford": "Бюджетные классические оксфорды",
    "Budget stability running": "Бюджетная стабилизация для бега"
  },
  "uk": {
    "Plush cushion with support": "М'яка амортизація з підтримкою",
    "Cushioned stability": "Стабілізація з амортизацією",
    "Max support, wide sizes": "Максимальна підтримка, широкі розміри",
    "Mild stability, daily runs": "Помірна стабілізація на щодень",
    "Max support, plush ride": "Максимальна підтримка, м'який хід",
    "Running & everyday": "Біг і щоденне носіння",
    "Light stability, soft ride": "Легка стабілізація, м'який хід",
    "Max support, wide option": "Максимальна підтримка, є широка",
    "Recovery slide": "Шльопанці для відновлення",
    "Soft recovery slide": "М'які шльопанці для відновлення",
    "Rigid arch support insole": "Жорстка устілка з підтримкою склепіння",
    "Arch-support flip-flop": "В'єтнамки з підтримкою склепіння",
    "Contoured cork footbed": "Анатомічна коркова устілка",
    "Firm, max support": "Щільні, максимальна підтримка",
    "Max cushion for walking": "Максимум амортизації для ходьби",
    "Firm, stable daily trainer": "Щільні й стабільні на щодень",
    "Stable trail runner": "Стабільні для трейлу",
    "Cushioned trail runner": "Трейлові з амортизацією",
    "Grippy trail runner": "Трейлові з чіпкою підошвою",
    "Budget lifting shoe": "Бюджетні штангетки",
    "Cross-training, stable base": "Кросфіт, стійка підошва",
    "Gym & cross-training": "Зал і кросфіт",
    "Gym & lifting": "Зал і силові",
    "Budget dress oxford": "Бюджетні класичні оксфорди",
    "Budget stability running": "Бюджетна стабілізація для бігу"
  },
  "hy": {
    "Plush cushion with support": "Փափուկ ամորտիզացիա՝ աջակցությամբ",
    "Cushioned stability": "Կայունություն՝ ամորտիզացիայով",
    "Max support, wide sizes": "Առավելագույն աջակցություն, լայն չափսեր",
    "Mild stability, daily runs": "Չափավոր կայունություն, ամենօրյա վազք",
    "Max support, plush ride": "Առավելագույն աջակցություն, փափուկ քայլ",
    "Running & everyday": "Վազք և ամենօրյա կրում",
    "Light stability, soft ride": "Թեթև կայունություն, փափուկ քայլ",
    "Max support, wide option": "Առավելագույն աջակցություն, կա լայն տարբերակ",
    "Recovery slide": "Վերականգնման հողաթափ",
    "Soft recovery slide": "Փափուկ վերականգնման հողաթափ",
    "Rigid arch support insole": "Կոշտ ներդիր՝ կամարի աջակցությամբ",
    "Arch-support flip-flop": "Ֆլիպ-ֆլոպ՝ կամարի աջակցությամբ",
    "Contoured cork footbed": "Ձևավորված խցանե ներդիր",
    "Firm, max support": "Կոշտ, առավելագույն աջակցություն",
    "Max cushion for walking": "Առավելագույն ամորտիզացիա քայլելու համար",
    "Firm, stable daily trainer": "Կոշտ և կայուն ամեն օրվա համար",
    "Stable trail runner": "Կայուն թրեյլ վազքի համար",
    "Cushioned trail runner": "Ամորտիզացիայով թրեյլ կոշիկ",
    "Grippy trail runner": "Կառչող ներբանով թրեյլ կոշիկ",
    "Budget lifting shoe": "Մատչելի ծանրամարտի կոշիկ",
    "Cross-training, stable base": "Քրոսթրեյնինգ, կայուն ներբան",
    "Gym & cross-training": "Մարզասրահ և քրոսթրեյնինգ",
    "Gym & lifting": "Մարզասրահ և ծանրամարտ",
    "Budget dress oxford": "Մատչելի դասական օքսֆորդ",
    "Budget stability running": "Մատչելի կայուն վազքային կոշիկ"
  },
  "kk": {
    "Plush cushion with support": "Тірегі бар жұмсақ амортизация",
    "Cushioned stability": "Амортизациясы бар тұрақтылық",
    "Max support, wide sizes": "Барынша тірек, кең өлшемдер",
    "Mild stability, daily runs": "Жеңіл тұрақтылық, күнделікті жүгіру",
    "Max support, plush ride": "Барынша тірек, жұмсақ жүріс",
    "Running & everyday": "Жүгіру және күнделікті",
    "Light stability, soft ride": "Жеңіл тұрақтылық, жұмсақ жүріс",
    "Max support, wide option": "Барынша тірек, кең нұсқасы бар",
    "Recovery slide": "Қалпына келтіруге арналған шәркей",
    "Soft recovery slide": "Жұмсақ қалпына келтіру шәркейі",
    "Rigid arch support insole": "Күмбезді ұстайтын қатты ұлтарақ",
    "Arch-support flip-flop": "Күмбез тірегі бар шәркей",
    "Contoured cork footbed": "Анатомиялық тығын ұлтарақ",
    "Firm, max support": "Қатты, барынша тірек",
    "Max cushion for walking": "Жаяу жүруге барынша амортизация",
    "Firm, stable daily trainer": "Тығыз әрі тұрақты күнделікті",
    "Stable trail runner": "Трейлге тұрақты кроссовка",
    "Cushioned trail runner": "Амортизациясы бар трейл кроссовкасы",
    "Grippy trail runner": "Жабысқақ табанды трейл кроссовкасы",
    "Budget lifting shoe": "Арзан штангетка",
    "Cross-training, stable base": "Кросс-тренинг, тұрақты табан",
    "Gym & cross-training": "Зал және кросс-тренинг",
    "Gym & lifting": "Зал және күш жаттығулары",
    "Budget dress oxford": "Арзан классикалық оксфорд",
    "Budget stability running": "Арзан тұрақты жүгіру аяқкиімі"
  },
  "uz": {
    "Running & everyday": "Yugurish va kundalik",
    "Recovery slide": "Tiklanish uchun shippak",
    "Soft recovery slide": "Yumshoq tiklanish shippagi",
    "Contoured cork footbed": "Anatomik po'kak tagcharm",
    "Firm, max support": "Qattiq, maksimal tayanch",
    "Max cushion for walking": "Yurish uchun maksimal amortizatsiya"
  },
  "hi": {
    "Plush cushion with support": "सपोर्ट के साथ नरम कुशनिंग",
    "Cushioned stability": "कुशनिंग के साथ स्टेबिलिटी",
    "Max support, wide sizes": "अधिकतम सपोर्ट, चौड़े साइज़",
    "Cross-training, stable base": "क्रॉस-ट्रेनिंग, स्थिर तला",
    "Gym & lifting": "जिम और लिफ्टिंग",
    "Budget lifting shoe": "किफ़ायती लिफ्टिंग जूता",
    "Olympic lifting, raised heel": "ओलंपिक लिफ्टिंग, ऊँची एड़ी"
  },
  "ka": {
    "Plush cushion with support": "რბილი ამორტიზაცია მხარდაჭერით",
    "Max support, wide sizes": "მაქსიმალური მხარდაჭერა, განიერი ზომები"
  },
  "pt-br": {
    "Plush cushion with support": "Amortecimento macio com suporte",
    "Max support, wide sizes": "Suporte máximo, tamanhos largos",
    "Cross-training, stable base": "Cross training, base estável",
    "Gym & lifting": "Academia e levantamento",
    "Budget lifting shoe": "Tênis de levantamento barato"
  },
  "tr": {
    "Plush cushion with support": "Destekli yumuşak yastıklama",
    "Max support, wide sizes": "Maksimum destek, geniş numaralar",
    "Cross-training, stable base": "Cross training, sağlam taban",
    "Gym & lifting": "Spor salonu ve ağırlık",
    "Budget lifting shoe": "Uygun fiyatlı ağırlık ayakkabısı"
  }
};

const norm = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function labelFor(href, lang) {
  const plain = href.replace(/&amp;/g, "&");
  const hit = BY_LINK.find(([k]) => plain.includes(k));
  if (!hit) return null;
  return (I18N[lang] && I18N[lang][hit[1]]) || hit[1];
}

function fixPickLabels(html, lang) {
  return html.replace(
    /(<a class="pick-img" href="([^"]+)"[\s\S]*?<span class="pick-label">)([^<]*)(<\/span>\s*<p class="pick-name">)(.*?)(<\/p>)/g,
    (all, a, href, label, mid, name, end) => {
      const l = norm(label), n = norm(name);
      if (!l || !n.startsWith(l)) return all;
      const better = labelFor(href, lang);
      return better ? a + esc(better) + mid + name + end : all;
    }
  );
}

module.exports = { fixPickLabels, labelFor };
