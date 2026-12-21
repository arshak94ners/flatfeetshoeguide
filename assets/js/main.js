/*
 * Flat Feet Shoe Guide — minimal vanilla JS.
 * FAQ accordions use native <details>/<summary> so no JS is needed there.
 * This file handles the mobile nav toggle, the header dropdowns (menus and
 * language switcher), and the back-to-top button. All menu links are real
 * links in the HTML, so navigation still works if this script fails to load.
 */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.documentElement.classList.toggle("nav-open", isOpen);
  });
})();

(function () {
  "use strict";

  // Disclosure buttons: <button data-disclosure aria-controls="panel-id">.
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-disclosure]"));
  if (!buttons.length) return;

  function panelOf(btn) {
    return document.getElementById(btn.getAttribute("aria-controls"));
  }

  function setOpen(btn, open) {
    var panel = panelOf(btn);
    if (!panel) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) panel.removeAttribute("hidden");
    else panel.setAttribute("hidden", "");
  }

  function closeAll(except) {
    buttons.forEach(function (b) {
      if (b !== except) setOpen(b, false);
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      closeAll(btn);
      setOpen(btn, willOpen);
    });
  });

  document.addEventListener("click", function (event) {
    buttons.forEach(function (btn) {
      var panel = panelOf(btn);
      if (panel && !panel.contains(event.target)) setOpen(btn, false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    buttons.forEach(function (btn) {
      if (btn.getAttribute("aria-expanded") === "true") {
        setOpen(btn, false);
        if (panelOf(btn).contains(document.activeElement)) btn.focus();
      }
    });
  });
})();

(function () {
  "use strict";

  var backToTop = document.querySelector(".back-to-top");
  if (!backToTop) return;

  window.addEventListener(
    "scroll",
    function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 800);
    },
    { passive: true }
  );
})();

(function () {
  "use strict";

  // Single-product reviews: once the main "Check Price" button scrolls out of
  // view, a slim buy bar slides up from the bottom (phones only, via CSS).
  if (!/\/shoe-reviews\/[^/]+\/$/.test(location.pathname)) return;
  var source = document.querySelector('.product-card a.btn-primary[rel~="sponsored"]');
  var title = document.querySelector(".product-card h3");
  if (!source || !title || !("IntersectionObserver" in window)) return;

  var bar = document.createElement("div");
  bar.className = "sticky-cta";
  var name = document.createElement("span");
  name.className = "sticky-cta-name";
  name.textContent = title.textContent;
  var button = source.cloneNode(true);
  button.classList.add("btn-sm");
  button.tabIndex = -1;
  bar.setAttribute("aria-hidden", "true");
  bar.appendChild(name);
  bar.appendChild(button);
  document.body.appendChild(bar);
  document.documentElement.classList.add("has-sticky-cta");

  new IntersectionObserver(function (entries) {
    var e = entries[0];
    // Show only after the button has scrolled up past the top of the screen.
    bar.classList.toggle("is-visible", !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(source);
})();

(function () {
  "use strict";

  // Long-article helpers (progressive enhancement; the content is all in the
  // HTML already): a thin reading-progress line under the top edge, and a
  // floating "On this page" rail on wide screens, cloned from the page's own
  // table of contents and highlighted as you scroll.
  var main = document.getElementById("main");
  var article = main && main.querySelector(".article-body");
  if (!article) return;
  // Wait until the page is idle so this never competes with first render.
  function start() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(init); }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);

  function init() {

  if (main.scrollHeight < 3000) return;

  var bar = document.createElement("div");
  bar.className = "read-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var toc = main.querySelector(".toc");
  var rail = null, links = [], targets = [];
  if (toc) {
    var srcLinks = toc.querySelectorAll("ol a[href^='#']");
    if (srcLinks.length > 1) {
      rail = document.createElement("nav");
      rail.className = "toc-rail";
      var title = toc.querySelector("h2");
      rail.setAttribute("aria-label", title ? title.textContent.trim() : "On this page");
      var p = document.createElement("p");
      p.textContent = title ? title.textContent.trim() : "";
      var ol = document.createElement("ol");
      Array.prototype.forEach.call(srcLinks, function (a) {
        var id = decodeURIComponent(a.getAttribute("href").slice(1));
        var t = document.getElementById(id);
        if (!t) return;
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = a.getAttribute("href");
        link.textContent = a.textContent;
        li.appendChild(link);
        ol.appendChild(li);
        links.push(link);
        targets.push(t);
      });
      rail.appendChild(p);
      rail.appendChild(ol);
      document.body.appendChild(rail);
    }
  }

  function placeRail() {
    if (!rail) return;
    var right = article.getBoundingClientRect().right;
    Array.prototype.forEach.call(main.querySelectorAll(".top-picks, .product-card, .table-wrap, .score-card, .shop-box, .calculator, .grid, .product-hero"), function (el) {
      right = Math.max(right, el.getBoundingClientRect().right);
    });
    var left = right + 32;
    if (left + 200 + 16 > window.innerWidth) { rail.classList.remove("is-ready"); return; }
    rail.style.left = left + "px";
    rail.classList.add("is-ready");
  }

  var ticking = false;
  function update() {
    ticking = false;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    if (rail) {
      var tocBottom = toc.getBoundingClientRect().bottom;
      rail.classList.toggle("is-visible", tocBottom < 0);
      var cur = -1, line = 140;
      for (var i = 0; i < targets.length; i++) {
        if (targets[i].getBoundingClientRect().top <= line) cur = i;
      }
      links.forEach(function (l, i) {
        l.classList.toggle("is-current", i === cur);
        if (i === cur) l.setAttribute("aria-current", "location"); else l.removeAttribute("aria-current");
      });
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { placeRail(); onScroll(); });
  window.addEventListener("load", function () { placeRail(); update(); });
  placeRail();
  update();
  }
})();
