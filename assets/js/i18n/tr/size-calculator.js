/*
 * Shoe size calculator — flatfeetshoeguide.com
 *
 * Reference dataset mirrors the conversion table printed on this page.
 * EU and CM columns are set from the real definitions of each scale
 * (EU/Paris point = 2/3 cm per size; US point = 1/3 inch per size),
 * anchored on the widely-cited EU 42 = US M9 = UK 8 = 27cm equivalence.
 * US Women's = US Men's + 1.5 and UK = US Men's - 1, the standard
 * offsets used across most general size charts. Because real brands
 * round differently, treat every result as an estimate — see the
 * disclaimer printed with each result.
 */
(function () {
  "use strict";

  var TABLE = [
    { eu: 35, usM: 3.5, cm: 22.5 },
    { eu: 36, usM: 4.5, cm: 23.0 },
    { eu: 37, usM: 5.0, cm: 23.5 },
    { eu: 38, usM: 6.0, cm: 24.5 },
    { eu: 39, usM: 6.5, cm: 25.0 },
    { eu: 40, usM: 7.5, cm: 25.5 },
    { eu: 41, usM: 8.0, cm: 26.5 },
    { eu: 42, usM: 9.0, cm: 27.0 },
    { eu: 43, usM: 10.0, cm: 27.5 },
    { eu: 44, usM: 10.5, cm: 28.5 },
    { eu: 45, usM: 11.5, cm: 29.0 },
    { eu: 46, usM: 12.0, cm: 29.5 },
    { eu: 47, usM: 13.0, cm: 30.5 },
    { eu: 48, usM: 13.5, cm: 31.0 },
    { eu: 49, usM: 14.5, cm: 31.5 },
    { eu: 50, usM: 15.5, cm: 32.5 }
  ];

  // Table bounds (EU 35-50) are what we can interpolate precisely.
  // PLAUSIBLE bounds are wider "this is still a real shoe size" limits,
  // used only to decide whether to show a clamped estimate (with a
  // caveat) or refuse outright because the input isn't a shoe size at all.
  var PLAUSIBLE = {
    eu: [30, 52],
    usM: [1, 17],
    usW: [2.5, 19],
    uk: [0, 16],
    cm: [18, 34]
  };

  // Interface text follows the page's <html lang>; English is the fallback.
  var TEXT = {
    en: {
      labels: { eu: "EU", usM: "US Men's", usW: "US Women's", uk: "UK", cm: "CM" },
      invalid: "Please enter a valid size, e.g. 9 or 9.5.",
      unknown: "Unknown sizing system.",
      range: function (label, lo, hi) { return label + " sizes are generally between " + lo + " and " + hi + " for adults. Double-check the value and system you selected."; },
      beyond: "That size is past the edge of our EU 35–50 reference table, so this is the closest boundary estimate, not a precise interpolation. Please check the manufacturer's own size chart directly.",
      note: "Estimated by interpolating our EU 35–50 reference table. Fit varies by brand and last — always confirm against the manufacturer’s official size chart before buying, especially for EU 42–45 and half sizes.",
      ph: { eu: "e.g. 42", usM: "e.g. 9.5", usW: "e.g. 11", uk: "e.g. 8.5", cm: "e.g. 27" }
    },
    tr: {
      labels: { eu: "EU", usM: "US Erkek", usW: "US Kadın", uk: "UK", cm: "CM" },
      invalid: "Lütfen geçerli bir numara girin, örn. 42 veya 27.5.",
      unknown: "Bilinmeyen numara sistemi.",
      range: function (label, lo, hi) { return "Yetişkinlerde " + label + " numaraları genellikle " + lo + " ile " + hi + " arasındadır. Girdiğiniz değeri ve seçtiğiniz sistemi kontrol edin."; },
      beyond: "Bu numara EU 35–50 başvuru tablomuzun sınırlarının dışında kalıyor; bu yüzden gösterilen sonuç hassas bir hesaplama değil, en yakın sınır değerine göre yapılmış bir tahmindir. Lütfen doğrudan üreticinin kendi numara tablosuna bakın.",
      note: "EU 35–50 başvuru tablomuz ara değerlenerek tahmin edilmiştir. Kalıp markaya ve ayakkabı kalıbına göre değişir; satın almadan önce, özellikle EU 42–45 ve yarım numaralar için, mutlaka üreticinin resmî numara tablosuyla karşılaştırın.",
      ph: { eu: "örn. 42", usM: "örn. 9.5", usW: "örn. 11", uk: "örn. 8.5", cm: "örn. 27" }
    },
    zh: {
      labels: { eu: "EU", usM: "US 男码", usW: "US 女码", uk: "UK", cm: "厘米" },
      invalid: "请输入有效的尺码，例如 42 或 27.5。",
      unknown: "未知的尺码体系。",
      range: function (label, lo, hi) { return "成人的 " + label + " 尺码通常在 " + lo + " 到 " + hi + " 之间。请检查输入的数值和所选体系。"; },
      beyond: "该尺码超出了我们 EU 35–50 的参考表范围，因此显示的是最接近的边界估算值，而非精确换算。请以厂家的尺码表为准。",
      note: "根据我们的 EU 35–50 参考表插值估算。具体合脚程度取决于品牌和鞋楦，购买前请务必对照厂家官方尺码表，尤其是 EU 42–45 以及半码。",
      ph: { eu: "例如 42", usM: "例如 9.5", usW: "例如 11", uk: "例如 8.5", cm: "例如 27" }
    },
    ru: {
      labels: { eu: "EU", usM: "US муж.", usW: "US жен.", uk: "UK", cm: "см" },
      invalid: "Введите корректный размер, например 42 или 27,5.",
      unknown: "Неизвестная система размеров.",
      range: function (label, lo, hi) { return "Размеры " + label + " у взрослых обычно от " + lo + " до " + hi + ". Проверьте значение и выбранную систему."; },
      beyond: "Этот размер за пределами нашей таблицы EU 35–50, поэтому показана ближайшая граничная оценка, а не точный расчёт. Сверьтесь с таблицей производителя.",
      note: "Оценка по нашей таблице EU 35–50. Посадка зависит от бренда и колодки — перед покупкой сверяйтесь с официальной таблицей производителя, особенно для EU 42–45 и половинных размеров.",
      ph: { eu: "напр. 42", usM: "напр. 9.5", usW: "напр. 11", uk: "напр. 8.5", cm: "напр. 27" }
    },
    hy: {
      labels: {
        eu: "EU",
        usM: "US տղամարդու",
        usW: "US կանացի",
        uk: "UK",
        cm: "սմ"
      },
      invalid: "Մուտքագրեք ճիշտ չափս, օրինակ 42 կամ 27,5։",
      unknown: "Անհայտ չափսերի համակարգ։",
      range: function (label, lo, hi) { return label + " չափսերը մեծահասակների համար սովորաբար " + lo + "-ից " + hi + " են։ Ստուգեք արժեքը և ընտրված համակարգը։"; },
      beyond: "Այս չափսը մեր EU 35–50 աղյուսակի սահմաններից դուրս է, ուստի ցույց է տրված ամենամոտ սահմանային գնահատականը, ոչ թե ճշգրիտ հաշվարկ։ Ստուգեք արտադրողի սեփական չափսերի աղյուսակը։",
      note: "Գնահատված է մեր EU 35–50 աղյուսակի ինտերպոլացիայով։ Նստվածքը կախված է բրենդից և կաղապարից. գնելուց առաջ միշտ ստուգեք արտադրողի պաշտոնական չափսերի աղյուսակը, հատկապես EU 42–45 և կես չափսերի համար։",
      ph: {
        eu: "օր. 42",
        usM: "օր. 9.5",
        usW: "օր. 11",
        uk: "օր. 8.5",
        cm: "օր. 27"
      }
    },
    kk: {
      labels: {
        eu: "EU",
        usM: "US ерлер",
        usW: "US әйелдер",
        uk: "UK",
        cm: "см"
      },
      invalid: "Дұрыс өлшем енгізіңіз, мысалы 42 немесе 27,5.",
      unknown: "Белгісіз өлшем жүйесі.",
      range: function (label, lo, hi) { return label + " өлшемдері ересектерде әдетте " + lo + "–" + hi + " аралығында болады. Мәнді және таңдалған жүйені тексеріңіз."; },
      beyond: "Бұл өлшем EU 35–50 анықтамалық кестеміздің шегінен тыс, сондықтан нақты есеп емес, ең жақын шекаралық баға көрсетілді. Өндірушінің өз өлшем кестесін тексеріңіз.",
      note: "EU 35–50 анықтамалық кестеміз бойынша шамаланған. Аяққа отыруы бренд пен қолыпқа байланысты, сондықтан сатып алар алдында өндірушінің ресми өлшем кестесімен міндетті түрде салыстырыңыз, әсіресе EU 42–45 және жарты өлшемдер үшін.",
      ph: {
        eu: "мыс. 42",
        usM: "мыс. 9.5",
        usW: "мыс. 11",
        uk: "мыс. 8.5",
        cm: "мыс. 27"
      }
    },
    uk: {
      labels: {
        eu: "EU",
        usM: "US (чол.)",
        usW: "US (жін.)",
        uk: "UK",
        cm: "см"
      },
      invalid: "Введіть коректний розмір, наприклад 42 або 27,5.",
      unknown: "Невідома система розмірів.",
      range: function (label, lo, hi) { return "Розміри " + label + " у дорослих зазвичай від " + lo + " до " + hi + ". Перевірте значення й обрану систему."; },
      beyond: "Цей розмір за межами нашої довідкової таблиці EU 35–50, тому показано найближчу граничну оцінку, а не точний розрахунок. Звіртеся з таблицею розмірів виробника.",
      note: "Оцінка за інтерполяцією нашої довідкової таблиці EU 35–50. Посадка залежить від бренду й колодки — перед покупкою завжди звіряйтеся з офіційною таблицею розмірів виробника, особливо для EU 42–45 і половинних розмірів.",
      ph: {
        eu: "напр. 42",
        usM: "напр. 9.5",
        usW: "напр. 11",
        uk: "напр. 8.5",
        cm: "напр. 27"
      }
    },
    uz: {
      labels: {
        eu: "EU",
        usM: "US erkaklar",
        usW: "US ayollar",
        uk: "UK",
        cm: "SM"
      },
      invalid: "Iltimos, to'g'ri o'lcham kiriting, masalan 42 yoki 27,5.",
      unknown: "Noma'lum o'lcham tizimi.",
      range: function (label, lo, hi) { return label + " o'lchamlari kattalarda odatda " + lo + " dan " + hi + " gacha bo'ladi. Kiritilgan qiymat va tanlangan tizimni tekshiring."; },
      beyond: "Bu o'lcham EU 35–50 ma'lumotnoma jadvalimiz chegarasidan tashqarida, shuning uchun aniq interpolyatsiya emas, eng yaqin chegaraviy taxmin ko'rsatildi. Ishlab chiqaruvchining o'z o'lcham jadvalini tekshiring.",
      note: "EU 35–50 ma'lumotnoma jadvalimiz asosida interpolyatsiya qilib hisoblangan. Mos kelish brend va qolipga bog'liq: sotib olishdan oldin har doim ishlab chiqaruvchining rasmiy o'lcham jadvali bilan solishtiring, ayniqsa EU 42–45 va yarim o'lchamlarda.",
      ph: {
        eu: "masalan, 42",
        usM: "masalan, 9.5",
        usW: "masalan, 11",
        uk: "masalan, 8.5",
        cm: "masalan, 27"
      }
    }
  };
  var T = TEXT[(document.documentElement.lang || "en").slice(0, 2)] || TEXT.en;
  var SYSTEM_LABELS = T.labels;

  function roundHalf(x) {
    return Math.round(x * 2) / 2;
  }

  function formatSize(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, "");
  }

  function toKeyAndTarget(system, value) {
    if (system === "eu") return { key: "eu", target: value };
    if (system === "cm") return { key: "cm", target: value };
    if (system === "usM") return { key: "usM", target: value };
    if (system === "usW") return { key: "usM", target: value - 1.5 };
    if (system === "uk") return { key: "usM", target: value + 1 };
    return null;
  }

  // Convert any system's input value to its US Men's-scale equivalent
  // (except eu/cm, which are looked up directly), then interpolate
  // across the table to derive every other system.
  function convert(system, rawValue) {
    var value = parseFloat(String(rawValue).replace(",", "."));
    if (isNaN(value) || value <= 0) {
      return { error: T.invalid };
    }

    var plausible = PLAUSIBLE[system];
    if (!plausible) {
      return { error: T.unknown };
    }
    if (value < plausible[0] || value > plausible[1]) {
      return { error: T.range(SYSTEM_LABELS[system], formatSize(plausible[0]), formatSize(plausible[1])) };
    }

    var mapped = toKeyAndTarget(system, value);
    var key = mapped.key;
    var target = mapped.target;

    var first = TABLE[0];
    var last = TABLE[TABLE.length - 1];
    var beyondTable = false;
    var clamped = target;

    if (target < first[key]) {
      beyondTable = true;
      clamped = first[key];
    } else if (target > last[key]) {
      beyondTable = true;
      clamped = last[key];
    }

    var lower = TABLE[0];
    var upper = TABLE[TABLE.length - 1];
    for (var i = 0; i < TABLE.length - 1; i++) {
      if (clamped >= TABLE[i][key] && clamped <= TABLE[i + 1][key]) {
        lower = TABLE[i];
        upper = TABLE[i + 1];
        break;
      }
    }

    var span = upper[key] - lower[key];
    var fraction = span === 0 ? 0 : (clamped - lower[key]) / span;

    var eu = lower.eu + fraction * (upper.eu - lower.eu);
    var cm = lower.cm + fraction * (upper.cm - lower.cm);
    var usM = lower.usM + fraction * (upper.usM - lower.usM);

    return {
      eu: roundHalf(eu),
      usM: roundHalf(usM),
      usW: roundHalf(usM + 1.5),
      uk: roundHalf(usM - 1),
      cm: roundHalf(cm),
      beyondTable: beyondTable
    };
  }

  function renderResult(container, system, result) {
    if (result.error) {
      container.hidden = false;
      container.innerHTML = '<p class="calc-error" role="alert">' + result.error + "</p>";
      return;
    }

    var items = [
      { key: "eu", label: SYSTEM_LABELS.eu, value: formatSize(result.eu) },
      { key: "usM", label: SYSTEM_LABELS.usM, value: formatSize(result.usM) },
      { key: "usW", label: SYSTEM_LABELS.usW, value: formatSize(result.usW) },
      { key: "uk", label: SYSTEM_LABELS.uk, value: formatSize(result.uk) },
      { key: "cm", label: SYSTEM_LABELS.cm, value: formatSize(result.cm) }
    ];

    var html = '<div class="calc-result-grid">';
    items.forEach(function (item) {
      var isInput = item.key === system;
      html +=
        '<div class="calc-result-item' + (isInput ? " is-input" : "") + '">' +
        '<span class="calc-label">' + item.label + "</span>" +
        '<span class="calc-value">' + item.value + "</span>" +
        "</div>";
    });
    html += "</div>";

    if (result.beyondTable) {
      html += '<p class="calc-error">' + T.beyond + "</p>";
    } else {
      html += '<p class="calc-note">' + T.note + "</p>";
    }

    container.hidden = false;
    container.innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("size-calculator");
    var result = document.getElementById("calc-result");
    var valueInput = document.getElementById("calc-value");
    var systemSelect = document.getElementById("calc-system");
    if (!form || !result || !valueInput || !systemSelect) return;

    var PLACEHOLDERS = T.ph;

    function syncBoundsToSystem() {
      var bounds = PLAUSIBLE[systemSelect.value];
      if (!bounds) return;
      valueInput.min = String(bounds[0]);
      valueInput.max = String(bounds[1]);
      valueInput.placeholder = PLACEHOLDERS[systemSelect.value] || "";
    }

    systemSelect.addEventListener("change", syncBoundsToSystem);
    syncBoundsToSystem();

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = valueInput.value;
      var system = systemSelect.value;
      renderResult(result, system, convert(system, value));
    });
  });
})();
