/*
 * Shoe Finder quiz — flatfeetshoeguide.com (Hindi)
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

  // Pages that exist in Hindi; in-site links to them are sent to the /hi/ version.
  var HI_PAGES = {"/best-walking-shoes-flat-feet/":1,"/best-boots-for-flat-feet/":1,"/best-dress-shoes-for-flat-feet/":1,"/best-kids-shoes-for-flat-feet/":1,"/best-shoes-for-flat-feet/":1,"/best-basketball-shoes-for-flat-feet/":1,"/best-insoles-for-flat-feet/":1,"/best-running-shoes-flat-feet/":1,"/best-shoes-for-wide-flat-feet/":1,"/shoe-reviews/asics-gel-kayano-review/":1,"/shoe-reviews/brooks-adrenaline-gts-review/":1,"/shoe-reviews/new-balance-990-review/":1,"/shoe-reviews/nike-metcon-review/":1,"/shoe-reviews/superfeet-green-review/":1,"/comparisons/superfeet-green-vs-powerstep-pinnacle/":1,"/shoe-size-conversion-chart/":1,"/shoe-width-chart/":1,"/shoe-finder/":1,"/":1};
  function loc(p) { return HI_PAGES[p] ? "/hi" + p : p; }

  // Category -> sub-types shown as the second question. A category with a single
  // sub-type (null) skips that question.
  var CATEGORIES = [
    { value: "running", label: "रनिंग", subs: null },
    { value: "walking", label: "पैदल चलना, हाइकिंग और बूट्स", subs: [
      { value: "walk", label: "रोज़ का पैदल चलना / दिन भर खड़े या चलते रहना" },
      { value: "hike", label: "हाइकिंग और ट्रेल शूज़" },
      { value: "boot", label: "ठंड या बारिश के मौसम के लिए बूट्स" }
    ] },
    { value: "work", label: "काम की शिफ़्ट, ऑफ़िस और ड्रेस", subs: [
      { value: "stand", label: "पैरों पर लंबी शिफ़्ट (क्लॉग, नर्सिंग, रिटेल, किचन)" },
      { value: "safety", label: "सेफ़्टी-टो वाले जूते, जो मेरे काम में ज़रूरी हैं" },
      { value: "office", label: "ऑफ़िस या ड्रेस शूज़" }
    ] },
    { value: "gym", label: "जिम, कोर्ट और गोल्फ़", subs: [
      { value: "lift", label: "भारी वज़न उठाना" },
      { value: "cross", label: "कार्डियो और मिली-जुली ट्रेनिंग" },
      { value: "court", label: "टेनिस या पिकलबॉल" },
      { value: "bball", label: "बास्केटबॉल" },
      { value: "golf", label: "गोल्फ़" }
    ] },
    { value: "sandals", label: "सैंडल, स्लाइड और चप्पल", subs: [
      { value: "sandal", label: "गर्मी के मौसम के लिए सैंडल और स्लाइड" },
      { value: "slipper", label: "घर में पहनने के लिए स्लिपर और क्लॉग" }
    ] },
    { value: "casual", label: "रोज़ के कैज़ुअल स्नीकर", subs: [
      { value: "adult", label: "मेरे लिए (वयस्क)" },
      { value: "kids", label: "मेरे बच्चे के लिए" }
    ] },
    { value: "insoles", label: "इनसोल, मोज़े और पैरों की देखभाल", subs: [
      { value: "insole", label: "मेरे मौजूदा जूतों के लिए इनसोल / ऑर्थोटिक्स" },
      { value: "aid", label: "आर्च ब्रेस, हील कप और टो स्पेसर" },
      { value: "sock", label: "मोज़े और कम्प्रेशन स्लीव" },
      { value: "recover", label: "रिकवरी टूल और स्ट्रेचिंग" }
    ] }
  ];

  // Which follow-up questions make sense for each sub-type.
  var ASK_ARCH = { insole: 1, walk: 1, hike: 1, boot: 1, stand: 1, safety: 1, office: 1, lift: 1, cross: 1, court: 1, bball: 1, golf: 1, sandal: 1, slipper: 1, adult: 1 };
  var NO_WIDTH = { insole: 1, aid: 1, sock: 1, recover: 1 };

  // Guide pages linked from the result ("browse everything in this group").
  var GUIDES = {
    running: ["/best-running-shoes-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ रनिंग शूज़"],
    walk: ["/best-walking-shoes-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ वॉकिंग शूज़"],
    hike: ["/best-hiking-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ हाइकिंग शूज़"],
    boot: ["/best-boots-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ बूट्स"],
    stand: ["/best-work-shoes-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ वर्क शूज़"],
    safety: ["/best-work-shoes-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ वर्क शूज़"],
    office: ["/best-dress-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ ड्रेस शूज़"],
    lift: ["/best-gym-shoes-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ जिम शूज़"],
    cross: ["/best-gym-shoes-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ जिम शूज़"],
    court: ["/best-tennis-and-pickleball-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ टेनिस और पिकलबॉल शूज़"],
    bball: ["/best-basketball-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ बास्केटबॉल शूज़"],
    golf: ["/best-golf-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ गोल्फ़ शूज़"],
    sandal: ["/best-sandals-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ सैंडल"],
    slipper: ["/best-slippers-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ स्लिपर"],
    adult: ["/best-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ जूते"],
    kids: ["/best-kids-shoes-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ बच्चों के जूते"],
    insole: ["/best-insoles-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ इनसोल"],
    aid: ["/best-foot-care-tools-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ पैरों की देखभाल के टूल"],
    sock: ["/best-compression-socks-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ कम्प्रेशन मोज़े"],
    recover: ["/best-foot-care-tools-for-flat-feet/", "फ्लैट फीट के लिए सर्वश्रेष्ठ पैरों की देखभाल के टूल"]
  };

  function subOf(a) {
    if (a.activity === "running") return "running";
    return a.sub;
  }

  var STEPS = [
    {
      id: "activity",
      when: function () { return true; },
      question: "आपको यह किस काम के लिए चाहिए?",
      options: function () { return CATEGORIES; }
    },
    {
      id: "sub",
      when: function (a) { return !!categoryOf(a.activity).subs; },
      question: "इनमें से कौन-सा सबसे सही बैठता है?",
      options: function (a) { return categoryOf(a.activity).subs; }
    },
    {
      id: "severity",
      when: function (a) { return a.activity === "running" || !!ASK_ARCH[a.sub]; },
      question: "आप अपने आर्च के धँसने / ओवरप्रोनेशन को कैसे बताएँगे?",
      options: function () {
        return [
          { value: "mild", label: "हल्का — थोड़ा सपाट, पैर ज़्यादा अंदर नहीं मुड़ता" },
          { value: "moderate", label: "मध्यम — साफ़ तौर पर सपाट" },
          { value: "severe", label: "गंभीर — आर्च काफ़ी धँसा हुआ" }
        ];
      }
    },
    {
      id: "width",
      when: function (a) { return !NO_WIDTH[a.sub]; },
      question: "क्या आपको वाइड या एक्स्ट्रा-वाइड फिट चाहिए?",
      options: function () {
        return [
          { value: "standard", label: "स्टैंडर्ड चौड़ाई ठीक है" },
          { value: "wide", label: "वाइड या एक्स्ट्रा-वाइड" }
        ];
      }
    },
    {
      id: "budget",
      when: function () { return true; },
      question: "आपका बजट क्या है?",
      options: function () {
        return [
          { value: "affordable", label: "किफ़ायती रखें" },
          { value: "mid", label: "मध्यम दाम ठीक है" },
          { value: "premium", label: "कीमत जो भी हो, सबसे अच्छा विकल्प" }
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
  var VARIANT_HI = { "men's": "पुरुषों का", "women's": "महिलाओं का" };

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

  var SUPPORT_LABEL = { 1: "हल्का, लचीला सपोर्ट", 2: "मध्यम सपोर्ट", 3: "मज़बूत, संरचित सपोर्ट" };
  var PRICE_LABEL = { 1: "बजट के अनुकूल", 2: "मध्यम कीमत", 3: "प्रीमियम कीमत" };

  function reasons(p, a) {
    var r = [];
    if (a.activity === "running" || ASK_ARCH[a.sub]) r.push(SUPPORT_LABEL[p.supp]);
    if (a.width === "wide" && p.wide) r.push("वाइड साइज़ उपलब्ध");
    r.push(PRICE_LABEL[p.price]);
    if (p.rev) r.push("इस साइट पर पूरी समीक्षा मौजूद");
    return r;
  }

  function summary(a) {
    var cat = categoryOf(a.activity), parts = [cat.label];
    if (cat.subs) cat.subs.forEach(function (s) { if (s.value === a.sub) parts = [s.label]; });
    var map = { mild: "हल्का आर्च धँसाव", moderate: "मध्यम आर्च धँसाव", severe: "गंभीर आर्च धँसाव" };
    if (a.severity) parts.push(map[a.severity]);
    if (a.width === "wide") parts.push("वाइड फिट");
    parts.push({ affordable: "किफ़ायती", mid: "मध्यम बजट", premium: "कीमत जो भी हो, सबसे अच्छा" }[a.budget]);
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
      var vl = variantLabel(v);
      var label = g.variants.length > 1 ? ((VARIANT_HI[vl.toLowerCase()] || "यह विकल्प") + " — Amazon पर देखें") : "Amazon पर कीमत देखें";
      return '<a class="btn btn-primary btn-sm" href="' + escapeHtml(v.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
        escapeHtml(label) + '<span class="visually-hidden"> (नए टैब में खुलता है)</span></a>';
    }).join("");
  }

  var SUB_NOUN = { running: "रनिंग शू", walk: "वॉकिंग शू", hike: "हाइकिंग शू", boot: "बूट", stand: "क्लॉग", safety: "सेफ़्टी-टो वर्क शू", office: "ड्रेस शू", lift: "ट्रेनिंग शू", cross: "क्रॉस-ट्रेनिंग शू", court: "कोर्ट शू", bball: "बास्केटबॉल शू", golf: "गोल्फ़ शू", sandal: "सैंडल", slipper: "स्लिपर", adult: "स्नीकर", kids: "बच्चों का स्नीकर", insole: "इनसोल", aid: "आर्च सपोर्ट", sock: "मोज़ा", recover: "पैरों की रिकवरी का टूल" };

  function renderProductCard(g, roleLabel, a) {
    var p = g.p, img = firstWith(g, "img"), more = firstWith(g, "more");
    var illus = isIllus(g);
    var photo = '<img src="' + escapeHtml(img) + '" alt="' + (illus ? escapeHtml(SUB_NOUN[p.sub || p.cat] || "जूता") + " का चित्रण (इस सटीक मॉडल की फ़ोटो नहीं)" : escapeHtml(g.name)) + '" width="200" height="133" loading="lazy">' +
      (illus ? '<span class="finder-illus-note" aria-hidden="true">चित्रण</span>' : "");
    var li = reasons(p, a).map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("");
    return (
      '<div class="finder-product">' +
      '<span class="tag">' + escapeHtml(roleLabel) + "</span>" +
      '<a class="finder-photo" href="' + escapeHtml(p.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
      photo +
      '<span class="visually-hidden"> ' + escapeHtml(g.name) + " (नए टैब में खुलता है)</span>" +
      "</a>" +
      "<h3>" + escapeHtml(g.name) + "</h3>" +
      '<ul class="finder-reasons">' + li + "</ul>" +
      '<div class="finder-product-ctas">' + buyButtons(g) +
      (more ? '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(loc(more)) + '">' + (p.rev ? "पूरी समीक्षा पढ़ें" : "देखें कि हम इसे कहाँ कवर करते हैं") + "</a>" : "") +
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
      (more ? '<a class="finder-more-info" href="' + escapeHtml(loc(more)) + '">विवरण</a>' : "") + "</span></li>"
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
      var progressLabel = history.length === 0 ? "चलिए शुरू करें" : "सवाल " + (history.length + 1) + " / " + total;
      var options = step.options(answers);

      var html =
        '<div class="finder-progress">' + progressLabel + "</div>" +
        "<h2>" + escapeHtml(step.question) + "</h2>" +
        '<div class="finder-options" role="group" aria-label="' + escapeHtml(step.question) + '">';
      options.forEach(function (opt) {
        html += '<button type="button" class="finder-option" data-value="' + escapeHtml(opt.value) + '">' + escapeHtml(opt.label) + "</button>";
      });
      html += "</div>";
      if (history.length > 0) html += '<button type="button" class="finder-back">&larr; पीछे</button>';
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
        root.innerHTML = "<p>कुछ गड़बड़ हो गई — कृपया क्विज़ दोबारा लें।</p>";
        return;
      }
      var guide = GUIDES[subOf(answers)];
      var html =
        '<div class="finder-result">' +
        '<p class="eyebrow">आपके सबसे क़रीबी मैच</p>' +
        '<p class="finder-summary">' + escapeHtml(summary(answers)) + "</p>" +
        '<div class="finder-products">';
      picks.forEach(function (p, i) {
        html += renderProductCard(p, i === 0 ? "सबसे अच्छा मैच" : "इन्हें भी देखें", answers);
      });
      html += "</div>";
      if (rest.length) {
        html += '<h3 class="finder-more-title">इस समूह में और मैच (' + rest.length + ")</h3>" +
          '<ul class="finder-more">' + rest.map(renderMoreRow).join("") + "</ul>";
      }
      if (guide) {
        html += '<p class="muted">पूरी सूची चाहिए? <a href="' + loc(guide[0]) + '">' + escapeHtml(guide[1].toLowerCase()) + "</a> गाइड देखें।</p>";
      }
      html +=
        '<p class="muted">सपोर्ट के स्तर हर प्रोडक्ट के बारे में हमारी अपनी राय हैं, चिकित्सीय आकलन नहीं। अगर आपको लगातार दर्द रहता है, तो पोडियाट्रिस्ट (पैरों के डॉक्टर) को दिखाएँ।</p>' +
        '<button type="button" class="btn btn-secondary" id="finder-restart">क्विज़ दोबारा लें</button>' +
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
