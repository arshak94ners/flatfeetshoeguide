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
    { value: "running", label: "Running", subs: null },
    { value: "walking", label: "Walking, hiking & boots", subs: [
      { value: "walk", label: "Everyday walking / on my feet a lot" },
      { value: "hike", label: "Hiking and trail shoes" },
      { value: "boot", label: "Boots for cold or wet weather" }
    ] },
    { value: "work", label: "Work shifts, office & dress", subs: [
      { value: "stand", label: "Long shifts on my feet (clogs, nursing, retail, kitchens)" },
      { value: "safety", label: "Safety-toe footwear that my job requires" },
      { value: "office", label: "Office or dress shoes" }
    ] },
    { value: "gym", label: "Gym, court & golf", subs: [
      { value: "lift", label: "Heavy lifting" },
      { value: "cross", label: "Cardio and mixed training" },
      { value: "court", label: "Tennis or pickleball" },
      { value: "bball", label: "Basketball" },
      { value: "golf", label: "Golf" }
    ] },
    { value: "sandals", label: "Sandals, slides & slippers", subs: [
      { value: "sandal", label: "Sandals and slides for warm weather" },
      { value: "slipper", label: "Slippers and clogs for around the house" }
    ] },
    { value: "casual", label: "Everyday casual sneaker", subs: [
      { value: "adult", label: "For me (adult)" },
      { value: "kids", label: "For my child" }
    ] },
    { value: "insoles", label: "Insoles, socks & foot care", subs: [
      { value: "insole", label: "Insoles / orthotics for shoes I already own" },
      { value: "aid", label: "Arch braces, heel cups and toe spacers" },
      { value: "sock", label: "Socks and compression sleeves" },
      { value: "recover", label: "Recovery tools and stretching" }
    ] }
  ];

  // Which follow-up questions make sense for each sub-type.
  var ASK_ARCH = { insole: 1, walk: 1, hike: 1, boot: 1, stand: 1, safety: 1, office: 1, lift: 1, cross: 1, court: 1, bball: 1, golf: 1, sandal: 1, slipper: 1, adult: 1 };
  var NO_WIDTH = { insole: 1, aid: 1, sock: 1, recover: 1 };

  // Guide pages linked from the result ("browse everything in this group").
  var GUIDES = {
    running: ["/best-running-shoes-flat-feet/", "Best running shoes for flat feet"],
    walk: ["/best-walking-shoes-flat-feet/", "Best walking shoes for flat feet"],
    hike: ["/best-hiking-shoes-for-flat-feet/", "Best hiking shoes for flat feet"],
    boot: ["/best-boots-for-flat-feet/", "Best boots for flat feet"],
    stand: ["/best-work-shoes-flat-feet/", "Best work shoes for flat feet"],
    safety: ["/best-work-shoes-flat-feet/", "Best work shoes for flat feet"],
    office: ["/best-dress-shoes-for-flat-feet/", "Best dress shoes for flat feet"],
    lift: ["/best-gym-shoes-flat-feet/", "Best gym shoes for flat feet"],
    cross: ["/best-gym-shoes-flat-feet/", "Best gym shoes for flat feet"],
    court: ["/best-tennis-and-pickleball-shoes-for-flat-feet/", "Best tennis and pickleball shoes for flat feet"],
    bball: ["/best-basketball-shoes-for-flat-feet/", "Best basketball shoes for flat feet"],
    golf: ["/best-golf-shoes-for-flat-feet/", "Best golf shoes for flat feet"],
    sandal: ["/best-sandals-for-flat-feet/", "Best sandals for flat feet"],
    slipper: ["/best-slippers-for-flat-feet/", "Best slippers for flat feet"],
    adult: ["/best-shoes-for-flat-feet/", "Best shoes for flat feet"],
    kids: ["/best-kids-shoes-for-flat-feet/", "Best kids' shoes for flat feet"],
    insole: ["/best-insoles-for-flat-feet/", "Best insoles for flat feet"],
    aid: ["/best-foot-care-tools-for-flat-feet/", "Best foot-care tools for flat feet"],
    sock: ["/best-compression-socks-for-flat-feet/", "Best compression socks for flat feet"],
    recover: ["/best-foot-care-tools-for-flat-feet/", "Best foot-care tools for flat feet"]
  };

  function subOf(a) {
    if (a.activity === "running") return "running";
    return a.sub;
  }

  var STEPS = [
    {
      id: "activity",
      when: function () { return true; },
      question: "What do you need it for?",
      options: function () { return CATEGORIES; }
    },
    {
      id: "sub",
      when: function (a) { return !!categoryOf(a.activity).subs; },
      question: "Which of these fits best?",
      options: function (a) { return categoryOf(a.activity).subs; }
    },
    {
      id: "severity",
      when: function (a) { return a.activity === "running" || !!ASK_ARCH[a.sub]; },
      question: "How would you describe your arch collapse / overpronation?",
      options: function () {
        return [
          { value: "mild", label: "Mild — slightly flat, not much rolling in" },
          { value: "moderate", label: "Moderate — noticeably flat" },
          { value: "severe", label: "Severe — significant arch collapse" }
        ];
      }
    },
    {
      id: "width",
      when: function (a) { return !NO_WIDTH[a.sub]; },
      question: "Do you need a wide or extra-wide fit?",
      options: function () {
        return [
          { value: "standard", label: "Standard width is fine" },
          { value: "wide", label: "Wide or extra-wide" }
        ];
      }
    },
    {
      id: "budget",
      when: function () { return true; },
      question: "What's your budget?",
      options: function () {
        return [
          { value: "affordable", label: "Keep it affordable" },
          { value: "mid", label: "Mid-range is fine" },
          { value: "premium", label: "Best option regardless of price" }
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

  var SUPPORT_LABEL = { 1: "Light, flexible support", 2: "Moderate support", 3: "Firm, structured support" };
  var PRICE_LABEL = { 1: "Budget-friendly", 2: "Mid-range price", 3: "Premium price" };

  function reasons(p, a) {
    var r = [];
    if (a.activity === "running" || ASK_ARCH[a.sub]) r.push(SUPPORT_LABEL[p.supp]);
    if (a.width === "wide" && p.wide) r.push("Wide sizing available");
    r.push(PRICE_LABEL[p.price]);
    if (p.rev) r.push("Fully reviewed on this site");
    return r;
  }

  function summary(a) {
    var cat = categoryOf(a.activity), parts = [cat.label];
    if (cat.subs) cat.subs.forEach(function (s) { if (s.value === a.sub) parts = [s.label]; });
    var map = { mild: "mild arch collapse", moderate: "moderate arch collapse", severe: "severe arch collapse" };
    if (a.severity) parts.push(map[a.severity]);
    if (a.width === "wide") parts.push("wide fit");
    parts.push({ affordable: "affordable", mid: "mid-range budget", premium: "best regardless of price" }[a.budget]);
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
      var label = g.variants.length > 1 ? (variantLabel(v) || "Option") + " on Amazon" : "Check Price on Amazon";
      return '<a class="btn btn-primary btn-sm" href="' + escapeHtml(v.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
        escapeHtml(label) + '<span class="visually-hidden"> (opens in a new tab)</span></a>';
    }).join("");
  }

  var SUB_NOUN = { running: "running shoe", walk: "walking shoe", hike: "hiking shoe", boot: "boot", stand: "clog", safety: "safety-toe work shoe", office: "dress shoe", lift: "training shoe", cross: "cross-training shoe", court: "court shoe", bball: "basketball shoe", golf: "golf shoe", sandal: "sandal", slipper: "slipper", adult: "sneaker", kids: "kids' sneaker", insole: "insole", aid: "arch support", sock: "sock", recover: "foot recovery tool" };

  function renderProductCard(g, roleLabel, a) {
    var p = g.p, img = firstWith(g, "img"), more = firstWith(g, "more");
    var illus = isIllus(g);
    var photo = '<img src="' + escapeHtml(img) + '" alt="' + (illus ? "Illustration of a " + escapeHtml(SUB_NOUN[p.sub || p.cat] || "shoe") + " (not a photo of this exact model)" : escapeHtml(g.name)) + '" width="200" height="133" loading="lazy">' +
      (illus ? '<span class="finder-illus-note" aria-hidden="true">Illustration</span>' : "");
    var li = reasons(p, a).map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("");
    return (
      '<div class="finder-product">' +
      '<span class="tag">' + escapeHtml(roleLabel) + "</span>" +
      '<a class="finder-photo" href="' + escapeHtml(p.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
      photo +
      '<span class="visually-hidden"> ' + escapeHtml(g.name) + " (opens in a new tab)</span>" +
      "</a>" +
      "<h3>" + escapeHtml(g.name) + "</h3>" +
      '<ul class="finder-reasons">' + li + "</ul>" +
      '<div class="finder-product-ctas">' + buyButtons(g) +
      (more ? '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(more) + '">' + (p.rev ? "Read full review" : "See where we cover it") + "</a>" : "") +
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
      (more ? '<a class="finder-more-info" href="' + escapeHtml(more) + '">Details</a>' : "") + "</span></li>"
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
      var progressLabel = history.length === 0 ? "Let's start" : "Question " + (history.length + 1) + " of " + total;
      var options = step.options(answers);

      var html =
        '<div class="finder-progress">' + progressLabel + "</div>" +
        "<h2>" + escapeHtml(step.question) + "</h2>" +
        '<div class="finder-options" role="group" aria-label="' + escapeHtml(step.question) + '">';
      options.forEach(function (opt) {
        html += '<button type="button" class="finder-option" data-value="' + escapeHtml(opt.value) + '">' + escapeHtml(opt.label) + "</button>";
      });
      html += "</div>";
      if (history.length > 0) html += '<button type="button" class="finder-back">&larr; Back</button>';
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
        root.innerHTML = "<p>Something went wrong — please retake the quiz.</p>";
        return;
      }
      var guide = GUIDES[subOf(answers)];
      var html =
        '<div class="finder-result">' +
        '<p class="eyebrow">Your closest matches</p>' +
        '<p class="finder-summary">' + escapeHtml(summary(answers)) + "</p>" +
        '<div class="finder-products">';
      picks.forEach(function (p, i) {
        html += renderProductCard(p, i === 0 ? "Best match" : "Also worth a look", answers);
      });
      html += "</div>";
      if (rest.length) {
        html += '<h3 class="finder-more-title">More matches in this group (' + rest.length + ")</h3>" +
          '<ul class="finder-more">' + rest.map(renderMoreRow).join("") + "</ul>";
      }
      if (guide) {
        html += '<p class="muted">Want the full list? Browse the <a href="' + guide[0] + '">' + escapeHtml(guide[1].toLowerCase()) + "</a> guide.</p>";
      }
      html +=
        '<p class="muted">Support levels are our own read of each product, not a medical assessment. If you have persistent pain, see a podiatrist.</p>' +
        '<button type="button" class="btn btn-secondary" id="finder-restart">Retake the quiz</button>' +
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
