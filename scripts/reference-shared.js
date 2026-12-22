/*
 * Shared pieces for the reference pages: the publish date, sources, and the
 * calculator markup (labels passed in per language). Used by
 * scripts/reference-pages-data.js (English and Russian) and the translations
 * in scripts/reference-pages-i18n/.
 */
"use strict";

const DATE = "2026-12-10";

// The size calculator from /shoe-size-conversion-chart/ (assets/js/size-calculator.js),
// with centimeters listed first for the foot-length pages.
const SIZE_CALC = (t) => `      </div>
      <div class="calculator">
        <form id="size-calculator" class="calc-form">
          <div class="calc-field">
            <label for="calc-value">${t.value}</label>
            <input type="number" id="calc-value" name="calc-value" step="any" min="1" max="60" inputmode="decimal" placeholder="${t.ph}" required>
          </div>
          <div class="calc-field">
            <label for="calc-system">${t.system}</label>
            <select id="calc-system" name="calc-system">
              <option value="cm">${t.cm}</option>
              <option value="eu">EU</option>
              <option value="usM">${t.usM}</option>
              <option value="usW">${t.usW}</option>
              <option value="uk">UK</option>
            </select>
          </div>
          <div class="calc-field">
            <button class="btn btn-primary btn-block" type="submit">${t.go}</button>
          </div>
        </form>
        <div id="calc-result" class="calc-result" aria-live="polite" hidden></div>
      </div>
      <div class="article-body">`;

const SRC = {
  brannock: ["https://lemelson.mit.edu/resources/charles-brannock", "Lemelson Center, MIT: Charles Brannock and the Brannock Device"],
  bigfeet: ["https://www.2bigfeet.com/measure.php", "2bigfeet.com: inch-to-size chart for length and width"],
  nikeKids: ["https://www.nike.com/size-fit/kids-footwear", "Nike: kids' footwear size chart"],
  aaosKids: ["https://www.orthoinfo.org/en/diseases--conditions/flexible-flatfoot-in-children/", "AAOS OrthoInfo: Flexible Flatfoot in Children"],
  aaosPcfd: ["https://www.orthoinfo.org/bodypart/foot-ankle/posterior-tibial-tendon-dysfunction/", "AAOS OrthoInfo: Progressive Collapsing Foot Deformity (Flatfoot)"],
  hssPttd: ["https://www.hss.edu/health-library/conditions-and-treatments/list/posterior-tibial-tendon-dysfunction", "Hospital for Special Surgery: Posterior Tibial Tendon Dysfunction"],
  aaosShin: ["https://www.orthoinfo.org/bodypart/kneelower-leg/shin-splints/", "AAOS OrthoInfo: Shin Splints"],
  menzBack: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC3828513/", "Menz et al. (2013), Rheumatology: Foot posture, foot function and low back pain (Framingham Foot Study)"],
  nielsenRun: ["https://pubmed.ncbi.nlm.nih.gov/23766439/", "Nielsen et al. (2014), British Journal of Sports Medicine: foot pronation and injury risk in novice runners"],
  ccohsStand: ["https://ccohs.gc.ca/oshanswers/ergonomics/standing/standing_basic.html", "CCOHS: Working in a Standing Position"],
  ccohsMats: ["https://ccohs.gc.ca/oshanswers/ergonomics/mats.html", "CCOHS: Anti-fatigue Mats"],
  powerstepLife: ["https://powerstep.com/blogs/news/what-to-expect-from-powerstep", "Powerstep: What to Expect from PowerStep (insole lifespan)"],
  powerstepSigns: ["https://powerstep.com/blogs/news/4-signs-you-should-get-new-shoe-inserts", "Powerstep: 4 Signs You Should Get New Shoe Inserts"],
  ccFlat: ["https://my.clevelandclinic.org/health/diseases/flat-feet-pes-planus", "Cleveland Clinic: Flat Feet (Pes Planus)"]
};

// Sources behind the FAQ of /guides/how-to-choose-shoes-for-flat-feet/, shared
// by the English page and its translations (study titles stay in English).
const CHOOSE_SHOES_SOURCES = [
  ["https://pubmed.ncbi.nlm.nih.gov/37286098/", "Journal of Foot &amp; Ankle Surgery (2023): Prevalence and clinical factors associated with pes planus, a population-based systematic review"],
  ["https://www.ncbi.nlm.nih.gov/books/NBK430802/", "StatPearls (NCBI): Pes Planus"],
  SRC.ccFlat,
  SRC.nielsenRun,
  ["https://pmc.ncbi.nlm.nih.gov/articles/PMC4853529/", "Malisoux et al. (2016), British Journal of Sports Medicine: injury risk in runners using standard or motion control shoes"],
  ["https://pubmed.ncbi.nlm.nih.gov/26221015/", "Nigg et al. (2015), British Journal of Sports Medicine: running shoes and running injuries, the comfort filter"],
  ["https://pmc.ncbi.nlm.nih.gov/articles/PMC6064070/", "Buldt &amp; Menz (2018), Journal of Foot and Ankle Research: incorrectly fitted footwear, foot pain and foot disorders"],
  ["https://pubmed.ncbi.nlm.nih.gov/27501833/", "Malisoux et al. (2016), American Journal of Sports Medicine: heel-to-toe drop and injury risk"],
  ["https://pmc.ncbi.nlm.nih.gov/articles/PMC4108129/", "Banwell et al. (2014), Journal of Foot and Ankle Research: foot orthoses for adults with flexible pes planus"],
  ["https://www.orthoinfo.org/staying-healthy/athletic-shoes/", "AAOS OrthoInfo: Athletic Shoes"],
  SRC.aaosPcfd
];

const WIDTH_CALC = (t) => `      </div>
      <div class="calculator">
        <form id="width-calculator" class="calc-form calc-form-wide">
          <div class="calc-field">
            <label for="wc-sex">${t.sex}</label>
            <select id="wc-sex" name="wc-sex">
              <option value="m">${t.men}</option>
              <option value="w">${t.women}</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="wc-unit">${t.unit}</label>
            <select id="wc-unit" name="wc-unit">
              <option value="cm">${t.cm}</option>
              <option value="in">${t.inches}</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="wc-length">${t.length}</label>
            <input type="number" id="wc-length" name="wc-length" step="any" min="1" max="40" inputmode="decimal" placeholder="${t.lengthPh}" required>
          </div>
          <div class="calc-field">
            <label for="wc-width">${t.width}</label>
            <input type="number" id="wc-width" name="wc-width" step="any" min="1" max="20" inputmode="decimal" placeholder="${t.widthPh}" required>
          </div>
          <div class="calc-field">
            <button class="btn btn-primary btn-block" type="submit">${t.go}</button>
          </div>
        </form>
        <div id="wc-result" class="calc-result" aria-live="polite" hidden></div>
      </div>
      <div class="article-body">`;

module.exports = { DATE, SRC, SIZE_CALC, WIDTH_CALC, CHOOSE_SHOES_SOURCES };
