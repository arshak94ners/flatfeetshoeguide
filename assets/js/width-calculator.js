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
