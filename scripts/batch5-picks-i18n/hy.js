/*
 * Armenian (hy) strings for the batch-5 strips of scripts/add-batch4-picks.js. Same shape as en.js;
 * links keep English paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const LIFT = a("/guides/best-weightlifting-shoes-for-flat-feet/", "ծանրամարտի լավագույն կոշիկները տափակ ոտքերի համար");
const STAB = a("/guides/best-stability-running-shoes-for-flat-feet-2026/", "կայունացնող վազքի կոշիկների ամփոփումը");

const PAGES = {
  "best-gym-shoes-flat-feet": ["Ծանր կքանիստնե՞ր եք անում։ Իսկական ծանրամարտի կոշիկ",
    `Ծանր կքանիստների համար հատուկ ծանրամարտի կոշիկը տափակ ոտքերին տալիս է կոշտ հարթակ և բարձրացված կրունկ։ Powerlift 5-ը գնին համարժեք ընտրությունն է, իսկ Adipower 3-ը ստեղծված է օլիմպիական ծանրամարտի համար։ Համեմատեք դրանք մեր «${LIFT}» ուղեցույցում։`,
    [["adidasPowerlift5", "Լավագույն գին-որակ՝ կքանիստներ և ուժային մարզումներ"], ["adidasAdipower3", "Օլիմպիական ծանրամարտ և խորը կքանիստներ"]]],
  "shoe-reviews/nike-metcon-review": ["Ավելի շատ ծանրություն եք բարձրացնում, քան վազու՞մ",
    `Metcon-ը կրոս-թրեյնինգի կոշիկ է։ Եթե ձեր մարզումների մեծ մասը ծանր կքանիստներ են, բարձրացված կրունկով ծանրամարտի կոշիկը կարող է ձեզ ավելի հարմար լինել։ Տեսեք ${a("/comparisons/adidas-powerlift-5-vs-adidas-adipower-3/", "Powerlift 5 ընդդեմ Adipower 3")} համեմատությունը։`,
    [["adidasPowerlift5", "adidas Powerlift 5"], ["adidasAdipower3", "adidas Adipower 3"]]],
  "shoe-reviews/asics-gel-quantum-review": ["Ծանր ծանրամարտի օրերի համար",
    `Gel-Quantum-ը մեղմացված մարզական կոշիկ է, ինչը իդեալական չէ ծանր ծանրաձողի տակ։ Կքանիստների համար կոշտ ծանրամարտի կոշիկն ավելի կայուն է. տեսեք մեր «${LIFT}» ուղեցույցը։`,
    [["adidasPowerlift5", "Գնին համարժեք ծանրամարտի կոշիկ"], ["adidasAdipower3", "Պրեմիում ծանրամարտի կոշիկ"]]],
  "best-running-shoes-flat-feet": ["Հենարանի հետ ավելի շատ մեղմացո՞ւմ եք ուզում",
    `Երեք փափուկ կայունացնող կոշիկ՝ Brooks-ի և Nike-ի ամենամեղմացված կայունացնող մոդելները և Brooks-ի առավելագույն հենարանով կանացի կոշիկը։ Տեսեք մեր ${STAB}։`,
    [["brooksGlycerinGts23", "Brooks-ի ամենափափուկ կայունացնող կոշիկը (տղամարդկանց)"], ["nikeStructurePlus", "Nike-ի ամենամեղմացված կայունացնող կոշիկը (տղամարդկանց)"], ["brooksArielGts24", "Առավելագույն հենարան (կանանց)"]]],
  "best-shoes-for-overpronation": ["Մեղմացված կայունություն գերպրոնացիայի համար",
    "Եթե թեթևից չափավոր գերպրոնացիա ունեք և ուզում եք փափուկ քայլվածք, Glycerin GTS 23-ը և Structure Plus-ը տալիս են մեղմ հենարան՝ առատ մեղմացումով։ Ուժեղ գերպրոնացիայով կանայք պետք է նայեն Brooks Ariel GTS 24-ին։",
    [["brooksGlycerinGts23", "Մեղմ հենարան, առավելագույն մեղմացում (տղամարդկանց)"], ["nikeStructurePlus", "Մեղմ հենարան, շատ լայն տարբերակ (տղամարդկանց)"], ["brooksArielGts24", "Առավելագույն հենարան (կանանց)"]]],
  "best-shoes-for-flat-feet": ["Նոր՝ մեղմացված կայունացնող և ծանրամարտի կոշիկներ",
    "Մեր նորագույն հավելումները, յուրաքանչյուրը՝ ամբողջական ուղեցույցով. երկու փափուկ կայունացնող կոշիկ, առավելագույն հենարանով կանացի կոշիկ և գնին համարժեք ծանրամարտի կոշիկ։",
    [["brooksGlycerinGts23", "Մեղմացված կայունություն (տղամարդկանց)"], ["nikeStructurePlus", "Մեղմացված կայունություն (տղամարդկանց)"], ["brooksArielGts24", "Առավելագույն հենարան (կանանց)"], ["adidasPowerlift5", "Ծանրամարտ"]]],
  "best-shoes-for-flat-feet-men": ["Եվս մի քանի տղամարդու ընտրություն՝ մեղմացում և ծանրամարտ",
    `Երկու փափուկ կայունացնող կոշիկ երկար վազքերի և երկար օրերի համար և ծանրամարտի կոշիկ մարզասրահի համար։ Վազքի կոշիկները համեմատեք ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 ընդդեմ Adrenaline GTS")} համեմատության մեջ։`,
    [["brooksGlycerinGts23", "Առավելագույն մեղմացում GuideRails-ով"], ["nikeStructurePlus", "Շատ լայն տարբերակ"], ["adidasPowerlift5", "Մարզասրահ և ծանրամարտ"]]],
  "best-shoes-for-flat-feet-women": ["Ուժեղ գերպրոնացիայի համար՝ Brooks Ariel GTS 24",
    `Brooks-ի ամենահենարանային կանացի կոշիկը՝ լայն և շատ լայն չափսերով։ Վստա՞հ չեք։ Կարդացեք ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 ընդդեմ Gel-Kayano 31")} համեմատությունը։`,
    [["brooksArielGts24", "Առավելագույն հենարան, լայն չափսեր"]]],
  "best-shoes-for-nurses-with-flat-feet": ["Ավելի նոր Glycerin GTS",
    `Glycerin GTS 23-ը վերևում ներկայացված Glycerin GTS-ի ավելի նոր տարբերակն է՝ Brooks-ի DNA Tuned փրփուրով և նույն GuideRails հենարանով։ Այն կանանց համար, ում ավելի շատ հենարան է պետք, Ariel GTS 24-ը լինում է լայն չափսերով։ Ամբողջական պատասխանը՝ ${a("/guides/is-brooks-glycerin-gts-23-good-for-flat-feet/", "Glycerin GTS 23-ը հարմա՞ր է տափակ ոտքերի համար")}`,
    [["brooksGlycerinGts23", "Փափուկ և հենարանային (տղամարդկանց)"], ["brooksArielGts24", "Առավելագույն հենարան (կանանց)"]]],
  "best-walking-shoes-flat-feet": ["Փափուկ, հենարանային քայլքի կոշիկներ",
    "Ասֆալտի վրա երկար զբոսանքներն ավելի հեշտ են փափուկ կայունացնող կոշիկով։ Այս երկուսը համատեղում են մեղմ հենարանը խորը մեղմացման հետ։",
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23 (տղամարդկանց)"], ["brooksArielGts24", "Brooks Ariel GTS 24 (կանանց)"]]],
  "best-shoes-for-plantar-fasciitis-and-flat-feet": ["Փափուկ վայրէջք՝ հենարանով",
    `Կրունկի ցավը հաճախ թուլանում է այն կոշիկում, որը մեղմացնում է կրունկը և սահմանափակում գերպրոնացիան։ Glycerin GTS 23-ը և Structure Plus-ը անում են երկուսն էլ։ Տեսեք ${a("/guides/flat-feet-vs-plantar-fasciitis-vs-overpronation/", "տափակ ոտքեր, պլանտար ֆասցիիտ և գերպրոնացիա. տարբերությունները")}։`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"], ["nikeStructurePlus", "Nike Structure Plus"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Ուզու՞մ եք Adrenaline՝ ավելի շատ մեղմացումով",
    `Glycerin GTS 23-ն օգտագործում է նույն GuideRails-ը՝ ավելի փափուկ, ավելի խորը մեղմացումով։ Տեսեք ${a("/comparisons/brooks-glycerin-gts-23-vs-brooks-adrenaline-gts/", "Glycerin GTS 23 ընդդեմ Adrenaline GTS")} համեմատությունը։`,
    [["brooksGlycerinGts23", "Brooks Glycerin GTS 23"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Kayano-ից ավելի շատ հենարա՞ն է պետք",
    `Այն կանանց համար, որոնց կամարները ուժեղ փլվում են, Brooks Ariel GTS 24-ը ավելացնում է ավելի կոշտ հենարան և լայն չափսեր։ Տեսեք ${a("/comparisons/brooks-ariel-gts-24-vs-asics-gel-kayano-31/", "Ariel GTS 24 ընդդեմ Gel-Kayano 31")} համեմատությունը։`,
    [["brooksArielGts24", "Brooks Ariel GTS 24 (կանանց)"]]]
};

const UI = {
  cta: "Տեսնել գինը", newTab: " (բացվում է նոր ներդիրում)",
  note: `Աֆիլիեյթ հղումներ. եթե գնում եք դրանցով, ես կարող եմ կոմիսիոն ստանալ՝ առանց ձեզ համար լրացուցիչ ծախսի։ Տեսեք <a href="/hy/affiliate-disclosure/">աֆիլիեյթ բացահայտումը</a>։`
};
module.exports = { PAGES, UI };
