/*
 * English strings for scripts/add-batch4-picks.js. Translations live beside this file as <lang>.js,
 * same shape; links keep English paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const TRAIL = a("/guides/best-trail-running-shoes-for-flat-feet/", "best trail running shoes for flat feet");

const PAGES = {
  "best-hiking-shoes-for-flat-feet": ["Prefer a light trail shoe to a hiking boot?",
    `For day hikes with a light pack, many people with flat feet are happier in a stable trail running shoe. These three cover the range, from planted to plush to nimble. Compare them in our ${TRAIL}.`,
    [["brooksCascadia20", "Most stable: light hiking and rocky trails"], ["hokaSpeedgoat7", "Most cushioned: long days on hard trails"], ["sauconyPeregrine16", "Most nimble: grip on mud and loose ground"]]],
  "best-running-shoes-flat-feet": ["More running shoes for flat feet",
    `Need more support than the picks above, or running off-road? These are our newest additions: Brooks' max-support shoe, a discounted stability classic for women, and two trail shoes from our ${TRAIL}.`,
    [["brooksAddictionGts15", "Max support, wide sizes (men's)"], ["asicsKayano31Women", "Soft stability, often discounted (women's)"], ["brooksCascadia20", "Trail: most stable"], ["hokaSpeedgoat7", "Trail: most cushioned"]]],
  "best-shoes-for-overpronation": ["Two more shoes for overpronation",
    `If your arches collapse fully, the Brooks Addiction GTS 15 is one of the most supportive shoes you can buy. If your overpronation is milder and you like a soft ride, the Gel-Kayano 31 is a good-value stability pick. See also our ${a("/guides/best-max-support-shoes-for-flat-feet/", "max-support list")}.`,
    [["brooksAddictionGts15", "Most support, wide sizes (men's)"], ["asicsKayano31Women", "Softer stability (women's)"]]],
  "best-dress-shoes-for-flat-feet": ["Also worth a look: ECCO Helsinki 2.0",
    `A men's leather dress shoe on a cushioned, flexible sole, which makes long office days easier on flat arches. It comes in three styles; pick by how formal your days are. Full answer: ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "is the ECCO Helsinki 2.0 good for flat feet?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: most formal"], ["eccoHelsinki2BikeToe", "Bike Toe: business casual"], ["eccoHelsinki2ApronToe", "Apron Toe: easy on and off"]]],
  "best-gym-shoes-flat-feet": ["Also worth a look: Reebok Nano",
    `The Nano line has a firm, flat, wide base and a roomy toe box, which keeps flat feet stable under a barbell. The X5 is the all-rounder, the Nano Gym the simpler, cheaper lifting shoe. Full answer: ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "is the Reebok Nano X5 good for flat feet?")}`,
    [["reebokNanoX5", "All-round training"], ["reebokNanoGym", "Lifting, lower price"]]],
  "best-shoes-for-flat-feet-men": ["More men's picks for flat feet",
    "Max support for running and walking, a comfortable dress shoe for the office, a stable trail shoe and a gym shoe. Each links to a full guide.",
    [["brooksAddictionGts15", "Max support, wide sizes"], ["eccoHelsinki2PlainToe", "Dress shoe for the office"], ["brooksCascadia20", "Trail running and light hiking"], ["reebokNanoX5", "Gym and lifting"]]],
  "best-shoes-for-flat-feet-women": ["One more women's pick",
    `The ASICS Gel-Kayano 31 is a soft, cushioned stability shoe, and it is often discounted now that newer Kayanos are out. See our ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "Gel-Kayano 31 guide")}.`,
    [["asicsKayano31Women", "Soft stability, good value"]]],
  "best-shoes-for-flat-feet": ["More picks by activity",
    "Our newest additions, each with a full guide: max support for heavy overpronation, a soft stability shoe for women, a stable trail shoe, a gym shoe and a comfortable men's dress shoe.",
    [["brooksAddictionGts15", "Max support (men's)"], ["asicsKayano31Women", "Soft stability (women's)"], ["brooksCascadia20", "Trail running"], ["reebokNanoX5", "Gym and lifting"], ["eccoHelsinki2PlainToe", "Dress shoes (men's)"]]],
  "best-shoes-for-wide-flat-feet": ["More wide-friendly picks",
    `The Brooks Addiction GTS 15 is usually sold in wide and extra-wide, and the Reebok Nano has a roomy toe box. Check the width options on each listing and our ${a("/shoe-width-chart/", "shoe width chart")}.`,
    [["brooksAddictionGts15", "Wide and extra-wide sizes"], ["reebokNanoX5", "Roomy toe box for the gym"]]],
  "best-work-shoes-flat-feet": ["For office work: a dress shoe that's kind to flat feet",
    `If your workplace needs dress shoes, the ECCO Helsinki 2.0 is built on a cushioned, flexible sole. See ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "is the ECCO Helsinki 2.0 good for flat feet?")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe: most formal"], ["eccoHelsinki2BikeToe", "Bike Toe: business casual"]]],
  "best-walking-shoes-flat-feet": ["For heavy overpronation: Brooks Addiction GTS 15",
    `Many people buy Brooks' max-support shoe for walking and standing all day. It comes in wide and extra-wide. Full answer: ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "is the Brooks Addiction GTS 15 good for flat feet?")}`,
    [["brooksAddictionGts15", "Max support for walking"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Looking for the women's Gel-Kayano 31?",
    `The Kayano 31 is no longer the newest version, so it is often discounted. It uses ASICS' 4D Guidance System for gentler support. Read ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "is the ASICS Gel-Kayano 31 good for flat feet?")}`,
    [["asicsKayano31Women", "Gel-Kayano 31 (women's)"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Need more support than the Adrenaline?",
    `The Brooks Addiction GTS 15 uses the same GuideRails idea on a broader, firmer base, for heavy overpronation. Read ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "is the Brooks Addiction GTS 15 good for flat feet?")}`,
    [["brooksAddictionGts15", "Max support, wide sizes"]]],
  "shoe-reviews/nike-metcon-review": ["The main rival: Reebok Nano",
    `The Reebok Nano X5 is the Metcon's closest competitor, with a roomier toe box. Read ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "is the Reebok Nano X5 good for flat feet?")}`,
    [["reebokNanoX5", "Reebok Nano X5"], ["reebokNanoGym", "Reebok Nano Gym 1.0"]]]
};

const UI = {
  cta: "Check Price", newTab: " (opens in a new tab)",
  note: `Affiliate links: if you buy through them, I may earn a commission at no extra cost to you. See the <a href="/affiliate-disclosure/">affiliate disclosure</a>.`
};
module.exports = { PAGES, UI };
