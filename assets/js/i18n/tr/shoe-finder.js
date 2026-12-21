/*
 * Shoe Finder quiz — flatfeetshoeguide.com
 * Requires finder-catalog.js (FFSG_CATALOG) to be loaded first.
 *
 * How it works
 *   1. Pick what you need it for (7 categories). Every Amazon product featured on the
 *      site is placed in exactly one of them in finder-catalog.js.
 *   2. A second question narrows to a sub-type (e.g. Walking -> hiking shoes).
 *   3. Arch, width and budget questions are only asked when they matter for that
 *      sub-type (no width question for socks, no arch question for a foot roller).
 *   4. Products in the chosen sub-type are scored on how well their support level, wide
 *      sizing and price tier fit your answers; products we have fully reviewed get a
 *      small bonus. The top three are shown as cards with the reasons they matched; everything else in
 *      that group is listed underneath, so no featured product is ever unreachable.
 *
 * The scoring is our editorial judgement, not a medical assessment.
 */
(function () {
  "use strict";

  var CATALOG = FFSG_CATALOG;

  // Category -> sub-types shown as the second question. A category with a single
  // sub-type (null) skips that question.
  var CATEGORIES = [
    { value: "running", label: "Koşu", subs: null },
    { value: "walking", label: "Yürüyüş, doğa yürüyüşü ve bot", subs: [
      { value: "walk", label: "Günlük yürüyüş / günün çoğunu ayakta geçiriyorum" },
      { value: "hike", label: "Doğa yürüyüşü ve patika ayakkabıları" },
      { value: "boot", label: "Soğuk veya yağışlı havalar için botlar" }
    ] },
    { value: "work", label: "İş vardiyaları, ofis ve klasik", subs: [
      { value: "stand", label: "Uzun süre ayakta geçen vardiyalar (takunya, hemşirelik, perakende, mutfak)" },
      { value: "safety", label: "İşimin gerektirdiği çelik burunlu iş ayakkabıları" },
      { value: "office", label: "Ofis veya klasik ayakkabı" }
    ] },
    { value: "gym", label: "Spor salonu, kort ve golf", subs: [
      { value: "lift", label: "Ağır halter çalışması" },
      { value: "cross", label: "Kardiyo ve karma antrenman" },
      { value: "court", label: "Tenis veya pickleball" },
      { value: "bball", label: "Basketbol" },
      { value: "golf", label: "Golf" }
    ] },
    { value: "sandals", label: "Sandalet, terlik ve ev ayakkabısı", subs: [
      { value: "sandal", label: "Sıcak havalar için sandalet ve terlik" },
      { value: "slipper", label: "Ev içi için terlik ve takunya" }
    ] },
    { value: "casual", label: "Günlük rahat spor ayakkabı", subs: [
      { value: "adult", label: "Kendim için (yetişkin)" },
      { value: "kids", label: "Çocuğum için" }
    ] },
    { value: "insoles", label: "Tabanlık, çorap ve ayak bakımı", subs: [
      { value: "insole", label: "Mevcut ayakkabılarım için tabanlık / ortopedik tabanlık" },
      { value: "aid", label: "Ark bantları, topuk silikonları ve parmak ayırıcılar" },
      { value: "sock", label: "Çorap ve kompresyon kolluklar" },
      { value: "recover", label: "Toparlanma araçları ve germe" }
    ] }
  ];

  // Which follow-up questions make sense for each sub-type.
  var ASK_ARCH = { insole: 1, walk: 1, hike: 1, boot: 1, stand: 1, safety: 1, office: 1, lift: 1, cross: 1, court: 1, bball: 1, golf: 1, sandal: 1, slipper: 1, adult: 1 };
  var NO_WIDTH = { insole: 1, aid: 1, sock: 1, recover: 1 };

  // Guide pages linked from the result ("browse everything in this group").
  var GUIDES = {
    running: ["/best-running-shoes-flat-feet/", "düztabanlar için en iyi koşu ayakkabıları"],
    walk: ["/best-walking-shoes-flat-feet/", "düztabanlar için en iyi yürüyüş ayakkabıları"],
    hike: ["/best-hiking-shoes-for-flat-feet/", "düztabanlar için en iyi doğa yürüyüşü ayakkabıları"],
    boot: ["/best-boots-for-flat-feet/", "düztabanlar için en iyi botlar"],
    stand: ["/best-work-shoes-flat-feet/", "düztabanlar için en iyi iş ayakkabıları"],
    safety: ["/best-work-shoes-flat-feet/", "düztabanlar için en iyi iş ayakkabıları"],
    office: ["/best-dress-shoes-for-flat-feet/", "düztabanlar için en iyi klasik ayakkabılar"],
    lift: ["/best-gym-shoes-flat-feet/", "düztabanlar için en iyi spor salonu ayakkabıları"],
    cross: ["/best-gym-shoes-flat-feet/", "düztabanlar için en iyi spor salonu ayakkabıları"],
    court: ["/best-tennis-and-pickleball-shoes-for-flat-feet/", "düztabanlar için en iyi tenis ve pickleball ayakkabıları"],
    bball: ["/best-basketball-shoes-for-flat-feet/", "düztabanlar için en iyi basketbol ayakkabıları"],
    golf: ["/best-golf-shoes-for-flat-feet/", "düztabanlar için en iyi golf ayakkabıları"],
    sandal: ["/best-sandals-for-flat-feet/", "düztabanlar için en iyi sandaletler"],
    slipper: ["/best-slippers-for-flat-feet/", "düztabanlar için en iyi terlikler"],
    adult: ["/best-shoes-for-flat-feet/", "düztabanlar için en iyi ayakkabılar"],
    kids: ["/best-kids-shoes-for-flat-feet/", "düztabanlar için en iyi çocuk ayakkabıları"],
    insole: ["/best-insoles-for-flat-feet/", "düztabanlar için en iyi tabanlıklar"],
    aid: ["/best-foot-care-tools-for-flat-feet/", "düztabanlar için en iyi ayak bakımı araçları"],
    sock: ["/best-compression-socks-for-flat-feet/", "düztabanlar için en iyi kompresyon çorapları"],
    recover: ["/best-foot-care-tools-for-flat-feet/", "düztabanlar için en iyi ayak bakımı araçları"]
  };

  var TR_PAGES = {"/best-walking-shoes-flat-feet/":1,"/best-boots-for-flat-feet/":1,"/best-dress-shoes-for-flat-feet/":1,"/best-kids-shoes-for-flat-feet/":1,"/best-shoes-for-flat-feet/":1,"/best-basketball-shoes-for-flat-feet/":1,"/best-insoles-for-flat-feet/":1,"/best-running-shoes-flat-feet/":1,"/best-shoes-for-wide-flat-feet/":1,"/shoe-reviews/asics-gel-kayano-review/":1,"/shoe-reviews/brooks-adrenaline-gts-review/":1,"/shoe-reviews/new-balance-990-review/":1,"/shoe-reviews/nike-metcon-review/":1,"/shoe-reviews/superfeet-green-review/":1,"/comparisons/superfeet-green-vs-powerstep-pinnacle/":1,"/shoe-size-conversion-chart/":1,"/shoe-width-chart/":1,"/shoe-finder/":1,"/":1};
  function loc(p) { return TR_PAGES[p] ? "/tr" + p : p; }
  var VARIANT_TR = { "men's": "Erkek", "women's": "Kadın" };

  function subOf(a) {
    if (a.activity === "running") return "running";
    return a.sub;
  }

  var STEPS = [
    {
      id: "activity",
      when: function () { return true; },
      question: "Ne için ihtiyacınız var?",
      options: function () { return CATEGORIES; }
    },
    {
      id: "sub",
      when: function (a) { return !!categoryOf(a.activity).subs; },
      question: "Hangisi size en uygun?",
      options: function (a) { return categoryOf(a.activity).subs; }
    },
    {
      id: "severity",
      when: function (a) { return a.activity === "running" || !!ASK_ARCH[a.sub]; },
      question: "Arkınızdaki çökmeyi / aşırı pronasyonu nasıl tanımlarsınız?",
      options: function () {
        return [
          { value: "mild", label: "Hafif — biraz düz, içe yatma az" },
          { value: "moderate", label: "Orta — belirgin biçimde düz" },
          { value: "severe", label: "Ağır — belirgin ark çökmesi" }
        ];
      }
    },
    {
      id: "width",
      when: function (a) { return !NO_WIDTH[a.sub]; },
      question: "Geniş veya ekstra geniş kalıba ihtiyacınız var mı?",
      options: function () {
        return [
          { value: "standard", label: "Standart genişlik yeterli" },
          { value: "wide", label: "Geniş veya ekstra geniş" }
        ];
      }
    },
    {
      id: "budget",
      when: function () { return true; },
      question: "Bütçeniz nedir?",
      options: function () {
        return [
          { value: "affordable", label: "Uygun fiyatlı olsun" },
          { value: "mid", label: "Orta segment olur" },
          { value: "premium", label: "Fiyatı fark etmez, en iyisi olsun" }
        ];
      }
    }
  ];

  function categoryOf(value) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].value === value) return CATEGORIES[i];
    return { subs: null };
  }

  function activeSteps(answers) {
    return STEPS.filter(function (s) { return s.when(answers); });
  }

  // ---------- matching ----------

  var SEVERITY_SCORE = {
    mild: { 1: 3, 2: 2, 3: 0 },
    moderate: { 1: 1, 2: 3, 3: 2 },
    severe: { 1: -1, 2: 1, 3: 3 }
  };
  var BUDGET_SCORE = {
    affordable: { 1: 3, 2: 1, 3: -2 },
    mid: { 1: 2, 2: 3, 3: 0 },
    premium: { 1: 0, 2: 0, 3: 0 }
  };

  function candidates(a) {
    var sub = subOf(a);
    return CATALOG.filter(function (p) {
      if (a.activity === "running") return p.cat === "running";
      return p.cat === a.activity && p.sub === sub;
    });
  }

  function score(p, a) {
    var s = 0;
    if (a.severity) s += SEVERITY_SCORE[a.severity][p.supp] || 0;
    if (a.width === "wide") s += p.wide ? 3 : -1;
    if (a.budget) s += BUDGET_SCORE[a.budget][p.price] || 0;
    if (p.rev) s += 1.5;
    return s;
  }

  function groupName(p) {
    return p.name.replace(/\s*\((Men's|Women's)\)\s*$/i, "");
  }
  function variantLabel(p) {
    var m = p.name.match(/\((Men's|Women's)\)\s*$/i);
    return m ? m[1] : "";
  }

  // Returns every candidate, best first, with men's/women's versions of the same shoe
  // merged into one entry: [{ p: representative, variants: [...], s: score }]
  function rank(a) {
    var list = candidates(a).map(function (p, i) { return { p: p, s: score(p, a), i: i }; });
    list.sort(function (x, y) { return y.s - x.s || x.i - y.i; });
    var groups = [], byName = {};
    list.forEach(function (x) {
      var g = groupName(x.p), hit = byName[g];
      if (hit) { hit.variants.push(x.p); return; }
      hit = { p: x.p, variants: [x.p], s: x.s, name: g };
      byName[g] = hit;
      groups.push(hit);
    });
    return groups;
  }

  var SUPPORT_LABEL = { 1: "Hafif, esnek destek", 2: "Orta düzey destek", 3: "Sağlam, yapılandırılmış destek" };
  var PRICE_LABEL = { 1: "Bütçe dostu", 2: "Orta segment fiyat", 3: "Premium fiyat" };

  function reasons(p, a) {
    var r = [];
    if (a.activity === "running" || ASK_ARCH[a.sub]) r.push(SUPPORT_LABEL[p.supp]);
    if (a.width === "wide" && p.wide) r.push("Geniş kalıp seçeneği mevcut");
    r.push(PRICE_LABEL[p.price]);
    if (p.rev) r.push("Bu sitede tam olarak incelendi");
    return r;
  }

  function summary(a) {
    var cat = categoryOf(a.activity), parts = [cat.label];
    if (cat.subs) cat.subs.forEach(function (s) { if (s.value === a.sub) parts = [s.label]; });
    var map = { mild: "hafif ark çökmesi", moderate: "orta düzey ark çökmesi", severe: "ağır ark çökmesi" };
    if (a.severity) parts.push(map[a.severity]);
    if (a.width === "wide") parts.push("geniş kalıp");
    parts.push({ affordable: "uygun fiyatlı", mid: "orta segment bütçe", premium: "fiyattan bağımsız en iyisi" }[a.budget]);
    return parts.join(" · ");
  }

  // ---------- rendering ----------

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isIllus(g) {
    for (var i = 0; i < g.variants.length; i++) if (g.variants[i].img && !g.variants[i].illus) return false;
    return true;
  }

  function firstWith(g, key) {
    for (var i = 0; i < g.variants.length; i++) if (g.variants[i][key]) return g.variants[i][key];
    return "";
  }

  function buyButtons(g) {
    return g.variants.map(function (v) {
      var label = g.variants.length > 1 ? ((VARIANT_TR[variantLabel(v).toLowerCase()] || "Bu seçenek") + " — Amazon’da gör") : "Amazon’da fiyatı gör";
      return '<a class="btn btn-primary btn-sm" href="' + escapeHtml(v.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
        escapeHtml(label) + '<span class="visually-hidden"> (yeni sekmede açılır)</span></a>';
    }).join("");
  }

  var SUB_NOUN = { running: "Koşu ayakkabısı", walk: "Yürüyüş ayakkabısı", hike: "Doğa yürüyüşü ayakkabısı", boot: "Bot", stand: "Takunya", safety: "Çelik burunlu iş ayakkabısı", office: "Klasik ayakkabı", lift: "Antrenman ayakkabısı", cross: "Çapraz antrenman ayakkabısı", court: "Kort ayakkabısı", bball: "Basketbol ayakkabısı", golf: "Golf ayakkabısı", sandal: "Sandalet", slipper: "Terlik", adult: "Spor ayakkabı", kids: "Çocuk spor ayakkabısı", insole: "Tabanlık", aid: "Ark desteği", sock: "Çorap", recover: "Ayak toparlanma aracı" };

  function renderProductCard(g, roleLabel, a) {
    var p = g.p, img = firstWith(g, "img"), more = firstWith(g, "more");
    var illus = isIllus(g);
    var photo = '<img src="' + escapeHtml(img) + '" alt="' + (illus ? escapeHtml(SUB_NOUN[p.sub || p.cat] || "Ayakkabı") + " çizimi (bu modelin fotoğrafı değil)" : escapeHtml(g.name)) + '" width="200" height="133" loading="lazy">' +
      (illus ? '<span class="finder-illus-note" aria-hidden="true">Çizim</span>' : "");
    var li = reasons(p, a).map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("");
    return (
      '<div class="finder-product">' +
      '<span class="tag">' + escapeHtml(roleLabel) + "</span>" +
      '<a class="finder-photo" href="' + escapeHtml(p.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
      photo +
      '<span class="visually-hidden"> ' + escapeHtml(g.name) + " (yeni sekmede açılır)</span>" +
      "</a>" +
      "<h3>" + escapeHtml(g.name) + "</h3>" +
      '<ul class="finder-reasons">' + li + "</ul>" +
      '<div class="finder-product-ctas">' + buyButtons(g) +
      (more ? '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(loc(more)) + '">' + (p.rev ? "İncelemenin tamamını oku" : "Bunu nerede ele aldığımızı gör") + "</a>" : "") +
      "</div>" +
      "</div>"
    );
  }

  function renderMoreRow(g) {
    var more = firstWith(g, "more");
    return (
      '<li class="finder-more-item"><span class="finder-more-name">' + escapeHtml(g.name) +
      '<span class="finder-more-meta"> &middot; ' + escapeHtml(PRICE_LABEL[g.p.price]) + "</span></span>" +
      '<span class="finder-more-links">' + buyButtons(g).replace(/btn-primary btn-sm/g, "btn-secondary btn-sm") +
      (more ? '<a class="finder-more-info" href="' + escapeHtml(loc(more)) + '">Ayrıntılar</a>' : "") + "</span></li>"
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("shoe-finder");
    if (!root) return;

    var answers = {};
    var history = [];

    function renderStep() {
      var steps = activeSteps(answers);
      var step = steps[history.length];
      if (!step) { renderResult(); return; }

      var total = steps.length;
      var progressLabel = history.length === 0 ? "Başlayalım" : "Soru " + (history.length + 1) + " / " + total;
      var options = step.options(answers);

      var html =
        '<div class="finder-progress">' + progressLabel + "</div>" +
        "<h2>" + escapeHtml(step.question) + "</h2>" +
        '<div class="finder-options" role="group" aria-label="' + escapeHtml(step.question) + '">';
      options.forEach(function (opt) {
        html += '<button type="button" class="finder-option" data-value="' + escapeHtml(opt.value) + '">' + escapeHtml(opt.label) + "</button>";
      });
      html += "</div>";
      if (history.length > 0) html += '<button type="button" class="finder-back">&larr; Geri</button>';
      root.innerHTML = html;

      root.querySelectorAll(".finder-option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          answers[step.id] = btn.getAttribute("data-value");
          history.push(step.id);
          renderStep();
          if (root.scrollIntoView) root.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      var backBtn = root.querySelector(".finder-back");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          delete answers[history.pop()];
          renderStep();
        });
      }
    }

    function renderResult() {
      var ranked = rank(answers);
      var picks = ranked.slice(0, 3), rest = ranked.slice(3);
      if (!picks.length) {
        root.innerHTML = "<p>Bir şeyler ters gitti — lütfen testi yeniden çözün.</p>";
        return;
      }
      var guide = GUIDES[subOf(answers)];
      var html =
        '<div class="finder-result">' +
        '<p class="eyebrow">Size en yakın eşleşmeler</p>' +
        '<p class="finder-summary">' + escapeHtml(summary(answers)) + "</p>" +
        '<div class="finder-products">';
      picks.forEach(function (p, i) {
        html += renderProductCard(p, i === 0 ? "En iyi eşleşme" : "Bir göz atmaya değer", answers);
      });
      html += "</div>";
      if (rest.length) {
        html += '<h3 class="finder-more-title">Bu gruptaki diğer eşleşmeler (' + rest.length + ")</h3>" +
          '<ul class="finder-more">' + rest.map(renderMoreRow).join("") + "</ul>";
      }
      if (guide) {
        html += '<p class="muted">Tam listeyi mi istiyorsunuz? <a href="' + loc(guide[0]) + '">' + escapeHtml(guide[1]) + "</a> rehberine göz atın.</p>";
      }
      html +=
        '<p class="muted">Destek düzeyleri, her ürüne dair kendi değerlendirmemizdir; tıbbi bir değerlendirme değildir. Sürekli ağrınız varsa bir podoloğa görünün.</p>' +
        '<button type="button" class="btn btn-secondary" id="finder-restart">Testi yeniden çöz</button>' +
        "</div>";
      root.innerHTML = html;
      root.querySelector("#finder-restart").addEventListener("click", function () {
        answers = {};
        history = [];
        renderStep();
      });
      if (root.scrollIntoView) root.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    renderStep();
  });

  // Exposed for the coverage test (scripts/check-finder-coverage.js) and debugging.
  window.FFSG_FINDER = { rank: rank, groupName: groupName, candidates: candidates, CATEGORIES: CATEGORIES };
})();
