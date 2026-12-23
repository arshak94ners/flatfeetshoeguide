/*
 * Calculators on /birkenstock-size-chart/, /japanese-shoe-size-to-us/ and
 * /youth-to-womens-shoe-size/. Each uses the same numbers as the static table
 * on its page. scripts/check-new-pages.js tests them.
 */
(function () {
  "use strict";

  // EU, foot length from-to, Narrow width from-to, Regular width from-to (mm).
  var BIRKENSTOCK = [
    [35, 221, 225, 81, 84, 85, 89], [36, 226, 230, 83, 86, 87, 91], [37, 231, 240, 84, 89, 90, 98], [38, 241, 245, 86, 91, 92, 100],
    [39, 246, 250, 88, 93, 94, 102], [40, 251, 260, 90, 95, 96, 104], [41, 261, 265, 91, 96, 97, 105], [42, 266, 270, 93, 97, 98, 107],
    [43, 271, 280, 95, 100, 101, 109], [44, 281, 285, 97, 102, 103, 111], [45, 286, 290, 99, 104, 105, 113], [46, 291, 300, 101, 106, 107, 115],
    [47, 301, 305, 103, 108, 109, 117], [48, 306, 310, 105, 110, 111, 119], [49, 311, 320, 107, 112, 113, 121], [50, 321, 325, 109, 114, 115, 123]
  ];
  // JP: Nike men's, adidas men's, ASICS men's, Nike women's, adidas women's.
  var JP_BRANDS = { 25: [7, 7, 6.5, 8, 8], 26: [8, 8, 8, 9, 9], 27: [9, 9, 9, 10, 10], 28: [10, 10, 10, 11, 11] };
  var DASH = "\u2013";

  function value(id) { return document.getElementById(id).value; }
  function num(id) { return parseFloat(value(id).replace(",", ".")); }
  function isHalf(n) { return n * 2 === Math.round(n * 2); }
  function item(label, val, main) {
    return '<div class="calc-result-item' + (main ? " is-input" : "") + '"><span class="calc-label">' + label + '</span><span class="calc-value">' + val + "</span></div>";
  }
  function grid(items) { return '<div class="calc-result-grid">' + items.join("") + "</div>"; }
  function note(html) { return '<p class="calc-note">' + html + "</p>"; }
  function error(html) { return '<p class="calc-error" role="alert">' + html + "</p>"; }

  function birkenstock() {
    var unit = value("bk-unit");
    var len = Math.round(num("bk-length") * (unit === "cm" ? 10 : unit === "in" ? 25.4 : 1) * 10) / 10;
    var hasWidth = value("bk-width") !== "";
    var width = num("bk-width");
    if (!(len > 0)) return error("Please enter your foot length as a positive number.");
    if (hasWidth && !(width > 0)) return error("Please enter your foot width in millimeters, or leave it empty.");
    if (len < 221 || len > 325) return error("That length is outside the adult chart (221 to 325 mm). Check the number and the unit.");
    // Between two rows, the first row that is long enough is the larger size.
    var row = BIRKENSTOCK.filter(function (r) { return len <= r[2]; })[0];
    var eu = row[0];
    var items = [
      item("EU size", eu, true),
      item("US women's", eu <= 43 ? eu - 31 : DASH),
      item("US men's", eu >= 38 ? eu - 33 : DASH)
    ];
    var extra = "";
    if (hasWidth && width > row[6]) {
      extra = note('Your foot is wider than Birkenstock Regular in this size. Compare it with the <a href="/shoe-width-chart/">shoe width chart</a>.');
    } else if (hasWidth) {
      items.push(item("Width", width <= row[4] ? "Narrow" : "Regular"));
      if (width < row[3]) extra = note("Your foot is narrower than the Narrow range in this size, so check that the straps hold it.");
    } else {
      extra = note("Add your foot width to see Narrow or Regular.");
    }
    return grid(items) + extra;
  }

  function japanese() {
    var n = num("jp-value");
    var men = value("jp-sex") === "m";
    var fromJp = value("jp-direction") === "jp";
    var jp;
    if (!(n > 0)) return error("Please enter a size as a positive number.");
    if (fromJp) {
      jp = n >= 100 ? n / 10 : n;
      if (jp < 22 || jp > 32) return error("Please enter a Japanese size from 22 to 32 (or 220 to 320 mm).");
      jp = Math.round(jp * 2) / 2;
    } else {
      if (!isHalf(n)) return error("US sizes come in whole and half sizes, such as 8 or 8.5.");
      if (men && (n < 6 || n > 14)) return error("Please enter a US men's size from 6 to 14.");
      if (!men && (n < 5 || n > 15)) return error("Please enter a US women's size from 5 to 15.");
      jp = n + (men ? 18 : 17);
    }
    var html = grid([
      item("JP (cm)", jp, !fromJp),
      item("US men's", jp >= 24 ? jp - 18 : DASH, fromJp && men),
      item("US women's", jp - 17, fromJp && !men)
    ]);
    var b = JP_BRANDS[jp];
    if (b) html += note("By brand at JP " + jp + ": Nike men's " + b[0] + ", adidas men's " + b[1] + ", ASICS men's " + b[2] + ", Nike women's " + b[3] + ", adidas women's " + b[4] + ".");
    return html + note("Brands differ, so check the chart for your model.");
  }

  function youth() {
    var n = num("yw-value");
    var brand = value("yw-brand");
    var crocs = brand === "crocs";
    var gap = crocs ? 2 : brand === "adidas" ? 1 : 1.5;
    var toWomens = value("yw-direction") === "y";
    var min = crocs ? 4 : 3.5;
    var max = crocs ? 6 : 7;
    if (!(n > 0)) return error("Please enter a size as a positive number.");
    if (crocs && n !== Math.round(n)) return error("Crocs come in whole sizes only. Start with the next size up.");
    if (!isHalf(n)) return error("Sizes come in whole and half steps, such as 5 or 5.5.");
    var y = toWomens ? n : n - gap;
    if (y > max || (!toWomens && n > 8.5)) {
      return error((crocs ? "Crocs junior sizes stop at J6." : "Youth sizes usually stop at 7Y.") + ' Compare <a href="/womens-to-mens-shoe-size-conversion/">women\'s to men\'s sizes</a> instead.');
    }
    if (y < min) return error("Please enter a " + (toWomens ? "youth size from " + min + " to " + max : "women's size from " + (min + gap) + " to " + (max + gap)) + ".");
    return grid([
      item(crocs ? "Junior" : "Youth", crocs ? "J" + y : y + "Y", !toWomens),
      item("Women's US", y + gap, toWomens)
    ]) + note("Length only. Width, cushioning and support can differ in the youth version.");
  }

  function bind(id, calculate) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var out = document.getElementById(id + "-result");
      out.hidden = false;
      out.innerHTML = calculate();
    });
  }
  bind("birkenstock-calculator", birkenstock);
  bind("jp-converter", japanese);
  bind("youth-converter", youth);
})();
