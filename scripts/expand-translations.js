#!/usr/bin/env node
/*
 * Writes full-length translations of the 20 English pages in scripts/new-pages-en-{1..4}.js
 * for ru, uk, hy, kk, uz, using the Anthropic API. The old translations are shorter than the English
 * (the English was later expanded to 1,500+ words); this brings them level.
 *
 *   node scripts/expand-translations.js                      DRY RUN (default): lists work + rough token estimate, calls nothing
 *   node scripts/expand-translations.js --run --lang ru --limit 2     translate 2 pages into Russian (try this first)
 *   node scripts/expand-translations.js --run                         everything not already cached
 *
 * Options: --lang ru,uk,...   --limit N (pages this run)   --budget N (max total tokens this run, default 1,500,000)
 *          --concurrency N (default 2)   --model <id> (default claude-sonnet-5-5)
 *
 * The API key is read from the ANTHROPIC_API_KEY environment variable (never printed, never stored).
 * Results go to scripts/translations-cache/<lang>/<slug>.json (resumable: finished pages are skipped).
 * After a run:  node scripts/gen-reference-pages.js && node scripts/add-related-links.js && node scripts/add-size-links.js
 *               && node scripts/build.js && node scripts/check-links.js   -- then review a few pages before pushing.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { slugOf } = require("./apply-translation-cache");

const argv = process.argv.slice(2);
const flag = (n) => argv.includes("--" + n);
const opt = (n, d) => { const i = argv.indexOf("--" + n); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const RUN = flag("run");
const LANGS = opt("lang", "ru,uk,hy,kk,uz").split(",");
const LIMIT = parseInt(opt("limit", "9999"), 10);
const BUDGET = parseInt(opt("budget", "1500000"), 10);
const CONC = parseInt(opt("concurrency", "2"), 10);
const MODEL = opt("model", "claude-sonnet-5-5");
const CACHE = path.join(__dirname, "translations-cache");

const LANGNAME = {
  ru: "Russian", uk: "Ukrainian", hy: "Eastern Armenian (Armenian script)", kk: "Kazakh (Cyrillic script)", uz: "Uzbek (Latin script)"
};

// English source pages = the 20 pages of batches 1-4.
const EN = [];
for (const n of [1, 2, 3, 4]) EN.push(...require(path.join(__dirname, `new-pages-en-${n}.js`)).PAGES);
const existing = require("./reference-pages-data").PAGES; // for lang-specific path of each page

function payload(p) {
  return {
    title: p.title, description: p.description, h1: p.h1, lede: p.lede,
    sections: p.sections.map((s) => ({ id: s.id, h2: s.h2, html: s.html })),
    faq: p.faq,
    shopH2: p.shop && p.shop.h2, shopAllLabel: p.shop && p.shop.all && p.shop.all[1]
  };
}

const tagSeq = (h) => (String(h).match(/<\/?[a-zA-Z][a-zA-Z0-9]*/g) || []).join("");
const hrefs = (h) => (String(h).match(/href="[^"]*"/g) || []).sort().join("|");

function validate(src, out) {
  const e = [];
  if (!out || typeof out !== "object") return ["not an object"];
  for (const k of ["title", "description", "h1", "lede"]) if (typeof out[k] !== "string" || !out[k].trim()) e.push("missing " + k);
  if (!Array.isArray(out.sections) || out.sections.length !== src.sections.length) return e.concat("section count differs");
  out.sections.forEach((s, i) => {
    if (s.id !== src.sections[i].id) e.push(`section ${i} id changed`);
    if (tagSeq(s.html) !== tagSeq(src.sections[i].html)) e.push(`section ${s.id}: HTML tags differ`);
    if (hrefs(s.html) !== hrefs(src.sections[i].html)) e.push(`section ${s.id}: links changed`);
    if (typeof s.h2 !== "string" || !s.h2.trim()) e.push(`section ${s.id}: empty h2`);
  });
  if (!Array.isArray(out.faq) || out.faq.length !== src.faq.length) e.push("faq count differs");
  else out.faq.forEach((f, i) => { if (hrefs(f.a) !== hrefs(src.faq[i].a)) e.push(`faq ${i}: links changed`); });
  if (out.title && out.title.length > 75) e.push("title too long");
  if (out.description && out.description.length > 175) e.push("description too long");
  return e;
}

const SYSTEM = (lang) => `You are a professional translator and editor localizing a consumer shoe-advice website into ${LANGNAME[lang]}.
You receive one page as JSON and return the SAME JSON structure, translated. Rules:
- Return ONLY valid JSON, no commentary, no code fences.
- Keep every key, every "id", and the number/order of sections and FAQ items exactly as given.
- Inside "html" strings keep ALL HTML tags, attributes, class names and href values EXACTLY unchanged (including internal links such as /guides/..., /best-...). Translate only the visible text between tags.
- Do not change numbers, units, product names, brand names or model names (for example "Brooks Beast GTS 24", "HOKA Gaviota 5"). Use the decimal separator normal in ${LANGNAME[lang]}.
- Do not add, remove or soften factual claims; do not invent facts, prices, scores or test results. Keep the honest "research-based, not wear-tested" statements.
- Natural, fluent, native-sounding prose for ordinary readers; not word-for-word. Keep a friendly, practical, non-medical-advice tone.
- "title" must be at most 70 characters and "description" at most 160 characters in the target language.`;

async function callApi(lang, src) {
  const body = {
    model: MODEL, max_tokens: 16000, system: SYSTEM(lang),
    messages: [{ role: "user", content: JSON.stringify(payload(src)) }]
  };
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify(body)
  });
  const j = await res.json();
  if (!res.ok) throw new Error(`API ${res.status}: ${(j.error && j.error.message) || JSON.stringify(j).slice(0, 200)}`);
  const text = (j.content || []).map((c) => c.text || "").join("");
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  const out = JSON.parse(text.slice(a, b + 1));
  return { out, tokens: (j.usage ? j.usage.input_tokens + j.usage.output_tokens : 0), stop: j.stop_reason };
}

(async () => {
  const jobs = [];
  for (const lang of LANGS) {
    for (const src of EN) {
      const tp = existing.find((p) => p.lang === lang && p.path === `${lang}/${src.path}`);
      if (!tp) continue; // that language has no page for this topic
      const f = path.join(CACHE, lang, slugOf(tp.path) + ".json");
      if (fs.existsSync(f)) continue;
      const chars = JSON.stringify(payload(src)).length;
      jobs.push({ lang, src, file: f, estTokens: Math.round((chars / 3) * 2.4) }); // input + similar-size output; rough
    }
  }
  const todo = jobs.slice(0, LIMIT);
  const est = todo.reduce((a, j) => a + j.estTokens, 0);
  console.log(`${jobs.length} pages still need a full translation; this run covers ${todo.length}.`);
  console.log(`Rough size of this run: about ${est.toLocaleString()} tokens (input + output). Model: ${MODEL}. Budget cap: ${BUDGET.toLocaleString()} tokens.`);
  if (!RUN) { console.log("Dry run only. Nothing was sent. Add --run to translate."); return; }
  if (!process.env.ANTHROPIC_API_KEY) { console.error("Set ANTHROPIC_API_KEY first (see the header of this file)."); process.exit(1); }
  let used = 0, done = 0, failed = 0, i = 0;
  async function worker() {
    while (i < todo.length) {
      if (used >= BUDGET) { console.log("Budget cap reached; stopping."); return; }
      const j = todo[i++];
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const r = await callApi(j.lang, j.src);
          used += r.tokens;
          const errs = r.stop === "max_tokens" ? ["output hit max_tokens"] : validate(j.src, r.out);
          if (errs.length) { console.log(`  retry ${j.lang}/${j.src.path}: ${errs.slice(0, 3).join("; ")}`); if (attempt === 2) { failed++; console.log(`  SKIPPED ${j.lang}/${j.src.path}`); } continue; }
          fs.mkdirSync(path.dirname(j.file), { recursive: true });
          fs.writeFileSync(j.file, JSON.stringify(r.out, null, 1));
          done++; console.log(`ok ${j.lang}/${j.src.path}  (tokens so far: ${used.toLocaleString()})`);
          break;
        } catch (e) { console.log(`  error ${j.lang}/${j.src.path}: ${e.message}`); if (attempt === 2) failed++; }
      }
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
  console.log(`Finished. Translated ${done}, skipped ${failed}. Tokens used this run: ${used.toLocaleString()}.`);
})();
