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
    { value: "running", label: "Corrida", subs: null },
    { value: "walking", label: "Caminhada, trilha e botas", subs: [
      { value: "walk", label: "Caminhada do dia a dia / passo o dia todo em pé" },
      { value: "hike", label: "Calçados de trilha e caminhada na natureza" },
      { value: "boot", label: "Botas para frio ou chuva" }
    ] },
    { value: "work", label: "Trabalho, escritório e social", subs: [
      { value: "stand", label: "Turnos longos em pé (tamancos, enfermagem, varejo, cozinha)" },
      { value: "safety", label: "Calçados de trabalho com biqueira de aço exigidos pela minha função" },
      { value: "office", label: "Calçado de escritório ou social" }
    ] },
    { value: "gym", label: "Academia, quadra e golfe", subs: [
      { value: "lift", label: "Levantamento de peso pesado" },
      { value: "cross", label: "Cardio e treino misto" },
      { value: "court", label: "Tênis ou pickleball" },
      { value: "bball", label: "Basquete" },
      { value: "golf", label: "Golfe" }
    ] },
    { value: "sandals", label: "Sandálias, chinelos e pantufas", subs: [
      { value: "sandal", label: "Sandálias e chinelos para dias quentes" },
      { value: "slipper", label: "Pantufas e tamancos para dentro de casa" }
    ] },
    { value: "casual", label: "Tênis casual do dia a dia", subs: [
      { value: "adult", label: "Para mim (adulto)" },
      { value: "kids", label: "Para o meu filho ou a minha filha" }
    ] },
    { value: "insoles", label: "Palmilhas, meias e cuidados com os pés", subs: [
      { value: "insole", label: "Palmilhas / palmilhas ortopédicas para os calçados que eu já tenho" },
      { value: "aid", label: "Faixas para o arco, protetores de calcanhar e separadores de dedos" },
      { value: "sock", label: "Meias e munhequeiras de compressão" },
      { value: "recover", label: "Ferramentas de recuperação e alongamento" }
    ] }
  ];

  // Which follow-up questions make sense for each sub-type.
  var ASK_ARCH = { insole: 1, walk: 1, hike: 1, boot: 1, stand: 1, safety: 1, office: 1, lift: 1, cross: 1, court: 1, bball: 1, golf: 1, sandal: 1, slipper: 1, adult: 1 };
  var NO_WIDTH = { insole: 1, aid: 1, sock: 1, recover: 1 };

  // Guide pages linked from the result ("browse everything in this group").
  var GUIDES = {
    running: ["/best-running-shoes-flat-feet/", "melhores tênis de corrida para pé chato"],
    walk: ["/best-walking-shoes-flat-feet/", "melhores tênis de caminhada para pé chato"],
    hike: ["/best-hiking-shoes-for-flat-feet/", "melhores calçados de trilha para pé chato"],
    boot: ["/best-boots-for-flat-feet/", "melhores botas para pé chato"],
    stand: ["/best-work-shoes-flat-feet/", "melhores calçados de trabalho para pé chato"],
    safety: ["/best-work-shoes-flat-feet/", "melhores calçados de trabalho para pé chato"],
    office: ["/best-dress-shoes-for-flat-feet/", "melhores sapatos sociais para pé chato"],
    lift: ["/best-gym-shoes-flat-feet/", "melhores tênis de academia para pé chato"],
    cross: ["/best-gym-shoes-flat-feet/", "melhores tênis de academia para pé chato"],
    court: ["/best-tennis-and-pickleball-shoes-for-flat-feet/", "melhores calçados de tênis e pickleball para pé chato"],
    bball: ["/best-basketball-shoes-for-flat-feet/", "melhores tênis de basquete para pé chato"],
    golf: ["/best-golf-shoes-for-flat-feet/", "melhores calçados de golfe para pé chato"],
    sandal: ["/best-sandals-for-flat-feet/", "melhores sandálias para pé chato"],
    slipper: ["/best-slippers-for-flat-feet/", "melhores pantufas para pé chato"],
    adult: ["/best-shoes-for-flat-feet/", "melhores calçados para pé chato"],
    kids: ["/best-kids-shoes-for-flat-feet/", "melhores calçados infantis para pé chato"],
    insole: ["/best-insoles-for-flat-feet/", "melhores palmilhas para pé chato"],
    aid: ["/best-foot-care-tools-for-flat-feet/", "melhores ferramentas de cuidado com os pés para pé chato"],
    sock: ["/best-compression-socks-for-flat-feet/", "melhores meias de compressão para pé chato"],
    recover: ["/best-foot-care-tools-for-flat-feet/", "melhores ferramentas de cuidado com os pés para pé chato"]
  };

  var PT_PAGES = {"/best-walking-shoes-flat-feet/":1,"/best-boots-for-flat-feet/":1,"/best-dress-shoes-for-flat-feet/":1,"/best-kids-shoes-for-flat-feet/":1,"/best-shoes-for-flat-feet/":1,"/best-basketball-shoes-for-flat-feet/":1,"/best-insoles-for-flat-feet/":1,"/best-running-shoes-flat-feet/":1,"/best-shoes-for-wide-flat-feet/":1,"/shoe-reviews/asics-gel-kayano-review/":1,"/shoe-reviews/brooks-adrenaline-gts-review/":1,"/shoe-reviews/new-balance-990-review/":1,"/shoe-reviews/nike-metcon-review/":1,"/shoe-reviews/superfeet-green-review/":1,"/comparisons/superfeet-green-vs-powerstep-pinnacle/":1,"/shoe-size-conversion-chart/":1,"/shoe-width-chart/":1,"/shoe-finder/":1,"/":1};
  function loc(p) { return PT_PAGES[p] ? "/pt-br" + p : p; }
  var VARIANT_PT = { "men's": "Masculino", "women's": "Feminino" };

  function subOf(a) {
    if (a.activity === "running") return "running";
    return a.sub;
  }

  var STEPS = [
    {
      id: "activity",
      when: function () { return true; },
      question: "Para que você precisa?",
      options: function () { return CATEGORIES; }
    },
    {
      id: "sub",
      when: function (a) { return !!categoryOf(a.activity).subs; },
      question: "Qual destas combina mais com você?",
      options: function (a) { return categoryOf(a.activity).subs; }
    },
    {
      id: "severity",
      when: function (a) { return a.activity === "running" || !!ASK_ARCH[a.sub]; },
      question: "Como você descreveria o colapso do arco / a pronação excessiva?",
      options: function () {
        return [
          { value: "mild", label: "Leve — um pouco plano, com pouca inclinação para dentro" },
          { value: "moderate", label: "Moderado — claramente plano" },
          { value: "severe", label: "Acentuado — colapso evidente do arco" }
        ];
      }
    },
    {
      id: "width",
      when: function (a) { return !NO_WIDTH[a.sub]; },
      question: "Você precisa de um calce largo ou extralargo?",
      options: function () {
        return [
          { value: "standard", label: "A largura padrão serve" },
          { value: "wide", label: "Largo ou extralargo" }
        ];
      }
    },
    {
      id: "budget",
      when: function () { return true; },
      question: "Qual é o seu orçamento?",
      options: function () {
        return [
          { value: "affordable", label: "Quero algo acessível" },
          { value: "mid", label: "Uma faixa intermediária está ótimo" },
          { value: "premium", label: "O preço não importa, quero o melhor" }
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

  var SUPPORT_LABEL = { 1: "Suporte leve e flexível", 2: "Suporte moderado", 3: "Suporte firme e estruturado" };
  var PRICE_LABEL = { 1: "Preço acessível", 2: "Preço intermediário", 3: "Preço premium" };

  function reasons(p, a) {
    var r = [];
    if (a.activity === "running" || ASK_ARCH[a.sub]) r.push(SUPPORT_LABEL[p.supp]);
    if (a.width === "wide" && p.wide) r.push("Tem opção de calce largo");
    r.push(PRICE_LABEL[p.price]);
    if (p.rev) r.push("Analisado por completo neste site");
    return r;
  }

  function summary(a) {
    var cat = categoryOf(a.activity), parts = [cat.label];
    if (cat.subs) cat.subs.forEach(function (s) { if (s.value === a.sub) parts = [s.label]; });
    var map = { mild: "colapso leve do arco", moderate: "colapso moderado do arco", severe: "colapso acentuado do arco" };
    if (a.severity) parts.push(map[a.severity]);
    if (a.width === "wide") parts.push("calce largo");
    parts.push({ affordable: "preço acessível", mid: "orçamento intermediário", premium: "o melhor, sem olhar o preço" }[a.budget]);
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
      var label = g.variants.length > 1 ? ((VARIANT_PT[variantLabel(v).toLowerCase()] || "Esta opção") + " — ver na Amazon") : "Ver preço na Amazon";
      return '<a class="btn btn-primary btn-sm" href="' + escapeHtml(v.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
        escapeHtml(label) + '<span class="visually-hidden"> (abre em uma nova aba)</span></a>';
    }).join("");
  }

  var SUB_NOUN = { running: "tênis de corrida", walk: "tênis de caminhada", hike: "calçado de trilha", boot: "bota", stand: "tamanco", safety: "calçado de trabalho com biqueira de aço", office: "sapato social", lift: "tênis de treino", cross: "tênis de treino cruzado", court: "tênis de quadra", bball: "tênis de basquete", golf: "calçado de golfe", sandal: "sandália", slipper: "pantufa", adult: "tênis casual", kids: "tênis casual infantil", insole: "palmilha", aid: "suporte para o arco", sock: "meia", recover: "ferramenta de recuperação para os pés" };

  function renderProductCard(g, roleLabel, a) {
    var p = g.p, img = firstWith(g, "img"), more = firstWith(g, "more");
    var illus = isIllus(g);
    var photo = '<img src="' + escapeHtml(img) + '" alt="' + (illus ? "Ilustração de " + escapeHtml(SUB_NOUN[p.sub || p.cat] || "calçado") + " (não é uma foto deste modelo)" : escapeHtml(g.name)) + '" width="200" height="133" loading="lazy">' +
      (illus ? '<span class="finder-illus-note" aria-hidden="true">Ilustração</span>' : "");
    var li = reasons(p, a).map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("");
    return (
      '<div class="finder-product">' +
      '<span class="tag">' + escapeHtml(roleLabel) + "</span>" +
      '<a class="finder-photo" href="' + escapeHtml(p.href) + '" rel="sponsored nofollow noopener" target="_blank">' +
      photo +
      '<span class="visually-hidden"> ' + escapeHtml(g.name) + " (abre em uma nova aba)</span>" +
      "</a>" +
      "<h3>" + escapeHtml(g.name) + "</h3>" +
      '<ul class="finder-reasons">' + li + "</ul>" +
      '<div class="finder-product-ctas">' + buyButtons(g) +
      (more ? '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(loc(more)) + '">' + (p.rev ? "Ler a análise completa" : "Veja onde falamos sobre ele") + "</a>" : "") +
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
      (more ? '<a class="finder-more-info" href="' + escapeHtml(loc(more)) + '">Detalhes</a>' : "") + "</span></li>"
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
      var progressLabel = history.length === 0 ? "Vamos começar" : "Pergunta " + (history.length + 1) + " de " + total;
      var options = step.options(answers);

      var html =
        '<div class="finder-progress">' + progressLabel + "</div>" +
        "<h2>" + escapeHtml(step.question) + "</h2>" +
        '<div class="finder-options" role="group" aria-label="' + escapeHtml(step.question) + '">';
      options.forEach(function (opt) {
        html += '<button type="button" class="finder-option" data-value="' + escapeHtml(opt.value) + '">' + escapeHtml(opt.label) + "</button>";
      });
      html += "</div>";
      if (history.length > 0) html += '<button type="button" class="finder-back">&larr; Voltar</button>';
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
        root.innerHTML = "<p>Algo deu errado — faça o quiz novamente.</p>";
        return;
      }
      var guide = GUIDES[subOf(answers)];
      var html =
        '<div class="finder-result">' +
        '<p class="eyebrow">Suas opções mais próximas</p>' +
        '<p class="finder-summary">' + escapeHtml(summary(answers)) + "</p>" +
        '<div class="finder-products">';
      picks.forEach(function (p, i) {
        html += renderProductCard(p, i === 0 ? "Melhor opção" : "Vale conferir", answers);
      });
      html += "</div>";
      if (rest.length) {
        html += '<h3 class="finder-more-title">Mais opções deste grupo (' + rest.length + ")</h3>" +
          '<ul class="finder-more">' + rest.map(renderMoreRow).join("") + "</ul>";
      }
      if (guide) {
        html += '<p class="muted">Quer a lista completa? Veja o guia: <a href="' + loc(guide[0]) + '">' + escapeHtml(guide[1]) + "</a>.</p>";
      }
      html +=
        '<p class="muted">Os níveis de suporte são a nossa própria avaliação de cada produto, não uma avaliação médica. Se você sente dor persistente, procure um podólogo.</p>' +
        '<button type="button" class="btn btn-secondary" id="finder-restart">Refazer o quiz</button>' +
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
