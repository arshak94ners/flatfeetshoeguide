# Brief: translate English pages into Simplified Chinese (zh-CN), 2026-12-12

Site root: C:\Users\Lenovo\Desktop\flatfeetshoeguide-live. Read scripts/I18N-TRANSLATOR-INSTRUCTIONS.md first (what to translate and
what not to), then follow the overrides below, which take precedence. Target: Simplified Chinese for mainland readers (简体中文),
natural, direct copywriting (not literal), same practical no-fluff tone, no invented claims.

For each page assigned to you, read the English file `<relPath>index.html` and write `zh/<relPath>index.html` (home: `zh/index.html`).

Overrides:
- `<html lang="zh-CN">`; JSON-LD `inLanguage` "zh-CN" where present.
- canonical and og:url -> https://flatfeetshoeguide.com/zh/<relPath> (home: https://flatfeetshoeguide.com/zh/). Leave any
  hreflang <link> lines out entirely (scripts/build.js regenerates them).
- Layout regions: the English file has `<!-- layout:head ... -->`, `<!-- layout:header ... -->`, `<!-- layout:footer ... -->`
  blocks with generated content. In your output replace each region's whole content with an empty region, exactly
  `<!-- layout:head -->\n<!-- /layout:head -->` (same for header, footer); build.js fills them. Everything outside them
  (title, meta, canonical, og/twitter tags, JSON-LD scripts, <main> ...) you translate. Look at ru/guides/how-to-lace-shoes-for-flat-feet/index.html for what a generated translated page looks like.
- Internal links: ONLY these 15 pages have Chinese versions, so link to `/zh/<path>` for them and leave every other internal link as the
  unprefixed English path (e.g. href="/best-sandals-for-flat-feet/" stays as is). The 15: "" (home), shoe-size-conversion-chart/,
  best-shoes-for-flat-feet/, shoe-reviews/brooks-adrenaline-gts-review/, shoe-reviews/new-balance-990-review/,
  shoe-reviews/nike-metcon-review/, best-boots-for-flat-feet/, best-dress-shoes-for-flat-feet/, best-kids-shoes-for-flat-feet/,
  best-running-shoes-flat-feet/, best-walking-shoes-flat-feet/, best-basketball-shoes-for-flat-feet/,
  shoe-reviews/asics-gel-kayano-review/, shoe-reviews/asics-gel-quantum-review/, shoe-reviews/new-balance-928-review/.
  Do not prefix /assets/... Keep script tags (src with ?v= hashes) as in the English file.
- Keep untouched: Amazon affiliate hrefs byte-for-byte (rel="sponsored..." attributes too), product/brand names in Latin script
  (Brooks Adrenaline GTS, ASICS Gel-Kayano, ...), the site name "Flat Feet Shoe Guide", author name Arshak Nersisyan, numbers, scores, ids, classes,
  image paths. Do translate alt text (keep product name Latin), button text, FAQ (visible + FAQPage JSON-LD text identical).
- Units/sizes: keep US/EU/UK size labels and inches as written; the English text already carries cm where relevant. Use Chinese
  full-width punctuation in Chinese text; no spaces needed around Latin names beyond one thin space convention (a normal space between
  Latin words/numbers and Chinese is fine, be consistent).
- Size chart page: translate the form labels/options and table headers; the calculator script (assets/js/size-calculator.js) already has
  a zh text set, input ids must stay the same.
- Keep the structure/word order of sections and all markup (tags balanced). Do not shorten the content.
- When done, verify each file: balanced tags are your job; run `node -e "const fs=require('fs');for(const f of process.argv.slice(1)){const h=fs.readFileSync(f,'utf8');console.log(f,h.includes('lang=\"zh-CN\"'),(h.match(/amazon\\.com/g)||[]).length)}" <files>` and compare the amazon.com count with the English file (must match).
- Do not run build.js, git, or any generator. Write only your assigned files. Reply with one line when done.
