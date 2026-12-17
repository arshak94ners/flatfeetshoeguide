/*
 * Armenian (hy) strings for scripts/add-batch4-picks.js. Same shape as en.js; links keep English
 * paths (the script points them at the translated page when it exists).
 * PAGES: English page path -> [heading, intro HTML, [[product id, short label], ...]].
 */
"use strict";
const a = (href, t) => `<a href="${href}">${t}</a>`;
const TRAIL = a("/guides/best-trail-running-shoes-for-flat-feet/", "տափակ ոտքերի լավագույն տրեյլ վազքի կոշիկները");

const PAGES = {
  "best-hiking-shoes-for-flat-feet": ["Արշավային կոշիկի փոխարեն թեթև տրեյլ կոշի՞կ եք նախընտրում",
    `Թեթև ուսապարկով մեկօրյա արշավների համար տափակ ոտքեր ունեցող շատերն իրենց ավելի լավ են զգում կայուն տրեյլ վազքի կոշիկում։ Այս երեքը ծածկում են ողջ տիրույթը՝ ամուր կանգնածից մինչև փափուկ և ճարպիկ։ Համեմատեք դրանք մեր «${TRAIL}» ուղեցույցում։`,
    [["brooksCascadia20", "Ամենակայունը՝ թեթև արշավներ և քարքարոտ արահետներ"], ["hokaSpeedgoat7", "Ամենամեղմացվածը՝ երկար օրեր կոշտ արահետներին"], ["sauconyPeregrine16", "Ամենաճարպիկը՝ կառչում ցեխին և փխրուն գետնին"]]],
  "best-running-shoes-flat-feet": ["Եվս մի քանի վազքի կոշիկ տափակ ոտքերի համար",
    `Վերևի ընտրություններից ավելի շատ հենարա՞ն է պետք, թե՞ վազում եք ճանապարհից դուրս։ Ահա մեր նորագույն հավելումները՝ Brooks-ի առավելագույն հենարանով կոշիկը, կանանց համար զեղչված դասական կայունացնող մոդել և երկու տրեյլ կոշիկ մեր «${TRAIL}» ցուցակից։`,
    [["brooksAddictionGts15", "Առավելագույն հենարան, լայն չափսեր (տղամարդկանց)"], ["asicsKayano31Women", "Փափուկ կայունություն, հաճախ զեղչված (կանանց)"], ["brooksCascadia20", "Տրեյլ՝ ամենակայունը"], ["hokaSpeedgoat7", "Տրեյլ՝ ամենամեղմացվածը"]]],
  "best-shoes-for-overpronation": ["Եվս երկու կոշիկ գերպրոնացիայի համար",
    `Եթե ձեր կամարները լրիվ փլվում են, Brooks Addiction GTS 15-ը ամենահենարանային կոշիկներից է, որ կարելի է գնել։ Եթե գերպրոնացիան ավելի թեթև է, և սիրում եք փափուկ քայլվածք, Gel-Kayano 31-ը շահավետ կայունացնող ընտրություն է։ Տեսեք նաև մեր ${a("/guides/best-max-support-shoes-for-flat-feet/", "առավելագույն հենարանով կոշիկների ցուցակը")}։`,
    [["brooksAddictionGts15", "Ամենաշատ հենարանը, լայն չափսեր (տղամարդկանց)"], ["asicsKayano31Women", "Ավելի փափուկ կայունություն (կանանց)"]]],
  "best-dress-shoes-for-flat-feet": ["Արժե նաև նայել՝ ECCO Helsinki 2.0",
    `Տղամարդկանց կաշվե դասական կոշիկ՝ մեղմացված, ճկուն ներբանով, որը գրասենյակում երկար օրերը հեշտացնում է տափակ կամարների համար։ Այն երեք ոճով է. ընտրեք ըստ այն բանի, թե որքան պաշտոնական են ձեր օրերը։ Ամբողջական պատասխանը՝ ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "ECCO Helsinki 2.0-ն հարմա՞ր է տափակ ոտքերի համար")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe՝ ամենապաշտոնականը"], ["eccoHelsinki2BikeToe", "Bike Toe՝ բիզնես քեժուալ"], ["eccoHelsinki2ApronToe", "Apron Toe՝ հեշտ հագնվում և հանվում է"]]],
  "best-gym-shoes-flat-feet": ["Արժե նաև նայել՝ Reebok Nano",
    `Nano գիծն ունի կոշտ, հարթ, լայն հիմք և ընդարձակ քթամաս, ինչը տափակ ոտքերը կայուն է պահում ծանրաձողի տակ։ X5-ը համընդհանուր մոդելն է, իսկ Nano Gym-ը՝ ավելի պարզ ու էժան կոշիկ ծանրամարտի համար։ Ամբողջական պատասխանը՝ ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5-ը հարմա՞ր է տափակ ոտքերի համար")}`,
    [["reebokNanoX5", "Համընդհանուր մարզումներ"], ["reebokNanoGym", "Ծանրամարտ, ավելի ցածր գին"]]],
  "best-shoes-for-flat-feet-men": ["Եվս մի քանի տղամարդու ընտրություն տափակ ոտքերի համար",
    "Առավելագույն հենարան վազքի և քայլքի համար, հարմարավետ դասական կոշիկ գրասենյակի համար, կայուն տրեյլ կոշիկ և մարզասրահի կոշիկ։ Յուրաքանչյուրն ունի իր ամբողջական ուղեցույցը։",
    [["brooksAddictionGts15", "Առավելագույն հենարան, լայն չափսեր"], ["eccoHelsinki2PlainToe", "Դասական կոշիկ գրասենյակի համար"], ["brooksCascadia20", "Տրեյլ վազք և թեթև արշավներ"], ["reebokNanoX5", "Մարզասրահ և ծանրամարտ"]]],
  "best-shoes-for-flat-feet-women": ["Եվս մեկ կանացի ընտրություն",
    `ASICS Gel-Kayano 31-ը փափուկ, մեղմացված կայունացնող կոշիկ է, և այժմ, երբ Kayano-ի ավելի նոր տարբերակներ են դուրս եկել, այն հաճախ զեղչված է։ Տեսեք մեր ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "Gel-Kayano 31-ի ուղեցույցը")}։`,
    [["asicsKayano31Women", "Փափուկ կայունություն, շահավետ գին"]]],
  "best-shoes-for-flat-feet": ["Եվս մի քանի ընտրություն՝ ըստ զբաղմունքի",
    "Մեր նորագույն հավելումները, յուրաքանչյուրը՝ ամբողջական ուղեցույցով. առավելագույն հենարան ուժեղ գերպրոնացիայի համար, փափուկ կայունացնող կոշիկ կանանց համար, կայուն տրեյլ կոշիկ, մարզասրահի կոշիկ և հարմարավետ տղամարդու դասական կոշիկ։",
    [["brooksAddictionGts15", "Առավելագույն հենարան (տղամարդկանց)"], ["asicsKayano31Women", "Փափուկ կայունություն (կանանց)"], ["brooksCascadia20", "Տրեյլ վազք"], ["reebokNanoX5", "Մարզասրահ և ծանրամարտ"], ["eccoHelsinki2PlainToe", "Դասական կոշիկներ (տղամարդկանց)"]]],
  "best-shoes-for-wide-flat-feet": ["Եվս մի քանի ընտրություն լայն ոտքերի համար",
    `Brooks Addiction GTS 15-ը սովորաբար վաճառվում է լայն և շատ լայն չափսերով, իսկ Reebok Nano-ն ունի ընդարձակ քթամաս։ Ստուգեք լայնության տարբերակները յուրաքանչյուր հայտարարությունում և մեր ${a("/shoe-width-chart/", "կոշիկի լայնությունների աղյուսակը")}։`,
    [["brooksAddictionGts15", "Լայն և շատ լայն չափսեր"], ["reebokNanoX5", "Ընդարձակ քթամաս մարզասրահի համար"]]],
  "best-work-shoes-flat-feet": ["Գրասենյակային աշխատանքի համար՝ տափակ ոտքերին բարյացակամ դասական կոշիկ",
    `Եթե աշխատավայրում դասական կոշիկ է պահանջվում, ECCO Helsinki 2.0-ն կառուցված է մեղմացված, ճկուն ներբանի վրա։ Տեսեք ${a("/guides/is-ecco-helsinki-2-good-for-flat-feet/", "ECCO Helsinki 2.0-ն հարմա՞ր է տափակ ոտքերի համար")}`,
    [["eccoHelsinki2PlainToe", "Plain Toe՝ ամենապաշտոնականը"], ["eccoHelsinki2BikeToe", "Bike Toe՝ բիզնես քեժուալ"]]],
  "best-walking-shoes-flat-feet": ["Ուժեղ գերպրոնացիայի համար՝ Brooks Addiction GTS 15",
    `Շատերը Brooks-ի առավելագույն հենարանով կոշիկը գնում են ամբողջ օրը քայլելու և կանգնելու համար։ Այն լինում է լայն և շատ լայն չափսերով։ Ամբողջական պատասխանը՝ ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "Brooks Addiction GTS 15-ը հարմա՞ր է տափակ ոտքերի համար")}`,
    [["brooksAddictionGts15", "Առավելագույն հենարան քայլքի համար"]]],
  "shoe-reviews/asics-gel-kayano-review": ["Փնտրու՞մ եք կանացի Gel-Kayano 31-ը",
    `Kayano 31-ն այլևս ամենանոր տարբերակը չէ, ուստի հաճախ զեղչված է։ Այն օգտագործում է ASICS-ի 4D Guidance System-ը՝ ավելի մեղմ հենարանի համար։ Կարդացեք ${a("/guides/is-asics-gel-kayano-31-good-for-flat-feet/", "ASICS Gel-Kayano 31-ը հարմա՞ր է տափակ ոտքերի համար")}`,
    [["asicsKayano31Women", "Gel-Kayano 31 (կանանց)"]]],
  "shoe-reviews/brooks-adrenaline-gts-review": ["Adrenaline-ից ավելի շատ հենարա՞ն է պետք",
    `Brooks Addiction GTS 15-ն օգտագործում է նույն GuideRails գաղափարը՝ ավելի լայն ու կոշտ հիմքի վրա, ուժեղ գերպրոնացիայի համար։ Կարդացեք ${a("/guides/is-brooks-addiction-gts-15-good-for-flat-feet/", "Brooks Addiction GTS 15-ը հարմա՞ր է տափակ ոտքերի համար")}`,
    [["brooksAddictionGts15", "Առավելագույն հենարան, լայն չափսեր"]]],
  "shoe-reviews/nike-metcon-review": ["Գլխավոր մրցակիցը՝ Reebok Nano",
    `Reebok Nano X5-ը Metcon-ի ամենամոտ մրցակիցն է՝ ավելի ընդարձակ քթամասով։ Կարդացեք ${a("/guides/is-reebok-nano-x5-good-for-flat-feet/", "Reebok Nano X5-ը հարմա՞ր է տափակ ոտքերի համար")}`,
    [["reebokNanoX5", "Reebok Nano X5"], ["reebokNanoGym", "Reebok Nano Gym 1.0"]]]
};

const UI = {
  cta: "Տեսնել գինը", newTab: " (բացվում է նոր ներդիրում)",
  note: `Աֆիլիեյթ հղումներ. եթե գնում եք դրանցով, ես կարող եմ կոմիսիոն ստանալ՝ առանց ձեզ համար լրացուցիչ ծախսի։ Տեսեք <a href="/hy/affiliate-disclosure/">աֆիլիեյթ բացահայտումը</a>։`
};
module.exports = { PAGES, UI };
