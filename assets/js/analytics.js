/*
 * Google Analytics (GA4) config.
 * Kept in an external file (not an inline <script> block) on purpose —
 * this site's CSP (_headers) uses script-src 'self' with no unsafe-inline,
 * and this file satisfies that without weakening the policy.
 * The gtag.js loader tag lives in each page's <head>, next to this one.
 */
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag("js", new Date());
gtag("config", "G-TYN4PKDMQK");

// Page type from the URL (language prefix ignored): review, comparison, guide,
// roundup (best-*), tool or other. Sent with affiliate clicks so GA4 can show
// which kind of page earns.
function pageType() {
  var p = location.pathname.replace(/^\/(hy|kk|ru|uk|uz|zh)\//, "/");
  if (p === "/") return "home";
  if (p.indexOf("/shoe-reviews/") === 0) return "review";
  if (p.indexOf("/comparisons/") === 0) return "comparison";
  if (p.indexOf("/guides/") === 0) return "guide";
  if (p.indexOf("/best-") === 0) return "roundup";
  if (/^\/(shoe-finder|compare|shoe-database|shoe-size|shoe-width|kids-shoe|womens-to|foot-length|foot-pain)/.test(p)) return "tool";
  return "other";
}

// Shop boxes and top-pick strips: one "view_shop_box" event the first time
// each scrolls into view, to compare impressions against affiliate_click.
if ("IntersectionObserver" in window) {
  document.addEventListener("DOMContentLoaded", function () {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        seen.unobserve(entry.target);
        gtag("event", "view_shop_box", { page_type: pageType(), page_lang: document.documentElement.lang || "en", transport_type: "beacon" });
      });
    }, { threshold: 0.5 });
    document.querySelectorAll(".shop-box, .top-picks").forEach(function (el) { seen.observe(el); });
  });
}

// Shoe-finder and compare-tool usage.
document.addEventListener("submit", function (event) {
  var form = event.target;
  if (!form || !form.id) return;
  gtag("event", "tool_submit", { tool: form.id, page_type: pageType(), transport_type: "beacon" });
});

// Affiliate clicks, tagged with where on the page the link sits, so GA4 can
// show which placements (top-picks strip, card header, sticky bar...) earn.
document.addEventListener("click", function (event) {
  var link = event.target.closest && event.target.closest('a[rel~="sponsored"]');
  if (!link) return;
  var placements = [
    [".sticky-cta", "sticky_bar"],
    [".top-picks", "top_picks"],
    [".card-cta", "card_header"],
    [".affiliate-cta", "card_footer"],
    [".product-photo", "card_photo"],
    [".finder-result", "shoe_finder"],
    ["table", "table"]
  ];
  var placement = "other";
  for (var i = 0; i < placements.length; i++) {
    if (link.closest(placements[i][0])) { placement = placements[i][1]; break; }
  }
  var card = link.closest(".pick-card, .product-card, .sticky-cta, tr");
  var name = card && card.querySelector(".pick-name, h3, .sticky-cta-name, td");
  gtag("event", "affiliate_click", {
    page_type: pageType(),
    page_lang: document.documentElement.lang || "en",
    asin: (link.href.match(/\/dp\/([A-Z0-9]{10})/) || [])[1] || "",
    placement: placement,
    product: name ? name.textContent.replace(/\s+/g, " ").trim().slice(0, 100) : "",
    link_url: link.href,
    transport_type: "beacon"
  });
});
