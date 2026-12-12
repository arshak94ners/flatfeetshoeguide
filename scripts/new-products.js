/*
 * Products supplied by the site owner on 2026-12-12 (amazon.com/dp links with the
 * flatfeetshoeg-20 tag, used exactly as given). Photos are the manufacturers' official product
 * images (2026-12-12), resized to 480x320 webp; all 15 products now have a photo. Used by gen-reference-pages.js product().
 */
"use strict";
const TAG = "flatfeetshoeg-20";
const u = (asin) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const NEW_PRODUCTS = {
  hokaArahi9: { href: u("B0FXFJYJBH"), img: "/assets/images/products/hoka-arahi-9.webp", brand: "Hoka", name: "Hoka Arahi 9 (Men's)" },
  hokaGaviota5Men: { href: u("B0FWT71W84"), img: "/assets/images/products/hoka-gaviota-5-men.webp", brand: "Hoka", name: "Hoka Gaviota 5 (Men's)" },
  hokaGaviota5Women: { href: u("B0HS8ZSM7G"), img: "/assets/images/products/hoka-gaviota-5-women.webp", brand: "Hoka", name: "Hoka Gaviota 5 (Women's)" },
  brooksBeastGts24: { href: u("B0CNWSPR6M"), img: "/assets/images/products/brooks-beast-gts-24.webp", brand: "Brooks", name: "Brooks Beast GTS 24 (Men's)" },
  brooksArielGts24: { href: u("B0CNWRRL92"), img: "/assets/images/products/brooks-ariel-gts-24.webp", brand: "Brooks", name: "Brooks Ariel GTS 24 (Women's)" },
  mizunoInspire22Men: { href: u("B0F9Z3GPNN"), img: "/assets/images/products/mizuno-wave-inspire-22-men.webp", brand: "Mizuno", name: "Mizuno Wave Inspire 22 (Men's)" },
  mizunoInspire22Women: { href: u("B0G124Y2GR"), img: "/assets/images/products/mizuno-wave-inspire-22-women.webp", brand: "Mizuno", name: "Mizuno Wave Inspire 22 (Women's)" },
  nb860v14: { href: u("B0DJV4KJRB"), img: "/assets/images/products/new-balance-860v14.webp", brand: "New Balance", name: "New Balance Fresh Foam X 860 v14 (Men's)" },
  asicsGt2000Men: { href: u("B0F8HC444D"), img: "/assets/images/products/asics-gt-2000-14-men.webp", brand: "ASICS", name: "ASICS GT-2000 14 (Men's)" },
  asicsGt2000Women: { href: u("B0FPG2692Q"), img: "/assets/images/products/asics-gt-2000-14-women.webp", brand: "ASICS", name: "ASICS GT-2000 14 (Women's)" },
  sauconyHurricane25Men: { href: u("B0FFKK2Y4S"), img: "/assets/images/products/saucony-hurricane-25-men.webp", brand: "Saucony", name: "Saucony Hurricane 25 (Men's)" },
  sauconyHurricane25Women: { href: u("B0FFPR3XDY"), img: "/assets/images/products/saucony-hurricane-25-women.webp", brand: "Saucony", name: "Saucony Hurricane 25 (Women's)" },
  vionicTide2: { href: u("B07J2ZP2K2"), img: "/assets/images/products/vionic-tide-ii.webp", brand: "Vionic", name: "Vionic Tide II Toe Post Sandal (Women's)" },
  hokaOraSlide3: { href: u("B0BLHFG13H"), img: "/assets/images/products/hoka-ora-slide-3.webp", brand: "Hoka", name: "Hoka Ora Recovery Slide 3" },
  nb990Marblehead: { href: u("B0CJB2RT5L"), img: null, brand: "New Balance", name: "New Balance 990 Sneaker, Reflection/Marblehead" },
  superfeetBlue: { href: u("B0011YC2J6"), img: "/assets/images/products/superfeet-all-purpose-blue.webp", brand: "Superfeet", name: "Superfeet All-Purpose Support Medium Arch (Blue)" }
};
module.exports = { NEW_PRODUCTS };
