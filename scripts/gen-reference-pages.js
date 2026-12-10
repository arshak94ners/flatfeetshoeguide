#!/usr/bin/env node
/*
 * Generates the reference pages (size/width charts and flat-feet guides)
 * defined in scripts/reference-pages-data.js, then run `node scripts/build.js`
 * (the pre-commit hook does it for you) to stamp in the shared
 * head/header/footer.
 *
 *   node scripts/gen-reference-pages.js            generate every page
 *   node scripts/gen-reference-pages.js <path>     just one, e.g. ru/shoe-width-chart
 *
 * Shop boxes use only products already in assets/js/products-data.js or
 * scripts/buying-guides-data.js, whose Amazon listings were checked there.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { PAGES } = require("./reference-pages-data");
const { PRODUCTS, TAG } = require("./buying-guides-data");
const { pickList } = require("./shop-components");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://flatfeetshoeguide.com";

const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/products-data.js"), "utf8").replace(/^var FFSG_PRODUCTS/m, "this.FFSG_PRODUCTS"), ctx);
const REVIEWED = ctx.FFSG_PRODUCTS;

const UI = {
  en: {
    home: "Home", crumbsLabel: "Breadcrumb", onThisPage: "On this page", faq: "Frequently asked questions", faqToc: "FAQ", sources: "Sources",
    cta: "Check Price", newTab: " (opens in a new tab)",
    note: `Affiliate links: if you buy through them, I may earn a commission at no extra cost to you. See the <a href="/affiliate-disclosure/">affiliate disclosure</a>.`,
    author: "Written by Arshak Nersisyan",
    bio: `I'm 32, based in Yerevan, Armenia, and I have grade 2 flat feet myself. Guides like this one combine that first-hand perspective with published sources (listed above), not clinical training. Read more <a href="/about/">about my approach</a>, or see my <a href="/medical-disclaimer/">medical disclaimer</a>.`
  },
  ru: {
    home: "Главная", crumbsLabel: "Хлебные крошки", onThisPage: "На этой странице", faq: "Частые вопросы", faqToc: "Вопросы и ответы", sources: "Источники",
    cta: "Узнать цену", newTab: " (открывается в новой вкладке)",
    note: `Партнёрские ссылки: если вы покупаете по ним, я могу получить комиссию без дополнительных затрат для вас. Подробнее — в <a href="/ru/affiliate-disclosure/">раскрытии партнёрских связей</a>.`,
    author: "Автор: Arshak Nersisyan",
    bio: `Мне 32, я живу в Ереване, Армения, и у меня самого плоскостопие 2-й степени. Этот гид сочетает мой личный опыт с опубликованными источниками (они перечислены выше), а не с клинической подготовкой. Узнайте больше <a href="/ru/about/">о моём подходе</a> или посмотрите мой <a href="/ru/medical-disclaimer/">медицинский дисклеймер</a>.`
  }
};

const stripTags = (s) => s.replace(/<[^>]+>/g, "").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–").replace(/&amp;/g, "&").replace(/&rsquo;/g, "'").replace(/&nbsp;/g, " ").replace(/&Prime;/g, "″").replace(/&times;/g, "×");
const jsonld = (obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n</script>`;

// A product by id from either data set, as pickCard() input.
function product(id, lang) {
  const ui = { cta: UI[lang].cta, newTab: `<span class="visually-hidden">${UI[lang].newTab}</span>` };
  const r = REVIEWED[id];
  if (r) {
    const review = lang === "en" ? r.review : `/${lang}${r.review}`;
    const hasReview = fs.existsSync(path.join(ROOT, review, "index.html"));
    return { ...ui, href: r.href, img: r.img, name: r.name, brand: r.brand, more: hasReview ? review : null };
  }
  const p = PRODUCTS[id];
  if (p) return { ...ui, href: `https://www.amazon.com/dp/${p.asin}?tag=${TAG}&linkCode=ll1&language=en_US`, img: p.img, name: p.name, brand: p.brand };
  throw new Error(`Unknown product id "${id}"`);
}

function shopBox(page) {
  const s = page.shop;
  const ui = UI[page.lang];
  return `
        <aside class="shop-box" aria-labelledby="shop-heading">
          <h2 id="shop-heading">${s.h2}</h2>
          <p class="shop-note">${ui.note}</p>
          ${pickList(s.ids.map(([id, label]) => ({ ...product(id, page.lang), label })))}
          <p class="shop-more"><a href="${s.all[0]}">${s.all[1]}</a></p>
        </aside>
`;
}

function renderPage(page) {
  const ui = UI[page.lang];
  const url = `${SITE}/${page.path}/`;
  const home = page.lang === "en" ? "" : `${page.lang}/`;
  const crumbs = [{ name: ui.home, path: home }, ...page.crumbs, { name: page.crumbName, path: `${page.path}/` }];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${SITE}/${b.path}` }))
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: stripTags(page.h1),
      description: page.description,
      inLanguage: page.lang,
      author: { "@type": "Person", name: "Arshak Nersisyan", url: `${SITE}/${home}about/` },
      publisher: { "@type": "Organization", name: "Flat Feet Shoe Guide", logo: { "@type": "ImageObject", url: `${SITE}/assets/images/apple-touch-icon.png` } },
      mainEntityOfPage: url,
      image: `${SITE}/assets/images/og-default.png`,
      datePublished: page.date,
      dateModified: page.date
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({ "@type": "Question", name: stripTags(f.q), acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) } }))
    }
  ];

  const toc = [...page.sections.map((s) => ({ id: s.id, label: s.toc || stripTags(s.h2) })), { id: "faq", label: ui.faqToc }];
  const sources = page.sources
    ? `\n        <h2 id="sources">${ui.sources}</h2>
        <ul class="muted">
${page.sources.map(([href, text]) => `          <li><a href="${href}" rel="noopener" target="_blank">${text}</a></li>`).join("\n")}
        </ul>`
    : "";
  if (page.sources) toc.push({ id: "sources", label: ui.sources });

  const html = `<!doctype html>
<html lang="${page.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/assets/css/style.css">
<title>${page.title}</title>
<meta name="description" content="${page.description}">
<link rel="canonical" href="${url}">

<meta property="og:type" content="article">
<meta property="og:site_name" content="Flat Feet Shoe Guide">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/images/og-default.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${page.title}">
<meta name="twitter:description" content="${page.description}">

<!-- layout:head -->
<!-- /layout:head -->
${schema.map(jsonld).join("\n")}
</head>
<body>
<!-- layout:header -->
<!-- /layout:header -->

<main id="main">
  <nav class="breadcrumbs container" aria-label="${ui.crumbsLabel}">
    <ol>
${crumbs.map((b, i) => (i === crumbs.length - 1 ? `      <li>${b.name}</li>` : `      <li><a href="/${b.path}">${b.name}</a></li>`)).join("\n")}
    </ol>
  </nav>

  <section class="section" style="padding-top:0;">
    <div class="container">
      <div class="article-body">
        <p class="eyebrow">${page.eyebrow}</p>
        <h1>${page.h1}</h1>
        <p class="lede">${page.lede}</p>

        <div class="toc">
          <h2>${ui.onThisPage}</h2>
          <ol>
${toc.map((t) => `            <li><a href="#${t.id}">${t.label}</a></li>`).join("\n")}
          </ol>
        </div>

${page.sections.map((s) => `        <h2 id="${s.id}">${s.h2}</h2>\n${s.html}`).join("\n\n")}
${page.shop ? shopBox(page) : ""}
        <h2 id="faq">${ui.faq}</h2>
${page.faq.map((f) => `        <details class="faq-item">
          <summary>${f.q}</summary>
          <p class="faq-answer">${f.a}</p>
        </details>`).join("\n")}
${sources}
      </div>
    </div>
  </section>

  <section class="section section-alt" style="padding-block:2.5rem;">
    <div class="container">
      <div class="author-box">
        <div class="author-avatar">
          <img src="/assets/images/logo-icon.svg" alt="" width="56" height="56" loading="lazy">
        </div>
        <div>
          <h3>${ui.author}</h3>
          <p>${ui.bio}</p>
        </div>
      </div>
    </div>
  </section>
</main>
${page.script ? `<script src="${page.script}" defer></script>\n` : ""}
<!-- layout:footer -->
<!-- /layout:footer -->
</body>
</html>
`;

  const out = path.join(ROOT, page.path, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("wrote /" + page.path + "/");
}

const only = process.argv[2];
for (const page of PAGES) if (!only || page.path === only) renderPage(page);
