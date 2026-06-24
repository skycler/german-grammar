const PRONOMEN = [
  { key: "1sg", display: "1. Pers. Sg.", varianten: ["ich"] },
  { key: "2sg", display: "2. Pers. Sg.", varianten: ["du"] },
  { key: "3sg", display: "3. Pers. Sg.", varianten: ["er", "sie", "es"] },
  { key: "1pl", display: "1. Pers. Pl.", varianten: ["wir"] },
  { key: "2pl", display: "2. Pers. Pl.", varianten: ["ihr"] },
  { key: "3pl", display: "3. Pers. Pl.", varianten: ["sie", "Sie"] },
];

const ZEITFORMEN = ["Präsens", "Präteritum", "Perfekt"];

const VERBEN = [
  {
    infinitiv: "sein",
    kontexte: ["zu Hause", "sehr müde", "in Berlin"],
    konjugation: {
      "Präsens":    { "1sg": "bin",  "2sg": "bist",  "3sg": "ist",  "1pl": "sind",  "2pl": "seid",  "3pl": "sind"  },
      "Präteritum": { "1sg": "war",  "2sg": "warst", "3sg": "war",  "1pl": "waren", "2pl": "wart",  "3pl": "waren" },
      "Perfekt":    { "1sg": "bin gewesen", "2sg": "bist gewesen", "3sg": "ist gewesen", "1pl": "sind gewesen", "2pl": "seid gewesen", "3pl": "sind gewesen" },
    },
  },
  {
    infinitiv: "haben",
    kontexte: ["ein Auto", "keine Zeit", "viel Geld"],
    konjugation: {
      "Präsens":    { "1sg": "habe",  "2sg": "hast",    "3sg": "hat",    "1pl": "haben",  "2pl": "habt",   "3pl": "haben"  },
      "Präteritum": { "1sg": "hatte", "2sg": "hattest", "3sg": "hatte",  "1pl": "hatten", "2pl": "hattet", "3pl": "hatten" },
      "Perfekt":    { "1sg": "habe gehabt", "2sg": "hast gehabt", "3sg": "hat gehabt", "1pl": "haben gehabt", "2pl": "habt gehabt", "3pl": "haben gehabt" },
    },
  },
  {
    infinitiv: "werden",
    kontexte: ["Arzt", "sehr kalt", "immer besser"],
    konjugation: {
      "Präsens":    { "1sg": "werde",  "2sg": "wirst",    "3sg": "wird",    "1pl": "werden",  "2pl": "werdet",  "3pl": "werden"  },
      "Präteritum": { "1sg": "wurde",  "2sg": "wurdest",  "3sg": "wurde",   "1pl": "wurden",  "2pl": "wurdet",  "3pl": "wurden"  },
      "Perfekt":    { "1sg": "bin geworden", "2sg": "bist geworden", "3sg": "ist geworden", "1pl": "sind geworden", "2pl": "seid geworden", "3pl": "sind geworden" },
    },
  },
  {
    infinitiv: "gehen",
    kontexte: ["nach Hause", "in die Schule", "in den Park"],
    konjugation: {
      "Präsens":    { "1sg": "gehe",  "2sg": "gehst",  "3sg": "geht",   "1pl": "gehen",  "2pl": "geht",   "3pl": "gehen"  },
      "Präteritum": { "1sg": "ging",  "2sg": "gingst", "3sg": "ging",   "1pl": "gingen", "2pl": "gingt",  "3pl": "gingen" },
      "Perfekt":    { "1sg": "bin gegangen", "2sg": "bist gegangen", "3sg": "ist gegangen", "1pl": "sind gegangen", "2pl": "seid gegangen", "3pl": "sind gegangen" },
    },
  },
  {
    infinitiv: "kommen",
    kontexte: ["nach Hause", "aus der Stadt", "zu spät"],
    konjugation: {
      "Präsens":    { "1sg": "komme",  "2sg": "kommst", "3sg": "kommt",  "1pl": "kommen",  "2pl": "kommt",  "3pl": "kommen"  },
      "Präteritum": { "1sg": "kam",    "2sg": "kamst",  "3sg": "kam",    "1pl": "kamen",   "2pl": "kamt",   "3pl": "kamen"   },
      "Perfekt":    { "1sg": "bin gekommen", "2sg": "bist gekommen", "3sg": "ist gekommen", "1pl": "sind gekommen", "2pl": "seid gekommen", "3pl": "sind gekommen" },
    },
  },
  {
    infinitiv: "machen",
    kontexte: ["die Hausaufgaben", "eine Pause", "Fehler"],
    konjugation: {
      "Präsens":    { "1sg": "mache",   "2sg": "machst",   "3sg": "macht",   "1pl": "machen",   "2pl": "macht",    "3pl": "machen"   },
      "Präteritum": { "1sg": "machte",  "2sg": "machtest", "3sg": "machte",  "1pl": "machten",  "2pl": "machtet",  "3pl": "machten"  },
      "Perfekt":    { "1sg": "habe gemacht", "2sg": "hast gemacht", "3sg": "hat gemacht", "1pl": "haben gemacht", "2pl": "habt gemacht", "3pl": "haben gemacht" },
    },
  },
  {
    infinitiv: "sehen",
    kontexte: ["einen Film", "meine Freunde", "das Kind"],
    konjugation: {
      "Präsens":    { "1sg": "sehe",  "2sg": "siehst", "3sg": "sieht", "1pl": "sehen",  "2pl": "seht",  "3pl": "sehen"  },
      "Präteritum": { "1sg": "sah",   "2sg": "sahst",  "3sg": "sah",   "1pl": "sahen",  "2pl": "saht",  "3pl": "sahen"  },
      "Perfekt":    { "1sg": "habe gesehen", "2sg": "hast gesehen", "3sg": "hat gesehen", "1pl": "haben gesehen", "2pl": "habt gesehen", "3pl": "haben gesehen" },
    },
  },
  {
    infinitiv: "sagen",
    kontexte: ["die Wahrheit", "nichts", "guten Morgen"],
    konjugation: {
      "Präsens":    { "1sg": "sage",   "2sg": "sagst",   "3sg": "sagt",   "1pl": "sagen",   "2pl": "sagt",    "3pl": "sagen"   },
      "Präteritum": { "1sg": "sagte",  "2sg": "sagtest", "3sg": "sagte",  "1pl": "sagten",  "2pl": "sagtet",  "3pl": "sagten"  },
      "Perfekt":    { "1sg": "habe gesagt", "2sg": "hast gesagt", "3sg": "hat gesagt", "1pl": "haben gesagt", "2pl": "habt gesagt", "3pl": "haben gesagt" },
    },
  },
  {
    infinitiv: "geben",
    kontexte: ["ein Geschenk", "keine Antwort", "Ratschläge"],
    konjugation: {
      "Präsens":    { "1sg": "gebe",  "2sg": "gibst",  "3sg": "gibt",  "1pl": "geben",  "2pl": "gebt",  "3pl": "geben"  },
      "Präteritum": { "1sg": "gab",   "2sg": "gabst",  "3sg": "gab",   "1pl": "gaben",  "2pl": "gabt",  "3pl": "gaben"  },
      "Perfekt":    { "1sg": "habe gegeben", "2sg": "hast gegeben", "3sg": "hat gegeben", "1pl": "haben gegeben", "2pl": "habt gegeben", "3pl": "haben gegeben" },
    },
  },
  {
    infinitiv: "nehmen",
    kontexte: ["den Bus", "eine Tablette", "das Buch"],
    konjugation: {
      "Präsens":    { "1sg": "nehme",  "2sg": "nimmst",  "3sg": "nimmt",  "1pl": "nehmen",  "2pl": "nehmt",   "3pl": "nehmen"  },
      "Präteritum": { "1sg": "nahm",   "2sg": "nahmst",  "3sg": "nahm",   "1pl": "nahmen",  "2pl": "nahmt",   "3pl": "nahmen"  },
      "Perfekt":    { "1sg": "habe genommen", "2sg": "hast genommen", "3sg": "hat genommen", "1pl": "haben genommen", "2pl": "habt genommen", "3pl": "haben genommen" },
    },
  },
  {
    infinitiv: "fahren",
    kontexte: ["nach Berlin", "in die Stadt", "zur Arbeit"],
    konjugation: {
      "Präsens":    { "1sg": "fahre",  "2sg": "fährst",  "3sg": "fährt",  "1pl": "fahren",  "2pl": "fahrt",   "3pl": "fahren"  },
      "Präteritum": { "1sg": "fuhr",   "2sg": "fuhrst",  "3sg": "fuhr",   "1pl": "fuhren",  "2pl": "fuhrt",   "3pl": "fuhren"  },
      "Perfekt":    { "1sg": "bin gefahren", "2sg": "bist gefahren", "3sg": "ist gefahren", "1pl": "sind gefahren", "2pl": "seid gefahren", "3pl": "sind gefahren" },
    },
  },
  {
    infinitiv: "laufen",
    kontexte: ["im Park", "sehr schnell", "jeden Morgen"],
    konjugation: {
      "Präsens":    { "1sg": "laufe",  "2sg": "läufst",  "3sg": "läuft",  "1pl": "laufen",  "2pl": "lauft",   "3pl": "laufen"  },
      "Präteritum": { "1sg": "lief",   "2sg": "liefst",  "3sg": "lief",   "1pl": "liefen",  "2pl": "lieft",   "3pl": "liefen"  },
      "Perfekt":    { "1sg": "bin gelaufen", "2sg": "bist gelaufen", "3sg": "ist gelaufen", "1pl": "sind gelaufen", "2pl": "seid gelaufen", "3pl": "sind gelaufen" },
    },
  },
  {
    infinitiv: "sprechen",
    kontexte: ["Deutsch", "mit dem Lehrer", "sehr laut"],
    konjugation: {
      "Präsens":    { "1sg": "spreche",  "2sg": "sprichst",  "3sg": "spricht",  "1pl": "sprechen",  "2pl": "sprecht",   "3pl": "sprechen"  },
      "Präteritum": { "1sg": "sprach",   "2sg": "sprachst",  "3sg": "sprach",   "1pl": "sprachen",  "2pl": "spracht",   "3pl": "sprachen"  },
      "Perfekt":    { "1sg": "habe gesprochen", "2sg": "hast gesprochen", "3sg": "hat gesprochen", "1pl": "haben gesprochen", "2pl": "habt gesprochen", "3pl": "haben gesprochen" },
    },
  },
  {
    infinitiv: "essen",
    kontexte: ["einen Apfel", "Pizza", "zu viel"],
    konjugation: {
      "Präsens":    { "1sg": "esse",  "2sg": "isst",    "3sg": "isst",  "1pl": "essen",  "2pl": "esst",   "3pl": "essen"  },
      "Präteritum": { "1sg": "aß",    "2sg": "aßest",   "3sg": "aß",    "1pl": "aßen",   "2pl": "aßt",    "3pl": "aßen"   },
      "Perfekt":    { "1sg": "habe gegessen", "2sg": "hast gegessen", "3sg": "hat gegessen", "1pl": "haben gegessen", "2pl": "habt gegessen", "3pl": "haben gegessen" },
    },
  },
  {
    infinitiv: "trinken",
    kontexte: ["Kaffee", "ein Glas Wasser", "Tee"],
    konjugation: {
      "Präsens":    { "1sg": "trinke",  "2sg": "trinkst",  "3sg": "trinkt",  "1pl": "trinken",  "2pl": "trinkt",   "3pl": "trinken"  },
      "Präteritum": { "1sg": "trank",   "2sg": "trankst",  "3sg": "trank",   "1pl": "tranken",  "2pl": "trankt",   "3pl": "tranken"  },
      "Perfekt":    { "1sg": "habe getrunken", "2sg": "hast getrunken", "3sg": "hat getrunken", "1pl": "haben getrunken", "2pl": "habt getrunken", "3pl": "haben getrunken" },
    },
  },
  {
    infinitiv: "schlafen",
    kontexte: ["lange", "tief", "bis Mittag"],
    konjugation: {
      "Präsens":    { "1sg": "schlafe",  "2sg": "schläfst",  "3sg": "schläft",  "1pl": "schlafen",  "2pl": "schlaft",    "3pl": "schlafen"  },
      "Präteritum": { "1sg": "schlief",  "2sg": "schliefst", "3sg": "schlief",  "1pl": "schliefen", "2pl": "schlieft",   "3pl": "schliefen" },
      "Perfekt":    { "1sg": "habe geschlafen", "2sg": "hast geschlafen", "3sg": "hat geschlafen", "1pl": "haben geschlafen", "2pl": "habt geschlafen", "3pl": "haben geschlafen" },
    },
  },
  {
    infinitiv: "lesen",
    kontexte: ["ein Buch", "die Zeitung", "einen Roman"],
    konjugation: {
      "Präsens":    { "1sg": "lese",  "2sg": "liest",    "3sg": "liest",  "1pl": "lesen",  "2pl": "lest",    "3pl": "lesen"  },
      "Präteritum": { "1sg": "las",   "2sg": "lasest",   "3sg": "las",    "1pl": "lasen",  "2pl": "last",    "3pl": "lasen"  },
      "Perfekt":    { "1sg": "habe gelesen", "2sg": "hast gelesen", "3sg": "hat gelesen", "1pl": "haben gelesen", "2pl": "habt gelesen", "3pl": "haben gelesen" },
    },
  },
  {
    infinitiv: "schreiben",
    kontexte: ["einen Brief", "eine E-Mail", "ein Gedicht"],
    konjugation: {
      "Präsens":    { "1sg": "schreibe",  "2sg": "schreibst",  "3sg": "schreibt",  "1pl": "schreiben",  "2pl": "schreibt",   "3pl": "schreiben"  },
      "Präteritum": { "1sg": "schrieb",   "2sg": "schriebst",  "3sg": "schrieb",   "1pl": "schrieben",  "2pl": "schriebt",   "3pl": "schrieben"  },
      "Perfekt":    { "1sg": "habe geschrieben", "2sg": "hast geschrieben", "3sg": "hat geschrieben", "1pl": "haben geschrieben", "2pl": "habt geschrieben", "3pl": "haben geschrieben" },
    },
  },
  {
    infinitiv: "hören",
    kontexte: ["Musik", "das Radio", "einen Podcast"],
    konjugation: {
      "Präsens":    { "1sg": "höre",   "2sg": "hörst",   "3sg": "hört",   "1pl": "hören",   "2pl": "hört",    "3pl": "hören"   },
      "Präteritum": { "1sg": "hörte",  "2sg": "hörtest", "3sg": "hörte",  "1pl": "hörten",  "2pl": "hörtet",  "3pl": "hörten"  },
      "Perfekt":    { "1sg": "habe gehört", "2sg": "hast gehört", "3sg": "hat gehört", "1pl": "haben gehört", "2pl": "habt gehört", "3pl": "haben gehört" },
    },
  },
  {
    infinitiv: "fragen",
    kontexte: ["den Lehrer", "nach dem Weg", "viel"],
    konjugation: {
      "Präsens":    { "1sg": "frage",   "2sg": "fragst",   "3sg": "fragt",   "1pl": "fragen",   "2pl": "fragt",    "3pl": "fragen"   },
      "Präteritum": { "1sg": "fragte",  "2sg": "fragtest", "3sg": "fragte",  "1pl": "fragten",  "2pl": "fragtet",  "3pl": "fragten"  },
      "Perfekt":    { "1sg": "habe gefragt", "2sg": "hast gefragt", "3sg": "hat gefragt", "1pl": "haben gefragt", "2pl": "habt gefragt", "3pl": "haben gefragt" },
    },
  },
  {
    infinitiv: "kaufen",
    kontexte: ["ein Buch", "ein Auto", "Lebensmittel"],
    konjugation: {
      "Präsens":    { "1sg": "kaufe",   "2sg": "kaufst",   "3sg": "kauft",   "1pl": "kaufen",   "2pl": "kauft",    "3pl": "kaufen"   },
      "Präteritum": { "1sg": "kaufte",  "2sg": "kauftest", "3sg": "kaufte",  "1pl": "kauften",  "2pl": "kauftet",  "3pl": "kauften"  },
      "Perfekt":    { "1sg": "habe gekauft", "2sg": "hast gekauft", "3sg": "hat gekauft", "1pl": "haben gekauft", "2pl": "habt gekauft", "3pl": "haben gekauft" },
    },
  },
  {
    infinitiv: "lernen",
    kontexte: ["Deutsch", "ein Gedicht", "für die Prüfung"],
    konjugation: {
      "Präsens":    { "1sg": "lerne",   "2sg": "lernst",   "3sg": "lernt",   "1pl": "lernen",   "2pl": "lernt",    "3pl": "lernen"   },
      "Präteritum": { "1sg": "lernte",  "2sg": "lerntest", "3sg": "lernte",  "1pl": "lernten",  "2pl": "lerntet",  "3pl": "lernten"  },
      "Perfekt":    { "1sg": "habe gelernt", "2sg": "hast gelernt", "3sg": "hat gelernt", "1pl": "haben gelernt", "2pl": "habt gelernt", "3pl": "haben gelernt" },
    },
  },
  {
    infinitiv: "helfen",
    kontexte: ["meiner Mutter", "dem Kind", "dem Lehrer"],
    konjugation: {
      "Präsens":    { "1sg": "helfe",  "2sg": "hilfst",  "3sg": "hilft",  "1pl": "helfen",  "2pl": "helft",   "3pl": "helfen"  },
      "Präteritum": { "1sg": "half",   "2sg": "halfst",  "3sg": "half",   "1pl": "halfen",  "2pl": "halft",   "3pl": "halfen"  },
      "Perfekt":    { "1sg": "habe geholfen", "2sg": "hast geholfen", "3sg": "hat geholfen", "1pl": "haben geholfen", "2pl": "habt geholfen", "3pl": "haben geholfen" },
    },
  },
  {
    infinitiv: "finden",
    kontexte: ["den Schlüssel", "eine Lösung", "das Buch"],
    konjugation: {
      "Präsens":    { "1sg": "finde",   "2sg": "findest",  "3sg": "findet",  "1pl": "finden",   "2pl": "findet",   "3pl": "finden"   },
      "Präteritum": { "1sg": "fand",    "2sg": "fandest",  "3sg": "fand",    "1pl": "fanden",   "2pl": "fandet",   "3pl": "fanden"   },
      "Perfekt":    { "1sg": "habe gefunden", "2sg": "hast gefunden", "3sg": "hat gefunden", "1pl": "haben gefunden", "2pl": "habt gefunden", "3pl": "haben gefunden" },
    },
  },
  {
    infinitiv: "bringen",
    kontexte: ["das Essen", "einen Kaffee", "gute Nachrichten"],
    konjugation: {
      "Präsens":    { "1sg": "bringe",   "2sg": "bringst",   "3sg": "bringt",   "1pl": "bringen",   "2pl": "bringt",    "3pl": "bringen"   },
      "Präteritum": { "1sg": "brachte",  "2sg": "brachtest", "3sg": "brachte",  "1pl": "brachten",  "2pl": "brachtet",  "3pl": "brachten"  },
      "Perfekt":    { "1sg": "habe gebracht", "2sg": "hast gebracht", "3sg": "hat gebracht", "1pl": "haben gebracht", "2pl": "habt gebracht", "3pl": "haben gebracht" },
    },
  },
  {
    infinitiv: "bleiben",
    kontexte: ["zu Hause", "ruhig", "bis Montag"],
    konjugation: {
      "Präsens":    { "1sg": "bleibe",  "2sg": "bleibst",  "3sg": "bleibt",  "1pl": "bleiben",  "2pl": "bleibt",   "3pl": "bleiben"  },
      "Präteritum": { "1sg": "blieb",   "2sg": "bliebst",  "3sg": "blieb",   "1pl": "blieben",  "2pl": "bliebt",   "3pl": "blieben"  },
      "Perfekt":    { "1sg": "bin geblieben", "2sg": "bist geblieben", "3sg": "ist geblieben", "1pl": "sind geblieben", "2pl": "seid geblieben", "3pl": "sind geblieben" },
    },
  },
  {
    infinitiv: "wissen",
    kontexte: ["die Antwort", "alles", "nichts"],
    konjugation: {
      "Präsens":    { "1sg": "weiß",    "2sg": "weißt",    "3sg": "weiß",    "1pl": "wissen",   "2pl": "wisst",    "3pl": "wissen"   },
      "Präteritum": { "1sg": "wusste",  "2sg": "wusstest", "3sg": "wusste",  "1pl": "wussten",  "2pl": "wusstet",  "3pl": "wussten"  },
      "Perfekt":    { "1sg": "habe gewusst", "2sg": "hast gewusst", "3sg": "hat gewusst", "1pl": "haben gewusst", "2pl": "habt gewusst", "3pl": "haben gewusst" },
    },
  },
  {
    infinitiv: "stehen",
    kontexte: ["vor der Tür", "im Stau", "am Fenster"],
    konjugation: {
      "Präsens":    { "1sg": "stehe",   "2sg": "stehst",   "3sg": "steht",   "1pl": "stehen",   "2pl": "steht",    "3pl": "stehen"   },
      "Präteritum": { "1sg": "stand",   "2sg": "standest", "3sg": "stand",   "1pl": "standen",  "2pl": "standet",  "3pl": "standen"  },
      "Perfekt":    { "1sg": "habe gestanden", "2sg": "hast gestanden", "3sg": "hat gestanden", "1pl": "haben gestanden", "2pl": "habt gestanden", "3pl": "haben gestanden" },
    },
  },
  {
    infinitiv: "denken",
    kontexte: ["an die Ferien", "viel nach", "an dich"],
    konjugation: {
      "Präsens":    { "1sg": "denke",   "2sg": "denkst",   "3sg": "denkt",   "1pl": "denken",   "2pl": "denkt",    "3pl": "denken"   },
      "Präteritum": { "1sg": "dachte",  "2sg": "dachtest", "3sg": "dachte",  "1pl": "dachten",  "2pl": "dachtet",  "3pl": "dachten"  },
      "Perfekt":    { "1sg": "habe gedacht", "2sg": "hast gedacht", "3sg": "hat gedacht", "1pl": "haben gedacht", "2pl": "habt gedacht", "3pl": "haben gedacht" },
    },
  },
  {
    infinitiv: "arbeiten",
    kontexte: ["im Büro", "den ganzen Tag", "zu Hause"],
    konjugation: {
      "Präsens":    { "1sg": "arbeite",    "2sg": "arbeitest",    "3sg": "arbeitet",    "1pl": "arbeiten",    "2pl": "arbeitet",     "3pl": "arbeiten"    },
      "Präteritum": { "1sg": "arbeitete",  "2sg": "arbeitetest",  "3sg": "arbeitete",   "1pl": "arbeiteten",  "2pl": "arbeitetet",   "3pl": "arbeiteten"  },
      "Perfekt":    { "1sg": "habe gearbeitet", "2sg": "hast gearbeitet", "3sg": "hat gearbeitet", "1pl": "haben gearbeitet", "2pl": "habt gearbeitet", "3pl": "haben gearbeitet" },
    },
  },
];
