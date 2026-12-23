#!/usr/bin/env node
/*
 * Checks for the pages built from scripts/content/*.md. scripts/build.js runs
 * this at the end of every build and fails when a check fails.
 *
 *   node scripts/check-new-pages.js
 *
 * The site is served from a local static server, so "returns 200" is a real
 * request. Calculators run against a small stand-in for the page's form fields.
 */
"use strict";
const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");
const { PAGES } = require("./new-pages-en-14");
const ROOT = path.resolve(__dirname, "..");
const SITE = "https://flatfeetshoeguide.com";
const REL = 'rel="sponsored nofollow noopener" target="_blank"';

const errors = [];
const fail = (page, msg) => errors.push(`/${page}/: ${msg}`);
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/\r\n/g, "\n");
const stripLayout = (html) => html.replace(/<!-- layout:(\w+)\b[\s\S]*?<!-- \/layout:\1 -->/g, "");
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);

function htmlFiles(dir = "", out = []) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!/^(\.git|\.githooks|node_modules|scripts|layout|assets)$/.test(e.name)) htmlFiles(dir + e.name + "/", out);
    } else if (e.name === "index.html") out.push(dir + e.name);
  }
  return out;
}

// ---------- calculators ----------
// [form id, {field: value}, text expected in the result, in order]
const CASES = [
  ["birkenstock-calculator", { "bk-length": "268", "bk-unit": "mm", "bk-width": "" }, ["EU size 42", "US women's 11", "US men's 9"]],
  ["birkenstock-calculator", { "bk-length": "243", "bk-unit": "mm", "bk-width": "90" }, ["EU size 38", "Width Narrow"]],
  ["birkenstock-calculator", { "bk-length": "26.8", "bk-unit": "cm", "bk-width": "100" }, ["EU size 42", "Width Regular"]],
  ["birkenstock-calculator", { "bk-length": "230.5", "bk-unit": "mm", "bk-width": "120" }, ["EU size 37", "wider than Birkenstock Regular"]],
  ["jp-converter", { "jp-value": "27", "jp-direction": "jp", "jp-sex": "m" }, ["US men's 9", "US women's 10"]],
  ["jp-converter", { "jp-value": "270", "jp-direction": "jp", "jp-sex": "w" }, ["US men's 9", "US women's 10"]],
  ["jp-converter", { "jp-value": "8", "jp-direction": "us", "jp-sex": "w" }, ["JP (cm) 25"]],
  ["youth-converter", { "yw-value": "5", "yw-direction": "y", "yw-brand": "most" }, ["Women's US 6.5"]],
  ["youth-converter", { "yw-value": "5", "yw-direction": "y", "yw-brand": "adidas" }, ["Women's US 6 "]],
  ["youth-converter", { "yw-value": "5", "yw-direction": "y", "yw-brand": "crocs" }, ["Women's US 7 "]],
  ["youth-converter", { "yw-value": "9", "yw-direction": "w", "yw-brand": "most" }, ["Youth sizes usually stop at 7Y"]]
];

function runCalculator(formId, fields) {
  let submit = null;
  const result = { hidden: true, innerHTML: "" };
  const document = {
    getElementById(id) {
      if (id === formId) return { addEventListener: (_, fn) => { submit = fn; } };
      if (id === formId + "-result") return result;
      return id in fields ? { value: fields[id] } : null;
    }
  };
  vm.runInNewContext(read("assets/js/size-tools.js"), { document });
  submit({ preventDefault() {} });
  return result.innerHTML.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") + " ";
}

// ---------- main ----------
(async () => {
  const server = http.createServer((req, res) => {
    let rel = decodeURIComponent(req.url.split(/[?#]/)[0]).slice(1);
    if (rel === "" || rel.endsWith("/")) rel += "index.html";
    const file = path.join(ROOT, rel);
    const ok = file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isFile();
    res.writeHead(ok ? 200 : 404).end();
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const status = {};
  const get = async (url) => (status[url] = status[url] || (await fetch(`http://127.0.0.1:${server.address().port}${url}`)).status);

  const files = htmlFiles();
  const titles = {}, descriptions = {}, inbound = {};
  for (const f of files) {
    const html = read(f);
    const self = "/" + f.replace(/index\.html$/, "");
    const title = all(html, /<title>([^<]*)<\/title>/g)[0];
    const desc = all(html, /<meta name="description" content="([^"]*)"/g)[0];
    (titles[title] = titles[title] || []).push(self);
    (descriptions[desc] = descriptions[desc] || []).push(self);
    for (const href of new Set(all(stripLayout(html), /<a\b[^>]*\bhref="(\/[^"#?]*)/g))) if (href !== self) (inbound[href] = inbound[href] || []).push(self);
  }

  const css = read("assets/css/style.css");
  const scrolls = /\.table-wrap\s*\{[^}]*overflow-x:\s*auto/.test(css);
  const sitemap = read("sitemap.xml");

  for (const p of PAGES) {
    const url = `/${p.path}/`;
    // 1. status, H1, title, description, canonical
    if ((await get(url)) !== 200) { fail(p.path, "does not return 200"); continue; }
    const html = read(p.path + "/index.html");
    const body = stripLayout(html);
    if (all(html, /<(h1)\b/g).length !== 1) fail(p.path, "needs exactly one H1");
    if (!html.includes(`<title>${p.title}</title>`) || titles[p.title].length !== 1) fail(p.path, "title missing or not unique");
    if (!html.includes(`<meta name="description" content="${p.description}">`) || descriptions[p.description].length !== 1) fail(p.path, "meta description missing or not unique");
    if (all(html, /<link rel="canonical" href="([^"]*)"/g).join() !== SITE + url) fail(p.path, "wrong canonical");
    // A noindex page is on hold: it must stay out of the sitemap and get no links.
    if (p.noindex) {
      if (!html.includes('<meta name="robots" content="noindex">')) fail(p.path, "on hold but not noindex");
      if (sitemap.includes(`<loc>${SITE}${url}</loc>`)) fail(p.path, "on hold but in sitemap.xml");
      if (inbound[url]) fail(p.path, `on hold but linked from ${inbound[url].join(", ")}`);
    } else if (!sitemap.includes(`<loc>${SITE}${url}</loc>`)) fail(p.path, "not in sitemap.xml");
    // 2. leftovers from the drafts (the layout markers are the site's own)
    for (const bad of ["{{", "<!--", "VERIFY", "needs_asin", "undefined"]) if (body.includes(bad)) fail(p.path, `contains "${bad}"`);
    // 3. internal links and assets
    for (const href of new Set(all(html, /(?:href|src)="(\/[^"#]*)/g))) if ((await get(href)) !== 200) fail(p.path, `broken link ${href}`);
    for (const id of all(html, /href="#([^"]+)"/g)) if (!html.includes(`id="${id}"`)) fail(p.path, `no target for #${id}`);
    const ids = all(html, /\bid="([^"]+)"/g);
    if (new Set(ids).size !== ids.length) fail(p.path, "duplicate id");
    // 4 and 5. Amazon links and disclosure
    const amazon = (body.match(/<a\b[^>]*>/g) || []).filter((a) => /href="https?:\/\/[^"]*(amazon\.|amzn\.)/.test(a));
    for (const a of amazon) if (!/\/dp\/[A-Z0-9]{10}\?(?:[^"]*&amp;)?tag=flatfeetshoeg-20["&]/.test(a) || !a.includes(REL)) fail(p.path, `bad Amazon link ${a}`);
    if (!amazon.length) fail(p.path, "no affiliate product link");
    if (amazon.length && body.indexOf('class="disclosure-banner"') === -1) fail(p.path, "buy button without an affiliate disclosure");
    if (amazon.length && body.indexOf('class="disclosure-banner"') > body.indexOf("amazon.com/dp/")) fail(p.path, "disclosure comes after the first buy button");
    // Pictures: never from Amazon, and an openly licensed photo needs its credit
    for (const src of all(body, /<img\b[^>]*\bsrc="([^"]*)"/g)) {
      if (!src.startsWith("/")) fail(p.path, `image from another site: ${src}`);
      if (/-cc\.webp/.test(src) && !new RegExp(src.split("?")[0].replace(/[.]/g, "\\.") + '[\\s\\S]{0,300}<figcaption>[^\\n]*Photo: [^\\n]*creativecommons\\.org').test(body)) fail(p.path, `photo without a credit: ${src}`);
    }
    // 6. internal links in page content, menus and footers not counted
    if (!p.noindex && (inbound[url] || []).length < 3) fail(p.path, `only ${(inbound[url] || []).length} pages link here`);
    // 7. JSON-LD
    for (const block of all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const type = JSON.parse(block)["@type"];
        if (/Review|AggregateRating/.test(type)) fail(p.path, `JSON-LD type ${type} is not allowed`);
      } catch (e) { fail(p.path, "JSON-LD does not parse"); }
    }
    // 8. every table sits in the horizontally scrolling wrapper
    const tables = all(body, /<(table)\b/g).length;
    if (!scrolls || tables !== all(body, /<div class="table-wrap">\s*<(table) class="compare">/g).length) fail(p.path, "a table is not in .table-wrap");
  }

  // 9. calculators
  for (const [form, fields, expected] of CASES) {
    const text = runCalculator(form, fields);
    for (const e of expected) if (!text.includes(e)) errors.push(`${form} ${JSON.stringify(fields)}: expected "${e}", got "${text}"`);
  }
  // The Birkenstock calculator must agree with the table on its page.
  const tableRows = [...read("birkenstock-size-chart/index.html").matchAll(/<tr><td><strong>(\d\d)<\/strong><\/td><td>[^<]*<\/td><td>[^<]*<\/td><td>(\d+)–(\d+)<\/td><td>(\d+)–(\d+)<\/td><td>(\d+)–(\d+)<\/td>/g)].map((m) => m.slice(1).join(", "));
  const js = read("assets/js/size-tools.js");
  if (tableRows.length !== 16) errors.push("Birkenstock table: expected 16 rows");
  for (const r of tableRows) if (!js.includes(`[${r}]`)) errors.push(`Birkenstock table row ${r} is not in size-tools.js`);

  server.closeAllConnections();
  server.close();
  if (errors.length) {
    console.error(`check-new-pages: ${errors.length} problem(s)\n  ${errors.join("\n  ")}`);
    process.exitCode = 1;
  } else console.log(`check-new-pages: ${PAGES.length} pages and ${CASES.length} calculator cases passed.`);
})();
