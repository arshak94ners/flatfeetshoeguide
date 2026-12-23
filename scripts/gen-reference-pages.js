#!/usr/bin/env node
/*
 * Generates the reference pages (size/width charts and flat-feet guides)
 * defined in scripts/reference-pages-data.js, then run `node scripts/build.js`
 * (the pre-commit hook does it for you) to stamp in the shared
 * head/header/footer.
 *
 *   node scripts/gen-reference-pages.js            generate every page
 *   node scripts/gen-reference-pages.js <path>     just one, e.g. ru/shoe-width-chart
 *
 * Shop boxes use only products already in assets/js/products-data.js or
 * scripts/buying-guides-data.js, whose Amazon listings were checked there.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { PAGES } = require("./reference-pages-data");
const { PRODUCTS, TAG } = require("./buying-guides-data");
const { pickList } = require("./shop-components");
const { NEW_PRODUCTS } = require("./new-products");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://flatfeetshoeguide.com";

const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/products-data.js"), "utf8").replace(/^var FFSG_PRODUCTS/m, "this.FFSG_PRODUCTS"), ctx);
const REVIEWED = ctx.FFSG_PRODUCTS;

const UI = {
  en: {
    updated: "Updated",
    home: "Home", crumbsLabel: "Breadcrumb", onThisPage: "On this page", faq: "Frequently asked questions", faqToc: "FAQ", sources: "Sources",
    cta: "Check Price", newTab: " (opens in a new tab)",
    note: `Affiliate links: if you buy through them, I may earn a commission at no extra cost to you. See the <a href="/affiliate-disclosure/">affiliate disclosure</a>.`,
    author: "Written by Arshak Nersisyan",
    bio: `I'm the author and editor of Flat Feet Shoe Guide, and I have grade 2 flat feet myself. Guides like this one combine that first-hand perspective with published medical and sizing sources, not clinical training. Read more <a href="/about/">about my approach</a>, or see my <a href="/medical-disclaimer/">medical disclaimer</a>.`
  },
  ru: {
    updated: "Обновлено",
    home: "Главная", crumbsLabel: "Хлебные крошки", onThisPage: "На этой странице", faq: "Частые вопросы", faqToc: "Вопросы и ответы", sources: "Источники",
    cta: "Узнать цену", newTab: " (открывается в новой вкладке)",
    note: `Партнёрские ссылки: если вы покупаете по ним, я могу получить комиссию без дополнительных затрат для вас. Подробнее — в <a href="/ru/affiliate-disclosure/">раскрытии партнёрских связей</a>.`,
    author: "Автор: Arshak Nersisyan",
    bio: `Я автор и редактор Flat Feet Shoe Guide, и у меня самого плоскостопие 2-й степени. Этот гид сочетает мой личный опыт с опубликованными медицинскими источниками и данными о размерах, а не с клинической подготовкой. Узнайте больше <a href="/ru/about/">о моём подходе</a> или посмотрите мой <a href="/ru/medical-disclaimer/">медицинский дисклеймер</a>.`
  },
  // cta/newTab/note match scripts/add-shop-blocks.js; author boxes match the
  // existing translated pages.
  uk: {
    updated: "Оновлено",
    home: "Головна", crumbsLabel: "Навігаційний ланцюжок", onThisPage: "На цій сторінці", faq: "Часті запитання", faqToc: "Часті запитання", sources: "Джерела",
    cta: "Дізнатися ціну", newTab: " (відкриється в новій вкладці)",
    note: `Партнерські посилання: якщо ви купуєте за ними, я можу отримати комісію без додаткових витрат для вас. Докладніше — у <a href="/uk/affiliate-disclosure/">розкритті партнерських зв'язків</a>.`,
    author: "Автор: Arshak Nersisyan",
    bio: `Я автор і редактор Flat Feet Shoe Guide, і сам маю плоскостопість 2 ступеня. Цей гід поєднує мій власний досвід з опублікованими медичними джерелами та даними про розміри, а не з клінічною освітою. Читайте більше <a href="/uk/about/">про мій підхід</a> або ознайомтеся з <a href="/uk/medical-disclaimer/">медичним застереженням</a>.`
  },
  hy: {
    updated: "Թարմացվել է",
    home: "Գլխավոր", crumbsLabel: "Նավիգացիա", onThisPage: "Այս էջում", faq: "Հաճախակի տրվող հարցեր", faqToc: "Հաճախակի հարցեր", sources: "Աղբյուրներ",
    cta: "Տեսնել գինը", newTab: " (բացվում է նոր ներդիրում)",
    note: `Աֆիլիեյթ հղումներ. եթե գնում եք դրանցով, ես կարող եմ կոմիսիոն ստանալ՝ առանց ձեզ համար լրացուցիչ ծախսի։ Տեսեք <a href="/hy/affiliate-disclosure/">աֆիլիեյթ բացահայտումը</a>։`,
    author: "Հեղինակ՝ Arshak Nersisyan",
    bio: `Ես Flat Feet Shoe Guide-ի հեղինակն ու խմբագիրն եմ, և ինքս ունեմ 2-րդ աստիճանի տափակ ոտքեր։ Այս ուղեցույցը համադրում է իմ անձնական փորձը հրապարակված բժշկական աղբյուրների և չափսերի տվյալների հետ, ոչ թե կլինիկական պատրաստվածություն։ Կարդացեք ավելին <a href="/hy/about/">իմ մոտեցման մասին</a>, կամ տեսեք իմ <a href="/hy/medical-disclaimer/">բժշկական հրաժարումը</a>։`
  },
  kk: {
    updated: "Жаңартылған",
    home: "Басты бет", crumbsLabel: "Навигация", onThisPage: "Бұл бетте", faq: "Жиі қойылатын сұрақтар", faqToc: "Жиі сұрақтар", sources: "Дереккөздер",
    cta: "Бағасын көру", newTab: " (жаңа бетте ашылады)",
    note: `Серіктестік сілтемелер: олар арқылы сатып алсаңыз, мен сізге қосымша шығынсыз комиссия алуым мүмкін. <a href="/kk/affiliate-disclosure/">Серіктестік ашықтығын</a> қараңыз.`,
    author: "Автор: Arshak Nersisyan",
    bio: `Мен Flat Feet Shoe Guide сайтының авторы әрі редакторымын, және өзімде 2-дәрежелі жалпақ табан бар. Бұл нұсқаулық менің жеке тәжірибемді жарияланған медициналық дереккөздермен және өлшем деректерімен біріктіреді, клиникалық дайындыққа емес. <a href="/kk/about/">Тәсілім туралы</a> толығырақ оқыңыз, немесе <a href="/kk/medical-disclaimer/">медициналық ескертуімді</a> қараңыз.`
  },
  uz: {
    updated: "Yangilangan",
    home: "Bosh sahifa", crumbsLabel: "Navigatsiya", onThisPage: "Ushbu sahifada", faq: "Ko'p so'raladigan savollar", faqToc: "Savollar", sources: "Manbalar",
    cta: "Narxni ko'rish", newTab: " (yangi oynada ochiladi)",
    note: `Hamkorlik havolalari: ular orqali xarid qilsangiz, sizga qo'shimcha xarajatsiz komissiya olishim mumkin. <a href="/uz/affiliate-disclosure/">Hamkorlik oshkoraligini</a> ko'ring.`,
    author: "Muallif — Arshak Nersisyan",
    bio: `Men Flat Feet Shoe Guide saytining muallifi va muharririman, o'zimda 2-darajali yassi tovon bor. Ushbu qo'llanma shaxsiy tajribamni nashr etilgan tibbiy manbalar va o'lcham ma'lumotlari bilan birlashtiradi, klinik ta'limga emas. <a href="/uz/about/">Yondashuvim haqida</a> batafsil o'qing yoki <a href="/uz/medical-disclaimer/">tibbiy ogohlantirishimni</a> ko'ring.`
  },
  // Smaller languages: no translated about/legal pages yet, so those links go to English.
  hi: {
    updated: "अपडेट किया गया",
    home: "होम", crumbsLabel: "Breadcrumb", onThisPage: "इस पेज पर", faq: "अक्सर पूछे जाने वाले सवाल", faqToc: "सवाल-जवाब", sources: "स्रोत",
    cta: "कीमत देखें", newTab: " (नए टैब में खुलता है)",
    note: `एफ़िलिएट लिंक: इनसे खरीदारी करने पर मुझे कमीशन मिल सकता है, आपको कोई अतिरिक्त खर्च नहीं। <a href="/affiliate-disclosure/">एफ़िलिएट डिस्क्लोज़र</a> देखें।`,
    author: "लेखक: Arshak Nersisyan",
    bio: `मैं Flat Feet Shoe Guide का लेखक और संपादक हूँ, और मेरे खुद के पैर ग्रेड 2 फ्लैट फीट वाले हैं। यह गाइड मेरे अपने अनुभव को प्रकाशित चिकित्सा स्रोतों और साइज़ डेटा के साथ जोड़ता है, क्लिनिकल ट्रेनिंग के साथ नहीं। <a href="/about/">मेरे तरीके के बारे में</a> पढ़ें या <a href="/medical-disclaimer/">मेडिकल डिस्क्लेमर</a> देखें (अंग्रेज़ी में)।`
  },
  ka: {
    updated: "განახლდა",
    home: "მთავარი", crumbsLabel: "Breadcrumb", onThisPage: "ამ გვერდზე", faq: "ხშირად დასმული კითხვები", faqToc: "კითხვები", sources: "წყაროები",
    cta: "ფასის ნახვა", newTab: " (იხსნება ახალ ჩანართში)",
    note: `პარტნიორული ბმულები: თუ მათი გავლით შეიძენთ, შესაძლოა საკომისიო მივიღო, თქვენთვის დამატებითი ხარჯის გარეშე. იხილეთ <a href="/affiliate-disclosure/">პარტნიორობის განცხადება</a>.`,
    author: "ავტორი: Arshak Nersisyan",
    bio: `მე ვარ Flat Feet Shoe Guide-ის ავტორი და რედაქტორი და თავად მაქვს მე-2 ხარისხის ბრტყელტერფიანობა. ეს გზამკვლევი აერთიანებს ჩემს პირად გამოცდილებას გამოქვეყნებულ სამედიცინო წყაროებთან და ზომების მონაცემებთან და არა კლინიკურ განათლებას. წაიკითხეთ <a href="/about/">ჩემი მიდგომის შესახებ</a> ან <a href="/medical-disclaimer/">სამედიცინო გაფრთხილება</a> (ინგლისურად).`
  },
  "pt-br": {
    updated: "Atualizado em",
    home: "Início", crumbsLabel: "Breadcrumb", onThisPage: "Nesta página", faq: "Perguntas frequentes", faqToc: "Perguntas", sources: "Fontes",
    cta: "Ver preço", newTab: " (abre em uma nova aba)",
    note: `Links de afiliado: se você comprar por eles, posso receber uma comissão sem custo extra para você. Veja a <a href="/affiliate-disclosure/">divulgação de afiliados</a>.`,
    author: "Por Arshak Nersisyan",
    bio: `Sou autor e editor do Flat Feet Shoe Guide e tenho pé chato grau 2. Este guia une minha experiência pessoal a fontes médicas publicadas e dados de tamanho, não a formação clínica. Leia mais <a href="/about/">sobre minha abordagem</a> ou veja o <a href="/medical-disclaimer/">aviso médico</a> (em inglês).`
  },
  tr: {
    updated: "Güncellendi",
    home: "Ana sayfa", crumbsLabel: "Breadcrumb", onThisPage: "Bu sayfada", faq: "Sık sorulan sorular", faqToc: "SSS", sources: "Kaynaklar",
    cta: "Fiyatı gör", newTab: " (yeni sekmede açılır)",
    note: `Bağlı kuruluş bağlantıları: bunlar üzerinden alışveriş yaparsanız, size ek maliyet olmadan komisyon kazanabilirim. <a href="/affiliate-disclosure/">Bağlı kuruluş bilgilendirmesine</a> göz atın.`,
    author: "Yazar: Arshak Nersisyan",
    bio: `Flat Feet Shoe Guide'ın yazarı ve editörüyüm; benim de 2. derece düztabanım var. Bu rehber kişisel deneyimimi yayımlanmış tıbbi kaynaklar ve numara verileriyle birleştirir, klinik eğitimle değil. <a href="/about/">Yaklaşımım hakkında</a> daha fazlasını okuyun ya da <a href="/medical-disclaimer/">tıbbi uyarıya</a> bakın (İngilizce).`
  },
  zh: {
    updated: "更新于",
    home: "首页", crumbsLabel: "Breadcrumb", onThisPage: "本页内容", faq: "常见问题", faqToc: "常见问题", sources: "来源",
    cta: "查看价格", newTab: "（在新标签页中打开）",
    note: `联盟链接：如果你通过这些链接购买，我可能获得佣金，你无需额外付费。详见<a href="/affiliate-disclosure/">联盟披露声明</a>。`,
    author: "作者：Arshak Nersisyan",
    bio: `我是 Flat Feet Shoe Guide 的作者和编辑，我自己也有二度扁平足。本指南结合我的亲身经历与已发表的医学资料和尺码数据，而非临床培训。了解<a href="/about/">我的方法</a>，或查看<a href="/medical-disclaimer/">医疗免责声明</a>（英文）。`
  }
};

// Every page this run will write, so links can point at translations that
// don't exist on disk yet.
const GENERATED = new Set(PAGES.map((p) => p.path.replace(/\/$/, "")));
const pageExists = (p) => GENERATED.has(p.replace(/^\/|\/$/g, "")) || fs.existsSync(path.join(ROOT, p, "index.html"));

// On a translated page, send each internal link to this language's version
// when there is one and to the English page when there isn't.
function localizeLinks(html, lang) {
  if (lang === "en") return html;
  return html.replace(/href="\/([^"#]*)"/g, (whole, rel) => {
    if (rel.startsWith("assets/")) return whole;
    const en = rel.startsWith(`${lang}/`) ? rel.slice(lang.length + 1) : rel;
    if (/^(hi|hy|ka|kk|pt-br|ru|tr|uk|uz|zh)\//.test(en)) return whole;
    return pageExists(`/${lang}/${en}`) ? `href="/${lang}/${en}"` : `href="/${en}"`;
  });
}

const stripTags = (s) => s.replace(/<[^>]+>/g, "").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–").replace(/&amp;/g, "&").replace(/&rsquo;/g, "'").replace(/&nbsp;/g, " ").replace(/&Prime;/g, "″").replace(/&times;/g, "×");
const jsonld = (obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n</script>`;

// A product by id from either data set, as pickCard() input.
function product(id, lang) {
  const ui = { cta: UI[lang].cta, newTab: `<span class="visually-hidden">${UI[lang].newTab}</span>` };
  const r = REVIEWED[id];
  if (r) {
    const review = lang === "en" ? r.review : `/${lang}${r.review}`;
    const hasReview = fs.existsSync(path.join(ROOT, review, "index.html"));
    return { ...ui, href: r.href, img: r.img, name: r.name, brand: r.brand, more: hasReview ? review : null };
  }
  const n = NEW_PRODUCTS[id];
  if (n) {
    // Link the product name to its model guide (in this language when translated).
    const local = n.guide && lang !== "en" && fs.existsSync(path.join(ROOT, lang, n.guide, "index.html")) ? `/${lang}${n.guide}` : n.guide;
    return { ...ui, href: n.href, img: n.img || null, name: n.name, brand: n.brand, more: local || null };
  }
  const p = PRODUCTS[id];
  if (p) return { ...ui, href: `https://www.amazon.com/dp/${p.asin}?tag=${TAG}&linkCode=ll1&language=en_US`, img: p.img, name: p.name, brand: p.brand };
  throw new Error(`Unknown product id "${id}"`);
}


// ---- "newer model is out" notes (verified Dec 2026: Saucony Hurricane 26 on saucony.com; HOKA Gaviota 6, ASICS GT-2000 15 and
// New Balance 860v15 listed by the brands/retailers). Only add a model here once a newer version is confirmed.
const NEWER = {
  // Brooks Ariel GTS 26 on brooksrunning.com (en_gb); Nike Structure 26 announced on nike.com (checked 2026-12-17).
  brooksArielGts24: ["Brooks Ariel GTS 24", "Brooks Ariel GTS 26"], nikeStructure25: ["Nike Structure 25", "Nike Structure 26"],
  sauconyHurricane25Men: ["Saucony Hurricane 25", "Saucony Hurricane 26"], sauconyHurricane25Women: ["Saucony Hurricane 25", "Saucony Hurricane 26"],
  hokaGaviota5Men: ["HOKA Gaviota 5", "HOKA Gaviota 6"], hokaGaviota5Women: ["HOKA Gaviota 5", "HOKA Gaviota 6"],
  asicsGt2000Men: ["ASICS GT-2000 14", "ASICS GT-2000 15"], asicsGt2000Women: ["ASICS GT-2000 14", "ASICS GT-2000 15"],
  nb860v14: ["New Balance 860v14", "New Balance 860v15"]
};
const NEWER_PATH = [["brooks-ariel-gts-24", "brooksArielGts24"], ["nike-structure-25", "nikeStructure25"], ["saucony-hurricane-25", "sauconyHurricane25Men"], ["gaviota-5", "hokaGaviota5Men"], ["asics-gt-2000-14", "asicsGt2000Men"], ["new-balance-860-v14", "nb860v14"]];
const NEWER_TXT = {
  en: (o, n) => `<strong>Newer version out:</strong> ${n} has been released. The link here is for the ${o}, the previous version, which can be cheaper. Check the listing to see which version you are buying; the advice here is based on the ${o}.`,
  ru: (o, n) => `<strong>Вышла новая версия:</strong> ${n}. Ссылка здесь ведёт на ${o} — предыдущую версию, она может стоить дешевле. Проверьте в карточке, какую версию вы покупаете; советы на этой странице основаны на ${o}.`,
  uk: (o, n) => `<strong>Вийшла нова версія:</strong> ${n}. Посилання тут веде на ${o} — попередню версію, вона може коштувати дешевше. Перевірте в картці, яку версію ви купуєте; поради на цій сторінці ґрунтуються на ${o}.`,
  hy: (o, n) => `<strong>Թողարկվել է նոր տարբերակ՝</strong> ${n}։ Այստեղի հղումը տանում է ${o}՝ նախորդ տարբերակին, որը կարող է ավելի էժան լինել։ Ստուգեք հայտարարության մեջ՝ որ տարբերակն եք գնում. այս էջի խորհուրդները հիմնված են ${o}-ի վրա։`,
  kk: (o, n) => `<strong>Жаңа нұсқасы шықты:</strong> ${n}. Мұндағы сілтеме алдыңғы нұсқаға — ${o} — апарады, ол арзанырақ болуы мүмкін. Қай нұсқаны сатып алатыныңызды тізімнен тексеріңіз; бұл беттегі кеңестер ${o} негізінде жазылған.`,
  uz: (o, n) => `<strong>Yangi versiyasi chiqdi:</strong> ${n}. Bu yerdagi havola oldingi versiya — ${o} — ga olib boradi, u arzonroq bo'lishi mumkin. Qaysi versiyani sotib olayotganingizni e'londan tekshiring; bu sahifadagi maslahatlar ${o} asosida yozilgan.`
};
function newerNote(lang, o, n) { return `<p class="notice-newer">${(NEWER_TXT[lang] || NEWER_TXT.en)(o, n)}</p>`; }

function shopBox(page) {
  const s = page.shop;
  const ui = UI[page.lang];
  return `
        <aside class="shop-box" aria-labelledby="shop-heading">
          <h2 id="shop-heading">${s.h2}</h2>
          <p class="shop-note">${ui.note}</p>
          ${pickList(s.ids.map(([id, label]) => { const p = { ...product(id, page.lang), label }; if (p.more && `/${page.path}/`.endsWith(p.more.replace(/^\/(hy|kk|ru|uk|uz)\//, "/"))) p.more = null; return p; }))}
${(NEWER_PATH.some(([k]) => page.path.includes(k)) ? [] : [...new Map(s.ids.filter(([id]) => NEWER[id]).map(([id]) => [NEWER[id][0], NEWER[id]])).values()]).map(([o, n]) => "          " + newerNote(page.lang, o, n)).join("\n")}
          <p class="shop-more"><a href="${s.all[0]}">${s.all[1]}</a></p>
        </aside>
`;
}

function renderPage(page) {
  const ui = UI[page.lang];
  // A product photo at the start of the first section is shown above the table of contents instead,
  // so the photo and its buy button are in view without scrolling.
  let hero = "";
  const heroMatch = page.sections[0] && page.sections[0].html.match(/^\s*<figure class="product-hero[^"]*">[\s\S]*?<\/figure>\n?/);
  if (heroMatch) {
    hero = heroMatch[0].replace(/\n?$/, "\n");
    page = { ...page, sections: [{ ...page.sections[0], html: page.sections[0].html.slice(heroMatch[0].length) }, ...page.sections.slice(1)] };
  }
  const url = `${SITE}/${page.path}/`;
  const home = page.lang === "en" ? "" : `${page.lang}/`;
  const aboutHome = fs.existsSync(path.join(ROOT, home, "about", "index.html")) ? home : "";
  const crumbs = [{ name: ui.home, path: home }, ...page.crumbs, { name: page.crumbName, path: `${page.path}/` }];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${SITE}/${b.path}` }))
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: stripTags(page.h1),
      description: page.description,
      inLanguage: page.lang,
      author: { "@type": "Person", name: "Arshak Nersisyan", url: `${SITE}/${aboutHome}about/` },
      publisher: { "@type": "Organization", name: "Flat Feet Shoe Guide", logo: { "@type": "ImageObject", url: `${SITE}/assets/images/brand/apple-touch-icon.png` } },
      mainEntityOfPage: url,
      image: page.ogImage || `${SITE}/assets/images/brand/og-image.png`,
      datePublished: page.date,
      dateModified: page.date
    },
    ...(page.itemList ? [{
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: page.itemList.map((name, i) => ({ "@type": "ListItem", position: i + 1, name }))
    }] : []),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({ "@type": "Question", name: stripTags(f.q), acceptedAnswer: { "@type": "Answer", text: Array.isArray(f.a) ? stripTags(f.a.join(" ").replace(/<\/li>/g, "</li> ")).replace(/\s+/g, " ").trim() : stripTags(f.a) } }))
    }
  ];

  const toc = [...page.sections.map((s) => ({ id: s.id, label: s.toc || stripTags(s.h2) })), { id: "faq", label: ui.faqToc }];
  const sources = page.sources
    ? `\n        <h2 id="sources">${ui.sources}</h2>
        <ul class="muted">
${page.sources.map(([href, text]) => `          <li><a href="${href}" rel="noopener" target="_blank">${text}</a></li>`).join("\n")}
        </ul>`
    : "";
  if (page.sources) toc.push({ id: "sources", label: ui.sources });

  const html = `<!doctype html>
<html lang="${page.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/assets/css/style.css">
<title>${page.title}</title>
<meta name="description" content="${page.description}">
${page.noindex ? '<meta name="robots" content="noindex">\n' : ""}<link rel="canonical" href="${url}">

<meta property="og:type" content="article">
<meta property="og:site_name" content="Flat Feet Shoe Guide">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${page.ogImage || `${SITE}/assets/images/brand/og-image.png`}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${page.title}">
<meta name="twitter:description" content="${page.description}">

<!-- layout:head -->
<!-- /layout:head -->
${schema.map(jsonld).join("\n")}
</head>
<body>
<!-- layout:header -->
<!-- /layout:header -->

<main id="main">
  <nav class="breadcrumbs container" aria-label="${ui.crumbsLabel}">
    <ol>
${crumbs.map((b, i) => (i === crumbs.length - 1 ? `      <li>${b.name}</li>` : `      <li><a href="/${b.path}">${b.name}</a></li>`)).join("\n")}
    </ol>
  </nav>

  <section class="section" style="padding-top:0;">
    <div class="container">
      <div class="article-body">
        <p class="eyebrow">${page.eyebrow}</p>
        <h1>${page.h1}</h1>
        <p class="muted">${ui.updated} <time datetime="${page.date}">${new Date(page.date + "T00:00:00Z").toLocaleDateString(page.lang, { month: "long", year: "numeric", timeZone: "UTC" })}</time> &middot; <a href="/${aboutHome}about/">Arshak Nersisyan</a></p>
        <p class="lede">${page.lede}</p>
${page.intro ? page.intro + "\n" : ""}${page.disclosure ? `        <div class="disclosure-banner">This post contains Amazon affiliate links. We may earn a commission on qualifying purchases at no extra cost to you. See our <a href="/affiliate-disclosure/">affiliate disclosure</a>.</div>\n` : ""}${(() => { const m = NEWER_PATH.find(([k]) => page.path.includes(k)); return m ? "        " + newerNote(page.lang, ...NEWER[m[1]]) : ""; })()}
${hero}
        <div class="toc">
          <h2>${ui.onThisPage}</h2>
          <ol>
${toc.map((t) => `            <li><a href="#${t.id}">${t.label}</a></li>`).join("\n")}
          </ol>
        </div>

${page.sections.map((s, i) => `        <h2 id="${s.id}">${s.h2}</h2>\n${s.html}${i === 0 && page.jump ? `\n        <p class="shop-jump"><a href="#shop-heading">${page.jump}</a></p>` : ""}`).join("\n\n")}
${page.shop ? shopBox(page) : ""}
        <h2 id="faq">${ui.faq}</h2>
${page.faq.map((f) => `        <details class="faq-item">
          <summary>${f.q}</summary>
${Array.isArray(f.a)
    ? `          <div class="faq-answer">\n${f.a.map((p) => (/^<(ul|ol|table|div)/.test(p) ? `            ${p}` : `            <p>${p}</p>`)).join("\n")}\n          </div>`
    : `          <p class="faq-answer">${f.a}</p>`}
        </details>`).join("\n")}
${sources}
      </div>
    </div>
  </section>

  <section class="section section-alt" style="padding-block:2.5rem;">
    <div class="container">
      <div class="author-box">
        <div class="author-avatar">
          <img src="/assets/images/brand/avatar.svg" alt="" width="56" height="56" loading="lazy">
        </div>
        <div>
          <h3>${ui.author}</h3>
          <p>${ui.bio}</p>
        </div>
      </div>
    </div>
  </section>
</main>
${page.script ? `<script src="${page.script}" defer></script>\n` : ""}
<!-- layout:footer -->
<!-- /layout:footer -->
</body>
</html>
`;

  const out = path.join(ROOT, page.path, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, localizeLinks(html, page.lang));
  console.log("wrote /" + page.path + "/");
}

// ---------- Human-readable sitemaps ----------
// Each language's /sitemap/ page gets one card listing that language's
// reference pages, between <!-- ref-pages --> markers (rewritten every run).
const SITEMAP_H3 = {
  en: "Size Charts &amp; Foot Guides", ru: "Таблицы размеров и гиды по стопе", uk: "Таблиці розмірів і гіди про стопу",
  hy: "Չափսերի աղյուսակներ և ուղեցույցներ", kk: "Өлшем кестелері мен нұсқаулықтар", uz: "O'lcham jadvallari va qo'llanmalar"
};

function updateSitemap(lang) {
  const file = path.join(ROOT, lang === "en" ? "" : lang, "sitemap", "index.html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const crlf = html.includes("\r\n");
  if (crlf) html = html.replace(/\r\n/g, "\n");
  const pages = PAGES.filter((p) => p.lang === lang);
  if (!pages.length) return;
  const hrefs = new Set(pages.map((p) => `/${p.path}/`));
  // Also drop the whitespace inserted before the block, so reruns do not add blank lines.
  html = html.replace(/\s*<!-- ref-pages -->[\s\S]*?<!-- \/ref-pages -->/, "");
  // Drop older hand-added links to these pages so each is listed once.
  html = html.replace(/\n *<li><a href="([^"]+)">[^<]*<\/a><\/li>/g, (whole, href) => (hrefs.has(href) ? "" : whole));
  const block = `<!-- ref-pages -->
        <div class="card">
          <h3>${SITEMAP_H3[lang]}</h3>
          <ul>
${pages.map((p) => `            <li><a href="/${p.path}/">${p.crumbName}</a></li>`).join("\n")}
          </ul>
        </div>
<!-- /ref-pages -->`;
  // The guides card in <main>; the header menu links to /guides/ too.
  const main = html.indexOf('<main id="main">');
  const found = html.slice(main).search(new RegExp(`<li><a href="(/${lang})?/guides/">`));
  if (main < 0 || found < 0) throw new Error(`${file}: no guides card to insert after`);
  const guides = main + found;
  const end = html.indexOf("</div>", guides) + "</div>".length;
  html = `${html.slice(0, end)}\n\n        ${block}${html.slice(end)}`;
  fs.writeFileSync(file, crlf ? html.replace(/\n/g, "\r\n") : html);
}

// ---------- Homepages ----------
// Each language's homepage gets a section linking its reference pages, before
// </main>, between <!-- ref-home --> markers (rewritten every run).
const HOME = {
  en: ["Free tools &amp; guides", "Size charts, calculators and answers", "Tool", "Guide"],
  ru: ["Бесплатные инструменты и гиды", "Таблицы размеров, калькуляторы и ответы", "Инструмент", "Гид"],
  uk: ["Безкоштовні інструменти й гіди", "Таблиці розмірів, калькулятори та відповіді", "Інструмент", "Гід"],
  hy: ["Անվճար գործիքներ և ուղեցույցներ", "Չափսերի աղյուսակներ, հաշվիչներ և պատասխաններ", "Գործիք", "Ուղեցույց"],
  kk: ["Тегін құралдар мен нұсқаулықтар", "Өлшем кестелері, калькуляторлар және жауаптар", "Құрал", "Нұсқаулық"],
  uz: ["Bepul vositalar va qo'llanmalar", "O'lcham jadvallari, kalkulyatorlar va javoblar", "Vosita", "Qo'llanma"]
};

function updateHomepage(lang) {
  const file = path.join(ROOT, lang === "en" ? "" : lang, "index.html");
  // Comparisons are listed on the comparisons index instead (updateComparisons).
  const pages = PAGES.filter((p) => p.lang === lang && !p.path.includes("comparisons/"));
  if (!pages.length || !fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const crlf = html.includes("\r\n");
  if (crlf) html = html.replace(/\r\n/g, "\n");
  html = html.replace(/\n*<!-- ref-home -->[\s\S]*?<!-- \/ref-home -->\n*/, "\n\n");
  const [eyebrow, h2, toolTag, guideTag] = HOME[lang];
  // Tools first, then guides, in data order.
  const sorted = [...pages.filter((p) => !p.path.includes("guides/")), ...pages.filter((p) => p.path.includes("guides/"))];
  const block = `<!-- ref-home -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <p class="eyebrow">${eyebrow}</p>
        <h2>${h2}</h2>
      </div>
      <div class="grid grid-3">
${sorted.map((p) => `        <a class="category-card" href="/${p.path}/">
          <span class="tag">${p.path.includes("guides/") ? guideTag : toolTag}</span>
          <h3>${p.crumbName}</h3>
        </a>`).join("\n")}
      </div>
    </div>
  </section>
<!-- /ref-home -->`;
  const end = html.lastIndexOf("</main>");
  if (end < 0) throw new Error(`${file}: no </main>`);
  html = `${html.slice(0, end).replace(/\n*$/, "\n\n")}${block}\n\n${html.slice(end)}`;
  fs.writeFileSync(file, crlf ? html.replace(/\n/g, "\r\n") : html);
}

// ---------- Comparisons index ----------
// New comparisons go first in each language's /comparisons/ card grid,
// between <!-- ref-compare --> markers (rewritten every run). The tag text
// matches the existing cards on each index.
const COMPARE_TAG = { en: "Comparison", ru: "Сравнение", uk: "Порівняння", hy: "Համեմատում", kk: "Салыстыру", uz: "Taqqoslash" };

function updateComparisons(lang) {
  const file = path.join(ROOT, lang === "en" ? "" : lang, "comparisons", "index.html");
  const pages = PAGES.filter((p) => p.lang === lang && p.path.includes("comparisons/"));
  if (!pages.length || !fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const crlf = html.includes("\r\n");
  if (crlf) html = html.replace(/\r\n/g, "\n");
  html = html.replace(/<!-- ref-compare -->[\s\S]*?<!-- \/ref-compare -->\n/, "");
  const grid = '<div class="grid grid-3">\n';
  const at = html.indexOf(grid, html.indexOf('<main id="main">'));
  if (at < 0) throw new Error(`${file}: no card grid`);
  const block = `<!-- ref-compare -->
${pages.map((p) => `        <a class="category-card" href="/${p.path}/">
          <span class="tag">${COMPARE_TAG[lang]}</span>
          <h3>${p.crumbName}</h3>
          <p class="muted">${p.description}</p>
        </a>`).join("\n")}
<!-- /ref-compare -->
`;
  html = html.slice(0, at + grid.length) + block + html.slice(at + grid.length);
  fs.writeFileSync(file, crlf ? html.replace(/\n/g, "\r\n") : html);
}

const only = process.argv[2];
for (const page of PAGES) if (!only || page.path === only) renderPage(page);
if (!only) for (const lang of Object.keys(UI)) { updateSitemap(lang); updateHomepage(lang); updateComparisons(lang); }
