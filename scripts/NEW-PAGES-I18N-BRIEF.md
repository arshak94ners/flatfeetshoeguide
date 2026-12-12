# Brief: translate new pages (2026-12-12)

Translate the English page objects in the given source files (scripts/new-pages-en-N.js) into ONE language.
Output files go in scripts/reference-pages-i18n/<lang>-new-a.js (sources en-1 + en-2) and <lang>-new-b.js
(sources en-3 + en-4), each exporting `{ PAGES }`. Follow the existing translation files in the same folder
(<lang>-compare.js and <lang>-guides-2.js) for shape and for the language's CRUMBS names, eyebrow text ("Comparison"
/ "Flat Feet Academy" equivalents), shop h2 and table-header style; reuse their terminology.

Rules:
- Same object shape and same section ids; `lang: "<lang>"`, `path: "<lang>/" + english path`; crumbs paths prefixed
  with "<lang>/" (e.g. "ru/comparisons/"); `date: DATE` with `const DATE = "2026-12-12";`.
- Keep byte-identical: product ids in shop.ids (translate only the short labels), href paths in links (keep ENGLISH
  internal paths; the generator localizes them), numbers, product/brand names (Hoka Arahi 9, Brooks Adrenaline GTS,
  ASICS GT-2000 14, ...). Table helper `table` import from "../reference-tables" as in the English source.
- Natural, native copywriting: not word-for-word; keep meaning and the honesty statements (research-based, not
  wear-tested). Don't add facts. Titles <= ~62 chars, descriptions ~140-160 chars. Decimal comma in ru/uk/kk/uz/hy
  prose where numbers have decimals. Keep HTML tags balanced.
- hy = Armenian, kk = Kazakh (Cyrillic), uz = Uzbek (Latin), ru, uk.
- Verify: `node -e "require('./scripts/reference-pages-i18n/<lang>-new-a.js')"` loads and PAGES.length is 10.
- Do not run the generator or git. Write only your files. Reply with one line when done.
