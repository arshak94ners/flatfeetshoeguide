#!/usr/bin/env node
/*
 * Lists every "Is the X good for flat feet?" model guide and every product roundup under /guides/
 * on the English guides hub (/guides/), so none of them is more than one click from the hub.
 * Re-runnable: the section sits between <!-- model-guides --> markers and is rebuilt from the
 * folders on disk; titles and descriptions come from each page's <h1> and meta description.
 *
 *   node scripts/add-guides-hub-models.js     then run build.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const HUB = path.join(ROOT, "guides", "index.html");

const decode = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const info = (slug) => {
  const html = fs.readFileSync(path.join(ROOT, "guides", slug, "index.html"), "utf8");
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || slug;
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  // Short card blurb: the first sentence of the description.
  const blurb = desc.split(/(?<=[.?!])\s/)[0];
  return { slug, title: decode(h1), blurb };
};
const dirs = fs.readdirSync(path.join(ROOT, "guides")).filter((d) => fs.existsSync(path.join(ROOT, "guides", d, "index.html")));
const roundups = dirs.filter((d) => /^best-/.test(d)).map(info).sort((a, b) => a.title.localeCompare(b.title));
const models = dirs.filter((d) => /^is-.*-good-for-flat-feet$/.test(d)).map(info).sort((a, b) => a.title.localeCompare(b.title));

const card = (p, tag) => `        <a class="category-card" href="/guides/${p.slug}/">
          <span class="tag">${tag}</span>
          <h3>${p.title.replace(/&(?!amp;)/g, "&amp;")}</h3>
          <p class="muted">${p.blurb}</p>
        </a>`;
const block = `<!-- model-guides -->
      <div class="article-body">
        <h2 id="models">Shoe roundups &amp; model guides</h2>
        <p>Ready to pick a shoe? The roundups compare several models for one activity. The model guides answer one question each: is this specific shoe good for flat feet, who it suits, and who should skip it.</p>
      </div>
      <div class="grid grid-3">
${roundups.map((p) => card(p, "Roundup")).join("\n")}
      </div>
      <div class="grid grid-3" style="margin-top:1rem;">
${models.map((p) => card(p, "Model guide")).join("\n")}
      </div>
<!-- /model-guides -->

`;

let html = fs.readFileSync(HUB, "utf8");
const crlf = html.includes("\r\n");
if (crlf) html = html.replace(/\r\n/g, "\n");
html = html.replace(/<!-- model-guides -->[\s\S]*?<!-- \/model-guides -->\n\n/, "");
const at = html.indexOf('      <div class="article-body">\n        <h2 id="tools">');
if (at < 0) throw new Error("guides/index.html: tools section not found");
html = html.slice(0, at) + block + html.slice(at);
const tocTools = '            <li><a href="#tools">';
if (!html.includes('<li><a href="#models">')) html = html.replace(tocTools, `            <li><a href="#models">Shoe roundups &amp; model guides</a></li>\n${tocTools}`);
fs.writeFileSync(HUB, crlf ? html.replace(/\n/g, "\r\n") : html);
console.log(`guides hub: ${roundups.length} roundups, ${models.length} model guides`);
