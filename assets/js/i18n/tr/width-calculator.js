/*
 * Shoe width calculator — flatfeetshoeguide.com/shoe-width-chart/
 *
 * Same rules as the tables on the page (scripts/reference-tables.js):
 * US men's size = 3 x foot length (in) - 22, US women's = 3 x length - 20.5,
 * medium width (men's D, women's B) = 37.5% of foot length, and each width
 * letter is 3/16 in (Brannock). Text follows the page's <html lang>.
 */
(function () {
  "use strict";

  var STEP = 3 / 16;
  var LETTERS = ["4A", "3A", "2A", "A", "B", "C", "D", "E", "2E", "3E", "4E", "5E", "6E"];
  var MEDIUM = { m: LETTERS.indexOf("D"), w: LETTERS.indexOf("B") };

  var TEXT = {
    en: {
      size: "US size", width: "Width", fit: "Fit", ratio: "Width / length",
      men: "men's", women: "women's",
      fits: ["Narrow", "Medium", "Wide", "Extra wide", "Beyond extra wide"],
      bad: "Please enter both measurements as positive numbers.",
      range: "Those numbers don't look like an adult foot (length about 20–33 cm / 8–13 in, width about 28–50% of length). Please re-measure.",
      note: "Estimated from the Brannock rules in the charts below. Try your first pair in this width, and go one width up if you'll use a thick orthotic.",
      womenWide: "That's wider than most women's shoes are made. Look at men's shoes in your converted size (US women's minus 1.5) in 2E or 4E."
    },
    ru: {
      size: "Размер US", width: "Полнота", fit: "Посадка", ratio: "Ширина / длина",
      men: "муж.", women: "жен.",
      fits: ["Узкая", "Средняя", "Широкая", "Очень широкая", "Шире стандартных"],
      bad: "Введите оба замера положительными числами.",
      range: "Такие значения не похожи на стопу взрослого (длина около 20–33 см, ширина около 28–50% длины). Пожалуйста, перемеряйте.",
      note: "Оценка по правилам Brannock из таблиц ниже. Первую пару примеряйте в этой полноте, а если носите толстую стельку — на одну полноту шире.",
      womenWide: "Это шире, чем шьётся большинство женской обуви. Посмотрите мужские модели в пересчитанном размере (женский US минус 1,5) в полноте 2E или 4E."
    },
    hy: {
      size: "US չափս",
      width: "Լայնություն",
      fit: "Նստվածք",
      ratio: "Լայնություն / երկարություն",
      men: "տղամարդու",
      women: "կանացի",
      fits: ["Նեղ", "Միջին", "Լայն", "Հավելյալ լայն", "Ստանդարտից լայն"],
      bad: "Մուտքագրեք երկու չափումն էլ որպես դրական թվեր։",
      range: "Այս թվերը նման չեն մեծահասակի ոտքի (երկարությունը մոտ 20–33 սմ, լայնությունը՝ երկարության մոտ 28–50%-ը)։ Խնդրում ենք նորից չափել։",
      note: "Գնահատված է ներքևի աղյուսակների Brannock կանոններով։ Առաջին զույգը փորձեք այս լայնությամբ, իսկ եթե հաստ օրթոպեդիկ ներդիր եք կրելու, վերցրեք մեկ լայնություն ավելի։",
      womenWide: "Սա ավելի լայն է, քան կանացի կոշիկների մեծ մասը։ Նայեք տղամարդու կոշիկներ փոխարկված չափսով (US կանացի չափսը հանած 1,5)՝ 2E կամ 4E լայնությամբ։"
    },
    kk: {
      size: "US өлшемі",
      width: "Кеңдік",
      fit: "Отыруы",
      ratio: "Ені / ұзындығы",
      men: "ерлер",
      women: "әйелдер",
      fits: ["Тар", "Орташа", "Кең", "Өте кең", "Стандарттан кең"],
      bad: "Екі өлшемді де оң сан түрінде енгізіңіз.",
      range: "Бұл сандар ересек адамның табанына ұқсамайды (ұзындығы шамамен 20–33 см / 8–13 дюйм, ені ұзындығының шамамен 28–50%-ы). Қайта өлшеп көріңіз.",
      note: "Төмендегі кестелердегі Brannock ережелері бойынша шамаланған. Алғашқы жұпты осы кеңдікте киіп көріңіз, ал қалың ортопедиялық табан салғыш салсаңыз, бір саты кеңірегін алыңыз.",
      womenWide: "Бұл әйелдер аяқ киімінің көбі шығарылатын кеңдіктен де кең. Ауыстырылған өлшеміңіздегі (US әйелдер өлшемі минус 1,5) 2E немесе 4E кеңдігіндегі ерлер аяқ киімін қараңыз."
    },
    uk: {
      size: "Розмір US",
      width: "Повнота",
      fit: "Посадка",
      ratio: "Ширина / довжина",
      men: "чол.",
      women: "жін.",
      fits: ["Вузька", "Середня", "Широка", "Дуже широка", "Ширша за стандартні"],
      bad: "Введіть обидва заміри додатними числами.",
      range: "Такі значення не схожі на стопу дорослого (довжина близько 20–33 см, ширина близько 28–50% довжини). Будь ласка, переміряйте.",
      note: "Оцінка за правилами Brannock із таблиць нижче. Першу пару приміряйте в цій повноті, а якщо носитимете товсту ортопедичну устілку — на одну повноту ширше.",
      womenWide: "Це ширше, ніж шиють більшість жіночого взуття. Подивіться чоловічі моделі в перерахованому розмірі (жіночий US мінус 1,5) у повноті 2E або 4E."
    },
    uz: {
      size: "US o'lchami",
      width: "Kenglik",
      fit: "Mos kelish",
      ratio: "Kenglik / uzunlik",
      men: "erkaklar",
      women: "ayollar",
      fits: ["Tor", "O'rtacha", "Keng", "Juda keng", "Juda kengdan ham keng"],
      bad: "Iltimos, ikkala o'lchovni ham musbat son sifatida kiriting.",
      range: "Bu raqamlar kattalar oyog'iga o'xshamaydi (uzunlik taxminan 20–33 sm / 8–13 dyuym, kenglik uzunlikning taxminan 28–50% i). Iltimos, qayta o'lchang.",
      note: "Quyidagi jadvallardagi Brannock qoidalari asosida hisoblangan. Birinchi juftni shu kenglikda sinab ko'ring, qalin ortopedik taglik ishlatsangiz, bir pog'ona kengrog'ini oling.",
      womenWide: "Bu ko'pchilik ayollar poyabzallari chiqariladigan kenglikdan kengroq. O'girilgan o'lchamingizdagi (US ayollar minus 1,5) 2E yoki 4E kenglikdagi erkaklar poyabzallariga qarang."
    },
    tr: {
      size: "US numarası",
      width: "Genişlik",
      fit: "Kalıp",
      ratio: "Genişlik / uzunluk",
      men: "erkek",
      women: "kadın",
      fits: ["Dar", "Orta", "Geniş", "Ekstra geniş", "Ekstra genişten de geniş"],
      bad: "Lütfen iki ölçümü de pozitif sayı olarak girin.",
      range: "Bu sayılar yetişkin bir ayağa benzemiyor (uzunluk yaklaşık 20–33 cm / 8–13 inç, genişlik uzunluğun yaklaşık %28–50’si). Lütfen yeniden ölçün.",
      note: "Aşağıdaki tablolardaki Brannock kurallarına göre tahmin edilmiştir. İlk çiftinizi bu genişlikte deneyin; kalın bir ortopedik tabanlık kullanacaksanız bir genişlik adımı daha genişini alın.",
      womenWide: "Bu, çoğu kadın ayakkabısının üretildiği genişlikten daha geniş. Dönüştürülmüş numaranızdaki (US kadın numarası eksi 1,5) erkek ayakkabılarına 2E veya 4E kalıpta bakın."
    }
  };

  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var t = TEXT[lang] || TEXT.en;

  function num(id) {
    return parseFloat(String(document.getElementById(id).value).replace(",", "."));
  }

  // Steps from medium, the same for both scales (men's D/2E/4E sit at 0/+2/+4,
  // women's B/D/2E too): <=-2 narrow, -1..0 medium, 1..2 wide, 3..4 extra wide.
  function fitIndex(steps) {
    if (steps <= -2) return 0;
    if (steps <= 0) return 1;
    if (steps <= 2) return 2;
    if (steps <= 4) return 3;
    return 4;
  }

  function item(label, value, isMain) {
    return '<div class="calc-result-item' + (isMain ? " is-input" : "") + '"><span class="calc-label">' + label + '</span><span class="calc-value">' + value + "</span></div>";
  }

  function calculate(e) {
    e.preventDefault();
    var out = document.getElementById("wc-result");
    var sex = document.getElementById("wc-sex").value;
    var unit = document.getElementById("wc-unit").value;
    var len = num("wc-length");
    var wid = num("wc-width");
    out.hidden = false;

    if (!(len > 0) || !(wid > 0)) {
      out.innerHTML = '<p class="calc-error" role="alert">' + t.bad + "</p>";
      return;
    }
    if (unit === "cm") {
      len = len / 2.54;
      wid = wid / 2.54;
    }
    var ratio = wid / len;
    if (len < 7.8 || len > 13.2 || ratio < 0.28 || ratio > 0.5) {
      out.innerHTML = '<p class="calc-error" role="alert">' + t.range + "</p>";
      return;
    }

    var size = Math.round((3 * len - (sex === "m" ? 22 : 20.5)) * 2) / 2;
    var steps = Math.round((wid - 0.375 * len) / STEP);
    var idx = Math.max(0, Math.min(LETTERS.length - 1, MEDIUM[sex] + steps));
    var fit = fitIndex(steps);

    var html = '<div class="calc-result-grid">' +
      item(t.size, size + " " + (sex === "m" ? t.men : t.women), false) +
      item(t.width, LETTERS[idx], true) +
      item(t.fit, t.fits[fit], false) +
      item(t.ratio, Math.round(ratio * 1000) / 10 + "%", false) +
      "</div>";
    if (sex === "w" && steps >= 4) html += '<p class="calc-note">' + t.womenWide + "</p>";
    html += '<p class="calc-note">' + t.note + "</p>";
    out.innerHTML = html;
  }

  var form = document.getElementById("width-calculator");
  if (form) form.addEventListener("submit", calculate);
})();
