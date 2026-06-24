const PRONOMEN = [
  { key: "ich",       display: "ich",           varianten: ["ich"] },
  { key: "du",        display: "du",            varianten: ["du"] },
  { key: "er/sie/es", display: "er / sie / es", varianten: ["er", "sie", "es"] },
  { key: "wir",       display: "wir",           varianten: ["wir"] },
  { key: "ihr",       display: "ihr",           varianten: ["ihr"] },
  { key: "sie/Sie",   display: "sie / Sie",     varianten: ["sie", "Sie"] },
];

const ZEITFORMEN = ["Präsens", "Präteritum", "Perfekt"];

const VERBEN = [
  {
    infinitiv: "sein",
    konjugation: {
      "Präsens":    { "ich": "bin",  "du": "bist",  "er/sie/es": "ist",  "wir": "sind",  "ihr": "seid",  "sie/Sie": "sind"  },
      "Präteritum": { "ich": "war",  "du": "warst", "er/sie/es": "war",  "wir": "waren", "ihr": "wart",  "sie/Sie": "waren" },
      "Perfekt":    { "ich": "bin gewesen", "du": "bist gewesen", "er/sie/es": "ist gewesen", "wir": "sind gewesen", "ihr": "seid gewesen", "sie/Sie": "sind gewesen" },
    },
  },
  {
    infinitiv: "haben",
    konjugation: {
      "Präsens":    { "ich": "habe",  "du": "hast",    "er/sie/es": "hat",    "wir": "haben",  "ihr": "habt",   "sie/Sie": "haben"  },
      "Präteritum": { "ich": "hatte", "du": "hattest", "er/sie/es": "hatte",  "wir": "hatten", "ihr": "hattet", "sie/Sie": "hatten" },
      "Perfekt":    { "ich": "habe gehabt", "du": "hast gehabt", "er/sie/es": "hat gehabt", "wir": "haben gehabt", "ihr": "habt gehabt", "sie/Sie": "haben gehabt" },
    },
  },
  {
    infinitiv: "werden",
    konjugation: {
      "Präsens":    { "ich": "werde",  "du": "wirst",    "er/sie/es": "wird",    "wir": "werden",  "ihr": "werdet",  "sie/Sie": "werden"  },
      "Präteritum": { "ich": "wurde",  "du": "wurdest",  "er/sie/es": "wurde",   "wir": "wurden",  "ihr": "wurdet",  "sie/Sie": "wurden"  },
      "Perfekt":    { "ich": "bin geworden", "du": "bist geworden", "er/sie/es": "ist geworden", "wir": "sind geworden", "ihr": "seid geworden", "sie/Sie": "sind geworden" },
    },
  },
  {
    infinitiv: "gehen",
    konjugation: {
      "Präsens":    { "ich": "gehe",  "du": "gehst",  "er/sie/es": "geht",   "wir": "gehen",  "ihr": "geht",   "sie/Sie": "gehen"  },
      "Präteritum": { "ich": "ging",  "du": "gingst", "er/sie/es": "ging",   "wir": "gingen", "ihr": "gingt",  "sie/Sie": "gingen" },
      "Perfekt":    { "ich": "bin gegangen", "du": "bist gegangen", "er/sie/es": "ist gegangen", "wir": "sind gegangen", "ihr": "seid gegangen", "sie/Sie": "sind gegangen" },
    },
  },
  {
    infinitiv: "kommen",
    konjugation: {
      "Präsens":    { "ich": "komme",  "du": "kommst", "er/sie/es": "kommt",  "wir": "kommen",  "ihr": "kommt",  "sie/Sie": "kommen"  },
      "Präteritum": { "ich": "kam",    "du": "kamst",  "er/sie/es": "kam",    "wir": "kamen",   "ihr": "kamt",   "sie/Sie": "kamen"   },
      "Perfekt":    { "ich": "bin gekommen", "du": "bist gekommen", "er/sie/es": "ist gekommen", "wir": "sind gekommen", "ihr": "seid gekommen", "sie/Sie": "sind gekommen" },
    },
  },
  {
    infinitiv: "machen",
    konjugation: {
      "Präsens":    { "ich": "mache",   "du": "machst",   "er/sie/es": "macht",   "wir": "machen",   "ihr": "macht",    "sie/Sie": "machen"   },
      "Präteritum": { "ich": "machte",  "du": "machtest", "er/sie/es": "machte",  "wir": "machten",  "ihr": "machtet",  "sie/Sie": "machten"  },
      "Perfekt":    { "ich": "habe gemacht", "du": "hast gemacht", "er/sie/es": "hat gemacht", "wir": "haben gemacht", "ihr": "habt gemacht", "sie/Sie": "haben gemacht" },
    },
  },
  {
    infinitiv: "sehen",
    konjugation: {
      "Präsens":    { "ich": "sehe",  "du": "siehst", "er/sie/es": "sieht", "wir": "sehen",  "ihr": "seht",  "sie/Sie": "sehen"  },
      "Präteritum": { "ich": "sah",   "du": "sahst",  "er/sie/es": "sah",   "wir": "sahen",  "ihr": "saht",  "sie/Sie": "sahen"  },
      "Perfekt":    { "ich": "habe gesehen", "du": "hast gesehen", "er/sie/es": "hat gesehen", "wir": "haben gesehen", "ihr": "habt gesehen", "sie/Sie": "haben gesehen" },
    },
  },
  {
    infinitiv: "sagen",
    konjugation: {
      "Präsens":    { "ich": "sage",   "du": "sagst",   "er/sie/es": "sagt",   "wir": "sagen",   "ihr": "sagt",    "sie/Sie": "sagen"   },
      "Präteritum": { "ich": "sagte",  "du": "sagtest", "er/sie/es": "sagte",  "wir": "sagten",  "ihr": "sagtet",  "sie/Sie": "sagten"  },
      "Perfekt":    { "ich": "habe gesagt", "du": "hast gesagt", "er/sie/es": "hat gesagt", "wir": "haben gesagt", "ihr": "habt gesagt", "sie/Sie": "haben gesagt" },
    },
  },
  {
    infinitiv: "geben",
    konjugation: {
      "Präsens":    { "ich": "gebe",  "du": "gibst",  "er/sie/es": "gibt",  "wir": "geben",  "ihr": "gebt",  "sie/Sie": "geben"  },
      "Präteritum": { "ich": "gab",   "du": "gabst",  "er/sie/es": "gab",   "wir": "gaben",  "ihr": "gabt",  "sie/Sie": "gaben"  },
      "Perfekt":    { "ich": "habe gegeben", "du": "hast gegeben", "er/sie/es": "hat gegeben", "wir": "haben gegeben", "ihr": "habt gegeben", "sie/Sie": "haben gegeben" },
    },
  },
  {
    infinitiv: "nehmen",
    konjugation: {
      "Präsens":    { "ich": "nehme",  "du": "nimmst",  "er/sie/es": "nimmt",  "wir": "nehmen",  "ihr": "nehmt",   "sie/Sie": "nehmen"  },
      "Präteritum": { "ich": "nahm",   "du": "nahmst",  "er/sie/es": "nahm",   "wir": "nahmen",  "ihr": "nahmt",   "sie/Sie": "nahmen"  },
      "Perfekt":    { "ich": "habe genommen", "du": "hast genommen", "er/sie/es": "hat genommen", "wir": "haben genommen", "ihr": "habt genommen", "sie/Sie": "haben genommen" },
    },
  },
  {
    infinitiv: "fahren",
    konjugation: {
      "Präsens":    { "ich": "fahre",  "du": "fährst",  "er/sie/es": "fährt",  "wir": "fahren",  "ihr": "fahrt",   "sie/Sie": "fahren"  },
      "Präteritum": { "ich": "fuhr",   "du": "fuhrst",  "er/sie/es": "fuhr",   "wir": "fuhren",  "ihr": "fuhrt",   "sie/Sie": "fuhren"  },
      "Perfekt":    { "ich": "bin gefahren", "du": "bist gefahren", "er/sie/es": "ist gefahren", "wir": "sind gefahren", "ihr": "seid gefahren", "sie/Sie": "sind gefahren" },
    },
  },
  {
    infinitiv: "laufen",
    konjugation: {
      "Präsens":    { "ich": "laufe",  "du": "läufst",  "er/sie/es": "läuft",  "wir": "laufen",  "ihr": "lauft",   "sie/Sie": "laufen"  },
      "Präteritum": { "ich": "lief",   "du": "liefst",  "er/sie/es": "lief",   "wir": "liefen",  "ihr": "lieft",   "sie/Sie": "liefen"  },
      "Perfekt":    { "ich": "bin gelaufen", "du": "bist gelaufen", "er/sie/es": "ist gelaufen", "wir": "sind gelaufen", "ihr": "seid gelaufen", "sie/Sie": "sind gelaufen" },
    },
  },
  {
    infinitiv: "sprechen",
    konjugation: {
      "Präsens":    { "ich": "spreche",  "du": "sprichst",  "er/sie/es": "spricht",  "wir": "sprechen",  "ihr": "sprecht",   "sie/Sie": "sprechen"  },
      "Präteritum": { "ich": "sprach",   "du": "sprachst",  "er/sie/es": "sprach",   "wir": "sprachen",  "ihr": "spracht",   "sie/Sie": "sprachen"  },
      "Perfekt":    { "ich": "habe gesprochen", "du": "hast gesprochen", "er/sie/es": "hat gesprochen", "wir": "haben gesprochen", "ihr": "habt gesprochen", "sie/Sie": "haben gesprochen" },
    },
  },
  {
    infinitiv: "essen",
    konjugation: {
      "Präsens":    { "ich": "esse",  "du": "isst",    "er/sie/es": "isst",  "wir": "essen",  "ihr": "esst",   "sie/Sie": "essen"  },
      "Präteritum": { "ich": "aß",    "du": "aßest",   "er/sie/es": "aß",    "wir": "aßen",   "ihr": "aßt",    "sie/Sie": "aßen"   },
      "Perfekt":    { "ich": "habe gegessen", "du": "hast gegessen", "er/sie/es": "hat gegessen", "wir": "haben gegessen", "ihr": "habt gegessen", "sie/Sie": "haben gegessen" },
    },
  },
  {
    infinitiv: "trinken",
    konjugation: {
      "Präsens":    { "ich": "trinke",  "du": "trinkst",  "er/sie/es": "trinkt",  "wir": "trinken",  "ihr": "trinkt",   "sie/Sie": "trinken"  },
      "Präteritum": { "ich": "trank",   "du": "trankst",  "er/sie/es": "trank",   "wir": "tranken",  "ihr": "trankt",   "sie/Sie": "tranken"  },
      "Perfekt":    { "ich": "habe getrunken", "du": "hast getrunken", "er/sie/es": "hat getrunken", "wir": "haben getrunken", "ihr": "habt getrunken", "sie/Sie": "haben getrunken" },
    },
  },
  {
    infinitiv: "schlafen",
    konjugation: {
      "Präsens":    { "ich": "schlafe",  "du": "schläfst",  "er/sie/es": "schläft",  "wir": "schlafen",  "ihr": "schlaft",    "sie/Sie": "schlafen"  },
      "Präteritum": { "ich": "schlief",  "du": "schliefst", "er/sie/es": "schlief",  "wir": "schliefen", "ihr": "schlieft",   "sie/Sie": "schliefen" },
      "Perfekt":    { "ich": "habe geschlafen", "du": "hast geschlafen", "er/sie/es": "hat geschlafen", "wir": "haben geschlafen", "ihr": "habt geschlafen", "sie/Sie": "haben geschlafen" },
    },
  },
  {
    infinitiv: "lesen",
    konjugation: {
      "Präsens":    { "ich": "lese",  "du": "liest",    "er/sie/es": "liest",  "wir": "lesen",  "ihr": "lest",    "sie/Sie": "lesen"  },
      "Präteritum": { "ich": "las",   "du": "lasest",   "er/sie/es": "las",    "wir": "lasen",  "ihr": "last",    "sie/Sie": "lasen"  },
      "Perfekt":    { "ich": "habe gelesen", "du": "hast gelesen", "er/sie/es": "hat gelesen", "wir": "haben gelesen", "ihr": "habt gelesen", "sie/Sie": "haben gelesen" },
    },
  },
  {
    infinitiv: "schreiben",
    konjugation: {
      "Präsens":    { "ich": "schreibe",  "du": "schreibst",  "er/sie/es": "schreibt",  "wir": "schreiben",  "ihr": "schreibt",   "sie/Sie": "schreiben"  },
      "Präteritum": { "ich": "schrieb",   "du": "schriebst",  "er/sie/es": "schrieb",   "wir": "schrieben",  "ihr": "schriebt",   "sie/Sie": "schrieben"  },
      "Perfekt":    { "ich": "habe geschrieben", "du": "hast geschrieben", "er/sie/es": "hat geschrieben", "wir": "haben geschrieben", "ihr": "habt geschrieben", "sie/Sie": "haben geschrieben" },
    },
  },
  {
    infinitiv: "hören",
    konjugation: {
      "Präsens":    { "ich": "höre",   "du": "hörst",   "er/sie/es": "hört",   "wir": "hören",   "ihr": "hört",    "sie/Sie": "hören"   },
      "Präteritum": { "ich": "hörte",  "du": "hörtest", "er/sie/es": "hörte",  "wir": "hörten",  "ihr": "hörtet",  "sie/Sie": "hörten"  },
      "Perfekt":    { "ich": "habe gehört", "du": "hast gehört", "er/sie/es": "hat gehört", "wir": "haben gehört", "ihr": "habt gehört", "sie/Sie": "haben gehört" },
    },
  },
  {
    infinitiv: "fragen",
    konjugation: {
      "Präsens":    { "ich": "frage",   "du": "fragst",   "er/sie/es": "fragt",   "wir": "fragen",   "ihr": "fragt",    "sie/Sie": "fragen"   },
      "Präteritum": { "ich": "fragte",  "du": "fragtest", "er/sie/es": "fragte",  "wir": "fragten",  "ihr": "fragtet",  "sie/Sie": "fragten"  },
      "Perfekt":    { "ich": "habe gefragt", "du": "hast gefragt", "er/sie/es": "hat gefragt", "wir": "haben gefragt", "ihr": "habt gefragt", "sie/Sie": "haben gefragt" },
    },
  },
  {
    infinitiv: "kaufen",
    konjugation: {
      "Präsens":    { "ich": "kaufe",   "du": "kaufst",   "er/sie/es": "kauft",   "wir": "kaufen",   "ihr": "kauft",    "sie/Sie": "kaufen"   },
      "Präteritum": { "ich": "kaufte",  "du": "kauftest", "er/sie/es": "kaufte",  "wir": "kauften",  "ihr": "kauftet",  "sie/Sie": "kauften"  },
      "Perfekt":    { "ich": "habe gekauft", "du": "hast gekauft", "er/sie/es": "hat gekauft", "wir": "haben gekauft", "ihr": "habt gekauft", "sie/Sie": "haben gekauft" },
    },
  },
  {
    infinitiv: "lernen",
    konjugation: {
      "Präsens":    { "ich": "lerne",   "du": "lernst",   "er/sie/es": "lernt",   "wir": "lernen",   "ihr": "lernt",    "sie/Sie": "lernen"   },
      "Präteritum": { "ich": "lernte",  "du": "lerntest", "er/sie/es": "lernte",  "wir": "lernten",  "ihr": "lerntet",  "sie/Sie": "lernten"  },
      "Perfekt":    { "ich": "habe gelernt", "du": "hast gelernt", "er/sie/es": "hat gelernt", "wir": "haben gelernt", "ihr": "habt gelernt", "sie/Sie": "haben gelernt" },
    },
  },
  {
    infinitiv: "helfen",
    konjugation: {
      "Präsens":    { "ich": "helfe",  "du": "hilfst",  "er/sie/es": "hilft",  "wir": "helfen",  "ihr": "helft",   "sie/Sie": "helfen"  },
      "Präteritum": { "ich": "half",   "du": "halfst",  "er/sie/es": "half",   "wir": "halfen",  "ihr": "halft",   "sie/Sie": "halfen"  },
      "Perfekt":    { "ich": "habe geholfen", "du": "hast geholfen", "er/sie/es": "hat geholfen", "wir": "haben geholfen", "ihr": "habt geholfen", "sie/Sie": "haben geholfen" },
    },
  },
  {
    infinitiv: "finden",
    konjugation: {
      "Präsens":    { "ich": "finde",   "du": "findest",  "er/sie/es": "findet",  "wir": "finden",   "ihr": "findet",   "sie/Sie": "finden"   },
      "Präteritum": { "ich": "fand",    "du": "fandest",  "er/sie/es": "fand",    "wir": "fanden",   "ihr": "fandet",   "sie/Sie": "fanden"   },
      "Perfekt":    { "ich": "habe gefunden", "du": "hast gefunden", "er/sie/es": "hat gefunden", "wir": "haben gefunden", "ihr": "habt gefunden", "sie/Sie": "haben gefunden" },
    },
  },
  {
    infinitiv: "bringen",
    konjugation: {
      "Präsens":    { "ich": "bringe",   "du": "bringst",   "er/sie/es": "bringt",   "wir": "bringen",   "ihr": "bringt",    "sie/Sie": "bringen"   },
      "Präteritum": { "ich": "brachte",  "du": "brachtest", "er/sie/es": "brachte",  "wir": "brachten",  "ihr": "brachtet",  "sie/Sie": "brachten"  },
      "Perfekt":    { "ich": "habe gebracht", "du": "hast gebracht", "er/sie/es": "hat gebracht", "wir": "haben gebracht", "ihr": "habt gebracht", "sie/Sie": "haben gebracht" },
    },
  },
  {
    infinitiv: "bleiben",
    konjugation: {
      "Präsens":    { "ich": "bleibe",  "du": "bleibst",  "er/sie/es": "bleibt",  "wir": "bleiben",  "ihr": "bleibt",   "sie/Sie": "bleiben"  },
      "Präteritum": { "ich": "blieb",   "du": "bliebst",  "er/sie/es": "blieb",   "wir": "blieben",  "ihr": "bliebt",   "sie/Sie": "blieben"  },
      "Perfekt":    { "ich": "bin geblieben", "du": "bist geblieben", "er/sie/es": "ist geblieben", "wir": "sind geblieben", "ihr": "seid geblieben", "sie/Sie": "sind geblieben" },
    },
  },
  {
    infinitiv: "wissen",
    konjugation: {
      "Präsens":    { "ich": "weiß",    "du": "weißt",    "er/sie/es": "weiß",    "wir": "wissen",   "ihr": "wisst",    "sie/Sie": "wissen"   },
      "Präteritum": { "ich": "wusste",  "du": "wusstest", "er/sie/es": "wusste",  "wir": "wussten",  "ihr": "wusstet",  "sie/Sie": "wussten"  },
      "Perfekt":    { "ich": "habe gewusst", "du": "hast gewusst", "er/sie/es": "hat gewusst", "wir": "haben gewusst", "ihr": "habt gewusst", "sie/Sie": "haben gewusst" },
    },
  },
  {
    infinitiv: "stehen",
    konjugation: {
      "Präsens":    { "ich": "stehe",   "du": "stehst",   "er/sie/es": "steht",   "wir": "stehen",   "ihr": "steht",    "sie/Sie": "stehen"   },
      "Präteritum": { "ich": "stand",   "du": "standest", "er/sie/es": "stand",   "wir": "standen",  "ihr": "standet",  "sie/Sie": "standen"  },
      "Perfekt":    { "ich": "habe gestanden", "du": "hast gestanden", "er/sie/es": "hat gestanden", "wir": "haben gestanden", "ihr": "habt gestanden", "sie/Sie": "haben gestanden" },
    },
  },
  {
    infinitiv: "denken",
    konjugation: {
      "Präsens":    { "ich": "denke",   "du": "denkst",   "er/sie/es": "denkt",   "wir": "denken",   "ihr": "denkt",    "sie/Sie": "denken"   },
      "Präteritum": { "ich": "dachte",  "du": "dachtest", "er/sie/es": "dachte",  "wir": "dachten",  "ihr": "dachtet",  "sie/Sie": "dachten"  },
      "Perfekt":    { "ich": "habe gedacht", "du": "hast gedacht", "er/sie/es": "hat gedacht", "wir": "haben gedacht", "ihr": "habt gedacht", "sie/Sie": "haben gedacht" },
    },
  },
  {
    infinitiv: "arbeiten",
    konjugation: {
      "Präsens":    { "ich": "arbeite",    "du": "arbeitest",    "er/sie/es": "arbeitet",    "wir": "arbeiten",    "ihr": "arbeitet",     "sie/Sie": "arbeiten"    },
      "Präteritum": { "ich": "arbeitete",  "du": "arbeitetest",  "er/sie/es": "arbeitete",   "wir": "arbeiteten",  "ihr": "arbeitetet",   "sie/Sie": "arbeiteten"  },
      "Perfekt":    { "ich": "habe gearbeitet", "du": "hast gearbeitet", "er/sie/es": "hat gearbeitet", "wir": "haben gearbeitet", "ihr": "habt gearbeitet", "sie/Sie": "haben gearbeitet" },
    },
  },
];
