# Design system — "Field guide, printed"

Everything visual lives in **one file**: `assets/css/style.css`. Header, footer and shared `<head>` tags come from `layout/` (see README → "Header, footer & shared tags"). Page bodies only use the class names below, so **a new page is on-brand as soon as it uses the existing markup** — no per-page CSS.

## Principles

1. Paper, not white; hairlines, not shadows; 3–4 px radii.
2. **Amber means "buy".** Only outbound affiliate buttons (`a.btn-primary[rel~="sponsored"]`) are amber. Every other primary action is teal. Don't use amber as decoration.
3. Serif for voice (headlines, product names), sans for utility (body, UI, labels).
4. Content first: no layout shift, no hidden content, nothing above the fold that isn't useful.

## Tokens (top of `style.css`)

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--color-bg` / `--color-bg-alt` / `--surface` | `#fbf8f2` / `#f3eee4` / `#fff` | `#121a1b` / `#182224` / `#1a2527` | page / sunken bands / cards |
| `--color-text` / `--color-text-muted` | `#1b2528` / `#566468` | `#ede9df` / `#a9b6b3` | 14.8:1 / 5.8:1 on paper |
| `--color-primary` (+ `-dark`, `-light`) | `#0b5a5a` | `#4fc1b5` | links, structure, non-buy buttons |
| `--color-accent` (+ `-hover`, `--color-on-accent`) | `#f5a524` + ink text | same | buy buttons only (7.7:1) |
| `--color-accent-dark` | `#8a4a07` | `#f2b25c` | amber used as *text* (labels) |
| `--color-border` / `--color-border-strong` | `#ddd5c5` / `#7c8b87` | `#2c3a3b` / `#6b7c79` | decorative / UI controls (≥3:1) |
| `--font-heading` | Source Serif 4 (variable, self-hosted) | | |
| `--font-body` | IBM Plex Sans 400/600 (self-hosted) | | Cyrillic included; hy/ka/zh use system fonts |
| `--col-prose` / `--col-wide` | 42rem / 58rem | | reading column / cards-tables-figures |
| `--space-1…6` | .5, 1, 1.5, 2.5, 4, 6 rem | | |

Change values, never names — old names are still used across hundreds of pages.

## Components (class → what it is)

- **Layout:** `.container`, `.section`, `.section-alt`, `.section-tight`, `.grid` + `.grid-2/3/4`, `.section-head`, `.eyebrow`
- **Article:** `.article-body` (prose column), `.lede`, `.article-meta`, `.breadcrumbs`, `.toc`, `.disclosure-banner`, `.callout` / `.callout-warn`, `.author-box`, `.guide-figure`, `.faq-item` (`<details>`) + `.faq-answer`
- **Commerce:** `.top-picks` > `.pick-card` (`.pick-img`, `.pick-label`, `.pick-name`), `.product-card` (`.product-card-header`, `.product-photo`, `.rank-badge`, `.rating`, `.spec-list`, `.pros-cons`, `.who-grid`, `.affiliate-cta`, `.price-note`), `.score-card`, `.shop-box`, `.product-hero`, `.best-for`
- **Tables:** wrap in `.table-wrap`, table gets `class="compare"` (sticky first column on phones, scroll shadows)
- **Buttons:** `.btn` + `.btn-primary` (teal; amber when `rel` contains `sponsored`) / `.btn-secondary` / `.btn-sm` / `.btn-block`
- **Cards:** `.category-card` (`.tag`, h3, p), `.card`, `.chip`, `.video-card`, `.visual-card`
- **Tools:** `.calculator`, `.calc-*`, `#shoe-finder`, `.finder-*`, `.compare-pickers`, `.db-filters`
- **Chrome:** `.site-header`, `.main-nav`, `.nav-dd-*`, `.lang-switcher-*`, `.site-footer`, `.footer-*`, `.back-to-top`, `.sticky-cta`

## JS enhancements (`assets/js/main.js`)

Progressive only — all content is in the HTML. Mobile nav, dropdowns/language switcher, back-to-top, sticky buy bar on reviews, reading-progress line and a floating "On this page" rail (≥1380 px, cloned from `.toc`) on long articles.

## Adding a page (15–20 per week)

Unchanged workflow: data file → `scripts/gen-*.js`, or copy the nearest page folder; keep the three `<!-- layout:… -->` marker pairs; run `node scripts/build.js`. Use the markup of a sibling page — a roundup copies `best-running-shoes-flat-feet/`, a review copies `shoe-reviews/brooks-adrenaline-gts-review/`, a comparison copies a page under `comparisons/`. Affiliate links must keep `rel="sponsored nofollow noopener" target="_blank"` and the disclosure banner stays at the top of the content.

> Note: `scripts/build.js` rewrites `sitemap.xml` `<lastmod>` from git history. After a redesign build, don't commit that churn — restore it with `git checkout sitemap.xml`.

## Fonts

`assets/fonts/` — Source Serif 4 Variable (wght) and IBM Plex Sans 400/600, Latin / Latin-ext / Cyrillic / Cyrillic-ext as separate WOFF2 files selected by `unicode-range`, so a page only downloads the scripts it uses. Latin serif + Plex 400 are preloaded from `layout/head.html`. Both are SIL OFL (licenses included). `font-display: swap` with metric-adjusted local fallbacks to avoid layout shift. The CSP already allows `font-src 'self'`.
