/*
 * Shared product dataset — flatfeetshoeguide.com
 *
 * Single source of truth for the shoe finder, compare tool, and shoe
 * database. Exposed as a global (no build step, no modules) so any
 * page can include this script before the tool-specific script that
 * uses it.
 *
 * Score methodology (0-10 each, documented on /shoe-database/):
 *   stability   — how firm/structured the support is
 *   cushioning  — impact absorption / plushness
 *   wideFoot    — how well it accommodates a wider forefoot
 *   value       — support delivered relative to price
 *   durability  — how long it holds up under regular use
 * Every score is derived directly from claims already made in that
 * product's full review — not an independent rating system, so they
 * won't contradict the written review.
 */
var FFSG_PRODUCTS = {
  brooksAdrenaline: {
    name: "Brooks Adrenaline GTS",
    brand: "Brooks",
    category: "running",
    categoryLabel: "სირბილი",
    img: "/assets/images/products/brooks-adrenaline-gts.webp",
    alt: "Brooks Adrenaline GTS სტაბილურობის სარბენი ფეხსაცმელი",
    review: "/ka/shoe-reviews/brooks-adrenaline-gts-review/",
    href: "https://www.amazon.com/gp/aw/d/B0DM37CZS8?_encoding=UTF8&linkCode=ll2&tag=flatfeetshoeg-20&linkId=544401b6d8ddfd973c1d03638211f1a8&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მსუბუქი და ზომიერი ჰიპერპრონაცია, ყოველდღიური სირბილი",
    supportType: "მიმართული სტაბილურობა (GuideRails)",
    drop: "~12 მმ",
    widthOptions: "სტანდარტული, განიერი, ზედმეტად განიერი",
    priceTier: 2,
    scores: { stability: 8, cushioning: 7.5, wideFoot: 8, value: 7.5, durability: 7.5 }
  },
  asicsGelKayano: {
    name: "ASICS Gel-Kayano",
    brand: "ASICS",
    category: "running",
    categoryLabel: "სირბილი",
    img: "/assets/images/products/asics-gel-kayano.webp",
    alt: "ASICS Gel-Kayano სტაბილურობის სარბენი ფეხსაცმელი",
    review: "/ka/shoe-reviews/asics-gel-kayano-review/",
    href: "https://www.amazon.com/ASICS-Gel-Kayano-Running-Shoes-Black/dp/B0GY9M595L?linkCode=ll2&tag=flatfeetshoeg-20&linkId=1c115f037a1c342274cea27287461985&language=en_US&ref_=as_li_ss_tl",
    bestFor: "ზომიერი და მძიმე ჰიპერპრონაცია, დიდი დისტანციები",
    supportType: "4D Guidance System",
    drop: "~10 მმ",
    widthOptions: "სტანდარტული, განიერი",
    priceTier: 3,
    scores: { stability: 9.5, cushioning: 8.5, wideFoot: 7, value: 6.5, durability: 8.5 }
  },
  sauconyGuide: {
    name: "Saucony Guide",
    brand: "Saucony",
    category: "running",
    categoryLabel: "სირბილი",
    img: "/assets/images/products/saucony-guide.webp",
    alt: "Saucony Guide სარბენი ფეხსაცმელი",
    review: "/ka/shoe-reviews/saucony-guide-review/",
    href: "https://www.amazon.com/Saucony-Mens-Guide-Sneaker-SKYDIVER/dp/B0D31SKTH8?linkCode=ll2&tag=flatfeetshoeg-20&linkId=189c7beeee8a4a7c50fb37b2f52533d0&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მსუბუქი ჰიპერპრონაცია, ბიუჯეტური არჩევანი",
    supportType: "PWRRUN ქაფი, შიდა მხარეს გამაგრებული კონსტრუქცია",
    drop: "~8 მმ",
    widthOptions: "სტანდარტული (ვიწრო არჩევანი)",
    priceTier: 1,
    scores: { stability: 6.5, cushioning: 7, wideFoot: 5.5, value: 8.5, durability: 6 }
  },
  newBalance928: {
    name: "New Balance 928",
    brand: "New Balance",
    category: "walking",
    categoryLabel: "სეირნობა",
    img: "/assets/images/products/new-balance-928.webp",
    alt: "New Balance 928 სასეირნო ფეხსაცმელი",
    review: "/ka/shoe-reviews/new-balance-928-review/",
    href: "https://www.amazon.com/New-Balance-928v3-Walking-Black/dp/B01MXNYU7O?linkCode=ll2&tag=flatfeetshoeg-20&linkId=220f5270335c803b22d9694085de911b&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მთელი დღის სიარული, ფეხზე დგომა, ყოველდღიური საქმეები",
    supportType: "Rollbar ქუსლის სტაბილიზატორი",
    drop: "მყარი, დაბალი პროფილი",
    widthOptions: "ვიწროდან ზედმეტად განიერამდე",
    priceTier: 2,
    scores: { stability: 9, cushioning: 6.5, wideFoot: 9.5, value: 7.5, durability: 8 }
  },
  hokaBondi: {
    name: "Hoka Bondi",
    brand: "Hoka",
    category: "walking",
    categoryLabel: "სეირნობა",
    img: "/assets/images/products/hoka-bondi.webp",
    alt: "Hoka Bondi სასეირნო ფეხსაცმელი",
    review: "/ka/shoe-reviews/hoka-bondi-review/",
    href: "https://www.amazon.com/Hoka-Bondi-Sneaker-Black-White/dp/B0D5GCZYVJ?linkCode=ll2&tag=flatfeetshoeg-20&linkId=154e623ea0a5e8ea2442f31050983005&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მყარ ზედაპირზე სიარული, ფეხზე დგომის მოთხოვნის სამუშაო",
    supportType: "სქელი, განიერი ბაზის შუა ძირი",
    drop: "მაღალი ძირი, განიერი ბაზა",
    widthOptions: "სტანდარტული, განიერი",
    priceTier: 2,
    scores: { stability: 7, cushioning: 9.5, wideFoot: 7, value: 7, durability: 7.5 }
  },
  skechersWork: {
    name: "Skechers Work Relaxed Fit",
    brand: "Skechers",
    category: "work",
    categoryLabel: "სამუშაო",
    img: "/assets/images/products/skechers-work-relaxed-fit.webp",
    alt: "Skechers Work არასრიალა სამუშაო ფეხსაცმელი",
    review: "/ka/shoe-reviews/skechers-work-relaxed-fit-review/",
    href: "https://www.amazon.com/Shoes-Crews-Everlight-Mens-Slip/dp/B0CXF9DRPP?linkCode=ll2&tag=flatfeetshoeg-20&linkId=af446db8bc8d2bd964d1446ed219c065&language=en_US&ref_=as_li_ss_tl",
    bestFor: "ფეხზე დგომის ცვლა, დამცავი თითის გარეშე",
    supportType: "მეხსიერების ქაფის ტერფსაგები, განიერი ბაზა",
    drop: "სტანდარტული",
    widthOptions: "სტანდარტული, განიერი",
    priceTier: 2,
    scores: { stability: 5.5, cushioning: 8, wideFoot: 8, value: 8, durability: 6.5 }
  },
  timberlandPro: {
    name: "Timberland PRO Composite Toe",
    brand: "Timberland PRO",
    category: "work",
    categoryLabel: "სამუშაო",
    img: "/assets/images/products/timberland-pro-composite-toe.webp",
    alt: "Timberland PRO კომპოზიტური თითის დაცვით სამუშაო ფეხსაცმელი",
    review: "/ka/shoe-reviews/timberland-pro-composite-toe-review/",
    href: "https://www.amazon.com/Timberland-PRO-Composite-Waterproof-Black-2024/dp/B0CJZXPYTL?linkCode=ll2&tag=flatfeetshoeg-20&linkId=9b70333a6609624dbac3ae8c3432671a&language=en_US&ref_=as_li_ss_tl",
    bestFor: "სამუშაო, რომელიც სერტიფიცირებულ დამცავ თითს მოითხოვს",
    supportType: "დაღლილობის საწინააღმდეგო ტერფსაგები, მყარი პლატფორმა",
    drop: "სტანდარტული, გამაგრებული",
    widthOptions: "სტანდარტული, განიერი",
    priceTier: 3,
    scores: { stability: 8, cushioning: 6, wideFoot: 6.5, value: 6.5, durability: 9 }
  },
  nikeMetcon: {
    name: "Nike Metcon",
    brand: "Nike",
    category: "gym",
    categoryLabel: "სპორტდარბაზი",
    img: "/assets/images/products/nike-metcon.webp",
    alt: "Nike Metcon სავარჯიშო ფეხსაცმელი",
    review: "/ka/shoe-reviews/nike-metcon-review/",
    href: "https://www.amazon.com/Nike-Metcon-Sneaker-Black-Coconut/dp/B0DJGC9CFF?linkCode=ll2&tag=flatfeetshoeg-20&linkId=e19a8b2fe7dee6946ef4894427701202&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მძიმე შტანგით ვარჯიში",
    supportType: "მყარი, თითქმის ბრტყელი ქუსლის ფირფიტა",
    drop: "მინიმალური, ბრტყელი",
    widthOptions: "სტანდარტული, განიერი",
    priceTier: 3,
    scores: { stability: 9.5, cushioning: 3.5, wideFoot: 6.5, value: 6.5, durability: 8.5 }
  },
  asicsGelQuantum: {
    name: "ASICS Gel-Quantum",
    brand: "ASICS",
    category: "gym",
    categoryLabel: "სპორტდარბაზი",
    img: "/assets/images/products/asics-gel-quantum.webp",
    alt: "ASICS Gel-Quantum კროსფიტის სავარჯიშო ფეხსაცმელი",
    review: "/ka/shoe-reviews/asics-gel-quantum-review/",
    href: "https://www.amazon.com/Asics-Quantum-1203A305011-Trainers-Classic/dp/B0F5BM3H36?linkCode=ll2&tag=flatfeetshoeg-20&linkId=f378b2848fa2f4bdcc5ddba10656a63d&language=en_US&ref_=as_li_ss_tl",
    bestFor: "კარდიო და ზომიერი ძალოსნური ვარჯიში",
    supportType: "ზომიერი ამორტიზაცია, სტაბილური ქუსლი",
    drop: "სტანდარტული",
    widthOptions: "სტანდარტული, განიერი",
    priceTier: 2,
    scores: { stability: 7, cushioning: 7.5, wideFoot: 6.5, value: 7.5, durability: 7 }
  },
  birkenstockArizona: {
    name: "Birkenstock Arizona",
    brand: "Birkenstock",
    category: "sandals",
    categoryLabel: "სანდლები",
    img: "/assets/images/products/birkenstock-arizona.webp",
    alt: "Birkenstock Arizona სანდლები",
    review: "/ka/shoe-reviews/birkenstock-arizona-review/",
    href: "https://www.amazon.com/Birkenstock-Arizona-Unisex-Suede-Sandal/dp/B000W0GWYQ?linkCode=ll2&tag=flatfeetshoeg-20&linkId=49ee020215bf5f72c035bb44cac23af4&language=en_US&ref_=as_li_ss_tl",
    bestFor: "ყოველდღიური ტარება, კორპის ძირის შეჩვევის მზადყოფნით",
    supportType: "ფორმირებული კორპისა და ლატექსის ტერფსაგები",
    drop: "არ ვრცელდება (სანდალი)",
    widthOptions: "რეგულირებადი თასმები",
    priceTier: 2,
    scores: { stability: 8.5, cushioning: 5.5, wideFoot: 7, value: 7.5, durability: 9 }
  },
  oofosOoahh: {
    name: "OOFOS OOahh",
    brand: "OOFOS",
    category: "sandals",
    categoryLabel: "სანდლები",
    img: "/assets/images/products/oofos-ooahh.webp",
    alt: "OOFOS OOahh აღდგენის სანდლები",
    review: "/ka/shoe-reviews/oofos-ooahh-review/",
    href: "https://www.amazon.com/OOFOS-Unisex-Ooahh-Slide-Sandal/dp/B00BRC4L14?linkCode=ll2&tag=flatfeetshoeg-20&linkId=1a9d9cebda9ba05c16969a587b084c31&language=en_US&ref_=as_li_ss_tl",
    bestFor: "შეჩვევის გარეშე, ვარჯიშის შემდგომი აღდგენა",
    supportType: "რბილი საკუთარი ქაფი, ფორმირებული თაღი",
    drop: "არ ვრცელდება (სანდალი)",
    widthOptions: "შლაპანი, რეგულირების გარეშე",
    priceTier: 2,
    scores: { stability: 5.5, cushioning: 9, wideFoot: 6, value: 7.5, durability: 6 }
  },
  superfeetGreen: {
    name: "Superfeet GREEN",
    brand: "Superfeet",
    category: "insoles",
    categoryLabel: "ტერფსაგები",
    img: "/assets/images/products/superfeet-green.webp",
    alt: "Superfeet GREEN ტერფსაგები",
    review: "/ka/shoe-reviews/superfeet-green-review/",
    href: "https://www.amazon.com/Superfeet-Insoles-Professional-Grade-Orthotic-Green/dp/B0033BPBD4?linkCode=ll2&tag=flatfeetshoeg-20&linkId=7bc94e78dca91b007a245488878d9681&language=en_US&ref_=as_li_ss_tl",
    bestFor: "თაღის მკაფიო, მნიშვნელოვანი დაშლა",
    supportType: "მყარი ბიომექანიკური გარსი",
    drop: "მაღალი, მყარი",
    widthOptions: "ზომაზე მოჭრით",
    priceTier: 2,
    scores: { stability: 9.5, cushioning: 5.5, wideFoot: 5, value: 7, durability: 8.5 }
  },
  powerstepPinnacle: {
    name: "Powerstep Pinnacle",
    brand: "Powerstep",
    category: "insoles",
    categoryLabel: "ტერფსაგები",
    img: "/assets/images/products/powerstep-pinnacle.webp",
    alt: "Powerstep Pinnacle ორთოპედიული ტერფსაგები",
    review: "/ka/shoe-reviews/powerstep-pinnacle-review/",
    href: "https://www.amazon.com/PowerStep-Pinnacle-Orthotics-Podiatrist-Recommended/dp/B000KPKMU8?linkCode=ll2&tag=flatfeetshoeg-20&linkId=a147d09ab298c5ca0d07b477e1619f9e&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მსუბუქი და ზომიერი ბრტყელტერფიანობა, ყოველდღიური ტარება",
    supportType: "ნახევრად მყარი გარსი, ამორტიზებული ზედა ფენა",
    drop: "ზომიერი",
    widthOptions: "ზომაზე მოჭრით",
    priceTier: 2,
    scores: { stability: 7, cushioning: 7, wideFoot: 6.5, value: 8, durability: 6.5 }
  },
  sofSole: {
    name: "Sof Sole Plantar Fasciitis Insoles",
    brand: "Sof Sole",
    category: "insoles",
    categoryLabel: "ტერფსაგები",
    img: "/assets/images/products/sof-sole-plantar-fasciitis-insoles.webp",
    alt: "Sof Sole ტერფის ფასციიტის საწინააღმდეგო ტერფსაგები",
    review: "/ka/shoe-reviews/sof-sole-plantar-fasciitis-insoles-review/",
    href: "https://www.amazon.com/Sof-Sole-Performance-Full-length-11-12-5/dp/B08J7X75X3?linkCode=ll2&tag=flatfeetshoeg-20&linkId=83fa7ab032ced82202975127b88f75ce&language=en_US&ref_=as_li_ss_tl",
    bestFor: "მსუბუქი ბრტყელტერფიანობა, შეზღუდული ბიუჯეტი",
    supportType: "გელის ქუსლის ბალიში, ზომიერი თაღის ამობურცულობა",
    drop: "დაბალი",
    widthOptions: "ზომაზე მოჭრით",
    priceTier: 1,
    scores: { stability: 5, cushioning: 7.5, wideFoot: 6.5, value: 9, durability: 5.5 }
  },
  newBalance990: {
    name: "New Balance 990 Series",
    brand: "New Balance",
    category: "casual",
    categoryLabel: "ყოველდღიური/კაზუალური",
    img: "/assets/images/products/new-balance-990.webp",
    alt: "New Balance 990 სერიის ყოველდღიური სპორტული ფეხსაცმელი თაღის საყრდენით",
    review: "/ka/shoe-reviews/new-balance-990-review/",
    href: "https://www.amazon.com/New-Balance-Running-Reflection-X-Wide/dp/B0D2BPNGP5?linkCode=ll2&tag=flatfeetshoeg-20&linkId=8e9a8b0a3a3f37cb6ad84219e1c3bb45&language=en_US&ref_=as_li_ss_tl",
    bestFor: "ყოველდღიური კაზუალური ტარება, განიერი/ბრტყელი ტერფი",
    supportType: "მყარი ორმაგი სიმკვრივის (ENCAP) შუა ძირი",
    drop: "სტანდარტული",
    widthOptions: "ვიწროდან ზედმეტად განიერამდე",
    priceTier: 3,
    scores: { stability: 7.5, cushioning: 6.5, wideFoot: 9.5, value: 6.5, durability: 7.5 }
  }
};

function ffsgOverallScore(key) {
  var s = FFSG_PRODUCTS[key].scores;
  var avg = (s.stability + s.cushioning + s.wideFoot + s.value + s.durability) / 5;
  return Math.round(avg * 10) / 10;
}

function ffsgPriceLabel(tier) {
  return tier === 1 ? "$" : tier === 2 ? "$$" : "$$$";
}
