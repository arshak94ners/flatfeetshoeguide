/*
 * Shoe Finder quiz — flatfeetshoeguide.com
 * Requires products-data.js to be loaded first (defines FFSG_PRODUCTS).
 *
 * Every question here changes at least one real recommendation path.
 * We deliberately don't ask things like gender, since our current
 * catalog doesn't have gender-specific picks that would change the
 * answer — asking a question that doesn't affect the result would be
 * misleading. Every recommendation points at a product we've actually
 * reviewed on this site, never an invented model.
 */
(function () {
  "use strict";

  var PRODUCTS = FFSG_PRODUCTS;

  // Each step function receives the answers collected so far and
  // returns null (skip this step) or a step definition to render.
  var STEPS = [
    {
      id: "activity",
      when: function () { return true; },
      question: "რისთვის გამოიყენებთ ძირითადად?",
      options: [
        { value: "running", label: "სირბილი" },
        { value: "walking", label: "სეირნობა / ბევრს ვარ ფეხზე" },
        { value: "work", label: "სამუშაო ცვლები" },
        { value: "gym", label: "სპორტდარბაზი / ვარჯიში" },
        { value: "sandals", label: "სანდლები (თბილ ამინდში)" },
        { value: "casual", label: "ყოველდღიური კაზუალური სპორტული ფეხსაცმელი" },
        { value: "insoles", label: "მხოლოდ ტერფსაგები ჩემი არსებული ფეხსაცმლისთვის" }
      ]
    },
    {
      id: "severity",
      when: function (a) { return a.activity === "running" || a.activity === "insoles"; },
      question: "როგორ აღწერდით თაღის დაშლას / ჰიპერპრონაციას?",
      options: [
        { value: "mild", label: "მსუბუქი — ოდნავ ბრტყელი, ტერფი თითქმის არ ბრუნდება შიგნით" },
        { value: "moderate", label: "ზომიერი — თვალსაჩინოდ ბრტყელი" },
        { value: "severe", label: "მძიმე — თაღის მნიშვნელოვანი დაშლა" }
      ]
    },
    {
      id: "walkingPref",
      when: function (a) { return a.activity === "walking"; },
      question: "რა არის თქვენთვის უფრო მნიშვნელოვანი?",
      options: [
        { value: "stability", label: "დამატებითი სტაბილურობა და განიერი, ფორმაგამაგრებული მორგება" },
        { value: "cushion", label: "მაქსიმალური ამორტიზაცია მყარი იატაკისთვის" }
      ]
    },
    {
      id: "workSafety",
      when: function (a) { return a.activity === "work"; },
      question: "მოითხოვს თქვენი სამუშაო დამცავი თითის (კომპოზიტური/ფოლადის) ფეხსაცმელს?",
      options: [
        { value: "yes", label: "დიახ, სავალდებულოა" },
        { value: "no", label: "არა, კომფორტი უფრო მნიშვნელოვანია" }
      ]
    },
    {
      id: "gymType",
      when: function (a) { return a.activity === "gym"; },
      question: "სპორტდარბაზში დროის უმეტესობას რას უთმობთ?",
      options: [
        { value: "lifting", label: "უმეტესად მძიმე შტანგით ვარჯიშს" },
        { value: "mixed", label: "კარდიოსა და ზომიერ ძალოსნურ ვარჯიშს ერთად" }
      ]
    },
    {
      id: "sandalBreakIn",
      when: function (a) { return a.activity === "sandals"; },
      question: "გაწყობთ 1-2 კვირიანი შეჩვევის პერიოდი უფრო მყარი საყრდენისთვის?",
      options: [
        { value: "yes", label: "დიახ, მინდა მაქსიმალური სტრუქტურა" },
        { value: "no", label: "არა, მინდა კომფორტი პირველივე ნაბიჯიდან" }
      ]
    },
    {
      id: "width",
      when: function (a) { return a.activity === "running" || a.activity === "walking"; },
      question: "გჭირდებათ განიერი ან ზედმეტად განიერი მორგება?",
      options: [
        { value: "standard", label: "სტანდარტული სიგანე" },
        { value: "wide", label: "განიერი ან ზედმეტად განიერი" }
      ]
    },
    {
      id: "budget",
      when: function (a) { return a.activity === "running" || a.activity === "insoles"; },
      question: "როგორია თქვენი ბიუჯეტი?",
      options: [
        { value: "affordable", label: "იაფი არჩევანი" },
        { value: "mid", label: "საშუალო ფასის კატეგორიაც გამოდგება" },
        { value: "premium", label: "საუკეთესო ვარიანტი ფასის მიუხედავად" }
      ]
    }
  ];

  function activeSteps(answers) {
    return STEPS.filter(function (step) {
      return step.when(answers);
    });
  }

  function getRecommendation(a) {
    switch (a.activity) {
      case "running":
        if (a.severity === "severe") {
          return {
            primary: "asicsGelKayano",
            alt: "brooksAdrenaline",
            why: "თაღის მნიშვნელოვანი დაშლისას საჭიროა Gel-Kayano-ს უფრო მყარი და სტრუქტურირებული 4D Guidance System და არა უფრო რბილი, მიმართული სტაბილურობის ფეხსაცმელი."
          };
        }
        if (a.budget === "affordable") {
          return {
            primary: "sauconyGuide",
            alt: "brooksAdrenaline",
            why: "მსუბუქი და ზომიერი ჰიპერპრონაციისას, შეზღუდული ბიუჯეტით, Guide-ის უფრო მსუბუქი PWRRUN ქაფი რეალურ, მსუბუქ სტაბილურობას გაძლევთ პრემიუმ ფასის გარეშე."
          };
        }
        return {
          primary: "brooksAdrenaline",
          alt: "asicsGelKayano",
          why: "Adrenaline GTS-ის მიმართული საყრდენი კარგად ერგება მსუბუქ და ზომიერ ჰიპერპრონაციას და არ იგრძნობა საჭიროზე მეტად მოცულობით ფეხსაცმლად."
        };

      case "walking":
        if (a.walkingPref === "stability") {
          return {
            primary: "newBalance928",
            alt: "hokaBondi",
            why: "928 სპეციალურად სასეირნოდაა შექმნილი: აქვს rollbar ქუსლის სტაბილიზატორი და ერთ-ერთი ყველაზე ფართო ზომათა არჩევანი."
          };
        }
        return {
          primary: "hokaBondi",
          alt: "newBalance928",
          why: "Bondi-ს მაღალი, განიერბაზიანი ძირი სწორედ იმისთვისაა შესაფერისი, რომ მთელი დღე მყარ იატაკზე განმეორებითი დარტყმები შეიმსუბუქოს."
        };

      case "work":
        if (a.workSafety === "yes") {
          return {
            primary: "timberlandPro",
            alt: "skechersWork",
            why: "თუ თქვენი სამუშაო სერტიფიცირებულ თითის დაცვას მოითხოვს, ეს მოთხოვნა პირველ ადგილზეა — Timberland PRO-ს დაღლილობის საწინააღმდეგო ტერფსაგები მასთან ერთად მაინც რეალურ საყრდენს გაძლევთ."
          };
        }
        return {
          primary: "skechersWork",
          alt: "timberlandPro",
          why: "დამცავი თითის მოთხოვნის გარეშე, Relaxed Fit-ის უფრო ფართო წინა ნაწილი და მეხსიერების ქაფის ტერფსაგები მთელი ცვლის განმავლობაში კომფორტს უზრუნველყოფს."
        };

      case "gym":
        if (a.gymType === "lifting") {
          return {
            primary: "nikeMetcon",
            alt: "asicsGelQuantum",
            why: "მძიმე შტანგით ვარჯიშისას Metcon-ის მყარი, თითქმის ბრტყელი ქუსლის ფირფიტა დატვირთვისას მაქსიმალურ სტაბილურობას იძლევა."
          };
        }
        return {
          primary: "asicsGelQuantum",
          alt: "nikeMetcon",
          why: "კარდიოსა და ზომიერი ძალოსნური ვარჯიშის კომბინაციისთვის Gel-Quantum-ის დამატებითი ამორტიზაცია მთელი ვარჯიშის განმავლობაში უფრო კომფორტულია, ვიდრე მხოლოდ ძალოსნური ვარჯიშისთვის განკუთვნილი ფეხსაცმელი."
        };

      case "sandals":
        if (a.sandalBreakIn === "yes") {
          return {
            primary: "birkenstockArizona",
            alt: "oofosOoahh",
            why: "Arizona-ს კორპის ტერფსაგები ნამდვილ სტრუქტურულ თაღის საყრდენს გაძლევთ მას შემდეგ, რაც პირველი ერთი-ორი კვირის განმავლობაში თქვენს ტერფს მოერგება."
          };
        }
        return {
          primary: "oofosOoahh",
          alt: "birkenstockArizona",
          why: "OOahh-ის რბილი ქაფი კომფორტულია პირველივე ნაბიჯიდან, შეჩვევის პერიოდის გარეშე."
        };

      case "casual":
        return {
          primary: "newBalance990",
          alt: null,
          why: "ეს სპორტისთვის სპეციალურად განკუთვნილი ფეხსაცმელი არ არის, მაგრამ 990-ის განიერი, სტაბილური პლატფორმა და უჩვეულოდ ფართო სიგანის არჩევანი ბრტყელი და განიერი ტერფის ხშირ ყოველდღიურ პრობლემას წყვეტს."
        };

      case "insoles":
        if (a.severity === "severe") {
          return {
            primary: "superfeetGreen",
            alt: "powerstepPinnacle",
            why: "თაღის მნიშვნელოვან დაშლას GREEN-ის მყარი სტაბილიზატორი გარსი სჭირდება და არა მხოლოდ დამატებითი ამორტიზაცია."
          };
        }
        if (a.severity === "moderate") {
          return {
            primary: "powerstepPinnacle",
            alt: "superfeetGreen",
            why: "Pinnacle-ის ნახევრად მყარი გარსი შესამჩნევ საყრდენს იძლევა მაქსიმალური სიმყარის ტერფსაგების სრულად მყარი შეგრძნების გარეშე."
          };
        }
        if (a.budget === "affordable") {
          return {
            primary: "sofSole",
            alt: "powerstepPinnacle",
            why: "მსუბუქი სიმპტომებისას, შეზღუდული ბიუჯეტით, ქუსლისა და თაღის მიზნობრივი ამორტიზაცია გონივრული და იაფი საწყისი ვარიანტია."
          };
        }
        return {
          primary: "powerstepPinnacle",
          alt: "superfeetGreen",
          why: "მსუბუქი ბრტყელტერფიანობისას კი Pinnacle-ის სტრუქტურისა და კომფორტის ბალანსი, როგორც წესი, უკეთ მუშაობს, ვიდრე მხოლოდ ამორტიზაციაზე დაფუძნებული ტერფსაგები."
        };

      default:
        return null;
    }
  }

  function widthNote(a) {
    if (a.width !== "wide") return "";
    if (a.activity === "running") {
      return "Adrenaline GTS-ისა და Gel-Kayano-ს განიერი ზომებიც არსებობს.";
    }
    if (a.activity === "walking") {
      return "928-ს და Bondi-საც განიერი ვარიანტი აქვს, ამასთან 928 ზომათა ყველაზე ფართო არჩევანს გვთავაზობს.";
    }
    return "";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderProductCard(key, roleLabel) {
    var p = PRODUCTS[key];
    if (!p) return "";
    return (
      '<div class="finder-product">' +
      '<span class="tag">' + escapeHtml(roleLabel) + "</span>" +
      '<a href="' + p.href + '" rel="sponsored nofollow noopener" target="_blank">' +
      '<img src="' + p.img + '" alt="' + escapeHtml(p.alt) + '" width="200" height="133" loading="lazy">' +
      '<span class="visually-hidden"> (opens in a new tab)</span>' +
      "</a>" +
      "<h3>" + escapeHtml(p.name) + "</h3>" +
      '<div class="finder-product-ctas">' +
      '<a class="btn btn-primary btn-sm" href="' + p.href + '" rel="sponsored nofollow noopener" target="_blank">ფასის ნახვა Amazon-ზე<span class="visually-hidden"> (opens in a new tab)</span></a>' +
      '<a class="btn btn-secondary btn-sm" href="' + p.review + '">სრული მიმოხილვა</a>' +
      "</div>" +
      "</div>"
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("shoe-finder");
    if (!root) return;

    var answers = {};
    var history = [];

    function currentStep() {
      return activeSteps(answers)[history.length];
    }

    function renderStep() {
      var steps = activeSteps(answers);
      var step = steps[history.length];

      if (!step) {
        renderResult();
        return;
      }

      var stepNum = history.length + 1;
      var total = steps.length;
      // The total is only known once activity (step 1) is answered, since
      // every later step's visibility depends on it. Showing "of 1" on the
      // very first question would falsely imply it's the only question.
      var progressLabel = history.length === 0 ? "დავიწყოთ" : "კითხვა " + stepNum + " " + total + "-დან";

      var html =
        '<div class="finder-progress">' + progressLabel + "</div>" +
        "<h2>" + escapeHtml(step.question) + "</h2>" +
        '<div class="finder-options" role="group" aria-label="' + escapeHtml(step.question) + '">';

      step.options.forEach(function (opt) {
        html +=
          '<button type="button" class="finder-option" data-value="' + escapeHtml(opt.value) + '">' +
          escapeHtml(opt.label) +
          "</button>";
      });
      html += "</div>";

      if (history.length > 0) {
        html += '<button type="button" class="finder-back">&larr; უკან</button>';
      }

      root.innerHTML = html;

      root.querySelectorAll(".finder-option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          answers[step.id] = btn.getAttribute("data-value");
          history.push(step.id);
          renderStep();
          if (root.scrollIntoView) { root.scrollIntoView({ behavior: "smooth", block: "start" }); }
        });
      });

      var backBtn = root.querySelector(".finder-back");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          var lastId = history.pop();
          delete answers[lastId];
          renderStep();
        });
      }
    }

    function renderResult() {
      var rec = getRecommendation(answers);
      if (!rec) {
        root.innerHTML = "<p>დაფიქსირდა შეცდომა — გთხოვთ, თავიდან გაიარეთ ტესტი.</p>";
        return;
      }

      var note = widthNote(answers);

      var html =
        '<div class="finder-result">' +
        '<p class="eyebrow">თქვენი რეკომენდაცია</p>' +
        "<p>" + escapeHtml(rec.why) + "</p>" +
        (note ? '<p class="muted">' + escapeHtml(note) + "</p>" : "") +
        '<div class="finder-products">' +
        renderProductCard(rec.primary, "საუკეთესო შესატყვისი");

      if (rec.alt) {
        html += renderProductCard(rec.alt, "ასევე ღირს ნახვა");
      }

      html +=
        "</div>" +
        '<button type="button" class="btn btn-secondary" id="finder-restart">ტესტის თავიდან გავლა</button>' +
        "</div>";

      root.innerHTML = html;
      root.querySelector("#finder-restart").addEventListener("click", function () {
        answers = {};
        history = [];
        renderStep();
      });
      if (root.scrollIntoView) { root.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }

    renderStep();
  });
})();
