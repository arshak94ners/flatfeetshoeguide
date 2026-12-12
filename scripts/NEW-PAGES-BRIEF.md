# Brief: new flat-feet pages (2026-12-12)

Write English page objects for scripts/gen-reference-pages.js. Study scripts/reference-pages-compare.js and
scripts/reference-pages-guides2.js first: same object shape (lang, path, crumbs, crumbName, date, title,
description, eyebrow, h1, lede, sections[{id,h2,html}], shop{h2,ids,all}, faq[{q,a}], optional sources).
Use `const DATE = "2026-12-12";` (not reference-shared's DATE). Export `{ PAGES }`.

Why: GA shows ChatGPT sends traffic to specific shoe pages (NB 928 review 23 of 47 sessions). AI assistants cite pages
that open with a direct answer, then give a clear scannable structure. So every page: lede that answers the question in
2-3 sentences; a "Quick verdict" section first; a comparison/spec TABLE (use `table(head, rows)` exported by
scripts/reference-tables.js, rows are arrays of HTML cell strings, put the winning cell in <strong>); "who should buy
which"; 4-5 FAQ with direct answers; title <= 62 chars, description 140-160 chars; 1,000-1,500 words of real body text.

HONESTY RULES (affiliate site, no fake testing): none of these new shoes were wear-tested by the author. Say so once,
plainly, in each page ("research-based: built from the manufacturer's descriptions and general behavior of the model
line; I haven't worn it"). Do NOT invent numeric scores, weights, stack heights, drops, prices, star ratings or
review counts. Only state facts you are confident of (shoe category, support approach: Brooks GuideRails, Hoka
J-Frame/H-Frame, ASICS guidance/ LITETRUSS-style structure, Saucony medial support/PWRRUN foam family, NB medial
post + Fresh Foam X, Mizuno Wave plate; widths offered in general terms). Use qualitative words (firmer/softer,
more/less structured) and tell the reader to check current width/size options on the listing. Models change
yearly; say "this version".  Not medical advice; flat feet guidance should match the existing pages.
Do not invent first-person experiences. Vary page structure and wording; no filler or repeated paragraphs between pages.

INTERNAL LINKS (use many, English paths, they are auto-localized): /shoe-reviews/brooks-adrenaline-gts-review/,
/shoe-reviews/asics-gel-kayano-review/, /shoe-reviews/hoka-bondi-review/, /shoe-reviews/saucony-guide-review/,
/shoe-reviews/new-balance-928-review/, /shoe-reviews/new-balance-990-review/, /shoe-reviews/superfeet-green-review/,
/shoe-reviews/oofos-ooahh-review/, /shoe-reviews/birkenstock-arizona-review/, /best-running-shoes-flat-feet/,
/best-walking-shoes-flat-feet/, /best-shoes-for-overpronation/, /best-shoes-for-flat-feet/, /best-insoles-for-flat-feet/,
/best-sandals-for-flat-feet/, /best-shoes-for-wide-flat-feet/, /shoe-width-chart/, /shoe-finder/, /compare/,
/guides/stability-vs-neutral-vs-motion-control/, /guides/arch-support-vs-cushioning/, /guides/how-to-choose-shoes-for-flat-feet/,
/guides/running-with-flat-feet/, /guides/supination-vs-overpronation/, /guides/how-long-do-insoles-last/,
/guides/how-to-tell-if-you-have-flat-feet/, /comparisons/ and the other new pages in this batch (listed below).
Only link to paths that exist or are in the batch list. Do not use <h1> in sections (generator makes it).

SHOP BOX: `shop.ids` are [productId, "short label"] pairs; allowed ids for the new products:
hokaArahi9, hokaGaviota5Men, hokaGaviota5Women, brooksBeastGts24, brooksArielGts24, mizunoInspire22Men,
mizunoInspire22Women, nb860v14, asicsGt2000Men, asicsGt2000Women, sauconyHurricane25Men, sauconyHurricane25Women,
vionicTide2, hokaOraSlide3, superfeetBlue; plus existing ids brooksAdrenaline, asicsGelKayano, sauconyGuide,
newBalance928, newBalance990, hokaBondi, superfeetGreen, oofosOoahh, birkenstockArizona, powerstepPinnacle.
Put BOTH men's and women's links where both exist (separate entries labelled e.g. "Men's"/"Women's"). Each page's shop must
contain every product the page is about. Brooks Beast GTS 24 is the men's model, Ariel GTS 24 the women's.
Hoka Arahi 9, NB 860 v14 and Superfeet Blue and Hoka Ora Slide have only one link each (say "men's" where it applies:
Arahi 9 and 860 v14 links are men's models; Vionic Tide II is women's only).
shop.all = [path, "text &rarr;"].

BATCH PAGE LIST (all paths, for cross-linking; comparisons/ are comparisons, guides/ are guides):
comparisons/hoka-arahi-9-vs-brooks-adrenaline-gts, comparisons/hoka-gaviota-5-vs-brooks-beast-gts-24,
comparisons/brooks-adrenaline-gts-vs-asics-gt-2000-14, comparisons/asics-gt-2000-14-vs-saucony-hurricane-25,
comparisons/new-balance-860-v14-vs-brooks-adrenaline-gts, comparisons/mizuno-wave-inspire-22-vs-asics-gt-2000-14,
comparisons/hoka-arahi-9-vs-hoka-gaviota-5, comparisons/hoka-arahi-9-vs-saucony-hurricane-25,
comparisons/superfeet-all-purpose-blue-vs-superfeet-green, comparisons/hoka-ora-recovery-slide-3-vs-oofos-ooahh,
comparisons/vionic-tide-ii-vs-birkenstock-arizona,
guides/is-hoka-arahi-9-good-for-flat-feet, guides/is-brooks-beast-gts-24-good-for-flat-feet,
guides/is-asics-gt-2000-14-good-for-flat-feet, guides/is-saucony-hurricane-25-good-for-flat-feet,
guides/is-new-balance-860-v14-good-for-flat-feet, guides/best-stability-running-shoes-for-flat-feet-2026,
guides/best-max-support-shoes-for-flat-feet, guides/best-recovery-sandals-and-slides-for-flat-feet,
guides/best-stability-shoe-brands-for-flat-feet.
crumbs for comparisons: [{ name: "Comparisons", path: "comparisons/" }]; guides: [{ name: "Guides", path: "guides/" }];
eyebrow "Comparison" / "Flat Feet Academy" (as existing pages).

Verify: `node -e "require('./scripts/<yourfile>')"` loads; then check that no section html contains an unclosed tag.
Do not run gen-reference-pages.js or git. Write only your file.
