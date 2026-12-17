/*
 * Products supplied by the site owner on 2026-12-12 (amazon.com/dp links with the
 * flatfeetshoeg-20 tag, used exactly as given). Photos are the manufacturers' official product
 * images (2026-12-12), resized to 480x320 webp; all 15 products now have a photo. Used by gen-reference-pages.js product().
 */
"use strict";
const TAG = "flatfeetshoeg-20";
const u = (asin) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
// A photo path only when the file is really there, so a missing photo falls back to the brand tile.
const IMG = (name) => {
  const rel = `/assets/images/products/${name}.webp`;
  return require("fs").existsSync(require("path").join(__dirname, "..", rel)) ? rel : null;
};
const NEW_PRODUCTS = {
  hokaArahi9: { href: u("B0FXFJYJBH"), img: "/assets/images/products/hoka-arahi-9.webp", brand: "Hoka", name: "Hoka Arahi 9 (Men's)", guide: "/guides/is-hoka-arahi-9-good-for-flat-feet/" },
  hokaGaviota5Men: { href: u("B0FWT71W84"), img: "/assets/images/products/hoka-gaviota-5-men.webp", brand: "Hoka", name: "Hoka Gaviota 5 (Men's)" },
  hokaGaviota5Women: { href: u("B0HS8ZSM7G"), img: "/assets/images/products/hoka-gaviota-5-women.webp", brand: "Hoka", name: "Hoka Gaviota 5 (Women's)" },
  brooksBeastGts24: { href: u("B0CNWSPR6M"), img: "/assets/images/products/brooks-beast-gts-24.webp", brand: "Brooks", name: "Brooks Beast GTS 24 (Men's)", guide: "/guides/is-brooks-beast-gts-24-good-for-flat-feet/" },
  brooksArielGts24: { href: "https://link.amazon/B04ZYf9tt", img: "/assets/images/products/brooks-ariel-gts-24.webp", brand: "Brooks", name: "Brooks Ariel GTS 24 (Women's)", guide: "/guides/is-brooks-ariel-gts-24-good-for-flat-feet/" },
  mizunoInspire22Men: { href: u("B0F9Z3GPNN"), img: "/assets/images/products/mizuno-wave-inspire-22-men.webp", brand: "Mizuno", name: "Mizuno Wave Inspire 22 (Men's)" },
  mizunoInspire22Women: { href: u("B0G124Y2GR"), img: "/assets/images/products/mizuno-wave-inspire-22-women.webp", brand: "Mizuno", name: "Mizuno Wave Inspire 22 (Women's)" },
  nb860v14: { href: u("B0DJV4KJRB"), img: "/assets/images/products/new-balance-860v14.webp", brand: "New Balance", name: "New Balance Fresh Foam X 860 v14 (Men's)", guide: "/guides/is-new-balance-860-v14-good-for-flat-feet/" },
  asicsGt2000Men: { href: u("B0F8HC444D"), img: "/assets/images/products/asics-gt-2000-14-men.webp", brand: "ASICS", name: "ASICS GT-2000 14 (Men's)", guide: "/guides/is-asics-gt-2000-14-good-for-flat-feet/" },
  asicsGt2000Women: { href: u("B0FPG2692Q"), img: "/assets/images/products/asics-gt-2000-14-women.webp", brand: "ASICS", name: "ASICS GT-2000 14 (Women's)", guide: "/guides/is-asics-gt-2000-14-good-for-flat-feet/" },
  sauconyHurricane25Men: { href: u("B0FFKK2Y4S"), img: "/assets/images/products/saucony-hurricane-25-men.webp", brand: "Saucony", name: "Saucony Hurricane 25 (Men's)", guide: "/guides/is-saucony-hurricane-25-good-for-flat-feet/" },
  sauconyHurricane25Women: { href: u("B0FFPR3XDY"), img: "/assets/images/products/saucony-hurricane-25-women.webp", brand: "Saucony", name: "Saucony Hurricane 25 (Women's)", guide: "/guides/is-saucony-hurricane-25-good-for-flat-feet/" },
  vionicTide2: { href: u("B07J2ZP2K2"), img: "/assets/images/products/vionic-tide-ii.webp", brand: "Vionic", name: "Vionic Tide II Toe Post Sandal (Women's)" },
  hokaOraSlide3: { href: u("B0BLHFG13H"), img: "/assets/images/products/hoka-ora-slide-3.webp", brand: "Hoka", name: "Hoka Ora Recovery Slide 3" },
  nb990Marblehead: { href: u("B0CJB2RT5L"), img: null, brand: "New Balance", name: "New Balance 990 Sneaker, Reflection/Marblehead" },
  // --- Added 2026-12-12 (batch 3). 16 dp links (photos: none yet) and 29 Amazon search links, tag flatfeetshoeg-20, used as supplied by the owner.
  nb1540Men: { href: u("B0CLB9FYZ5"), img: null, brand: "New Balance", name: "New Balance 1540v4 (Men's)", guide: "/guides/is-new-balance-1540v4-good-for-flat-feet/" },
  nb1540Women: { href: u("B0CLBDXRJG"), img: null, brand: "New Balance", name: "New Balance 1540v4 (Women's)", guide: "/guides/is-new-balance-1540v4-good-for-flat-feet/" },
  mizunoHorizon7Men: { href: u("B0D1598WB5"), img: null, brand: "Mizuno", name: "Mizuno Wave Horizon 7 (Men's)", guide: "/guides/is-mizuno-wave-horizon-7-good-for-flat-feet/" },
  mizunoHorizon7Women: { href: u("B0DHW5WQM5"), img: null, brand: "Mizuno", name: "Mizuno Wave Horizon 7 (Women's)", guide: "/guides/is-mizuno-wave-horizon-7-good-for-flat-feet/" },
  sauconyTempus2Men: { href: u("B0CM9XT8L5"), img: null, brand: "Saucony", name: "Saucony Tempus 2 (Men's)", guide: "/guides/is-saucony-tempus-2-good-for-flat-feet/" },
  sauconyTempus2Women: { href: u("B0D3N63NJ3"), img: null, brand: "Saucony", name: "Saucony Tempus 2 (Women's)", guide: "/guides/is-saucony-tempus-2-good-for-flat-feet/" },
  altraParadigm7Men: { href: u("B0C4MLDLCY"), img: null, brand: "Altra", name: "Altra Paradigm 7 (Men's)", guide: "/guides/is-altra-paradigm-7-good-for-flat-feet/" },
  altraParadigm7Women: { href: u("B0C4MG47S1"), img: null, brand: "Altra", name: "Altra Paradigm 7 (Women's)", guide: "/guides/is-altra-paradigm-7-good-for-flat-feet/" },
  sauconyEchelon9Men: { href: u("B0CK7GM43Y"), img: null, brand: "Saucony", name: "Saucony Echelon 9, wide fit (Men's)", guide: "/guides/is-saucony-echelon-9-good-for-flat-feet/" },
  sauconyEchelon9Women: { href: u("B0CM7DTXG1"), img: null, brand: "Saucony", name: "Saucony Echelon 9, wide fit (Women's)", guide: "/guides/is-saucony-echelon-9-good-for-flat-feet/" },
  skechersArchFit2Men: { href: u("B0CH3SNMHM"), img: null, brand: "Skechers", name: "Skechers GO WALK Arch Fit 2.0 (Men's)", guide: "/guides/is-skechers-go-walk-arch-fit-2-good-for-flat-feet/" },
  skechersArchFit2Women: { href: u("B0CNPGMK7Z"), img: null, brand: "Skechers", name: "Skechers GO WALK Arch Fit 2.0 (Women's)", guide: "/guides/is-skechers-go-walk-arch-fit-2-good-for-flat-feet/" },
  brooksLaunchGts10: { href: u("B0BJ7WPGXX"), img: null, brand: "Brooks", name: "Brooks Launch GTS 10 (Women's)", guide: "/guides/is-brooks-launch-gts-10-good-for-flat-feet/" },
  brooksDyad11: { href: u("B0CJT9GBBM"), img: null, brand: "Brooks", name: "Brooks Dyad 11, wide/walking (Women's)", guide: "/guides/is-brooks-dyad-11-good-for-flat-feet/" },
  nikeStructure25: { href: u("B0CTDHNTHS"), img: null, brand: "Nike", name: "Nike Structure 25 (Men's)", guide: "/guides/is-nike-structure-25-good-for-flat-feet/" },
  onCloudrunner2: { href: u("B0DCT1PDCY"), img: null, brand: "On", name: "On Cloudrunner 2 (Men's)", guide: "/guides/is-on-cloudrunner-2-good-for-flat-feet/" },
  nb847v4: { href: `https://www.amazon.com/s?k=New+Balance+847v4&tag=${TAG}`, img: null, brand: "New Balance", name: "New Balance 847v4", search: true },
  sauconyOmniWalker3: { href: `https://www.amazon.com/s?k=Saucony+Omni+Walker+3&tag=${TAG}`, img: null, brand: "Saucony", name: "Saucony Omni Walker 3", search: true },
  rykaDevotionX: { href: `https://www.amazon.com/s?k=Ryka+Devotion+X&tag=${TAG}`, img: null, brand: "Ryka", name: "Ryka Devotion X", search: true },
  vionicWalkerClassic: { href: `https://www.amazon.com/s?k=Vionic+Walker+Classic&tag=${TAG}`, img: null, brand: "Vionic", name: "Vionic Walker Classic", search: true },
  orthofeetEdgewater: { href: `https://www.amazon.com/s?k=Orthofeet+Edgewater+Stretch&tag=${TAG}`, img: null, brand: "Orthofeet", name: "Orthofeet Edgewater Stretch", search: true },
  skechersWorkArchFitSr: { href: `https://www.amazon.com/s?k=Skechers+Work+Arch+Fit+SR&tag=${TAG}`, img: null, brand: "Skechers", name: "Skechers Work Arch Fit SR", search: true },
  hokaBondiSr: { href: `https://www.amazon.com/s?k=Hoka+Bondi+SR&tag=${TAG}`, img: null, brand: "Hoka", name: "Hoka Bondi SR", search: true },
  keenFlint2: { href: `https://www.amazon.com/s?k=KEEN+Utility+Flint+II&tag=${TAG}`, img: null, brand: "KEEN Utility", name: "KEEN Utility Flint II", search: true },
  crocsOnTheClock: { href: `https://www.amazon.com/s?k=Crocs+On+The+Clock+Work+Slip+On&tag=${TAG}`, img: null, brand: "Crocs", name: "Crocs On-The-Clock Work Slip-On", search: true },
  reebokNanoX4: { href: `https://www.amazon.com/s?k=Reebok+Nano+X4&tag=${TAG}`, img: null, brand: "Reebok", name: "Reebok Nano X4", search: true },
  adidasDropset3: { href: `https://www.amazon.com/s?k=adidas+Dropset+3&tag=${TAG}`, img: null, brand: "adidas", name: "adidas Dropset 3", search: true },
  hokaAnacapa2: { href: `https://www.amazon.com/s?k=Hoka+Anacapa+2+Mid+GTX&tag=${TAG}`, img: null, brand: "Hoka", name: "Hoka Anacapa 2 Mid GTX", search: true },
  merrellMoabSpeed2: { href: `https://www.amazon.com/s?k=Merrell+Moab+Speed+2&tag=${TAG}`, img: null, brand: "Merrell", name: "Merrell Moab Speed 2", search: true },
  chacoZ1: { href: `https://www.amazon.com/s?k=Chaco+Z1+Classic+sandal&tag=${TAG}`, img: null, brand: "Chaco", name: "Chaco Z/1 Classic", search: true },
  tevaHurricaneXlt2: { href: `https://www.amazon.com/s?k=Teva+Hurricane+XLT2&tag=${TAG}`, img: null, brand: "Teva", name: "Teva Hurricane XLT2", search: true },
  archiesFlipFlops: { href: `https://www.amazon.com/s?k=Archies+Arch+Support+Flip+Flops&tag=${TAG}`, img: null, brand: "Archies", name: "Archies Arch Support Flip Flops", search: true },
  birkenstockBoston: { href: `https://www.amazon.com/s?k=Birkenstock+Boston+clog&tag=${TAG}`, img: null, brand: "Birkenstock", name: "Birkenstock Boston Clog", search: true },
  eccoHelsinki2: { href: `https://www.amazon.com/s?k=ECCO+Helsinki+2&tag=${TAG}`, img: null, brand: "ECCO", name: "ECCO Helsinki 2", search: true },
  rockportTotalMotion: { href: `https://www.amazon.com/s?k=Rockport+Total+Motion&tag=${TAG}`, img: null, brand: "Rockport", name: "Rockport Total Motion", search: true },
  spencoTotalSupportMax: { href: `https://www.amazon.com/s?k=Spenco+Total+Support+Max&tag=${TAG}`, img: null, brand: "Spenco", name: "Spenco Total Support Max", search: true },
  drScholls: { href: `https://www.amazon.com/s?k=Dr+Scholls+Plantar+Fasciitis+Pain+Relief+Orthotics&tag=${TAG}`, img: null, brand: "Dr. Scholl's", name: "Dr. Scholl's Plantar Fasciitis Pain Relief Orthotics", search: true },
  currexRunPro: { href: `https://www.amazon.com/s?k=Currex+RunPro+insoles&tag=${TAG}`, img: null, brand: "Currex", name: "Currex RunPro insoles", search: true },
  protalusM100: { href: `https://www.amazon.com/s?k=Protalus+M100&tag=${TAG}`, img: null, brand: "Protalus", name: "Protalus M100", search: true },
  treadLabsPace: { href: `https://www.amazon.com/s?k=Tread+Labs+Pace+insoles&tag=${TAG}`, img: null, brand: "Tread Labs", name: "Tread Labs Pace insoles", search: true },
  walkHero: { href: `https://www.amazon.com/s?k=WalkHero+insoles&tag=${TAG}`, img: null, brand: "WalkHero", name: "WalkHero Plantar Fasciitis Insoles", search: true },
  proStretchPlus: { href: `https://www.amazon.com/s?k=ProStretch+Plus&tag=${TAG}`, img: null, brand: "ProStretch", name: "ProStretch Plus calf stretcher", search: true },
  triggerPointMb1: { href: `https://www.amazon.com/s?k=TriggerPoint+MB1+massage+ball&tag=${TAG}`, img: null, brand: "TriggerPoint", name: "TriggerPoint MB1 massage ball", search: true },
  theraBandBands: { href: `https://www.amazon.com/s?k=TheraBand+resistance+bands&tag=${TAG}`, img: null, brand: "TheraBand", name: "TheraBand resistance bands", search: true },
  balegaHiddenComfort: { href: `https://www.amazon.com/s?k=Balega+Hidden+Comfort&tag=${TAG}`, img: null, brand: "Balega", name: "Balega Hidden Comfort socks", search: true },
  thorloExperia: { href: `https://www.amazon.com/s?k=Thorlo+Experia&tag=${TAG}`, img: null, brand: "Thorlo", name: "Thorlo Experia socks", search: true },
  superfeetBlue: { href: u("B0011YC2J6"), img: "/assets/images/products/superfeet-all-purpose-blue.webp", brand: "Superfeet", name: "Superfeet All-Purpose Support Medium Arch (Blue)" },
  // --- Added 2026-12-17 (batch 4). Owner-supplied link.amazon short links, used exactly as given
  // (each was checked to resolve to an amazon.com/dp listing with tag=flatfeetshoeg-20). Photos: see IMG below.
  eccoHelsinki2PlainToe: { href: "https://link.amazon/B0j97RJDZ", img: IMG("ecco-helsinki-2-plain-toe"), brand: "ECCO", name: "ECCO Helsinki 2.0 Plain Toe Tie (Men's)", guide: "/guides/is-ecco-helsinki-2-good-for-flat-feet/" },
  eccoHelsinki2BikeToe: { href: "https://link.amazon/B0buH1jDD", img: IMG("ecco-helsinki-2-bike-toe"), brand: "ECCO", name: "ECCO Helsinki 2.0 Bike Toe Tie (Men's)", guide: "/guides/is-ecco-helsinki-2-good-for-flat-feet/" },
  eccoHelsinki2ApronToe: { href: "https://link.amazon/B08bxu3cU", img: IMG("ecco-helsinki-2-apron-toe"), brand: "ECCO", name: "ECCO Helsinki 2.0 Easy Slip Apron Toe Tie (Men's)", guide: "/guides/is-ecco-helsinki-2-good-for-flat-feet/" },
  brooksCascadia20: { href: "https://link.amazon/B09qJyVlM", img: IMG("brooks-cascadia-20"), brand: "Brooks", name: "Brooks Cascadia 20 (Men's)", guide: "/guides/is-brooks-cascadia-20-good-for-flat-feet/" },
  brooksCascadia19: { href: "https://link.amazon/B09JBvpu7", img: IMG("brooks-cascadia-19"), brand: "Brooks", name: "Brooks Cascadia 19 (Men's)", guide: "/guides/is-brooks-cascadia-20-good-for-flat-feet/" },
  hokaSpeedgoat7: { href: "https://link.amazon/B0eDjsgK2", img: IMG("hoka-speedgoat-7"), brand: "Hoka", name: "Hoka Speedgoat 7 (Men's)", guide: "/guides/is-hoka-speedgoat-7-good-for-flat-feet/" },
  sauconyPeregrine16: { href: "https://link.amazon/B0bvIvxuH", img: IMG("saucony-peregrine-16"), brand: "Saucony", name: "Saucony Peregrine 16 (Men's)", guide: "/guides/is-saucony-peregrine-16-good-for-flat-feet/" },
  sauconyPeregrine12: { href: "https://link.amazon/B060BRKhx", img: IMG("saucony-peregrine-12"), brand: "Saucony", name: "Saucony Peregrine 12 (Men's)", guide: "/guides/is-saucony-peregrine-16-good-for-flat-feet/" },
  reebokNanoX5: { href: "https://link.amazon/B0im68Cgl", img: IMG("reebok-nano-x5"), brand: "Reebok", name: "Reebok Nano X5 (Men's)", guide: "/guides/is-reebok-nano-x5-good-for-flat-feet/" },
  reebokNanoGym: { href: "https://link.amazon/B0bdm3czD", img: IMG("reebok-nano-gym"), brand: "Reebok", name: "Reebok Nano Gym 1.0 (Men's)", guide: "/guides/is-reebok-nano-x5-good-for-flat-feet/" },
  brooksAddictionGts15: { href: "https://link.amazon/B02alObQm", img: IMG("brooks-addiction-gts-15"), brand: "Brooks", name: "Brooks Addiction GTS 15 (Men's)", guide: "/guides/is-brooks-addiction-gts-15-good-for-flat-feet/" },
  asicsKayano31Women: { href: "https://link.amazon/B03EAuaSx", img: IMG("asics-gel-kayano-31-women"), brand: "ASICS", name: "ASICS Gel-Kayano 31 (Women's)", guide: "/guides/is-asics-gel-kayano-31-good-for-flat-feet/" },
  // Batch 5 (2026-12-17): link.amazon short links as supplied by the owner.
  adidasPowerlift5: { href: "https://link.amazon/B01hMnIaj", img: IMG("adidas-powerlift-5"), brand: "adidas", name: "adidas Powerlift 5 Weightlifting Shoe (Unisex)", guide: "/guides/is-adidas-powerlift-5-good-for-flat-feet/" },
  adidasAdipower3: { href: "https://link.amazon/B0aJKwcej", img: IMG("adidas-adipower-3"), brand: "adidas", name: "adidas Adipower Weightlifting 3 (Unisex)", guide: "/guides/is-adidas-adipower-3-good-for-flat-feet/" },
  brooksGlycerinGts23: { href: "https://link.amazon/B0fUUxDBl", img: IMG("brooks-glycerin-gts-23"), brand: "Brooks", name: "Brooks Glycerin GTS 23 (Men's)", guide: "/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/" },
  nikeStructurePlus: { href: "https://link.amazon/B07N5Rg5o", img: IMG("nike-structure-plus"), brand: "Nike", name: "Nike Structure Plus (Men's)", guide: "/guides/is-nike-structure-plus-good-for-flat-feet/" },
};
const LOCK_LACES = "https://link.amazon/B0bOFplT6";
module.exports = { NEW_PRODUCTS, LOCK_LACES };
