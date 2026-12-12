/*
 * Products supplied by the site owner on 2026-12-12 (amazon.com/dp links with the
 * flatfeetshoeg-20 tag, used exactly as given). No photos are self-hosted for them
 * yet, so shop boxes show the brand tile. Used by gen-reference-pages.js product().
 */
"use strict";
const TAG = "flatfeetshoeg-20";
const u = (asin) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const NEW_PRODUCTS = {
  hokaArahi9: { href: u("B0FXFJYJBH"), brand: "Hoka", name: "Hoka Arahi 9 (Men's)" },
  hokaGaviota5Men: { href: u("B0FWT71W84"), brand: "Hoka", name: "Hoka Gaviota 5 (Men's)" },
  hokaGaviota5Women: { href: u("B0HS8ZSM7G"), brand: "Hoka", name: "Hoka Gaviota 5 (Women's)" },
  brooksBeastGts24: { href: u("B0CNWSPR6M"), brand: "Brooks", name: "Brooks Beast GTS 24 (Men's)" },
  brooksArielGts24: { href: u("B0CNWRRL92"), brand: "Brooks", name: "Brooks Ariel GTS 24 (Women's)" },
  mizunoInspire22Men: { href: u("B0F9Z3GPNN"), brand: "Mizuno", name: "Mizuno Wave Inspire 22 (Men's)" },
  mizunoInspire22Women: { href: u("B0G124Y2GR"), brand: "Mizuno", name: "Mizuno Wave Inspire 22 (Women's)" },
  nb860v14: { href: u("B0DJV4KJRB"), brand: "New Balance", name: "New Balance Fresh Foam X 860 v14 (Men's)" },
  asicsGt2000Men: { href: u("B0F8HC444D"), brand: "ASICS", name: "ASICS GT-2000 14 (Men's)" },
  asicsGt2000Women: { href: u("B0FPG2692Q"), brand: "ASICS", name: "ASICS GT-2000 14 (Women's)" },
  sauconyHurricane25Men: { href: u("B0FFKK2Y4S"), brand: "Saucony", name: "Saucony Hurricane 25 (Men's)" },
  sauconyHurricane25Women: { href: u("B0FFPR3XDY"), brand: "Saucony", name: "Saucony Hurricane 25 (Women's)" },
  vionicTide2: { href: u("B07J2ZP2K2"), brand: "Vionic", name: "Vionic Tide II Toe Post Sandal (Women's)" },
  hokaOraSlide3: { href: u("B0BLHFG13H"), brand: "Hoka", name: "Hoka Ora Recovery Slide 3" },
  superfeetBlue: { href: u("B0011YC2J6"), brand: "Superfeet", name: "Superfeet All-Purpose Support Medium Arch (Blue)" }
};
module.exports = { NEW_PRODUCTS };
