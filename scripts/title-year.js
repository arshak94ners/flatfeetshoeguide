/*
 * Keeps the year in page titles current. Titles say "(2026)" or "in 2026";
 * once the picks have been reviewed for a new year, set titleYear in
 * layout/config.js and run the build: every year older than titleYear that
 * appears in a title-like place becomes titleYear.
 *
 * Title-like places: <title>, <h1>, og/twitter title and description, the
 * meta description, JSON-LD "headline"/"name"/"description", and link text.
 * Never touched: URLs and attributes such as href/src/datetime, dates
 * ("December 2026", "2026-12-10"), and ordinary body paragraphs, where a
 * year is usually a fact ("released in 2024").
 */
"use strict";

// A bare year, not part of an ISO date, a longer number, or a "December 2026" style date.
const MONTHS = "jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|янв|фев|мар|апр|ма[йя]|июн|июл|авг|сен|окт|ноя|дек|січ|лют|бер|кві|тра|чер|лип|сер|вер|жов|лис|гру|yan|fev|iyn|iyl|avg|sen|okt|noy|dek|қаң|ақп|нау|сәу|мам|мау|шіл|там|қыр|қаз|қар|жел|հուն|փետ|մարտ|ապր|մայ|հուլ|օգ|սեպ|հոկ|նոյ|դեկ";
// Allows Armenian/Kazakh endings ("2026-ին", "2026-да"); skips abbreviated date markers ("2026 ж.", "2026 թ.", "2026 г.").
const YEAR_RE = new RegExp(`(?<![\\d\\-/.])(?<!(?:${MONTHS})[\\p{L}.]*,?\\s)(20[2-9]\\d)(?![\\d/]|-\\d|\\s*(?:ж|թ|г|р)\\.|\\s*(?:${MONTHS}))`, "giu");

// Only last year's number moves, so "2024 vs 2026" comparisons keep their older year.
function bump(text, year) {
  return text.replace(YEAR_RE, (y) => (Number(y) === year - 1 ? String(year) : y));
}

const TEXT_CONTEXTS = [
  /(<title>)([^<]*)(<\/title>)/g,
  /(<h1\b[^>]*>)([\s\S]*?)(<\/h1>)/g,
  /(<meta (?:property|name)="(?:og:title|twitter:title|og:description|twitter:description|description)" content=")([^"]*)(")/g,
  /("(?:headline|name|description)":\s*")((?:[^"\\]|\\.)*)(")/g,
  /(<a\b[^>]*>)([^<]*)(<\/a>)/g
];

function applyTitleYear(html, year) {
  if (!year) return html;
  for (const re of TEXT_CONTEXTS) html = html.replace(re, (all, a, text, b) => a + bump(text, year) + b);
  return html;
}

module.exports = { applyTitleYear, bump };
