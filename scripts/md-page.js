/*
 * Turns a Markdown page body (scripts/content/*.md) into the page object that
 * scripts/gen-reference-pages.js renders. Supports what those files use:
 * "## " and "### " headings, paragraphs, "-" and "1." lists, tables, **bold**, *italic*,
 * links, and two placeholders on their own line:
 *
 *   {{buy:id}} {{buy:id2}}   buy buttons; a product without an ASIN or link renders nothing
 *   {{widget:name}}          a calculator from the `widgets` option
 *
 * The first paragraph is the lede. The "Frequently asked questions" section
 * becomes the FAQ (question in bold, answer on the next line).
 * A link to a page that is not built yet renders as plain text, and becomes a
 * link the next time the page is generated after that page exists.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { NEW_TAB, REL, escAmp } = require("./shop-components");
const ROOT = path.resolve(__dirname, "..");
const TAG = "flatfeetshoeg-20";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) => s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function mdPage(markdown, { batch, buy = {}, widgets = {}, rowIds = {} }) {
  const live = (url) => {
    const p = url.split("#")[0].replace(/^\/|\/$/g, "");
    return batch.includes(p) || fs.existsSync(path.join(ROOT, p, "index.html"));
  };
  const inline = (s) => esc(s)
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (_, text, url) => (live(url) ? `<a href="${url}">${text}</a>` : text))
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  let hasBuy = false;

  const picture = ({ src, alt, note, by, source, license, licenseUrl }) => {
    const ext = (url, text) => `<a href="${escAmp(url)}" rel="noopener" target="_blank">${text}${NEW_TAB}</a>`;
    const credit = by ? `Photo: ${ext(source, esc(by))}, ${ext(licenseUrl, license)}, edited for size.` : "";
    return `            <figure class="buy-figure">
              <img src="${src}" alt="${esc(alt)}" width="640" height="426" loading="lazy" decoding="async">
              <figcaption>${[note, credit].filter(Boolean).join(" ")}</figcaption>
            </figure>
`;
  };

  const buttons = (ids) => {
    const items = ids.map((id) => {
      if (!(id in buy)) throw new Error(`Unknown product "${id}"`);
      return buy[id];
    }).filter((p) => p.asin || p.href);
    if (!items.length) return "";
    hasBuy = true;
    return `        <div class="grid grid-2" style="margin-block:1.5rem;">
${items.map((p) => `          <div class="card">
${p.img ? picture(p.img) : ""}            <h3>${esc(p.name)}</h3>
            <a class="btn btn-primary btn-sm" href="${escAmp(p.href || `https://www.amazon.com/dp/${p.asin}?tag=${TAG}`)}" ${REL}>Check Price on Amazon${NEW_TAB}</a>
          </div>`).join("\n")}
        </div>`;
  };

  const table = (lines, sectionId) => {
    const rows = lines.map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim())));
    const [head, , ...body] = rows;
    const attr = (r) => (rowIds[sectionId] ? ` id="${rowIds[sectionId](r[0])}"` : "");
    const cell = (c, i) => `<td>${i || c.startsWith("<strong>") ? c : `<strong>${c}</strong>`}</td>`;
    return `      </div>
      <div class="container" style="padding:0;">
        <div class="table-wrap">
          <table class="compare">
            <thead>
              <tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
${body.map((r) => `              <tr${attr(r)}>${r.map(cell).join("")}</tr>`).join("\n")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="article-body">`;
  };

  const block = (text, sectionId) => {
    const lines = text.split("\n");
    if (/^\{\{buy:/.test(text)) return buttons([...text.matchAll(/\{\{buy:([^}]+)\}\}/g)].map((m) => m[1]));
    const w = text.match(/^\{\{widget:([^}]+)\}\}$/);
    if (w) return widgets[w[1]];
    if (lines[0].startsWith("### ")) return `        <h3 id="${slug(lines[0].slice(4))}">${inline(lines[0].slice(4))}</h3>`;
    if (lines[0].startsWith("|")) return table(lines, sectionId);
    for (const [re, tag] of [[/^- /, "ul"], [/^\d+\. /, "ol"]]) {
      if (re.test(lines[0])) return `        <${tag}>\n${lines.map((l) => `          <li>${inline(l.replace(re, ""))}</li>`).join("\n")}\n        </${tag}>`;
    }
    const note = text.match(/^\*([^*].*)\*$/s);
    return note ? `        <p class="muted">${inline(note[1])}</p>` : `        <p>${inline(lines.join(" "))}</p>`;
  };

  const [top, ...parts] = markdown.trim().split(/^## /m);
  const [lede, ...intro] = top.trim().split(/\n{2,}/);
  const sections = [];
  let faq = [];
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const title = part.slice(0, nl).trim();
    const blocks = part.slice(nl).trim().split(/\n{2,}/);
    if (title === "Frequently asked questions") {
      faq = blocks.map((b) => {
        const [q, ...a] = b.split("\n");
        return { q: inline(q.replace(/^\*\*|\*\*$/g, "")), a: inline(a.join(" ")) };
      });
      continue;
    }
    const id = slug(title);
    sections.push({ id, h2: inline(title), html: blocks.map((b) => block(b, id)).filter(Boolean).join("\n") });
  }
  return { lede: inline(lede), intro: intro.map((p) => block(p)).join("\n"), sections, faq, disclosure: hasBuy };
}

module.exports = { mdPage };
