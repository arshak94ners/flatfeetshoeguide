#!/usr/bin/env node
/*
 * Real "content changed" dates for sitemap.xml <lastmod>.
 *
 * scripts/lastmod.json keeps, per page, a fingerprint of its content and the date
 * that content last changed. scripts/build.js compares fingerprints: a page keeps
 * its date until its own title, description, text or links change. New markup,
 * header/footer edits, the author box and ?v= cache-busting do not count.
 *
 *   node scripts/lastmod.js --seed   rebuild lastmod.json from git history (one-off)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const ROOT = path.resolve(__dirname, "..");
const FILE = path.join(__dirname, "lastmod.json");

function fingerprint(html) {
  const pick = (re) => (html.match(re) || [])[1] || "";
  const main = pick(/<main\b[^>]*>([\s\S]*?)<\/main>/)
    .replace(/<div class="author-box">[\s\S]*?<\/section>/g, " ") // same bio on every page
    .replace(/<!--[\s\S]*?-->|<(script|style|svg)\b[\s\S]*?<\/\1>/g, " ");
  const links = [...main.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => m[1]);
  const text = main.replace(/<[^>]+>/g, " ");
  const all = [pick(/<title>([\s\S]*?)<\/title>/), pick(/<meta name="description" content="([^"]*)"/), text, ...links].join("\n");
  return crypto.createHash("sha1").update(all.replace(/\s+/g, " ").trim()).digest("hex").slice(0, 12);
}

const read = () => (fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {});

/** One page per line, so diffs stay readable. */
function serialize(data) {
  return "{\n" + Object.keys(data).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(data[k])}`).join(",\n") + "\n}\n";
}

// For each committed page: the oldest commit in the unbroken run of commits,
// back from HEAD, whose content equals HEAD's.
function seed() {
  const git = (args, input) => execFileSync("git", args, { cwd: ROOT, input, maxBuffer: 1 << 30 });
  const history = {};
  let date = null, commit = null;
  for (const line of git(["-c", "core.quotepath=off", "log", "--format=@%H %cs", "--name-only", "--no-renames"]).toString().split("\n")) {
    if (line.startsWith("@")) [commit, date] = line.slice(1).split(" ");
    else if (line.endsWith("index.html")) (history[line] = history[line] || []).push([commit, date]);
  }
  const tracked = new Set(git(["ls-files"]).toString().split("\n"));
  const data = {};
  for (const page of Object.keys(history).filter((p) => tracked.has(p))) {
    const specs = history[page].map(([c]) => `${c}:${page}`).join("\n") + "\n";
    const out = git(["cat-file", "--batch"], specs);
    let at = 0, current = null;
    for (const [, d] of history[page]) {
      const nl = out.indexOf(10, at);
      const header = out.slice(at, nl).toString();
      if (header.endsWith("missing")) break;
      const size = Number(header.split(" ")[2]);
      const print = fingerprint(out.slice(nl + 1, nl + 1 + size).toString("utf8").replace(/\r\n/g, "\n"));
      at = nl + 1 + size + 1;
      if (current === null) current = print;
      if (print !== current) break;
      data[page] = [print, d];
    }
  }
  fs.writeFileSync(FILE, serialize(data));
  console.log(`Seeded ${Object.keys(data).length} pages.`);
}

module.exports = { fingerprint, read, serialize };
if (require.main === module && process.argv.includes("--seed")) seed();
